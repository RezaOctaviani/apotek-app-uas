"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditMedicinePage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [form, setForm] = useState({
    code: "",
    name: "",
    category: "",
    price: "",
    stock: "",
    expired_date: "",
  });

  // 🔹 Ambil data lama
  useEffect(() => {
    fetch("/api/medicines")
      .then((res) => res.json())
      .then((data) => {
        const medicine = data.find((item: any) => item.id == id);
        if (medicine) {
          setForm(medicine);
        }
      });
  }, [id]);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/medicines", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, id }),
    });

    if (res.ok) {
      alert("Obat berhasil diupdate");
      router.push("/dashboard/medicines");
    } else {
      const err = await res.json().catch(() => ({ message: "Terjadi kesalahan" }));
      alert("Gagal mengupdate obat: " + (err.message || res.statusText));
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Edit Obat</h1>

      <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
        <input name="code" value={form.code} onChange={handleChange} className="border p-2 w-full" />
        <input name="name" value={form.name} onChange={handleChange} className="border p-2 w-full" />
        <input name="category" value={form.category} onChange={handleChange} className="border p-2 w-full" />
        <input name="price" type="number" value={form.price} onChange={handleChange} className="border p-2 w-full" />
        <input name="stock" type="number" value={form.stock} onChange={handleChange} className="border p-2 w-full" />
        <input name="expired_date" type="date" value={form.expired_date?.slice(0, 10)} onChange={handleChange} className="border p-2 w-full" />

        <button className="bg-blue-600 text-white px-4 py-2">
          Update
        </button>
      </form>
    </div>
  );
}
