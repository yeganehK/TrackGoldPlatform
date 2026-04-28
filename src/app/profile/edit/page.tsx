"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ProfileEditPage() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setStatus("");
    setError("");

    const token = window.localStorage.getItem("authToken");
    if (!token) {
      setError("ابتدا وارد حساب خود شوید.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: name || undefined, password: password || undefined }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setError(payload.message || "ویرایش ناموفق بود.");
        return;
      }

      if (payload.user) {
        setStatus("اطلاعات با موفقیت بروزرسانی شد.");
        setName(payload.user.name ?? "");
        if (payload.token) {
          window.localStorage.setItem("authToken", payload.token);
          window.dispatchEvent(new Event("auth-change"));
        }
      }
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
            <h1 style={{ marginTop: 0 }}>ویرایش پروفایل</h1>
            <p style={{ color: "var(--subtle)" }}>
              برای تغییر اطلاعات حساب، موارد زیر را تکمیل کنید.
            </p>
            <form className="form-grid" onSubmit={handleSubmit}>
              <Input
                placeholder="نام جدید"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
              <Input
                type="password"
                placeholder="رمز عبور جدید"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              {error && <p className="form-error">{error}</p>}
              {status && <p className="form-success">{status}</p>}
              <Button type="submit" disabled={loading}>
                {loading ? "در حال ذخیره..." : "ذخیره تغییرات"}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
