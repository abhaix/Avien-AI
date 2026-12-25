import Head from "next/head";
import { useCallback, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase-client";
import { BOOKING_BASE_TIME_ZONE, BOOKING_TIME_SLOTS } from "@/lib/booking-config";

function displayDate(date, timeZone) {
  if (!date) return "Date unavailable";
  const [year, month, day] = date.split("-").map(Number);
  const value = new Date(Date.UTC(year, month - 1, day, 12));
  return new Intl.DateTimeFormat("en", { dateStyle: "full", timeZone }).format(value);
}

function localDateInputValue(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function businessDateInputValue(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en", { timeZone: BOOKING_BASE_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" })
    .formatToParts(date).reduce((values, part) => {
      if (part.type !== "literal") values[part.type] = Number(part.value);
      return values;
    }, {});
  return `${parts.year}-${String(parts.month).padStart(2, "0")}-${String(parts.day).padStart(2, "0")}`;
}

export default function AdminBookings() {
  const [auth, setAuth] = useState(null);
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [availabilityMonth, setAvailabilityMonth] = useState(() => businessDateInputValue().slice(0, 7));
  const [availabilityDate, setAvailabilityDate] = useState(() => {
    const today = businessDateInputValue().split("-").map(Number);
    const nextDay = new Date(today[0], today[1] - 1, today[2] + 1);
    return localDateInputValue(nextDay);
  });
  const [availabilityTime, setAvailabilityTime] = useState("");
  const [availabilitySlots, setAvailabilitySlots] = useState([]);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [availabilityNotice, setAvailabilityNotice] = useState("");
  const [availabilityBusy, setAvailabilityBusy] = useState(false);
  const [manualBooking, setManualBooking] = useState({ name: "", email: "", phone: "", note: "" });
  const [uidCopied, setUidCopied] = useState(false);

  useEffect(() => {
    try {
      const firebaseAuth = getFirebaseAuth();
      setAuth(firebaseAuth);
      return onAuthStateChanged(firebaseAuth, (nextUser) => {
        setUser(nextUser);
        setLoading(false);
      });
    } catch (configurationError) {
      setError(configurationError.message);
      setLoading(false);
      return undefined;
    }
  }, []);

  const loadBookings = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError("");
    try {
      const token = await user.getIdToken();
      const response = await fetch("/api/bookings", { headers: { Authorization: `Bearer ${token}` } });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Could not load bookings.");
      setBookings(payload.bookings || []);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { loadBookings(); }, [loadBookings]);

  const loadAvailability = useCallback(async () => {
    if (!user) return;
    setAvailabilityLoading(true);
    try {
      const token = await user.getIdToken();
      const response = await fetch(`/api/bookings?month=${availabilityMonth}&admin=1`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Could not load calendar availability.");
      setAvailabilitySlots(payload.slots || []);
    } catch (availabilityError) {
      setError(availabilityError.message);
    } finally {
      setAvailabilityLoading(false);
    }
  }, [user, availabilityMonth]);

  useEffect(() => { loadAvailability(); }, [loadAvailability]);

  const handleLogin = async (event) => {
    event.preventDefault();
    if (!auth) return;
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setPassword("");
    } catch {
      setError("Sign-in failed. Check your credentials and Firebase Authentication setup.");
    }
  };

  const updateStatus = async (booking, status) => {
    setBusyId(booking.id);
    setError("");
    try {
      const token = await user.getIdToken();
      const response = await fetch("/api/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ id: booking.id, status }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Booking update failed.");
      await loadBookings();
    } catch (updateError) {
      setError(updateError.message);
    } finally {
      setBusyId("");
    }
  };

  const updateAvailability = async (action) => {
    if (!user || !availabilityDate) return;
    setAvailabilityBusy(true);
    setAvailabilityNotice("");
    setError("");
    try {
      const token = await user.getIdToken();
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          action,
          date: availabilityDate,
          ...(availabilityTime ? { timeSlot: availabilityTime } : {}),
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Could not update calendar availability.");
      if (action === "block-date") {
        setAvailabilityNotice(`Marked ${payload.changed} slot(s) on ${availabilityDate} unavailable.${payload.alreadyBooked ? ` ${payload.alreadyBooked} customer booking(s) were left unchanged.` : ""}`);
      } else {
        setAvailabilityNotice(`Reopened ${payload.changed} manually blocked slot(s) on ${availabilityDate}.`);
      }
      await loadAvailability();
    } catch (availabilityError) {
      setError(availabilityError.message);
    } finally {
      setAvailabilityBusy(false);
    }
  };

  const recordManualBooking = async (event) => {
    event.preventDefault();
    if (!user || !availabilityDate || !availabilityTime) return;
    setAvailabilityBusy(true);
    setAvailabilityNotice("");
    setError("");
    try {
      const token = await user.getIdToken();
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ action: "manual-booking", date: availabilityDate, timeSlot: availabilityTime, ...manualBooking }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Could not record external booking.");
      setAvailabilityNotice(`External booking saved for ${availabilityDate} at ${availabilityTime} IST. The website will now show this slot as unavailable.`);
      setManualBooking({ name: "", email: "", phone: "", note: "" });
      await Promise.all([loadAvailability(), loadBookings()]);
    } catch (manualBookingError) {
      setError(manualBookingError.message);
      if (manualBookingError.message.toLowerCase().includes("already reserved")) await loadAvailability();
    } finally {
      setAvailabilityBusy(false);
    }
  };

  const copyAdminUid = async () => {
    if (!user?.uid) return;
    try {
      await navigator.clipboard.writeText(user.uid);
      setUidCopied(true);
      window.setTimeout(() => setUidCopied(false), 1800);
    } catch {
      setError("Could not copy the UID. Select and copy it manually.");
    }
  };

  const handleLogout = async () => {
    if (auth) await signOut(auth);
    setBookings([]);
  };

  const pendingCount = bookings.filter((booking) => booking.status === "pending").length;
  const [calendarYear, calendarMonth] = availabilityMonth.split("-").map(Number);
  const daysInAvailabilityMonth = new Date(calendarYear, calendarMonth, 0).getDate();
  const firstWeekday = new Date(calendarYear, calendarMonth - 1, 1).getDay();
  const calendarStartOffset = firstWeekday === 0 ? 6 : firstWeekday - 1;
  const calendarCells = [
    ...Array.from({ length: calendarStartOffset }, () => null),
    ...Array.from({ length: daysInAvailabilityMonth }, (_, index) => index + 1),
  ];
  const todayParts = businessDateInputValue().split("-").map(Number);
  const earliestBookableDate = localDateInputValue(new Date(todayParts[0], todayParts[1] - 1, todayParts[2] + 1));
  const latestBookableDate = localDateInputValue(new Date(todayParts[0], todayParts[1] - 1, todayParts[2] + 365));
  const canEditSelectedDate = availabilityDate >= earliestBookableDate && availabilityDate <= latestBookableDate;

  const setCalendarMonth = (monthValue) => {
    if (!/^\d{4}-\d{2}$/.test(monthValue)) return;
    setAvailabilityMonth(monthValue);
    if (!availabilityDate.startsWith(monthValue)) setAvailabilityDate(`${monthValue}-01`);
  };

  const moveCalendarMonth = (amount) => {
    const nextMonth = new Date(calendarYear, calendarMonth - 1 + amount, 1);
    setCalendarMonth(localDateInputValue(nextMonth).slice(0, 7));
  };

  const dateStatus = (day) => {
    const date = `${availabilityMonth}-${String(day).padStart(2, "0")}`;
    const occupied = availabilitySlots.filter((slot) => slot.date === date);
    return {
      date,
      booked: occupied.filter((slot) => !slot.manualBlocked).length,
      manual: occupied.filter((slot) => !slot.manualBlocked && slot.source === "manual").length,
      website: occupied.filter((slot) => !slot.manualBlocked && slot.source !== "manual").length,
      blocked: occupied.filter((slot) => slot.manualBlocked).length,
    };
  };

  return (
    <>
      <Head><title>Consultation bookings | Avien AI Admin</title><meta name="robots" content="noindex,nofollow" /></Head>
      <main className="booking-admin">
        <div className="booking-admin__shell">
          <header className="booking-admin__header">
            <div><span className="booking-admin__eyebrow">AVIEN AI · PRIVATE ADMIN</span><h1>Consultation bookings</h1></div>
            {user && <button className="booking-admin__quiet-button" onClick={handleLogout}>Sign out</button>}
          </header>

          {error && <div className="booking-admin__alert" role="alert">{error}</div>}

          {!user && !loading && (
            <form className="booking-admin__login" onSubmit={handleLogin}>
              <p>Sign in with an authorized Firebase admin account to manage consultation requests.</p>
              <label>Email<input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
              <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
              <button className="booking-admin__primary-button" type="submit">Sign in</button>
            </form>
          )}

          {user && <>
            {error.toLowerCase().includes("allowlist") && <section className="booking-admin__setup" aria-live="polite">
              <strong>Authorize this admin account</strong>
              <p>Add this Firebase user UID to <code>ADMIN_FIREBASE_UIDS</code> in the server's <code>.env.local</code> and in your hosting provider's environment variables, then restart or redeploy.</p>
              <div className="booking-admin__uid"><code>{user.uid}</code><button className="booking-admin__quiet-button" onClick={copyAdminUid} type="button">{uidCopied ? "Copied" : "Copy UID"}</button></div>
            </section>}

            <section className="booking-admin__summary" aria-label="Booking summary">
              <div><span>Requests in view</span><strong>{bookings.length}</strong></div>
              <div><span>Awaiting review</span><strong>{pendingCount}</strong></div>
              <button className="booking-admin__quiet-button" onClick={loadBookings} disabled={loading}>{loading ? "Refreshing…" : "Refresh"}</button>
            </section>
            {loading && bookings.length === 0 ? <p className="booking-admin__empty">Loading bookings…</p> : bookings.length === 0 ? (
              <p className="booking-admin__empty">No consultation requests yet.</p>
            ) : (
              <section className="booking-admin__list" aria-label="Consultation requests">
                {bookings.map((booking) => (
                  <article className="booking-admin__card" key={booking.id}>
                    <div className="booking-admin__card-top">
                      <div><span className="booking-admin__eyebrow">{displayDate(booking.date, BOOKING_BASE_TIME_ZONE)} · {booking.timeSlot} IST · {booking.source === "manual" ? "External booking" : "Website request"}</span><h2>{booking.name}</h2><a href={`mailto:${booking.email}`}>{booking.email}</a>{booking.phone && <div className="booking-admin__phone"><a href={`tel:${booking.phone.replace(/[^+\d]/g, "")}`}>{booking.phone}</a><a href={`https://wa.me/${booking.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp</a></div>}</div>
                      <span className={`booking-admin__status booking-admin__status--${booking.status}`}>{booking.status}</span>
                    </div>
                    {booking.note ? <p className="booking-admin__note">{booking.note}</p> : <p className="booking-admin__note booking-admin__note--empty">No project details were added.</p>}
                    <footer className="booking-admin__card-footer">
                      <span>Received {booking.createdAt ? new Date(booking.createdAt).toLocaleString() : "just now"}</span>
                      {booking.status !== "cancelled" && <div className="booking-admin__actions">
                        {booking.status !== "confirmed" && <button className="booking-admin__primary-button" disabled={busyId === booking.id} onClick={() => updateStatus(booking, "confirmed")}>{busyId === booking.id ? "Saving…" : "Confirm"}</button>}
                        <button className="booking-admin__quiet-button" disabled={busyId === booking.id} onClick={() => updateStatus(booking, "cancelled")}>Cancel request</button>
                      </div>}
                    </footer>
                  </article>
                ))}
              </section>
            )}

            <section className="booking-admin__availability" aria-labelledby="availability-title">
              <div className="booking-admin__section-heading">
                <div><span className="booking-admin__eyebrow">CALENDAR CONTROL</span><h2 id="availability-title">Manage unavailable dates</h2></div>
              </div>
              <p>Block dates or individual times reserved outside this website. Customer requests are preserved when you block a whole day.</p>
              <div className="booking-admin__calendar-wrap">
                <div className="booking-admin__calendar">
                  <div className="booking-admin__calendar-header">
                    <button type="button" className="booking-admin__calendar-nav" onClick={() => moveCalendarMonth(-1)} aria-label="Previous month">‹</button>
                    <div>
                      <strong>{new Date(calendarYear, calendarMonth - 1, 1).toLocaleDateString("en", { month: "long", year: "numeric" })}</strong>
                      <label className="booking-admin__month-jump">Jump to month<input type="month" value={availabilityMonth} onChange={(event) => setCalendarMonth(event.target.value)} /></label>
                    </div>
                    <button type="button" className="booking-admin__calendar-nav" onClick={() => moveCalendarMonth(1)} aria-label="Next month">›</button>
                  </div>
                  <div className="booking-admin__calendar-grid booking-admin__calendar-weekdays" aria-hidden="true">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => <span key={day}>{day}</span>)}
                  </div>
                  <div className="booking-admin__calendar-grid">
                    {calendarCells.map((day, index) => {
                      if (!day) return <span className="booking-admin__calendar-empty" key={`empty-${index}`} />;
                      const status = dateStatus(day);
                      const disabled = status.date < earliestBookableDate || status.date > latestBookableDate;
                      const isSelected = availabilityDate === status.date;
                      const classes = [
                        "booking-admin__calendar-day",
                        isSelected ? "is-selected" : "",
                        status.website ? "has-customer-booking" : "",
                        status.manual ? "has-manual-booking" : "",
                        status.blocked ? "has-manual-block" : "",
                        status.website + status.manual + status.blocked >= 5 ? "is-full" : "",
                      ].filter(Boolean).join(" ");
                      return <button
                        type="button"
                        key={status.date}
                        className={classes}
                        disabled={disabled}
                        aria-pressed={isSelected}
                        aria-label={`${status.date}${status.website ? `, ${status.website} website booking(s)` : ""}${status.manual ? `, ${status.manual} external booking(s)` : ""}${status.blocked ? `, ${status.blocked} manually blocked time(s)` : ""}`}
                        onClick={() => setAvailabilityDate(status.date)}
                      >
                        <span>{day}</span>
                        {(status.website + status.manual + status.blocked > 0) && <i aria-hidden="true" />}
                      </button>;
                    })}
                  </div>
                  <div className="booking-admin__calendar-legend">
                    <span><i className="booking-admin__legend-booked" />Website booking</span>
                    <span><i className="booking-admin__legend-external" />External booking</span>
                    <span><i className="booking-admin__legend-blocked" />Manually unavailable</span>
                  </div>
                </div>
                <div className="booking-admin__selected-date">
                  <span className="booking-admin__eyebrow">SELECTED DATE</span>
                  <strong>{availabilityDate ? displayDate(availabilityDate, "Asia/Kolkata") : "Choose a date"}</strong>
                  {(() => {
                    const selectedSlots = availabilitySlots.filter((slot) => slot.date === availabilityDate);
                    const booked = selectedSlots.filter((slot) => !slot.manualBlocked && slot.source !== "manual").length;
                    const manual = selectedSlots.filter((slot) => !slot.manualBlocked && slot.source === "manual").length;
                    const blocked = selectedSlots.filter((slot) => slot.manualBlocked).length;
                    return <span>{availabilityLoading ? "Refreshing saved availability…" : `${booked} website · ${manual} external · ${blocked} blocked`}</span>;
                  })()}
                  {!canEditSelectedDate && <span className="booking-admin__date-hint">Choose a date from tomorrow through the next 365 days.</span>}
                </div>
              </div>
              <div className="booking-admin__availability-controls">
                <label>Time to change<select value={availabilityTime} onChange={(event) => setAvailabilityTime(event.target.value)}><option value="">All times that day</option>{BOOKING_TIME_SLOTS.map((slot) => <option key={slot} value={slot}>{slot} IST</option>)}</select></label>
                <button type="button" className="booking-admin__quiet-button" disabled={availabilityBusy || !canEditSelectedDate} onClick={() => updateAvailability("unblock-date")}>{availabilityBusy ? "Saving…" : "Reopen selected time(s)"}</button>
                <button type="button" className="booking-admin__primary-button" disabled={availabilityBusy || !canEditSelectedDate} onClick={() => updateAvailability("block-date")}>{availabilityBusy ? "Saving…" : "Mark as unavailable"}</button>
              </div>
              <form className="booking-admin__manual-form" onSubmit={recordManualBooking}>
                <div className="booking-admin__manual-intro"><span className="booking-admin__eyebrow">OUTSIDE BOOKING</span><h3>Record external booking</h3><p>Select a date and a specific IST time above. The saved booking will reserve that same slot on the website.</p></div>
                <label>Customer name<input required minLength={2} maxLength={100} value={manualBooking.name} onChange={(event) => setManualBooking({ ...manualBooking, name: event.target.value })} /></label>
                <label>Customer email<input type="email" required maxLength={254} value={manualBooking.email} onChange={(event) => setManualBooking({ ...manualBooking, email: event.target.value })} /></label>
                <label>Phone / WhatsApp<input type="tel" required autoComplete="tel" inputMode="tel" pattern="\+?[0-9\s().-]{7,24}" title="Include country code; 7 to 15 digits." value={manualBooking.phone} onChange={(event) => setManualBooking({ ...manualBooking, phone: event.target.value })} /></label>
                <label>Booking note (optional)<textarea maxLength={2000} value={manualBooking.note} onChange={(event) => setManualBooking({ ...manualBooking, note: event.target.value })} /></label>
                <button className="booking-admin__primary-button" type="submit" disabled={availabilityBusy || !canEditSelectedDate || !availabilityTime || availabilitySlots.some((slot) => slot.date === availabilityDate && slot.timeSlot === availabilityTime)}>{availabilityBusy ? "Saving…" : "Record external booking"}</button>
              </form>
              {availabilityNotice && <p className="booking-admin__notice" role="status">{availabilityNotice}</p>}
              <div className="booking-admin__blocked-list">
                <h3>Unavailable this month</h3>
                {availabilityLoading ? <p>Loading calendar…</p> : availabilitySlots.length === 0 ? <p>No unavailable times this month.</p> : (
                  <ul>{availabilitySlots.map((slot) => <li key={`${slot.date}-${slot.timeSlot}`}><span>{displayDate(slot.date, BOOKING_BASE_TIME_ZONE)} · {slot.timeSlot} IST</span><span className={slot.manualBlocked ? "booking-admin__tag--manual" : slot.source === "manual" ? "booking-admin__tag--external" : "booking-admin__tag--request"}>{slot.manualBlocked ? "Blocked by admin" : slot.source === "manual" ? "External booking" : "Website booking"}</span></li>)}</ul>
                )}
              </div>
            </section>
          </>}
        </div>
      </main>
    </>
  );
}
