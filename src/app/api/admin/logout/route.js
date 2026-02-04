import { NextResponse } from "next/server";

export async function POST(req) {
  return NextResponse.json(
    { success: true, message: "Logged out successfully" },
    {
      status: 200,
      headers: {
        "Set-Cookie": `admin=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`,
      },
    },
  );
}
