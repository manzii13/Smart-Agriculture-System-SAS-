import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Products, formatKES, Cart } from "@/lib/store";
import { toast } from "sonner";
import { Search } from "lucide-react";

export const Route = createFileRoute("/products")({
  head: () => ({ meta: [{ title: "Products — Smart Agriculture System" }] }),
  component: ProductsPage,
});

function ProductsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const all = Products.list();
  const cats = ["All", ...Array.from(new Set(all.map((p) => p.category)))];
  const filtered = useMemo(
    () =>
      all.filter(
        (p) =>
          (cat === "All" || p.category === cat) &&
          (q === "" || p.name.toLowerCase().includes(q.toLowerCase())),
      ),
    [q, cat, all],
  );

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search products..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border rounded-md bg-background"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3 py-1.5 rounded-md text-sm border ${cat === c ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {filtered.map((p) => (
          <div key={p.id} className="border rounded-xl overflow-hidden flex flex-col">
            <Link to="/products/$id" params={{ id: p.id }} className="aspect-video overflow-hidden">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition" />
            </Link>
            <div className="p-4 flex-1 flex flex-col">
              <div className="text-xs text-muted-foreground">{p.category}</div>
              <Link to="/products/$id" params={{ id: p.id }} className="font-semibold mt-1 hover:text-primary line-clamp-2">{p.name}</Link>
              <div className="mt-2 text-primary font-bold">{formatKES(p.price)}</div>
              <div className="text-xs text-muted-foreground">per {p.unit} · {p.stock} in stock</div>
              <button
                onClick={() => { Cart.add(p.id, 1); toast.success("Added to cart"); }}
                className="mt-3 bg-primary text-primary-foreground rounded-md py-2 text-sm hover:opacity-90"
              >
                Add to cart
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="text-muted-foreground">No products found.</p>}
      </div>
    </div>
  );
}
