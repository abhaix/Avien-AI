import { randomUUID } from "crypto";
import { FieldValue, getAdminDb } from "@/lib/firebase-admin";
import { requireBookingAdmin } from "@/lib/admin-auth";
import { BOOKING_BASE_TIME_ZONE, BOOKING_TIME_SLOTS, BOOKING_TIMEZONES, isBookableDate } from "@/lib/booking-config";
import { checkRateLimit } from "@/lib/rate-limit";

const json = (res, status, body) => res.status(status).json(body);

export const config = { api: { bodyParser: { sizeLimit: "20kb" } } };

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "GET" && typeof req.query.month === "string") {
    const month = req.query.month;
    if (!/^\d{4}-\d{2}$/.test(month)) return json(res, 400, { error: "Invalid month." });
    try {
      if (req.query.admin === "1") {
        await requireBookingAdmin(req);
        const db = getAdminDb();
        const snapshot = await db.collection("consultationSlots")
          .where("date", ">=", `${month}-01`).where("date", "<=", `${month}-31`).get();
        const slots = snapshot.docs.map((doc) => doc.data())
          .filter((slot) => slot.occupied === true)
          .map((slot) => ({ date: slot.date, timeSlot: slot.timeSlot, manualBlocked: slot.manualBlocked === true, source: slot.source || "website" }));
        return json(res, 200, { slots });
      }

      const db = getAdminDb();
      const start = `${month}-01`;
      const end = `${month}-31`;
      const snapshot = await db.collection("consultationSlots")
        .where("date", ">=", start).where("date", "<=", end).get();
      const booked = snapshot.docs
        .filter((doc) => doc.data().occupied === true)
        .map((doc) => `${doc.data().date}|${doc.data().timeSlot}`);
      return json(res, 200, { booked });
    } catch (error) {
      if (error.status) return json(res, error.status, { error: error.message });
      console.error("Public availability lookup failed:", error.message);
      return json(res, 503, { error: "Availability could not be loaded." });
    }
  }

  if (req.method === "POST") {
    const { action, name, email, phone, note = "", date, timeSlot, timeZone, companyWebsite = "" } = req.body || {};
    // Quietly accept honeypot submissions without storing them.
    if (typeof companyWebsite === "string" && companyWebsite.trim()) return json(res, 201, { success: true });

    if (["block-date", "unblock-date", "manual-booking"].includes(action)) {
      try {
        const admin = await requireBookingAdmin(req);
        const match = typeof date === "string" && date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if (!match) return json(res, 400, { error: "Choose a valid date." });
        const [year, month, day] = match.slice(1).map(Number);
        const chosenDate = new Date(Date.UTC(year, month - 1, day));
        const todayParts = new Intl.DateTimeFormat("en", { timeZone: BOOKING_BASE_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" })
          .formatToParts(new Date()).reduce((parts, part) => {
            if (part.type !== "literal") parts[part.type] = Number(part.value);
            return parts;
          }, {});
        const todayUtc = Date.UTC(todayParts.year, todayParts.month - 1, todayParts.day);
        const daysAhead = Math.floor((chosenDate.getTime() - todayUtc) / 86400000);
        if (chosenDate.getUTCFullYear() !== year || chosenDate.getUTCMonth() !== month - 1 || chosenDate.getUTCDate() !== day || daysAhead < 1 || daysAhead > 365) {
          return json(res, 400, { error: "Choose a future date within the next 365 days." });
        }
        if (timeSlot && !BOOKING_TIME_SLOTS.includes(timeSlot)) return json(res, 400, { error: "Choose one of the configured consultation times." });

        if (action === "manual-booking") {
          if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) return json(res, 400, { error: "Enter the customer's name (2–100 characters)." });
          if (typeof email !== "string" || email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return json(res, 400, { error: "Enter a valid customer email address." });
          if (typeof phone !== "string" || !/^\+?[0-9\s().-]{7,24}$/.test(phone.trim()) || phone.replace(/\D/g, "").length < 7 || phone.replace(/\D/g, "").length > 15) return json(res, 400, { error: "Enter a valid phone or WhatsApp number, including country code." });
          if (typeof note !== "string" || note.length > 2000) return json(res, 400, { error: "Keep the booking note under 2,000 characters." });
          if (!timeSlot) return json(res, 400, { error: "Choose a specific time for the external booking." });
          const db = getAdminDb();
          const bookingId = randomUUID();
          const slotKey = `${date}_${timeSlot.replace(/[^0-9A-Z]/gi, "")}`;
          const slotRef = db.collection("consultationSlots").doc(slotKey);
          const bookingRef = db.collection("consultationBookings").doc(bookingId);
          await db.runTransaction(async (transaction) => {
            const slot = await transaction.get(slotRef);
            if (slot.exists && slot.data().occupied) {
              const error = new Error("This date and time is already reserved. Refresh the calendar and choose another slot.");
              error.status = 409;
              throw error;
            }
            transaction.create(bookingRef, {
              name: name.trim(),
              email: email.trim().toLowerCase(),
              phone: phone.trim(),
              note: note.trim(),
              date,
              timeSlot,
              timeZone: BOOKING_BASE_TIME_ZONE,
              timezoneLabel: "India Standard Time (IST)",
              timezoneCity: "Mumbai",
              status: "confirmed",
              source: "manual",
              createdBy: admin?.uid || null,
              createdAt: FieldValue.serverTimestamp(),
              updatedAt: FieldValue.serverTimestamp(),
            });
            transaction.set(slotRef, { date, timeSlot, occupied: true, bookingId, source: "manual", updatedAt: FieldValue.serverTimestamp() });
          });
          return json(res, 201, { success: true, bookingId, status: "confirmed" });
        }

        const slotsToChange = timeSlot ? [timeSlot] : BOOKING_TIME_SLOTS;
        const db = getAdminDb();
        const slotRefs = slotsToChange.map((slot) => {
          const slotKey = `${date}_${slot.replace(/[^0-9A-Z]/gi, "")}`;
          return { ref: db.collection("consultationSlots").doc(slotKey), timeSlot: slot };
        });

        const result = await db.runTransaction(async (transaction) => {
          const snapshots = await Promise.all(slotRefs.map(({ ref }) => transaction.get(ref)));
          let changed = 0;
          let alreadyBooked = 0;
          snapshots.forEach((snapshot, index) => {
            const slot = slotRefs[index].timeSlot;
            const data = snapshot.exists ? snapshot.data() : {};
            if (action === "block-date") {
              if (data.manualBlocked) return;
              if (data.occupied && data.bookingId) {
                alreadyBooked += 1;
                return;
              }
              transaction.set(slotRefs[index].ref, {
                date,
                timeSlot: slot,
                occupied: true,
                manualBlocked: true,
                source: "manual",
                bookingId: FieldValue.delete(),
                updatedAt: FieldValue.serverTimestamp(),
              }, { merge: true });
              changed += 1;
              return;
            }
            if (!data.manualBlocked) return;
            transaction.set(slotRefs[index].ref, {
              occupied: false,
              manualBlocked: false,
              bookingId: FieldValue.delete(),
              updatedAt: FieldValue.serverTimestamp(),
            }, { merge: true });
            changed += 1;
          });
          return { changed, alreadyBooked };
        });
        return json(res, 200, { success: true, ...result });
      } catch (error) {
        return json(res, error.status || 503, { error: error.status ? error.message : "Availability could not be updated." });
      }
    }
    const rate = checkRateLimit(req, "bookings", { limit: 8, windowMs: 10 * 60 * 1000 });
    if (!rate.allowed) {
      res.setHeader("Retry-After", String(rate.retryAfterSec));
      return json(res, 429, { error: "Too many booking attempts. Please try again later." });
    }
    if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) return json(res, 400, { error: "Enter your name (2–100 characters)." });
    if (typeof email !== "string" || email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return json(res, 400, { error: "Enter a valid email address." });
    if (typeof phone !== "string" || !/^\+?[0-9\s().-]{7,24}$/.test(phone.trim()) || phone.replace(/\D/g, "").length < 7 || phone.replace(/\D/g, "").length > 15) return json(res, 400, { error: "Enter a valid phone or WhatsApp number, including country code." });
    if (typeof note !== "string" || note.length > 2000) return json(res, 400, { error: "Keep your project note under 2,000 characters." });
    if (!isBookableDate(date) || !BOOKING_TIME_SLOTS.includes(timeSlot)) return json(res, 400, { error: "Choose an available weekday and time within the next 90 days." });
    const timezone = BOOKING_TIMEZONES.find((item) => item.timeZone === timeZone);
    if (!timezone) return json(res, 400, { error: "Choose a supported time zone." });

    try {
      const db = getAdminDb();
      const bookingId = randomUUID();
      const slotKey = `${date}_${timeSlot.replace(/[^0-9A-Z]/gi, "")}`;
      const slotRef = db.collection("consultationSlots").doc(slotKey);
      const bookingRef = db.collection("consultationBookings").doc(bookingId);

      await db.runTransaction(async (transaction) => {
        const slot = await transaction.get(slotRef);
        if (slot.exists && slot.data().occupied) {
          const error = new Error("That time was just taken. Please choose another available slot.");
          error.status = 409;
          throw error;
        }
        transaction.create(bookingRef, {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          note: note.trim(),
          date,
          timeSlot,
          timeZone: timezone.timeZone,
          timezoneLabel: timezone.label,
          timezoneCity: timezone.city,
          status: "pending",
          createdAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp(),
        });
        transaction.set(slotRef, {
          date,
          timeSlot,
          occupied: true,
          bookingId,
          source: "website",
          updatedAt: FieldValue.serverTimestamp(),
        });
      });
      return json(res, 201, { success: true, bookingId, status: "pending" });
    } catch (error) {
      if (error.status === 409) return json(res, 409, { error: error.message });
      console.error("Consultation booking save failed:", error.message);
      return json(res, 503, { error: "We could not save your request. Please try again or email aavienai@gmail.com." });
    }
  }

  if (req.method === "PATCH" || (req.method === "GET" && !req.query.month)) {
    try {
      await requireBookingAdmin(req);
      const db = getAdminDb();
      if (req.method === "GET") {
        const snapshot = await db.collection("consultationBookings").orderBy("createdAt", "desc").limit(200).get();
        const bookings = snapshot.docs.map((doc) => {
          const value = doc.data();
          return {
            id: doc.id,
            ...value,
            createdAt: value.createdAt?.toDate?.().toISOString() || null,
            updatedAt: value.updatedAt?.toDate?.().toISOString() || null,
          };
        });
        return json(res, 200, { bookings });
      }

      const { id, status } = req.body || {};
      if (typeof id !== "string" || !["confirmed", "cancelled"].includes(status)) return json(res, 400, { error: "Invalid booking update." });
      const bookingRef = db.collection("consultationBookings").doc(id);
      await db.runTransaction(async (transaction) => {
        const bookingSnapshot = await transaction.get(bookingRef);
        if (!bookingSnapshot.exists) {
          const error = new Error("Booking not found.");
          error.status = 404;
          throw error;
        }
        const booking = bookingSnapshot.data();
        if (booking.status === "cancelled") {
          const error = new Error("Cancelled bookings cannot be changed.");
          error.status = 409;
          throw error;
        }
        if (status === "cancelled") {
          const slotKey = `${booking.date}_${booking.timeSlot.replace(/[^0-9A-Z]/gi, "")}`;
          const slotRef = db.collection("consultationSlots").doc(slotKey);
          const slot = await transaction.get(slotRef);
          if (slot.exists && slot.data().bookingId === id) {
            transaction.set(slotRef, { occupied: false, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
          }
        }
        transaction.update(bookingRef, { status, updatedAt: FieldValue.serverTimestamp() });
      });
      return json(res, 200, { success: true, id, status });
    } catch (error) {
      console.error("Booking administration request failed:", error.message);
      return json(res, error.status || 503, { error: error.status ? error.message : "Booking administration is temporarily unavailable." });
    }
  }

  res.setHeader("Allow", "GET, POST, PATCH");
  return json(res, 405, { error: "Method not allowed." });
}
