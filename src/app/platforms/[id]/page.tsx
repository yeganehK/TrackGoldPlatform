import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PlatformDetailComments } from "@/components/platform-detail-comments";
import type { PlatformDetail } from "@/data/platform-details";

const getBaseUrl = () => {
  const headerList = headers();
  const host = headerList.get("host");
  const protocol = process.env.NODE_ENV === "development" ? "http" : "https";

  if (!host) {
    return "";
  }

  return `${protocol}://${host}`;
};

const fetchPlatform = async (id: string): Promise<PlatformDetail> => {
  const baseUrl = getBaseUrl();
  const response = await fetch(`${baseUrl}/api/platforms/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    notFound();
  }

  const payload = await response.json();
  return payload.data as PlatformDetail;
};

export default async function PlatformDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const platform = await fetchPlatform(params.id);

  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="banner">
            <div className="header-pill">
              <span>🏷️</span>
              <span>{platform.name}</span>
            </div>
            <h1 style={{ fontSize: 34, margin: "16px 0 8px" }}>
              {platform.bannerTitle}
            </h1>
            <p style={{ color: "rgba(255,255,255,0.8)", maxWidth: 520 }}>
              {platform.bannerSubtitle}
            </p>
            <div className="hero-metrics">
              <div className="metric">
                <strong>{platform.price}</strong>
                <span>قیمت فعلی</span>
              </div>
              <div className="metric">
                <strong>{platform.spread}</strong>
                <span>اسپرد</span>
              </div>
              <div className="metric">
                <strong>{platform.rating}</strong>
                <span>امتیاز کاربران</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="detail-header">
            <div className="detail-title">
              <Image src={platform.logo} alt={platform.name} width={72} height={72} />
              <div>
                <h2 style={{ margin: "0 0 6px" }}>{platform.name}</h2>
                <p style={{ margin: 0, color: "var(--subtle)" }}>
                  بروزرسانی: {platform.updatedAt}
                </p>
              </div>
            </div>
            <div className="detail-actions">
              <Badge>{platform.change}</Badge>
              <Link href={platform.website} target="_blank" rel="noreferrer">
                <Button variant="secondary">وب‌سایت رسمی</Button>
              </Link>
            </div>
          </div>

          <div className="detail-grid">
            <Card>
              <CardHeader>
                <strong>معرفی کوتاه</strong>
              </CardHeader>
              <CardContent>
                <div className="detail-text">
                  {platform.about.map((item) => (
                    <p key={item} style={{ margin: "0 0 12px" }}>
                      {item}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <strong>شاخص‌های کلیدی</strong>
              </CardHeader>
              <CardContent>
                <div className="detail-highlights">
                  {platform.highlights.map((highlight) => (
                    <div key={highlight.title} className="highlight-item">
                      <span>{highlight.title}</span>
                      <strong>{highlight.value}</strong>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="detail-back">
            <Link href="/">
              <Button>بازگشت به صفحه اصلی</Button>
            </Link>
          </div>
        </div>
      </section>

      <PlatformDetailComments
        initialComments={platform.comments}
        platformName={platform.name}
      />
    </main>
  );
}
