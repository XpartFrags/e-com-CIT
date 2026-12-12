// Server-only helpers: JSON file storage, password hashing and the login cookie.
// Save as src/lib/users.js
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

// Every signed-up user is saved in this file (created automatically): <project>/data/users.json
const DATA_FILE = path.join(process.cwd(), "data", "users.json");

export const SESSION_COOKIE = "session";
const SESSION_DAYS = 30; // the browser stays logged in this long
const SECRET = process.env.SESSION_SECRET || "dev-only-secret-change-me";

export async function readUsers() {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, "utf8"));
  } catch {
    return [];
  }
}

export async function writeUsers(users) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2));
}

// "Rimel@Gmail.com " and "rimel@gmail.com" are the same account
export const normalize = (value) => String(value || "").trim().toLowerCase();

// Passwords are never saved as plain text, only as a salted hash
export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  const [salt, hash] = String(stored).split(":");
  if (!salt || !hash) return false;
  const test = crypto.scryptSync(password, salt, 64);
  const real = Buffer.from(hash, "hex");
  return test.length === real.length && crypto.timingSafeEqual(test, real);
}

const sign = (data) => crypto.createHmac("sha256", SECRET).update(data).digest("base64url");

// The cookie holds the user id + expiry, signed so nobody can fake it
export function createSessionToken(userId) {
  const payload = Buffer.from(
    JSON.stringify({ id: userId, exp: Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000 })
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readSessionToken(token) {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const a = Buffer.from(signature);
  const b = Buffer.from(sign(payload));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    return data.exp > Date.now() ? data.id : null;
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  httpOnly: true, // JavaScript in the page cannot read it
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_DAYS * 24 * 60 * 60,
};

// What is safe to send to the browser (no password)
export const publicUser = (u) => ({
  id: u.id,
  name: u.name,
  identifier: u.identifier,
  // email: the one saved in Settings, or the sign-up email if they signed up with one
  email: u.email ?? (String(u.identifier).includes("@") ? u.identifier : ""),
  address: u.address ?? "",
});