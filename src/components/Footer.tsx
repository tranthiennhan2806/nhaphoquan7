import Image from "next/image";
import Link from "next/link";
import { NAV, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink pb-24 pt-14 text-white/70 md:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/images/logo.jpg" alt="Logo Nhà Phố Quận 7" width={56} height={56} className="rounded-full ring-2 ring-gold/60" />
            <div>
              <p className="font-serif text-xl font-bold text-gold-light">NHÀ PHỐ QUẬN 7</p>
              <p className="text-xs uppercase tracking-[0.2em] text-white/50">Real Estate</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Môi giới nhà phố Quận 7 và lân cận. Uy tín tạo nên giá trị – chuyên nghiệp – hiệu quả.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-white">Liên kết nhanh</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-gold-light">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-white">Liên hệ</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              Hotline / Zalo:{" "}
              <a href={`tel:${SITE.phone}`} className="font-bold text-gold-light">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>Khu vực: Quận 7 &amp; lân cận</li>
            <li>Chứng chỉ hành nghề môi giới BĐS – Sở Xây dựng TP.HCM</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-6 text-xs text-white/40 sm:px-6">
        © {new Date().getFullYear()} {SITE.name} – {SITE.parent}.
      </div>
    </footer>
  );
}
