"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setError(payload.message || "خطا در ثبت نام");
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
            <h1 style={{ marginTop: 0 }}>ثبت‌نام</h1>
            <p style={{ color: "var(--subtle)" }}>
              برای ایجاد حساب کاربری، اطلاعات زیر را وارد کنید.
            </p>
            <form className="form-grid" onSubmit={handleSubmit}>
              <Input
                placeholder="نام و نام خانوادگی"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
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
                {loading ? "در حال ثبت‌نام..." : "ثبت‌نام"}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
