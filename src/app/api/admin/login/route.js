import { NextResponse } from "next/server";

export async function POST(req) {
  const { email, password } = await req.json();

  if (email === "admin@gmail.com" && password === "admin123") {
    const res = NextResponse.json({ success: true });

    res.cookies.set("admin", "true", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    });

    return res;
  }

  return NextResponse.json(
    { success: false },
    { status: 401 }
  );
}
