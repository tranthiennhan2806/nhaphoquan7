"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV, SITE } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label={`${SITE.name} – Trang chủ`}>
          <Image
            src="/images/logo.jpg"
            alt="Logo Nhà Phố Quận 7"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover ring-2 ring-gold/60"
            priority
          />
          <span className="leading-tight">
            <span className="block font-serif text-lg font-bold text-gold-light">TRANG NGUYỄN</span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-white/60">
              Nhà phố Quận 7
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Điều hướng chính">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                isActive(n.href) ? "bg-gold text-ink" : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <a href={`tel:${SITE.phone}`} className="btn-gold ml-3 !py-2">
            📞 {SITE.phoneDisplay}
          </a>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white md:hidden"
          aria-label={open ? "Đóng menu" : "Mở menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-ink px-4 pb-4 md:hidden" aria-label="Điều hướng di động">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-3 py-3 text-base font-semibold ${
                isActive(n.href) ? "text-gold-light" : "text-white/85"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <a href={`tel:${SITE.phone}`} className="btn-gold mt-2 w-full">
            📞 Gọi {SITE.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
