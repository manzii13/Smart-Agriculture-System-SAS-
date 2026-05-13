import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Auth } from "@/lib/store";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — Smart Agriculture System" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const u = Auth.login(email, password);
    if (!u) return toast.error("Invalid credentials");
    toast.success(`Welcome, ${u.email}`);
    navigate({ to: u.role === "ADMIN" ? "/admin" : "/" });
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-md">
      <h1 className="text-3xl font-bold mb-2">Sign in</h1>
      <p className="text-muted-foreground text-sm mb-6">Use any email + password (use <code>admin@...</code> for admin role).</p>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="text-sm font-medium">Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full border rounded-md px-3 py-2 mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full border rounded-md px-3 py-2 mt-1" />
        </div>
        <button className="w-full bg-primary text-primary-foreground py-2.5 rounded-md font-semibold">Sign in</button>
      </form>
    </div>
  );
}
