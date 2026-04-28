"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import type { Platform } from "@/data/platforms";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

type PlatformCarouselProps = {
  platforms: Platform[];
};

export function PlatformCarousel({ platforms }: PlatformCarouselProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (index: number) => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const items = Array.from(container.children) as HTMLElement[];
    if (!items[index]) {
      return;
    }

    items[index].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  const handleNext = () => {
    const nextIndex = activeIndex === platforms.length - 1 ? 0 : activeIndex + 1;
    setActiveIndex(nextIndex);
    scrollToIndex(nextIndex);
  };

  const handlePrev = () => {
    const prevIndex = activeIndex === 0 ? platforms.length - 1 : activeIndex - 1;
    setActiveIndex(prevIndex);
    scrollToIndex(prevIndex);
  };

  return (
    <div className="carousel-wrapper">
      <div className="carousel-controls">
        <Button variant="secondary" onClick={handlePrev}>
          قبلی
        </Button>
        <Button onClick={handleNext}>بعدی</Button>
      </div>
      <div className="platform-carousel" ref={containerRef}>
        {platforms.map((platform) => (
          <Link key={platform.id} href={`/platforms/${platform.id}`} className="platform-card-link">
            <Card>
              <CardHeader>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Image src={platform.logo} alt={platform.name} width={48} height={48} />
                  <div>
                    <strong>{platform.name}</strong>
                    <p style={{ margin: "4px 0", color: "var(--subtle)" }}>
                      بروزرسانی: {platform.updatedAt}
                    </p>
                  </div>
                </div>
                <Badge>{platform.change}</Badge>
              </CardHeader>
              <CardContent>
                <h3 style={{ margin: "8px 0" }}>{platform.price}</h3>
                <p style={{ margin: "4px 0", color: "var(--subtle)" }}>
                  اسپرد: {platform.spread}
                </p>
                <p style={{ margin: "4px 0", color: "var(--subtle)" }}>
                  امتیاز کاربران: {platform.rating}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
