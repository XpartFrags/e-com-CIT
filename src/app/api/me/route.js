// Save as src/app/api/me/route.js
// GET   = who is logged in on this browser (from the cookie)
// PATCH = save the Settings form (name, email, address, password)
import { NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  hashPassword,
  publicUser,
  readSessionToken,
  readUsers,
  verifyPassword,
  writeUsers,
} from "@/lib/users";

export async function GET(request) {
  const userId = readSessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  if (!userId) return NextResponse.json({ user: null }, { status: 401 });

  const users = await readUsers();
  const user = users.find((u) => u.id === userId);
  if (!user) return NextResponse.json({ user: null }, { status: 401 });

  return NextResponse.json({ user: publicUser(user) });
}

export async function PATCH(request) {
  const userId = readSessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  if (!userId) return NextResponse.json({ error: "Please log in first" }, { status: 401 });

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const users = await readUsers();
  const index = users.findIndex((u) => u.id === userId);
  if (index === -1) return NextResponse.json({ error: "Please log in first" }, { status: 401 });
  const user = users[index];

  const firstName = String(body.firstName || "").trim();
  const lastName = String(body.lastName || "").trim();
  if (!firstName) return NextResponse.json({ error: "First name is required" }, { status: 400 });

  const email = String(body.email || "").trim().toLowerCase();
  if (email && !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email" }, { status: 400 });
  }

  const address = String(body.address || "").trim();

  // password is only changed if the user typed something in the password boxes
  const currentPassword = String(body.currentPassword || "");
  const newPassword = String(body.newPassword || "");
  const confirmPassword = String(body.confirmPassword || "");
  let passwordHash = user.passwordHash;

  if (currentPassword || newPassword || confirmPassword) {
    if (!verifyPassword(currentPassword, user.passwordHash)) {
      return NextResponse.json({ error: "Current password is wrong" }, { status: 400 });
    }
    if (newPassword.length < 6) {
      return NextResponse.json({ error: "New password must be at least 6 characters" }, { status: 400 });
    }
    if (newPassword !== confirmPassword) {
      return NextResponse.json({ error: "New passwords do not match" }, { status: 400 });
    }
    passwordHash = hashPassword(newPassword);
  }

  users[index] = { ...user, name: `${firstName} ${lastName}`.trim(), email, address, passwordHash };
  await writeUsers(users);

  return NextResponse.json({ user: publicUser(users[index]) });
}