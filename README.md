# mayor

قالب فرانت‌اند پورتال شهرداری مهریز (React + Vite).

## استقرار روی GitHub Pages از روت ریپو

تنظیمات GitHub Pages این ریپو روی برنچ `main` و پوشه ریشه (`/`) است؛ بنابراین خروجی production باید در ریشه ریپو قرار بگیرد، نه فقط در `dist`.

بعد از هر تغییر کد:

```bash
npm run build:pages-root
```

این دستور:

1. `index.html` سورس را از `scripts/index.source.html` برمی‌گرداند.
2. پروژه را با base مسیر `/mayor/` بیلد می‌کند.
3. خروجی را در روت ریپو قرار می‌دهد: `index.html`، `404.html`، پوشه `assets/`، فایل‌های `public`، `robots.txt` و `.nojekyll`.

سپس فایل‌های تولیدشده در روت را commit و روی `main` merge کنید تا GitHub Pages آن‌ها را سرو کند.

برای اجرای لوکال بعد از دیپلوی روت، اول ورودی سورس را برگردانید:

```bash
npm run restore:index
npm run dev
```

## عدم ایندکس توسط موتورهای جست‌وجو

این قالب نباید توسط گوگل ایندکس شود:

- متا تگ `robots` با مقدار `noindex, nofollow, noarchive, noimageindex` در HTML
- فایل `public/robots.txt` با دستور `Disallow: /`

> توجه: اگر دامنه سفارشی روی ریشه دامنه وصل شد، مقدار base در `vite.config.js` باید به `/` تغییر کند یا با متغیر `VITE_GITHUB_PAGES_BASE=/` بیلد شود.
