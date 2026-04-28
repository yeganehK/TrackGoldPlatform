import { NextResponse } from "next/server";

import { users } from "@/data/users";
import { signJwt } from "@/lib/auth";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    email?: string;
    password?: string;
  };

  if (!body.email || !body.password) {
    return NextResponse.json({ message: "اطلاعات ناقص است." }, { status: 400 });
  }

  const user = users.find((entry) => entry.email === body.email && entry.password === body.password);

  if (!user) {
    return NextResponse.json({ message: "ایمیل یا رمز عبور اشتباه است." }, { status: 401 });
  }

  const token = signJwt({ sub: user.id, name: user.name, email: user.email });

  return NextResponse.json({
    token,
    user: { id: user.id, name: user.name, email: user.email },
  });
}
