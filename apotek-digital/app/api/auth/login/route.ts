import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { compare } from "bcryptjs";
import { cookies } from "next/headers"; // ✅ DITAMBAHKAN

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // 1️⃣ Cari user
    const [rows]: any = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { message: "Email tidak ditemukan" },
        { status: 401 }
      );
    }

    const user = rows[0];

    // 2️⃣ Cek password (hash)
    const isMatch = await compare(password, user.password);

    if (!isMatch) {
      return NextResponse.json(
        { message: "Password salah" },
        { status: 401 }
      );
    }

    // 3️⃣ ✅ (cookie akan diset pada response di bawah)

    // 4️⃣ Login berhasil — set cookie pada response
    const response = NextResponse.json({
      message: "Login berhasil",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });

    // set cookie pada objek response
    response.cookies.set('isLogin', 'true', { path: '/' });
    return response;
  } catch (err: any) {
    console.error('Login error:', err);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
