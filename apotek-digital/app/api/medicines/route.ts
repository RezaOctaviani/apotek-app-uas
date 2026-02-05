import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// ✅ AMBIL DATA (READ)
export async function GET() {
  const [rows] = await db.query("SELECT * FROM medicines");
  return NextResponse.json(rows);
}

// ✅ TAMBAH DATA (CREATE)
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { code, name, category, price, stock, expired_date } = body;

    await db.query(
      `INSERT INTO medicines (code, name, category, price, stock, expired_date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [code, name, category, price, stock, expired_date]
    );

    return NextResponse.json({ message: "Obat berhasil ditambahkan" });
  } catch (error) {
    console.error("POST error:", error);
    return NextResponse.json(
      { message: "Gagal menambah obat" },
      { status: 500 }
    );
  }
}

// ✅ UPDATE DATA (PUT)
export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { id, code, name, category, price, stock, expired_date } = body;

    if (!id) {
      return NextResponse.json({ message: "ID obat diperlukan" }, { status: 400 });
    }

    await db.query(
      `UPDATE medicines SET code = ?, name = ?, category = ?, price = ?, stock = ?, expired_date = ? WHERE id = ?`,
      [code, name, category, price, stock, expired_date, id]
    );

    return NextResponse.json({ message: "Obat berhasil diupdate" });
  } catch (error) {
    console.error("PUT error:", error);
    return NextResponse.json({ message: "Gagal mengupdate obat" }, { status: 500 });
  }
}

// ✅ HAPUS DATA (DELETE)
export async function DELETE(req: Request) {
  try {
    const body = await req.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json(
        { message: "ID obat diperlukan" },
        { status: 400 }
      );
    }

    await db.query("DELETE FROM medicines WHERE id = ?", [id]);

    return NextResponse.json({ message: "Obat berhasil dihapus" });
  } catch (error) {
    console.error("DELETE error:", error);
    return NextResponse.json(
      { message: "Gagal menghapus obat" },
      { status: 500 }
    );
  }
}
