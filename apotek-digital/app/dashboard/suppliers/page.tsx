"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/suppliers")
      .then((res) => res.json())
      .then((data) => setSuppliers(data));
  }, []);

  // =======================
  // ✅ LANGKAH 3 — DELETE SUPPLIER
  // =======================
  const handleDelete = async (id: number) => {
    const confirmDelete = confirm("Yakin ingin menghapus supplier ini?");
    if (!confirmDelete) return;

    await fetch("/api/suppliers", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    alert("Supplier berhasil dihapus");

    // Update tabel tanpa reload
    setSuppliers(suppliers.filter((item) => item.id !== id));
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Data Supplier</h1>

        <Link
          href="/dashboard/suppliers/create"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Tambah Supplier
        </Link>
      </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Nama</th>
            <th className="border p-2">No HP</th>
            <th className="border p-2">Alamat</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map((item) => (
            <tr key={item.id}>
              <td className="border p-2">{item.name}</td>
              <td className="border p-2">{item.phone}</td>
              <td className="border p-2">{item.address}</td>
              <td className="border p-2 space-x-2">
                {/* EDIT */}
                <Link
                  href={`/dashboard/suppliers/edit/${item.id}`}
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </Link>

                {/* ✅ HAPUS (SUDAH DIGANTI & AKTIF) */}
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
