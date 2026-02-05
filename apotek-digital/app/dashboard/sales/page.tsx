"use client";

import { useEffect, useState } from "react";

export default function SalesPage() {
  const [medicines, setMedicines] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<any[]>([]);
  const [pay, setPay] = useState<number | "">("");

  // =======================
  // Ambil data obat
  // =======================
  useEffect(() => {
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
                subtotal: (c.qty + 1) * Number(c.price),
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
          price: Number(item.price),
          qty: 1,
          subtotal: Number(item.price),
        },
      ]);
    }

    setSearch("");
  };

  // =======================
  // Ubah qty
  // =======================
  const changeQty = (id: number, qty: number) => {
    const newQty = qty < 1 ? 1 : qty;

    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              qty: newQty,
              subtotal: newQty * Number(item.price),
            }
          : item
      )
    );
  };

  // =======================
  // Hitung total & kembali
  // =======================
  const total = cart.reduce(
    (sum, item) => sum + Number(item.subtotal),
    0
  );

  const numericPay = Number(pay) || 0;
  const change = numericPay - total;

  // =======================
  // SIMPAN TRANSAKSI
  // =======================
  const saveTransaction = async () => {
    if (cart.length === 0) return;

    const res = await fetch("/api/sales", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cart, total, pay: numericPay }),
    });

    if (res.ok) {
      alert("Transaksi berhasil disimpan");
      setCart([]);
      setPay("");
    } else {
      const err = await res.json().catch(() => ({ message: 'Gagal menyimpan transaksi' }));
      alert(err.message || 'Gagal menyimpan transaksi');
    }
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
      <h1 className="text-xl font-bold mb-4">Transaksi Penjualan</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Ketik kode / nama obat"
        className="border p-2 w-full mb-2"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* HASIL SEARCH */}
      {searchResult.length > 0 && (
        <div className="border mb-4 rounded">
          {searchResult.map((item) => (
            <div
              key={item.id}
              onClick={() => addToCart(item)}
              className="p-2 hover:bg-green-100 cursor-pointer flex justify-between"
            >
              <span>{item.name}</span>
              <span>
                Rp {Number(item.price).toLocaleString("id-ID")}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        {/* DAFTAR PEMBELIAN */}
        <div className="col-span-2 border p-4 rounded">
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">No</th>
                <th className="border p-2">Nama</th>
                <th className="border p-2">Harga</th>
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
                      value={item.qty}
                      className="border p-1 w-16 text-center"
                      onChange={(e) =>
                        changeQty(item.id, Number(e.target.value))
                      }
                    />
                  </td>
                  <td className="border p-2">
                    Rp {item.subtotal.toLocaleString("id-ID")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* RINGKASAN */}
        <div className="border p-4 rounded">
          <div className="flex justify-between mb-2">
            <span>Total</span>
            <strong>
              Rp {total.toLocaleString("id-ID")}
            </strong>
          </div>

          <div className="flex justify-between mb-2 items-center">
            <span>Bayar</span>
            <input
              type="number"
              className="border p-1 w-32 text-right"
              value={pay}
              placeholder="0"
              onChange={(e) =>
                setPay(e.target.value === "" ? "" : Number(e.target.value))
              }
            />
          </div>

          <div className="flex justify-between mb-4">
            <span>Kembali</span>
            <strong className="text-green-700">
              Rp{" "}
              {change > 0
                ? change.toLocaleString("id-ID")
                : "0"}
            </strong>
          </div>

          <button
            onClick={saveTransaction}
            disabled={numericPay < total || cart.length === 0}
            className={`w-full py-2 rounded text-white ${
              numericPay < total || cart.length === 0
                ? "bg-gray-400"
                : "bg-green-700"
            }`}
          >
            SIMPAN TRANSAKSI
          </button>
        </div>
      </div>
    </div>
  );
}
