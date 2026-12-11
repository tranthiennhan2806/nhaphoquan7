# Nhà Phố Quận 7 – Trang Nguyễn Real Estate

Next.js 15 (App Router) • TypeScript • Tailwind CSS v4 • Discord Webhook

## Chạy thử

```
npm install
cp .env.example .env.local   # điền webhook Discord + domain
npm run dev                  # http://localhost:3000
```

## Cấu trúc

- `/` Trang chủ + banner + form đăng ký tư vấn → `POST /api/apply` (Discord `DISCORD_WEBHOOK_LEAD`)
- `/ky-gui` Form ký gửi BĐS (upload ảnh) → `POST /api/consign` (Discord `DISCORD_WEBHOOK_CONSIGN`, nên để kênh private)
- `/bai-viet`, `/bai-viet/[slug]` Bài viết (nội dung ở `src/lib/posts.ts`)
- `src/lib/site.ts`: tên, SĐT, mô tả, keywords SEO
- `public/images/`: logo, banner, ảnh OG

## Thương hiệu

Đen `#0b0a08`, vàng gold `#d4af37` (`#f3d98a` / `#a8801c`), đỏ đô `#8e1b1b`, kem `#fbf8ef`. Chỉnh trong `src/app/globals.css`.

## Deploy (Vercel)

Thêm các biến trong `.env.example` vào Project Settings → Environment Variables. Form ký gửi nén ảnh phía trình duyệt để không vượt giới hạn ~4.5MB/request của Vercel.
