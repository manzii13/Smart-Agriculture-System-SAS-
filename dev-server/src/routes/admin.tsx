import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Orders, Products, Auth, formatKES, subscribe } from "@/lib/store";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Dashboard — Smart Agriculture System" }] }),
  component: AdminPage,
});

function AdminPage() {
  const [orders, setOrders] = useState(Orders.list());
  const [user, setUser] = useState(Auth.current());
  useEffect(() => subscribe(() => { setOrders(Orders.list()); setUser(Auth.current()); }), []);

  if (!user || user.role !== "ADMIN") {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="mb-4">Admin access required.</p>
        <Link to="/login" className="bg-primary text-primary-foreground px-5 py-2 rounded-md">Login as admin</Link>
      </div>
    );
  }

  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const products = Products.list();

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Stat label="Total orders" value={orders.length.toString()} />
        <Stat label="Revenue" value={formatKES(revenue)} />
        <Stat label="Products listed" value={products.length.toString()} />
      </div>

      <h2 className="text-xl font-semibold mb-3">Manage orders</h2>
      <div className="border rounded-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr><th className="p-3">Order</th><th className="p-3">Customer</th><th className="p-3">Total</th><th className="p-3">Status</th><th className="p-3">Update</th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t">
                <td className="p-3 font-mono text-xs">{o.id}</td>
                <td className="p-3">{o.customerName}<div className="text-xs text-muted-foreground">{o.phone}</div></td>
                <td className="p-3">{formatKES(o.total)}</td>
                <td className="p-3">{o.status}</td>
                <td className="p-3">
                  <select value={o.status} onChange={(e) => Orders.setStatus(o.id, e.target.value as "PENDING" | "CONFIRMED" | "DELIVERED")} className="border rounded px-2 py-1 bg-background">
                    <option>PENDING</option><option>CONFIRMED</option><option>DELIVERED</option>
                  </select>
                </td>
              </tr>
            ))}
            {orders.length === 0 && <tr><td colSpan={5} className="p-6 text-center text-muted-foreground">No orders yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border rounded-lg p-5">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-2xl font-bold mt-1 text-primary">{value}</div>
    </div>
  );
}
