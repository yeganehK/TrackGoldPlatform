"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

type AuthUser = {
  name: string;
  email: string;
};

const decodeJwtPayload = (token: string) => {
  try {
    const payload = token.split(".")[1];
    const decoded = JSON.parse(
      decodeURIComponent(
        Array.prototype.map
          .call(atob(payload.replace(/-/g, "+").replace(/_/g, "/")), (char: string) =>
            `%${`00${char.charCodeAt(0).toString(16)}`.slice(-2)}`
          )
          .join("")
      )
    );
    return decoded as { name: string; email: string };
  } catch {
    return null;
  }
};

export function MinimalHeader() {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const syncUser = () => {
      const token = window.localStorage.getItem("authToken");
      if (!token) {
        setUser(null);
        return;
      }
      const payload = decodeJwtPayload(token);
      if (payload) {
        setUser({ name: payload.name, email: payload.email });
      }
    };

    syncUser();

    const handleStorage = () => syncUser();
    window.addEventListener("storage", handleStorage);
    window.addEventListener("auth-change", handleStorage as EventListener);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("auth-change", handleStorage as EventListener);
    };
  }, []);

  return (
    <header className="topbar">
      <div className="container topbar-content">
        <Link href="/" className="topbar-logo">
          TrackGold
        </Link>
        <nav className="topbar-actions">
          {user ? (
            <>
              <div className="topbar-user">
                <span>سلام،</span>
                <strong>{user.name}</strong>
              </div>
              <div className="topbar-links">
                <Link href="/profile" className="topbar-profile-link">
                  پروفایل من
                </Link>
                <Link href="/profile/edit" className="topbar-edit-link">
                  ویرایش پروفایل
                </Link>
              </div>
            </>
          ) : (
            <div className="topbar-links">
              <Link href="/login">
                <Button variant="secondary">ورود</Button>
              </Link>
              <Link href="/register">
                <Button>ثبت‌نام</Button>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
