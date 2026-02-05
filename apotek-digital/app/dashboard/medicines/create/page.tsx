"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateMedicinePage() {
  const router = useRouter();

  const [form, setForm] = useState({
    code: "",
    name: "",
    category: "",
    price: "",
    stock: "",
    expired_date: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await fetch("/api/medicines", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    alert("Obat berhasil ditambahkan");
    router.push("/dashboard/medicines");
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Tambah Obat</h1>

      <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
        <input name="code" placeholder="Kode Obat" onChange={handleChange} className="border p-2 w-full" />
        <input name="name" placeholder="Nama Obat" onChange={handleChange} className="border p-2 w-full" />
        <input name="category" placeholder="Kategori" onChange={handleChange} className="border p-2 w-full" />
        <input name="price" type="number" placeholder="Harga" onChange={handleChange} className="border p-2 w-full" />
        <input name="stock" type="number" placeholder="Stok" onChange={handleChange} className="border p-2 w-full" />
        <input name="expired_date" type="date" onChange={handleChange} className="border p-2 w-full" />

        <button className="bg-blue-600 text-white px-4 py-2">
          Simpan
        </button>
      </form>
    </div>
  );
}
