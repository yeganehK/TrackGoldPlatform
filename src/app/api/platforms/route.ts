import { NextResponse } from "next/server";

import { platforms } from "@/data/platforms";

export function GET() {
  return NextResponse.json({ data: platforms });
}
