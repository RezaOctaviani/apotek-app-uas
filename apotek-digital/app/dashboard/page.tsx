"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  if (!data) {
    return <p>Loading...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-4">
        {/* TOTAL OBAT */}
        <div className="bg-blue-100 p-4 rounded">
          <p className="text-sm">Total Obat</p>
          <h2 className="text-2xl font-bold">
            {data.totalObat}
          </h2>
        </div>

        {/* TRANSAKSI HARI INI */}
        <div className="bg-green-100 p-4 rounded">
          <p className="text-sm">
            Transaksi Hari Ini
          </p>
          <h2 className="text-2xl font-bold">
            {data.todaySales}
          </h2>
        </div>

        {/* OBAT HAMPIR HABIS */}
        <div className="bg-yellow-100 p-4 rounded">
          <p className="text-sm">
            Obat Hampir Habis
          </p>
          <h2 className="text-2xl font-bold">
            {data.lowStock}
          </h2>
        </div>

        {/* OBAT MENDEKATI EXPIRED */}
        <div className="bg-red-100 p-4 rounded">
          <p className="text-sm">
            Mendekati Expired
          </p>
          <h2 className="text-2xl font-bold">
            {data.nearExpired}
          </h2>
        </div>
      </div>
    </div>
  );
}
