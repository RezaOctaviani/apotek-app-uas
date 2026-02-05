import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    // 1️⃣ Total obat
    const [totalObat]: any = await db.query(
      "SELECT COUNT(*) AS total FROM medicines"
    );

    // 2️⃣ Total transaksi hari ini (penjualan)
    const [todaySales]: any = await db.query(
      `
      SELECT COUNT(*) AS total
      FROM sales
      WHERE DATE(sale_date) = CURDATE()
      `
    );

    // 3️⃣ Obat hampir habis (stok <= 5)
    const [lowStock]: any = await db.query(
      `
      SELECT COUNT(*) AS total
      FROM medicines
      WHERE stock <= 5
      `
    );

    // 4️⃣ Obat mendekati expired (30 hari ke depan)
    const [nearExpired]: any = await db.query(
      `
      SELECT COUNT(*) AS total
      FROM medicines
      WHERE expired_date IS NOT NULL
      AND expired_date <= DATE_ADD(CURDATE(), INTERVAL 30 DAY)
      `
    );

    return NextResponse.json({
      totalObat: totalObat[0].total,
      todaySales: todaySales[0].total,
      lowStock: lowStock[0].total,
      nearExpired: nearExpired[0].total,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Gagal mengambil data dashboard" },
      { status: 500 }
    );
  }
}
