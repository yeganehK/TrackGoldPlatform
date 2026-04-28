"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type PlatformComment = {
  id: string;
  name: string;
  date: string;
  message: string;
  rating: string;
};

type PlatformDetailCommentsProps = {
  initialComments: PlatformComment[];
  platformName: string;
};

export function PlatformDetailComments({
  initialComments,
  platformName,
}: PlatformDetailCommentsProps) {
  const [comments, setComments] = useState<PlatformComment[]>(initialComments);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState("۴.۵");

  const handleSubmit = () => {
    if (!name.trim() || !message.trim()) {
      return;
    }

    setComments((prev) => [
      {
        id: `${Date.now()}`,
        name,
        message,
        rating,
        date: new Date().toLocaleDateString("fa-IR"),
      },
      ...prev,
    ]);
    setName("");
    setMessage("");
  };

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">نظرات کاربران درباره {platformName}</h2>
        <Card>
          <CardHeader>
            <strong>ثبت نظر جدید</strong>
          </CardHeader>
          <CardContent>
            <div className="form-grid">
              <Input
                placeholder="نام شما"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
              <Input
                placeholder="امتیاز (مثال: ۴.۶)"
                value={rating}
                onChange={(event) => setRating(event.target.value)}
              />
              <Textarea
                placeholder="تجربه خود را بنویسید..."
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
              <Button onClick={handleSubmit}>ارسال نظر</Button>
            </div>
          </CardContent>
        </Card>

        <div className="comment-list">
          {comments.length === 0 ? (
            <p style={{ color: "var(--subtle)", marginTop: 16 }}>
              هنوز نظری برای این پلتفرم ثبت نشده است.
            </p>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="card comment-card">
                <div className="comment-header">
                  <strong>{comment.name}</strong>
                  <span>امتیاز {comment.rating}</span>
                </div>
                <p style={{ margin: "6px 0", color: "var(--subtle)" }}>{comment.date}</p>
                <p style={{ margin: 0 }}>{comment.message}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
