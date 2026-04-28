import { NextResponse } from "next/server";

import { users } from "@/data/users";
import { signJwt, verifyJwt } from "@/lib/auth";

export async function PUT(request: Request) {
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.replace("Bearer ", "");

  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const payload = verifyJwt(token);
  if (!payload) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { name?: string; password?: string };
  const user = users.find((entry) => entry.id === payload.sub);

  if (!user) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  if (body.name) {
    user.name = body.name;
  }

  if (body.password) {
    user.password = body.password;
  }

  const token = signJwt({ sub: user.id, name: user.name, email: user.email });

  return NextResponse.json({
    user: { id: user.id, name: user.name, email: user.email },
    token,
  });
}
