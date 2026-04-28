"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      const token = window.localStorage.getItem("authToken");
      if (!token) {
        setError("ابتدا وارد حساب خود شوید.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const payload = await response.json();
        if (!response.ok) {
          setError(payload.message || "دریافت اطلاعات ناموفق بود.");
          setLoading(false);
          return;
        }
        setUser(payload.user);
      } catch {
        setError("خطای غیرمنتظره رخ داد.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="card">
            <h1 style={{ marginTop: 0 }}>پروفایل کاربری</h1>
            {loading && <p style={{ color: "var(--subtle)" }}>در حال بارگذاری...</p>}
            {!loading && error && <p className="form-error">{error}</p>}
            {!loading && user && (
              <div className="profile-details">
                <p>
                  <strong>نام:</strong> {user.name}
                </p>
                <p>
                  <strong>ایمیل:</strong> {user.email}
                </p>
                <Button
                  variant="secondary"
                  onClick={() => {
                    window.localStorage.removeItem("authToken");
                    window.dispatchEvent(new Event("auth-change"));
                    setUser(null);
                    setError("از حساب خارج شدید.");
                  }}
                >
                  خروج از حساب
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
