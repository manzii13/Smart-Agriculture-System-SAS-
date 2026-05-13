import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Cart, Products, Orders, formatKES } from "@/lib/store";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Smart Agriculture System" }] }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "", payment: "M-Pesa" });
  const items = Cart.getAll();
  const lines = items.map((i) => ({ product: Products.byId(i.productId)!, qty: i.qty })).filter((l) => l.product);
  const total = lines.reduce((s, l) => s + l.product.price * l.qty, 0) + (lines.length ? 500 : 0);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) return toast.error("Please fill all fields");
    if (lines.length === 0) return toast.error("Cart is empty");
    const order = Orders.create({
      items: lines,
      total,
      customerName: form.name,
      phone: form.phone,
      address: form.address,
    });
    Cart.clear();
    toast.success(`Order ${order.id} placed!`);
    navigate({ to: "/orders" });
  };

  return (
    <div className="container mx-auto px-4 py-10 grid md:grid-cols-2 gap-10">
      <form onSubmit={submit} className="space-y-4">
        <h1 className="text-3xl font-bold mb-2">Checkout</h1>
        <div>
          <label className="text-sm font-medium">Full name</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border rounded-md px-3 py-2 mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium">Phone (M-Pesa)</label>
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border rounded-md px-3 py-2 mt-1" placeholder="07XXXXXXXX" />
        </div>
        <div>
          <label className="text-sm font-medium">Delivery address</label>
          <textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full border rounded-md px-3 py-2 mt-1" rows={3} />
        </div>
        <div>
          <label className="text-sm font-medium">Payment method</label>
          <select value={form.payment} onChange={(e) => setForm({ ...form, payment: e.target.value })} className="w-full border rounded-md px-3 py-2 mt-1 bg-background">
            <option>M-Pesa</option>
            <option>Cash on Delivery</option>
            <option>Bank Transfer</option>
          </select>
        </div>
        <button className="w-full bg-primary text-primary-foreground py-3 rounded-md font-semibold hover:opacity-90">
          Place order — {formatKES(total)}
        </button>
      </form>
      <div className="border rounded-lg p-5 h-fit">
        <h2 className="font-semibold mb-3">Order summary</h2>
        {lines.map((l) => (
          <div key={l.product.id} className="flex justify-between text-sm py-1">
            <span>{l.product.name} × {l.qty}</span>
            <span>{formatKES(l.product.price * l.qty)}</span>
          </div>
        ))}
        <div className="border-t mt-3 pt-3 flex justify-between font-bold"><span>Total</span><span className="text-primary">{formatKES(total)}</span></div>
      </div>
    </div>
  );
}
