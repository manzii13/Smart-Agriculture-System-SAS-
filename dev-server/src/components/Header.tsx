import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Cart, Auth, subscribe } from "@/lib/store";
import { Sprout, ShoppingCart, User as UserIcon } from "lucide-react";

export function Header() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState(Auth.current());
  useEffect(() => {
    const update = () => {
      setCount(Cart.count());
      setUser(Auth.current());
    };
    update();
    return subscribe(update);
  }, []);

  return (
    <header className="border-b bg-background sticky top-0 z-40">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-primary">
          <Sprout className="h-6 w-6" />
          <span>Smart Agriculture</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-4 text-sm">
          <Link to="/" className="px-2 py-1 hover:text-primary" activeOptions={{ exact: true }} activeProps={{ className: "text-primary font-semibold" }}>Home</Link>
          <Link to="/products" className="px-2 py-1 hover:text-primary" activeProps={{ className: "text-primary font-semibold" }}>Products</Link>
          <Link to="/orders" className="px-2 py-1 hover:text-primary" activeProps={{ className: "text-primary font-semibold" }}>Orders</Link>
          {user?.role === "ADMIN" && (
            <Link to="/admin" className="px-2 py-1 hover:text-primary" activeProps={{ className: "text-primary font-semibold" }}>Admin</Link>
          )}
          <Link to="/cart" className="relative px-2 py-1 hover:text-primary inline-flex items-center gap-1">
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground rounded-full text-[10px] px-1.5 py-0.5">
                {count}
              </span>
            )}
          </Link>
          {user ? (
            <button
              onClick={() => Auth.logout()}
              className="ml-2 inline-flex items-center gap-1 px-3 py-1.5 rounded-md border text-xs hover:bg-muted"
            >
              <UserIcon className="h-3 w-3" /> {user.email.split("@")[0]} · Logout
            </button>
          ) : (
            <Link to="/login" className="ml-2 px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-xs">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t mt-16 bg-muted/30">
      <div className="container mx-auto px-4 py-8 text-sm text-muted-foreground flex flex-col md:flex-row justify-between gap-4">
        <div>© {new Date().getFullYear()} GreenHarvest Smart Agriculture System</div>
        <div>Marketing & Sales Module · Prototype</div>
      </div>
    </footer>
  );
}
