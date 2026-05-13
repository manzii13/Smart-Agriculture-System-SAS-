// Simple in-memory + localStorage store (Singleton pattern) for the prototype.
// Demonstrates: Singleton (cart), Repository pattern (products), Observer (subscribers).

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  stock: number;
  image: string;
  description: string;
};

export type CartItem = { productId: string; qty: number };

export type Order = {
  id: string;
  items: { product: Product; qty: number }[];
  total: number;
  customerName: string;
  phone: string;
  address: string;
  status: "PENDING" | "CONFIRMED" | "DELIVERED";
  createdAt: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Organic Maize Seeds (Hybrid H614)",
    category: "Seeds",
    price: 4500,
    unit: "2kg pack",
    stock: 120,
    image:
      "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&w=800&q=80",
    description:
      "High-yield drought tolerant maize seed variety, ideal for medium altitude regions.",
  },
  {
    id: "p2",
    name: "DAP Fertilizer",
    category: "Fertilizer",
    price: 6200,
    unit: "50kg bag",
    stock: 80,
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80",
    description:
      "Diammonium phosphate fertilizer for planting. Boosts root development and early growth.",
  },
  {
    id: "p3",
    name: "Knapsack Sprayer 16L",
    category: "Equipment",
    price: 8500,
    unit: "piece",
    stock: 35,
    image:
      "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80",
    description: "Durable 16-litre manual knapsack sprayer with adjustable nozzle.",
  },
  {
    id: "p4",
    name: "Tomato Seedlings (Anna F1)",
    category: "Seedlings",
    price: 15,
    unit: "per seedling",
    stock: 5000,
    image:
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80",
    description: "Greenhouse-raised disease-resistant Anna F1 tomato seedlings.",
  },
  {
    id: "p5",
    name: "Dairy Cow Feed Concentrate",
    category: "Animal Feed",
    price: 3200,
    unit: "70kg bag",
    stock: 60,
    image:
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80",
    description: "High-protein dairy meal that boosts milk production and cow health.",
  },
  {
    id: "p6",
    name: "Drip Irrigation Kit (¼ acre)",
    category: "Equipment",
    price: 38000,
    unit: "kit",
    stock: 15,
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80",
    description: "Complete drip irrigation kit covering ¼ acre. Saves water by up to 60%.",
  },
];

const CART_KEY = "sas_cart";
const ORDERS_KEY = "sas_orders";
const USER_KEY = "sas_user";

type Listener = () => void;
const listeners = new Set<Listener>();
export function subscribe(l: Listener) {
  listeners.add(l);
  return () => { listeners.delete(l); };
}
function notify() {
  listeners.forEach((l) => l());
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
  notify();
}

export const Cart = {
  getAll: (): CartItem[] => read<CartItem[]>(CART_KEY, []),
  add(productId: string, qty = 1) {
    const items = Cart.getAll();
    const found = items.find((i) => i.productId === productId);
    if (found) found.qty += qty;
    else items.push({ productId, qty });
    write(CART_KEY, items);
  },
  setQty(productId: string, qty: number) {
    let items = Cart.getAll();
    if (qty <= 0) items = items.filter((i) => i.productId !== productId);
    else items = items.map((i) => (i.productId === productId ? { ...i, qty } : i));
    write(CART_KEY, items);
  },
  remove(productId: string) {
    write(
      CART_KEY,
      Cart.getAll().filter((i) => i.productId !== productId),
    );
  },
  clear() {
    write(CART_KEY, []);
  },
  count() {
    return Cart.getAll().reduce((s, i) => s + i.qty, 0);
  },
};

export const Products = {
  list: () => PRODUCTS,
  byId: (id: string) => PRODUCTS.find((p) => p.id === id),
};

export const Orders = {
  list: (): Order[] => read<Order[]>(ORDERS_KEY, []),
  create(o: Omit<Order, "id" | "createdAt" | "status">): Order {
    const order: Order = {
      ...o,
      id: "ORD-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      createdAt: new Date().toISOString(),
      status: "PENDING",
    };
    write(ORDERS_KEY, [order, ...Orders.list()]);
    return order;
  },
  setStatus(id: string, status: Order["status"]) {
    write(
      ORDERS_KEY,
      Orders.list().map((o) => (o.id === id ? { ...o, status } : o)),
    );
  },
};

export type User = { email: string; role: "CUSTOMER" | "ADMIN" };
export const Auth = {
  current: (): User | null => read<User | null>(USER_KEY, null),
  login(email: string, password: string): User | null {
    if (!email || !password) return null;
    const role: User["role"] = email.toLowerCase().includes("admin") ? "ADMIN" : "CUSTOMER";
    const u = { email, role };
    write(USER_KEY, u);
    return u;
  },
  logout() {
    write(USER_KEY, null);
  },
};

export function formatKES(n: number) {
  return "RWF " + n.toLocaleString();
}
