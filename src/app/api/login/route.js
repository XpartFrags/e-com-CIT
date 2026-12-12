// Save as src/app/api/login/route.js
import { NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  createSessionToken,
  normalize,
  publicUser,
  readUsers,
  sessionCookieOptions,
  verifyPassword,
} from "@/lib/users";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const identifier = normalize(body.identifier);
  const password = String(body.password || "");

  const users = await readUsers();
  const user = users.find((u) => u.identifier === identifier);

  // same message for "no such user" and "wrong password"
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return NextResponse.json({ error: "Wrong email / phone or password" }, { status: 401 });
  }

  const res = NextResponse.json({ user: publicUser(user) });
  res.cookies.set(SESSION_COOKIE, createSessionToken(user.id), sessionCookieOptions);
  return res;
}