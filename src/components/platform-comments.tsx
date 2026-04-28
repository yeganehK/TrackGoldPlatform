"use client";

import { useMemo, useState } from "react";

import type { Platform } from "@/data/platforms";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const emailRegex = /\S+@\S+\.\S+/;

type CommentEntry = {
  platformId: string;
  email: string;
  message: string;
  date: string;
};

export function PlatformComments({ data }: { data: Platform[] }) {
  const [email, setEmail] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);
  const [comments, setComments] = useState<CommentEntry[]>([]);
  const [messageMap, setMessageMap] = useState<Record<string, string>>({});

  const groupedComments = useMemo(() => {
    return comments.reduce<Record<string, CommentEntry[]>>((acc, entry) => {
      acc[entry.platformId] = acc[entry.platformId] || [];
      acc[entry.platformId].push(entry);
      return acc;
    }, {});
  }, [comments]);

  const handleRegister = () => {
    if (!emailRegex.test(email)) {
      return;
    }
    setIsRegistered(true);
  };

  const handleSubmit = (platformId: string) => {
    if (!isRegistered || !messageMap[platformId]) {
      return;
    }
    setComments((prev) => [
      {
        platformId,
        email,
        message: messageMap[platformId],
        date: new Date().toLocaleString("fa-IR"),
      },
      ...prev,
    ]);
    setMessageMap((prev) => ({ ...prev, [platformId]: "" }));
  };

  return (
    <div className="section">
      <div className="container">
        <h2 className="section-title">نظرات کاربران درباره پلتفرم‌ها</h2>
        <Card>
          <CardHeader>
            <div>
              <strong>ثبت‌نام سریع با ایمیل</strong>
              <p style={{ margin: "6px 0", color: "var(--subtle)" }}>
                برای ثبت نظر ابتدا ایمیل خود را تایید کنید تا جلوی اسپم گرفته شود.
              </p>
            </div>
          </CardHeader>
          <CardContent>
            <div className="form-grid" style={{ gridTemplateColumns: "2fr 1fr" }}>
              <Input
                type="email"
                placeholder="مثال: user@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <Button onClick={handleRegister}>
                {isRegistered ? "ثبت شد" : "ثبت‌نام"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid" style={{ marginTop: 24 }}>
          {data.map((platform) => (
            <Card key={platform.id}>
              <CardHeader>
                <div>
                  <strong>{platform.name}</strong>
                  <p style={{ margin: "6px 0", color: "var(--subtle)" }}>
                    ارسال نظر درباره تجربه خرید یا فروش.
                  </p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="form-grid">
                  <Textarea
                    placeholder="نظر خود را بنویسید..."
                    value={messageMap[platform.id] || ""}
                    onChange={(event) =>
                      setMessageMap((prev) => ({
                        ...prev,
                        [platform.id]: event.target.value,
                      }))
                    }
                  />
                  <Button
                    onClick={() => handleSubmit(platform.id)}
                    disabled={!isRegistered}
                  >
                    ارسال نظر
                  </Button>
                </div>
                <div style={{ marginTop: 16, display: "grid", gap: 12 }}>
                  {(groupedComments[platform.id] || []).map((entry, index) => (
                    <div key={`${entry.email}-${index}`} className="card" style={{ boxShadow: "none" }}>
                      <strong>{entry.email}</strong>
                      <p style={{ margin: "6px 0", color: "var(--subtle)" }}>
                        {entry.date}
                      </p>
                      <p style={{ margin: 0 }}>{entry.message}</p>
                    </div>
                  ))}
                  {(!groupedComments[platform.id] ||
                    groupedComments[platform.id].length === 0) && (
                    <p style={{ color: "var(--subtle)" }}>
                      هنوز نظری برای این پلتفرم ثبت نشده است.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
