import { getAdminAuth } from "@/lib/firebase-admin";

export async function requireBookingAdmin(req) {
  const token = req.headers.authorization?.match(/^Bearer (.+)$/i)?.[1];
  if (!token) {
    const error = new Error("Sign in with an authorized admin account.");
    error.status = 401;
    throw error;
  }

  const allowedUids = (process.env.ADMIN_FIREBASE_UIDS || "")
    .split(",")
    .map((uid) => uid.trim())
    .filter(Boolean);
  if (!allowedUids.length) {
    const error = new Error("The booking admin allowlist is not configured.");
    error.status = 503;
    throw error;
  }

  let decoded;
  try {
    decoded = await getAdminAuth().verifyIdToken(token, true);
  } catch {
    const error = new Error("Your admin session has expired. Sign in again.");
    error.status = 401;
    throw error;
  }

  if (!allowedUids.includes(decoded.uid)) {
    const error = new Error("This Firebase account is not authorized for booking administration.");
    error.status = 403;
    throw error;
  }

  return decoded;
}
