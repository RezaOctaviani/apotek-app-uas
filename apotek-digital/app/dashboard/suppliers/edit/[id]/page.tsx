"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditSupplierPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  // =======================
  // Ambil data supplier lama
  // =======================
  useEffect(() => {
    fetch("/api/suppliers")
      .then((res) => res.json())
      .then((data) => {
        const supplier = data.find((item: any) => item.id == id);
        if (supplier) {
          setForm(supplier);
        }
      });
  }, [id]);

  // Tangkap perubahan input
  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Submit update
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await fetch("/api/suppliers", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...form, id }),
    });

    alert("Supplier berhasil diupdate");
    router.push("/dashboard/suppliers");
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Edit Supplier</h1>

      <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="text"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Update
        </button>
      </form>
    </div>
  );
}
