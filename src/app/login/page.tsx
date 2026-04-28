"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setError(payload.message || "خطا در ورود");
        return;
      }

      window.localStorage.setItem("authToken", payload.token);
      window.dispatchEvent(new Event("auth-change"));
      router.push("/profile");
    } catch {
      setError("خطای غیرمنتظره رخ داد.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="card auth-card">
            <h1 style={{ marginTop: 0 }}>ورود</h1>
            <p style={{ color: "var(--subtle)" }}>
              برای ادامه، اطلاعات حساب خود را وارد کنید.
            </p>
            <form className="form-grid" onSubmit={handleSubmit}>
              <Input
                type="email"
                placeholder="ایمیل"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <Input
                type="password"
                placeholder="رمز عبور"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              {error && <p className="form-error">{error}</p>}
              <Button type="submit" disabled={loading}>
                {loading ? "در حال ورود..." : "ورود"}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
