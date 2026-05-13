import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Orders, formatKES, subscribe } from "@/lib/store";

export const Route = createFileRoute("/orders")({
  head: () => ({ meta: [{ title: "My Orders — Smart Agriculture System" }] }),
  component: OrdersPage,
});

function OrdersPage() {
  const [orders, setOrders] = useState(Orders.list());
  useEffect(() => subscribe(() => setOrders(Orders.list())), []);

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">My orders</h1>
      {orders.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground mb-4">You have no orders yet.</p>
          <Link to="/products" className="bg-primary text-primary-foreground px-6 py-2 rounded-md">Shop products</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="border rounded-lg p-5">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <div className="font-semibold">{o.id}</div>
                  <div className="text-xs text-muted-foreground">{new Date(o.createdAt).toLocaleString()}</div>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full ${o.status === "DELIVERED" ? "bg-primary/10 text-primary" : o.status === "CONFIRMED" ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"}`}>{o.status}</span>
              </div>
              <div className="text-sm text-muted-foreground mb-2">{o.customerName} · {o.phone} · {o.address}</div>
              <div className="space-y-1 text-sm">
                {o.items.map((i) => (
                  <div key={i.product.id} className="flex justify-between">
                    <span>{i.product.name} × {i.qty}</span>
                    <span>{formatKES(i.product.price * i.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t mt-3 pt-3 flex justify-between font-bold"><span>Total</span><span className="text-primary">{formatKES(o.total)}</span></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
