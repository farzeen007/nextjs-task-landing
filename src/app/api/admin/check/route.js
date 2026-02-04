import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  const admin = cookieStore.get("admin");

  if (admin?.value === "true") {
    return NextResponse.json({ isAdmin: true }, { status: 200 });
  }

  return NextResponse.json({ isAdmin: false }, { status: 401 });
}
