import { NextResponse } from "next/server";

import { platformDetails } from "@/data/platform-details";

export function GET(_: Request, { params }: { params: { id: string } }) {
  const platform = platformDetails.find((item) => item.id === params.id);

  if (!platform) {
    return NextResponse.json({ message: "Platform not found" }, { status: 404 });
  }

  return NextResponse.json({ data: platform });
}
