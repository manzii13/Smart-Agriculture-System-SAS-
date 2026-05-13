import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Cart, Products, formatKES, subscribe } from "@/lib/store";
import { Trash2 } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart — Smart Agriculture System" }] }),
  component: CartPage,
});

function CartPage() {
  const [items, setItems] = useState(Cart.getAll());
  useEffect(() => subscribe(() => setItems(Cart.getAll())), []);
  const lines = items
    .map((i) => ({ product: Products.byId(i.productId)!, qty: i.qty }))
    .filter((l) => l.product);
  const total = lines.reduce((s, l) => s + l.product.price * l.qty, 0);

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Your cart</h1>
      {lines.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground mb-4">Your cart is empty.</p>
          <Link to="/products" className="bg-primary text-primary-foreground px-6 py-2 rounded-md">Shop products</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-3">
            {lines.map((l) => (
              <div key={l.product.id} className="flex items-center gap-4 border rounded-lg p-3">
                <img src={l.product.image} alt={l.product.name} className="h-20 w-20 object-cover rounded" />
                <div className="flex-1">
                  <div className="font-semibold">{l.product.name}</div>
                  <div className="text-sm text-muted-foreground">{formatKES(l.product.price)} / {l.product.unit}</div>
                </div>
                <input
                  type="number"
                  min={1}
                  value={l.qty}
                  onChange={(e) => Cart.setQty(l.product.id, Number(e.target.value))}
                  className="w-16 border rounded px-2 py-1"
                />
                <div className="font-semibold w-28 text-right">{formatKES(l.product.price * l.qty)}</div>
                <button onClick={() => Cart.remove(l.product.id)} className="text-destructive hover:bg-destructive/10 p-2 rounded">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="border rounded-lg p-5 h-fit">
            <h2 className="font-semibold mb-4">Order summary</h2>
            <div className="flex justify-between text-sm mb-2"><span>Subtotal</span><span>{formatKES(total)}</span></div>
            <div className="flex justify-between text-sm mb-2"><span>Delivery</span><span>RWF 500</span></div>
            <div className="border-t pt-3 mt-3 flex justify-between font-bold"><span>Total</span><span className="text-primary">{formatKES(total + 500)}</span></div>
            <Link to="/checkout" className="block text-center mt-5 bg-primary text-primary-foreground py-2.5 rounded-md hover:opacity-90">
              Proceed to checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
