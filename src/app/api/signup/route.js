// Save as src/app/api/signup/route.js
import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import {
  SESSION_COOKIE,
  createSessionToken,
  hashPassword,
  normalize,
  publicUser,
  readUsers,
  sessionCookieOptions,
  writeUsers,
} from "@/lib/users";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const identifier = normalize(body.identifier);
  const password = String(body.password || "");

  if (!name || !identifier || !password) {
    return NextResponse.json({ error: "Please fill in all fields" }, { status: 400 });
  }
  if (password.length < 6) {
    return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
  }

  const users = await readUsers();
  if (users.some((u) => u.identifier === identifier)) {
    return NextResponse.json(
      { error: "This email or phone number already has an account" },
      { status: 409 }
    );
  }

  const user = {
    id: randomUUID(),
    name,
    identifier,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  await writeUsers(users);

  // signed up = logged in on this browser
  const res = NextResponse.json({ user: publicUser(user) }, { status: 201 });
  res.cookies.set(SESSION_COOKIE, createSessionToken(user.id), sessionCookieOptions);
  return res;
}