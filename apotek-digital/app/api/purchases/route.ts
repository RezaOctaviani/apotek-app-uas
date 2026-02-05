import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { supplier_id, items, total } = await req.json();

    // 1️⃣ Validasi dasar
    if (!supplier_id || items.length === 0) {
      return NextResponse.json(
        { message: "Data pembelian tidak lengkap" },
        { status: 400 }
      );
    }

    // 2️⃣ Simpan ke tabel purchases
    const [result]: any = await db.query(
      "INSERT INTO purchases (supplier_id, total) VALUES (?, ?)",
      [supplier_id, total]
    );

    const purchaseId = result.insertId;

    // 3️⃣ Simpan detail + update stok
    for (const item of items) {
      // Simpan detail
      await db.query(
        `INSERT INTO purchase_details
         (purchase_id, medicine_id, quantity, price, subtotal)
         VALUES (?, ?, ?, ?, ?)`,
        [
          purchaseId,
          item.id,
          item.qty,
          item.price,
          item.subtotal,
        ]
      );

      // ⬆️ Tambah stok obat
      await db.query(
        "UPDATE medicines SET stock = stock + ? WHERE id = ?",
        [item.qty, item.id]
      );
    }

    return NextResponse.json({
      message: "Pembelian berhasil disimpan",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Gagal menyimpan pembelian" },
      { status: 500 }
    );
  }
}
