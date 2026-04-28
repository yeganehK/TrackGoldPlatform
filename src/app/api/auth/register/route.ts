import { NextResponse } from "next/server";

import { users } from "@/data/users";
import { signJwt } from "@/lib/auth";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    email?: string;
    password?: string;
  };

  if (!body.name || !body.email || !body.password) {
    return NextResponse.json({ message: "اطلاعات ناقص است." }, { status: 400 });
  }

  const existing = users.find((user) => user.email === body.email);
  if (existing) {
    return NextResponse.json({ message: "کاربر قبلا ثبت نام کرده است." }, { status: 409 });
  }

  const user = {
    id: `${Date.now()}`,
    name: body.name,
    email: body.email,
    password: body.password,
  };

  users.push(user);

  const token = signJwt({ sub: user.id, name: user.name, email: user.email });

  return NextResponse.json({
    token,
    user: { id: user.id, name: user.name, email: user.email },
  });
}
