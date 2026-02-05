import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const body = await req.json();
  const cart = body.cart;
  const total = body.total;
  const pay = body.pay;

  // Basic validation
  if (!Array.isArray(cart) || cart.length === 0) {
    return NextResponse.json({ message: "Cart kosong" }, { status: 400 });
  }
  if (typeof total !== "number") {
    return NextResponse.json({ message: "Total tidak valid" }, { status: 400 });
  }
  if (typeof pay !== "number") {
    return NextResponse.json({ message: "Bayar tidak valid" }, { status: 400 });
  }
  if (pay < total) {
    return NextResponse.json({ message: "Jumlah bayar kurang" }, { status: 400 });
  }

  let conn: any = null;
  try {
    conn = await db.getConnection();
    await conn.beginTransaction();

    // 1. Simpan transaksi utama
    const [result]: any = await conn.query(
      "INSERT INTO sales (total) VALUES (?)",
      [total]
    );
    const saleId = result.insertId;

    // 2. Simpan detail transaksi dan kurangi stok
    for (const item of cart) {
      await conn.query(
        `INSERT INTO sales_details
         (sale_id, medicine_id, quantity, price, subtotal)
         VALUES (?, ?, ?, ?, ?)`,
        [saleId, item.id, item.qty, item.price, item.subtotal]
      );

      await conn.query(
        "UPDATE medicines SET stock = stock - ? WHERE id = ?",
        [item.qty, item.id]
      );
    }

    await conn.commit();
    conn.release();

    return NextResponse.json({ message: "Transaksi berhasil disimpan" });
  } catch (error) {
    console.error("sales POST error:", error);
    try {
      if (conn) await conn.rollback();
      if (conn) conn.release();
    } catch (e) {
      console.error("rollback error:", e);
    }
    return NextResponse.json({ message: "Gagal menyimpan transaksi" }, { status: 500 });
  }
}
