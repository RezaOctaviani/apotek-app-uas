"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateSupplierPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  // Tangkap perubahan input
  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Submit form
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await fetch("/api/suppliers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    alert("Supplier berhasil ditambahkan");
    router.push("/dashboard/suppliers");
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Tambah Supplier</h1>

      <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
        <input
          type="text"
          name="name"
          placeholder="Nama Supplier"
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="No HP"
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />

        <textarea
          name="address"
          placeholder="Alamat"
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Simpan
        </button>
      </form>
    </div>
  );
}
