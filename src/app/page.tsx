import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ApplyForm from "@/components/ApplyForm";
import JsonLd from "@/components/JsonLd";
import { POSTS, formatDate } from "@/lib/posts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: SITE.title },
  description: SITE.description,
  alternates: { canonical: "/" },
};

const VALUES = [
  { icon: "🏠", title: "Mua nhà phố", text: "Lọc nhà theo ngân sách, hẻm xe hơi, hướng và pháp lý. Dẫn xem thực tế." },
  { icon: "💰", title: "Bán & ký gửi", text: "Định giá theo giao dịch thực tế, đăng tin và đưa khách đã sàng lọc đến xem." },
  { icon: "🔑", title: "Cho thuê", text: "Tìm khách thuê nhà nguyên căn, mặt bằng kinh doanh tại Quận 7." },
  { icon: "📑", title: "Hỗ trợ pháp lý", text: "Kiểm tra sổ hồng, quy hoạch, thế chấp; hướng dẫn công chứng, sang tên." },
];

const STEPS = [
  { n: "01", title: "Đăng ký", text: "Điền form ngắn gọn, chỉ vài thông tin cơ bản." },
  { n: "02", title: "Được tư vấn", text: "Liên hệ trao đổi nhu cầu, ngân sách và khu vực." },
  { n: "03", title: "Xem nhà", text: "Gửi danh sách phù hợp, sắp lịch dẫn xem thực tế." },
  { n: "04", title: "Ký hợp đồng", text: "Đặt cọc, công chứng và bàn giao đúng thỏa thuận." },
];

const AREAS = ["Quận 7", "Phú Mỹ Hưng", "Nhà Bè", "Quận 4", "Quận 8", "Bình Chánh"];

const FAQ = [
  { q: "Phí môi giới được tính thế nào?", a: "Phí được thỏa thuận bằng văn bản trước khi thực hiện và chỉ thu khi giao dịch thành công." },
  { q: "Tôi cần chuẩn bị gì khi ký gửi nhà?", a: "Ảnh sổ hồng, thông tin liên hệ chủ nhà và mức giá mong muốn. Ảnh nhà thực tế giúp tin đăng có khách nhanh hơn." },
  { q: "Nhà đang thế chấp ngân hàng có bán được không?", a: "Có thể. Cần thỏa thuận giải chấp với ngân hàng trước khi công chứng, bạn sẽ được hướng dẫn quy trình cụ thể." },
  { q: "Bao lâu thì có người xem nhà?", a: "Phụ thuộc vào giá, vị trí và pháp lý. Nhà định giá sát thị trường thường có khách xem trong vài ngày đầu đăng tin." },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqLd} />

      {/* HERO + BANNER */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          className="absolute inset-0 opacity-30"
          style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #d4af3755, transparent 45%), radial-gradient(circle at 85% 80%, #8e1b1b66, transparent 40%)" }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
          <Image
            src="/images/banner.jpg"
            alt="Trang Nguyễn – chuyên nhà phố Quận 7, chứng chỉ hành nghề môi giới bất động sản"
            width={1264}
            height={948}
            priority
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="h-auto w-full rounded-xl ring-1 ring-gold/50 shadow-2xl shadow-gold/10"
          />
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <h1 className="font-serif text-4xl font-extrabold leading-[1.15] sm:text-5xl">
                Nhà phố Quận 7 – <span className="gold-text">Uy tín tạo nên giá trị</span>
              </h1>
              <p className="mt-4 max-w-xl text-lg text-white/75">
                Tư vấn mua, bán, cho thuê và ký gửi nhà phố tại Quận 7 và khu vực lân cận. Thông tin minh bạch, pháp lý rõ ràng.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#dang-ky" className="btn-gold">📩 Đăng ký tư vấn</a>
                <a href={`tel:${SITE.phone}`} className="btn-outline">📞 {SITE.phoneDisplay}</a>
                <a href={SITE.zalo} target="_blank" rel="noopener" className="btn-outline">Zalo</a>
              </div>
            </div>
            <div className="rounded-2xl border border-gold/30 border-l-4 border-l-brand-red bg-white/5 p-5 lg:col-span-2">
              <p className="font-serif text-xl font-bold text-gold-light">Có chứng chỉ hành nghề</p>
              <p className="mt-1 text-sm text-white/70">Chứng chỉ hành nghề môi giới bất động sản do Sở Xây dựng TP. Hồ Chí Minh cấp.</p>
            </div>
          </div>
        </div>
      </section>

      {/* DỊCH VỤ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="dich-vu">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-gold-dark">Dịch vụ</p>
          <h2 id="dich-vu" className="section-title mt-2">Một đầu mối cho mọi giao dịch nhà phố</h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <article key={v.title} className="rounded-2xl border border-gold/20 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-2xl">{v.icon}</div>
              <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
              <p className="mt-1.5 text-sm text-ink/70">{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* KHU VỰC */}
      <section className="bg-ink text-white" aria-labelledby="khu-vuc">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
          <h2 id="khu-vuc" className="section-title">Khu vực hoạt động</h2>
          <p className="mt-3 text-white/70">Tập trung Quận 7 và các khu vực lân cận.</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {AREAS.map((a) => (
              <li key={a} className="rounded-full border border-gold/50 px-5 py-2 text-sm font-semibold text-gold-light">{a}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* QUY TRÌNH */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="quy-trinh">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-gold-dark">Quy trình</p>
          <h2 id="quy-trinh" className="section-title mt-2">4 bước rõ ràng</h2>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.n} className="rounded-2xl bg-white p-6 shadow-sm">
              <span className="font-serif text-5xl font-extrabold text-gold/40">{s.n}</span>
              <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-ink/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FORM ĐĂNG KÝ */}
      <section id="dang-ky" className="bg-gradient-to-b from-ink to-ink-soft py-16 text-white" aria-labelledby="form-title">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div className="lg:sticky lg:top-24">
            <p className="text-sm font-bold uppercase tracking-widest text-gold-light">Đăng ký tư vấn</p>
            <h2 id="form-title" className="section-title mt-2">
              Để lại thông tin, <span className="gold-text">mình liên hệ ngay</span>
            </h2>
            <p className="mt-4 text-white/70">Chỉ mất 1 phút. Trang Nguyễn sẽ gọi lại tư vấn nhu cầu mua, thuê, bán hoặc ký gửi nhà phố của bạn.</p>
            <a href={`tel:${SITE.phone}`} className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-gold/40 bg-white/5 px-5 py-4">
              <span className="text-2xl">📞</span>
              <span>
                <span className="block text-xs text-white/60">Liên hệ ngay</span>
                <span className="block text-xl font-extrabold text-gold-light">{SITE.phoneDisplay}</span>
              </span>
            </a>
          </div>
          <div className="text-ink"><ApplyForm /></div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6" aria-labelledby="faq">
        <h2 id="faq" className="section-title text-center">Câu hỏi thường gặp</h2>
        <div className="mt-8 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-gold/20 bg-white p-5 shadow-sm open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                <h3 className="text-base font-semibold">{f.q}</h3>
                <span className="text-xl text-gold-dark transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* BÀI VIẾT */}
      <section className="bg-sand" aria-labelledby="tin-moi">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 id="tin-moi" className="section-title">Bài viết mới</h2>
            <Link href="/bai-viet" className="text-sm font-bold text-gold-dark hover:underline">Xem tất cả →</Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {POSTS.slice(0, 3).map((p) => (
              <article key={p.slug} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-lg">
                <span className="w-fit rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold-dark">{p.tag}</span>
                <h3 className="mt-3 text-lg font-bold leading-snug">
                  <Link href={`/bai-viet/${p.slug}`} className="hover:text-gold-dark">{p.title}</Link>
                </h3>
                <p className="mt-2 flex-1 text-sm text-ink/70">{p.excerpt}</p>
                <time dateTime={p.date} className="mt-4 text-xs text-ink/50">{formatDate(p.date)}</time>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
