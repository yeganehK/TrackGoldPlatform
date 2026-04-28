import { Button } from "@/components/ui/button";
import { PlatformGrid } from "@/components/platform-grid";
import { PlatformCarousel } from "@/components/platform-carousel";
import { platforms } from "@/data/platforms";

export default function HomePage() {
  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="banner">
            <div className="header-pill">
              <span>📈</span>
              <span>آخرین قیمت‌های پلتفرم‌های طلا</span>
            </div>
            <h1 style={{ fontSize: 36, margin: "16px 0 8px" }}>
              مقایسه لحظه‌ای قیمت پلتفرم‌های طلا در یک نگاه
            </h1>
            <p style={{ color: "rgba(255,255,255,0.8)", maxWidth: 520 }}>
              رصد سریع نوسانات قیمت، کیفیت سرویس و تجربه کاربران برای انتخاب بهترین پلتفرم خرید و فروش طلا.
            </p>
            <div className="hero-metrics">
              <div className="metric">
                <strong>۶ پلتفرم فعال</strong>
                <span>اطلاعات زنده</span>
              </div>
              <div className="metric">
                <strong>کمترین اسپرد</strong>
                <span>مقایسه شفاف</span>
              </div>
              <div className="metric">
                <strong>نظر کاربران</strong>
                <span>ثبت تجربه واقعی</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card" style={{ marginBottom: 24 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 16,
              }}
            >
              <div>
                <h2 style={{ margin: 0 }}>قیمت‌های لحظه‌ای</h2>
                <p style={{ margin: "6px 0", color: "var(--subtle)" }}>
                  هر پلتفرم با لوگو، قیمت و شاخص‌های کلیدی.
                </p>
              </div>
              <Button variant="secondary">مشاهده گزارش کامل</Button>
            </div>
          </div>

          <PlatformCarousel platforms={platforms} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">جدول مقایسه کامل پلتفرم‌ها</h2>
          <PlatformGrid data={platforms} />
        </div>
      </section>

      <footer className="footer">
        ساخته شده برای مقایسه سریع و شفاف پلتفرم‌های طلای دیجیتال.
      </footer>
    </main>
  );
}
