import type { Platform } from "@/data/platforms";

type PlatformHighlight = {
  title: string;
  value: string;
};

type PlatformComment = {
  id: string;
  name: string;
  date: string;
  message: string;
  rating: string;
};

export type PlatformDetail = Platform & {
  bannerTitle: string;
  bannerSubtitle: string;
  about: string[];
  highlights: PlatformHighlight[];
  website: string;
  comments: PlatformComment[];
};

export const platformDetails: PlatformDetail[] = [
  {
    id: "miligold",
    name: "میلی‌گلد",
    logo: "/brands/miligold.svg",
    price: "۲,۴۹۰,۰۰۰ تومان",
    change: "+۰.۸٪",
    spread: "۰.۶٪",
    updatedAt: "۲ دقیقه پیش",
    rating: "۴.۷ از ۵",
    bannerTitle: "جزئیات پلتفرم میلی‌گلد",
    bannerSubtitle: "تمرکز بر شفافیت قیمت، کیف پول امن و تجربه خرید سریع برای کاربران.",
    about: [
      "میلی‌گلد با ارائه قیمت لحظه‌ای و هشدار نوسان، تصمیم‌گیری را برای کاربران آسان می‌کند.",
      "برداشت ریالی سریع و کیف پول چندلایه از نقاط قوت این پلتفرم است.",
      "پشتیبانی ۲۴ ساعته و گزارش‌های روزانه از معاملات برای کاربران فعال فراهم است.",
    ],
    highlights: [
      { title: "زمان تسویه", value: "کمتر از ۳۰ دقیقه" },
      { title: "کیف پول امن", value: "۳ لایه امنیتی" },
      { title: "کارمزد معامله", value: "۰.۴٪" },
    ],
    website: "https://miligold.example.com",
    comments: [
      {
        id: "mili-1",
        name: "سارا محمدی",
        date: "۱۴۰۳/۰۷/۱۶",
        message: "سرعت تسویه خیلی خوبه و گزارش‌ها دقیق هستند.",
        rating: "۴.۵",
      },
      {
        id: "mili-2",
        name: "علی حسینی",
        date: "۱۴۰۳/۰۷/۲۰",
        message: "اپلیکیشن سبک و رابط کاربری روان داره.",
        rating: "۴.۷",
      },
    ],
  },
  {
    id: "zarina",
    name: "زرینا",
    logo: "/brands/zarina.svg",
    price: "۲,۵۱۵,۰۰۰ تومان",
    change: "+۱.۱٪",
    spread: "۰.۵٪",
    updatedAt: "۵ دقیقه پیش",
    rating: "۴.۵ از ۵",
    bannerTitle: "جزئیات پلتفرم زرینا",
    bannerSubtitle: "گزینه‌ای برای معامله‌گران حرفه‌ای با پنل پیشرفته تحلیل قیمت.",
    about: [
      "زرینا تمرکز ویژه‌ای روی ابزارهای تحلیل تکنیکال و اعلان‌های لحظه‌ای دارد.",
      "پنل مدیریت دارایی امکان دسته‌بندی سرمایه و تعیین حد سود را فراهم می‌کند.",
      "درگاه خرید عمده برای کسب‌وکارها فعال است و گزارش‌های مالی تفکیکی ارائه می‌شود.",
    ],
    highlights: [
      { title: "هشدار نوسان", value: "۱۵ نوع اعلان" },
      { title: "تسویه معاملات", value: "کمتر از ۱ ساعت" },
      { title: "سطح کاربری", value: "پیشرفته" },
    ],
    website: "https://zarina.example.com",
    comments: [
      {
        id: "zarina-1",
        name: "نگین توکلی",
        date: "۱۴۰۳/۰۷/۱۸",
        message: "نمودارها کامل هستند و برای تحلیل روزانه مناسب است.",
        rating: "۴.۴",
      },
    ],
  },
  {
    id: "talaplus",
    name: "طلاپلاس",
    logo: "/brands/talaplus.svg",
    price: "۲,۴۸۲,۰۰۰ تومان",
    change: "+۰.۶٪",
    spread: "۰.۷٪",
    updatedAt: "۳ دقیقه پیش",
    rating: "۴.۶ از ۵",
    bannerTitle: "جزئیات پلتفرم طلاپلاس",
    bannerSubtitle: "مناسب کاربران تازه‌کار با فرآیند ساده خرید و فروش طلا.",
    about: [
      "طلاپلاس آموزش‌های گام‌به‌گام و مرکز یادگیری داخلی برای کاربران تازه‌وارد ارائه می‌کند.",
      "کیف پول یکپارچه با امکان تبدیل سریع طلا به ریال یکی از مزیت‌هاست.",
      "سیستم امتیازدهی به کاربران وفادار باعث کاهش کارمزد می‌شود.",
    ],
    highlights: [
      { title: "آموزش", value: "دوره‌های داخلی" },
      { title: "طرح وفاداری", value: "کاهش کارمزد" },
      { title: "برداشت ریالی", value: "آنلاین" },
    ],
    website: "https://talaplus.example.com",
    comments: [
      {
        id: "tala-1",
        name: "رضا شریفی",
        date: "۱۴۰۳/۰۷/۱۵",
        message: "برای شروع کار خیلی راحت بود و راهنماها کامل هستند.",
        rating: "۴.۶",
      },
    ],
  },
  {
    id: "goldline",
    name: "گلدلاین",
    logo: "/brands/goldline.svg",
    price: "۲,۵۲۴,۰۰۰ تومان",
    change: "+۱.۳٪",
    spread: "۰.۴٪",
    updatedAt: "۱ دقیقه پیش",
    rating: "۴.۸ از ۵",
    bannerTitle: "جزئیات پلتفرم گلدلاین",
    bannerSubtitle: "تمرکز بر اسپرد پایین و اجرای سریع سفارش برای حجم بالا.",
    about: [
      "گلدلاین با زیرساخت معاملاتی سریع، اجرای سفارش‌های بزرگ را بدون تاخیر انجام می‌دهد.",
      "داشبورد گزارش‌دهی حرفه‌ای امکان خروجی گرفتن در قالب‌های مالی را می‌دهد.",
      "پشتیبانی اختصاصی برای مشتریان VIP در دسترس است.",
    ],
    highlights: [
      { title: "اسپرد", value: "۰.۴٪" },
      { title: "سرعت اجرا", value: "زیر ۱۰ ثانیه" },
      { title: "پشتیبانی VIP", value: "فعال" },
    ],
    website: "https://goldline.example.com",
    comments: [
      {
        id: "gold-1",
        name: "مهسا احمدی",
        date: "۱۴۰۳/۰۷/۱۹",
        message: "اسپرد پایین واقعاً به صرفه است.",
        rating: "۴.۸",
      },
      {
        id: "gold-2",
        name: "محمد زارعی",
        date: "۱۴۰۳/۰۷/۲۲",
        message: "پشتیبانی VIP سریع پاسخ می‌دهد.",
        rating: "۴.۹",
      },
    ],
  },
  {
    id: "zarline",
    name: "زرلاین",
    logo: "/brands/zarline.svg",
    price: "۲,۵۰۵,۰۰۰ تومان",
    change: "+۰.۹٪",
    spread: "۰.۵٪",
    updatedAt: "۴ دقیقه پیش",
    rating: "۴.۴ از ۵",
    bannerTitle: "جزئیات پلتفرم زرلاین",
    bannerSubtitle: "پلتفرمی با تمرکز بر سرعت برداشت و کیف پول ابری امن.",
    about: [
      "زرلاین فرآیند احراز هویت سریع و داشبورد ساده برای کاربران جدید دارد.",
      "هشدارهای قیمت و امکان تنظیم سفارش دوره‌ای در این سرویس فعال است.",
      "گزارش‌های هفتگی برای کنترل ریسک معامله‌گران ارسال می‌شود.",
    ],
    highlights: [
      { title: "سرعت برداشت", value: "کمتر از ۴۵ دقیقه" },
      { title: "سفارش دوره‌ای", value: "فعال" },
      { title: "پشتیبانی", value: "۸ صبح تا ۱۲ شب" },
    ],
    website: "https://zarline.example.com",
    comments: [
      {
        id: "zarline-1",
        name: "یلدا اکبری",
        date: "۱۴۰۳/۰۷/۲۳",
        message: "رابط کاربری ساده و سرعت برداشت عالیه.",
        rating: "۴.۳",
      },
    ],
  },
  {
    id: "goldaya",
    name: "گلدآیا",
    logo: "/brands/goldaya.svg",
    price: "۲,۴۹۸,۰۰۰ تومان",
    change: "+۰.۷٪",
    spread: "۰.۶٪",
    updatedAt: "۶ دقیقه پیش",
    rating: "۴.۳ از ۵",
    bannerTitle: "جزئیات پلتفرم گلدآیا",
    bannerSubtitle: "کشف قیمت لحظه‌ای و خدمات آموزشی برای سرمایه‌گذاران تازه‌کار.",
    about: [
      "گلدآیا با تمرکز بر آموزش، مسیر سرمایه‌گذاری امن را برای کاربران تازه‌وارد هموار می‌کند.",
      "قابلیت خرید پله‌ای و گزارش‌های مقایسه‌ای روزانه جزو امکانات اصلی است.",
      "داشبورد موبایلی با نوتیفیکیشن لحظه‌ای ارائه می‌شود.",
    ],
    highlights: [
      { title: "خرید پله‌ای", value: "فعال" },
      { title: "گزارش روزانه", value: "ارسال خودکار" },
      { title: "آموزش", value: "آکادمی داخلی" },
    ],
    website: "https://goldaya.example.com",
    comments: [
      {
        id: "goldaya-1",
        name: "کیانا صالحی",
        date: "۱۴۰۳/۰۷/۲۱",
        message: "برای شروع سرمایه‌گذاری خیلی راهنماها مفید بود.",
        rating: "۴.۲",
      },
    ],
  },
];
