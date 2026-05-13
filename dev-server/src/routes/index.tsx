import { createFileRoute, Link } from "@tanstack/react-router";
import { Products, formatKES } from "@/lib/store";
import { Sprout, Truck, ShieldCheck, Leaf } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Smart Agriculture System — Buy Farm Inputs Online" },
      { name: "description", content: "Order seeds, fertilizers, seedlings, animal feed, and equipment from GreenHarvest. Fast delivery countrywide." },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = Products.list().slice(0, 3);
  return (
    <div>
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/40">
        <div className="container mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium mb-4">
              <Sprout className="h-3 w-3" /> Smart farming, made simple
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Quality farm inputs, <span className="text-primary">delivered to your gate.</span>
            </h1>
            <p className="mt-4 text-muted-foreground text-lg">
              Browse hundreds of certified seeds, fertilizers, seedlings and equipment from trusted suppliers — all in one place.
            </p>
            <div className="mt-6 flex gap-3">
              <Link to="/products" className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium hover:opacity-90">Shop Products</Link>
              <Link to="/login" className="border px-6 py-3 rounded-md font-medium hover:bg-muted">Create Account</Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80"
              alt="Farm field"
              className="rounded-2xl shadow-2xl w-full h-[380px] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Truck, title: "Nationwide delivery", text: "We deliver to all 47 counties within 48 hours." },
            { icon: ShieldCheck, title: "Verified suppliers", text: "Every product comes from a vetted, registered supplier." },
            { icon: Leaf, title: "Agronomy support", text: "Free advice from our team of qualified agronomists." },
          ].map((f) => (
            <div key={f.title} className="border rounded-xl p-6 hover:shadow-lg transition">
              <f.icon className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-semibold text-lg">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold">Featured products</h2>
          <Link to="/products" className="text-sm text-primary hover:underline">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featured.map((p) => (
            <Link key={p.id} to="/products/$id" params={{ id: p.id }} className="border rounded-xl overflow-hidden group hover:shadow-lg transition">
              <div className="aspect-video overflow-hidden">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
              </div>
              <div className="p-4">
                <div className="text-xs text-muted-foreground">{p.category}</div>
                <div className="font-semibold mt-1">{p.name}</div>
                <div className="mt-2 text-primary font-bold">{formatKES(p.price)} <span className="text-xs font-normal text-muted-foreground">/ {p.unit}</span></div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
