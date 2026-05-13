import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Products, Cart, formatKES } from "@/lib/store";
import { toast } from "sonner";

export const Route = createFileRoute("/products/$id")({
  component: ProductDetail,
  notFoundComponent: () => (
    <div className="container mx-auto px-4 py-20 text-center">
      <p>Product not found.</p>
      <Link to="/products" className="text-primary underline">Back to products</Link>
    </div>
  ),
  errorComponent: ({ error }) => <div className="p-8">{error.message}</div>,
  loader: ({ params }) => {
    const product = Products.byId(params.id);
    if (!product) throw notFound();
    return { product };
  },
});

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const [qty, setQty] = useState(1);
  return (
    <div className="container mx-auto px-4 py-10 grid md:grid-cols-2 gap-10">
      <img src={product.image} alt={product.name} className="rounded-xl w-full h-[420px] object-cover" />
      <div>
        <div className="text-xs text-muted-foreground">{product.category}</div>
        <h1 className="text-3xl font-bold mt-1">{product.name}</h1>
        <div className="mt-4 text-3xl text-primary font-bold">{formatKES(product.price)}</div>
        <div className="text-sm text-muted-foreground">per {product.unit} · {product.stock} in stock</div>
        <p className="mt-6 text-muted-foreground">{product.description}</p>

        <div className="mt-8 flex items-center gap-3">
          <input
            type="number"
            min={1}
            max={product.stock}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
            className="w-20 border rounded-md px-3 py-2"
          />
          <button
            onClick={() => { Cart.add(product.id, qty); toast.success("Added to cart"); }}
            className="bg-primary text-primary-foreground px-6 py-2 rounded-md hover:opacity-90"
          >
            Add to cart
          </button>
          <Link to="/cart" className="border px-6 py-2 rounded-md hover:bg-muted">View cart</Link>
        </div>
      </div>
    </div>
  );
}
