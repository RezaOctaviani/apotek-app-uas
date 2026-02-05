import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-60 bg-gray-800 text-white p-4">
        <h2 className="font-bold mb-4">Apotek</h2>

        <ul className="space-y-2">
          <li>
            <Link href="/dashboard">Dashboard</Link>
          </li>
          <li>
            <Link href="/dashboard/medicines">Obat</Link>
          </li>
          <li>
            <Link href="/dashboard/suppliers">Supplier</Link>
          </li>
          <li>
            <Link href="/dashboard/purchases">Pembelian</Link>
          </li>
          <li>
            <Link href="/dashboard/sales">Penjualan</Link>
          </li>
        </ul>
      </aside>

      <main className="flex-1 p-6 bg-gray-100">
        {children}
      </main>
    </div>
  );
}
