"use client";

import { useEffect, useState } from "react";

export default function PurchasePage() {
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [medicines, setMedicines] = useState<any[]>([]);
  const [supplierId, setSupplierId] = useState("");
  const [invoice, setInvoice] = useState("PB-0001");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<any[]>([]);

  // =======================
  // Ambil supplier & obat
  // =======================
  useEffect(() => {
    fetch("/api/suppliers")
      .then((res) => res.json())
      .then((data) => setSuppliers(data));

    fetch("/api/medicines")
      .then((res) => res.json())
      .then((data) => setMedicines(data));
  }, []);

  // =======================
  // Tambah ke cart
  // =======================
  const addToCart = (item: any) => {
    const exist = cart.find((c) => c.id === item.id);

    if (exist) {
      setCart(
        cart.map((c) =>
          c.id === item.id
            ? {
                ...c,
                qty: c.qty + 1,
                subtotal: (c.qty + 1) * c.price,
              }
            : c
        )
      );
    } else {
      setCart([
        ...cart,
        {
          id: item.id,
          name: item.name,
          price: Number(item.buy_price ?? item.price),
          qty: 1,
          subtotal: Number(item.buy_price ?? item.price),
        },
      ]);
    }

    setSearch("");
  };

  // =======================
  // Ubah qty
  // =======================
  const changeQty = (id: number, qty: number) => {
    const q = qty < 1 ? 1 : qty;

    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              qty: q,
              subtotal: q * item.price,
            }
          : item
      )
    );
  };

  // =======================
  // Total pembelian
  // =======================
  const total = cart.reduce(
    (sum, item) => sum + item.subtotal,
    0
  );

  // =======================
  // SIMPAN PEMBELIAN (LANGKAH 2)
  // =======================
  const savePurchase = async () => {
    if (!supplierId) {
      alert("Supplier wajib dipilih");
      return;
    }

    if (cart.length === 0) {
      alert("Daftar pembelian masih kosong");
      return;
    }

    const res = await fetch("/api/purchases", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        supplier_id: supplierId,
        items: cart,
        total: total,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Gagal menyimpan pembelian");
      return;
    }

    alert("Pembelian berhasil disimpan");

    // Reset form
    setCart([]);
    setSupplierId("");
    setSearch("");
  };

  // =======================
  // Filter pencarian
  // =======================
  const searchResult =
    search.length > 0
      ? medicines.filter(
          (m) =>
            m.name.toLowerCase().includes(search.toLowerCase()) ||
            m.code.toLowerCase().includes(search.toLowerCase())
        )
      : [];

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">
        Transaksi Pembelian
      </h1>

      {/* HEADER */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <select
          className="border p-2"
          value={supplierId}
          onChange={(e) => setSupplierId(e.target.value)}
        >
          <option value="">Pilih Supplier</option>
          {suppliers.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          className="border p-2"
          defaultValue={new Date()
            .toISOString()
            .split("T")[0]}
        />

        <input
          type="text"
          className="border p-2"
          value={invoice}
          onChange={(e) => setInvoice(e.target.value)}
        />
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Ketik kode / nama obat lalu ENTER"
        className="border p-2 w-full mb-2"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* HASIL SEARCH */}
      {searchResult.length > 0 && (
        <div className="border rounded mb-4">
          {searchResult.map((item) => (
            <div
              key={item.id}
              onClick={() => addToCart(item)}
              className="p-2 hover:bg-green-100 cursor-pointer flex justify-between"
            >
              <span>{item.name}</span>
              <span>
                Rp{" "}
                {Number(
                  item.buy_price ?? item.price
                ).toLocaleString("id-ID")}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        {/* DAFTAR PEMBELIAN */}
        <div className="col-span-2 border p-4 rounded">
          <h2 className="font-bold mb-2">
            Daftar Pembelian
          </h2>

          <table className="w-full border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">No</th>
                <th className="border p-2">Nama Obat</th>
                <th className="border p-2">Harga Beli</th>
                <th className="border p-2">Qty</th>
                <th className="border p-2">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {cart.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center p-4">
                    Belum ada obat
                  </td>
                </tr>
              )}

              {cart.map((item, i) => (
                <tr key={item.id}>
                  <td className="border p-2">{i + 1}</td>
                  <td className="border p-2">{item.name}</td>
                  <td className="border p-2">
                    Rp {item.price.toLocaleString("id-ID")}
                  </td>
                  <td className="border p-2">
                    <input
                      type="number"
                      min={1}
                      className="border w-16 text-center"
                      value={item.qty}
                      onChange={(e) =>
                        changeQty(
                          item.id,
                          Number(e.target.value)
                        )
                      }
                    />
                  </td>
                  <td className="border p-2">
                    Rp{" "}
                    {item.subtotal.toLocaleString("id-ID")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* TOTAL */}
        <div className="border p-4 rounded">
          <h2 className="font-bold mb-4">
            Total Pembelian
          </h2>

          <div className="flex justify-between mb-4">
            <span>Total</span>
            <strong>
              Rp {total.toLocaleString("id-ID")}
            </strong>
          </div>

          <button
            onClick={savePurchase}
            className="bg-green-700 text-white w-full py-2 rounded"
          >
            SIMPAN PEMBELIAN
          </button>
        </div>
      </div>
    </div>
  );
}
