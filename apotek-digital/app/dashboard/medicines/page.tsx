"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function MedicinesPage() {
  const [medicines, setMedicines] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/medicines")
      .then((res) => res.json())
      .then((data) => setMedicines(data));
  }, []);

  // =======================
  // ✅ LANGKAH 1 — FUNGSI DELETE (BARU)
  // =======================
  const handleDelete = async (id: number) => {
    const confirmDelete = confirm("Yakin ingin menghapus obat ini?");
    if (!confirmDelete) return;

    await fetch("/api/medicines", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    alert("Obat berhasil dihapus");

    // Update tabel tanpa reload
    setMedicines(medicines.filter((item) => item.id !== id));
  };

  return (
    <div>
      {/* Judul + Tombol Tambah */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Data Obat</h1>

        <Link
          href="/dashboard/medicines/create"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Tambah Obat
        </Link>
      </div>

      {/* Tabel Data */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Kode</th>
            <th className="border p-2">Nama</th>
            <th className="border p-2">Kategori</th>
            <th className="border p-2">Harga</th>
            <th className="border p-2">Stok</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {medicines.map((item) => (
            <tr key={item.id}>
              <td className="border p-2">{item.code}</td>
              <td className="border p-2">{item.name}</td>
              <td className="border p-2">{item.category}</td>
              <td className="border p-2">{item.price}</td>
              <td className="border p-2">{item.stock}</td>

              {/* AKSI */}
              <td className="border p-2 space-x-2">
                {/* EDIT */}
                <Link
                  href={`/dashboard/medicines/edit/${item.id}`}
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </Link>

                {/* ✅ HAPUS (SUDAH TERHUBUNG) */}
                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
