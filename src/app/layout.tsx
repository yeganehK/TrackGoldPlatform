import type { Metadata } from "next";

import { MinimalHeader } from "@/components/minimal-header";

import "./globals.css";

export const metadata: Metadata = {
  title: "رصد قیمت پلتفرم های طلا",
  description: "مقایسه لحظه ای قیمت پلتفرم های طلا با رابط کاربری شیک و تمیز",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <MinimalHeader />
        {children}
      </body>
    </html>
  );
}
