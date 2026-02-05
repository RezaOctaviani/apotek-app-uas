import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// =======================
// GET — Ambil supplier
// =======================
export async function GET() {
  const [rows] = await db.query("SELECT * FROM suppliers");
  return NextResponse.json(rows);
}

// =======================
// POST — Tambah supplier
// =======================
export async function POST(req: Request) {
  try {
    const { name, phone, address } = await req.json();

    await db.query(
      "INSERT INTO suppliers (name, phone, address) VALUES (?, ?, ?)",
      [name, phone, address]
    );

    return NextResponse.json({ message: "Supplier berhasil ditambahkan" });
  } catch (error) {
    return NextResponse.json(
      { message: "Gagal menambah supplier" },
      { status: 500 }
    );
  }
}

// =======================
// PUT — Edit supplier
// =======================
export async function PUT(req: Request) {
  try {
    const { id, name, phone, address } = await req.json();

    await db.query(
      "UPDATE suppliers SET name=?, phone=?, address=? WHERE id=?",
      [name, phone, address, id]
    );

    return NextResponse.json({ message: "Supplier berhasil diupdate" });
  } catch (error) {
    return NextResponse.json(
      { message: "Gagal update supplier" },
      { status: 500 }
    );
  }
}

// =======================
// DELETE — Hapus supplier
// =======================
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();

    await db.query("DELETE FROM suppliers WHERE id=?", [id]);

    return NextResponse.json({ message: "Supplier berhasil dihapus" });
  } catch (error) {
    return NextResponse.json(
      { message: "Gagal menghapus supplier" },
      { status: 500 }
    );
  }
}
