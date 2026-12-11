import type { Metadata } from "next";
import ConsignForm from "@/components/ConsignForm";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ký gửi nhà phố bán & cho thuê | Nhà Phố Quận 7",
  description:
    "Ký gửi nhà phố bán và cho thuê tại TP.HCM cùng Nhà Phố Quận 7. Hỗ trợ xác minh thông tin, kết nối khách mua, khách thuê và triển khai minh bạch. Đăng ký ngay.",
  alternates: { canonical: "/ky-gui" },
  openGraph: {
    url: `${SITE.url}/ky-gui`,
    title: "Ký gửi nhà phố bán & cho thuê | Nhà Phố Quận 7",
    description:
      "Chủ nhà để lại thông tin, Nhà Phố Quận 7 hỗ trợ kết nối khách mua, khách thuê phù hợp.",
  },
};

const NEEDS = [
  {
    icon: "💰",
    title: "Ký gửi bán nhà",
    desc: "Bán nhà phố nhanh, đúng giá. Hỗ trợ tư vấn giá chào, kết nối khách mua có nhu cầu thực.",
  },
  {
    icon: "🔑",
    title: "Ký gửi cho thuê",
    desc: "Cho thuê nhà phố hiệu quả. Kết nối khách thuê phù hợp với căn nhà và mức giá mong muốn.",
  },
];

const BENEFITS = [
  {
    icon: "🎯",
    title: "Tiếp cận đúng khách",
    desc: "Hỗ trợ kết nối người có nhu cầu mua hoặc thuê nhà thực tế.",
  },
  {
    icon: "🔎",
    title: "Xác minh rõ ràng",
    desc: "Đối chiếu thông tin và giấy tờ nhà trước khi triển khai.",
  },
  {
    icon: "🤝",
    title: "Minh bạch quy trình",
    desc: "Chủ nhà được trao đổi rõ ràng trong suốt quá trình ký gửi.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Đăng ký thông tin",
    desc: "Cung cấp thông tin chủ nhà, căn nhà và nhu cầu bán hoặc cho thuê.",
  },
  {
    number: "02",
    title: "Xác minh căn nhà",
    desc: "Trang Nguyễn liên hệ, kiểm tra thông tin và giấy tờ.",
  },
  {
    number: "03",
    title: "Triển khai tìm khách",
    desc: "Kết nối khách mua hoặc khách thuê phù hợp với căn nhà của bạn.",
  },
];

const FAQS = [
  {
    q: "Tôi có thể ký gửi cả bán và cho thuê không?",
    a: "Được. Bạn chọn nhu cầu bán, cho thuê hoặc cả hai khi để lại thông tin, Trang Nguyễn sẽ trao đổi phương án phù hợp với căn nhà.",
  },
  {
    q: "Ký gửi có mất phí trước không?",
    a: "Chi tiết về chi phí và hoa hồng sẽ được trao đổi rõ ràng khi Trang Nguyễn liên hệ và khảo sát căn nhà của bạn.",
  },
  {
    q: "Thông tin căn nhà của tôi có được giữ kín không?",
    a: "Thông tin chỉ được dùng để liên hệ và xử lý yêu cầu ký gửi. Nếu muốn kín đáo hơn, bạn có thể trao đổi trực tiếp với Trang Nguyễn ngay từ đầu.",
  },
];

const ld = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Ký gửi nhà phố bán và cho thuê",
  provider: {
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
  },
  areaServed: {
    "@type": "City",
    name: "Thành phố Hồ Chí Minh",
  },
  serviceType: "Môi giới mua bán và cho thuê bất động sản nhà phố",
  description:
    "Nhận ký gửi nhà phố bán và cho thuê, xác minh thông tin và kết nối khách mua, khách thuê.",
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ConsignPage() {
  return (
    <>
      <JsonLd data={ld} />
      <JsonLd data={faqLd} />

      <main className="bg-[#faf9f6]">
        {/* HERO */}
        <section className="relative overflow-hidden bg-ink text-white">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

          <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-light">
              🏡 Dành riêng cho chủ nhà
            </span>

            <h1 className="mx-auto mt-6 max-w-4xl font-serif text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Bạn có nhà muốn bán hoặc cho thuê?
              <span className="mt-2 block gold-text">
                Hãy để Trang Nguyễn hỗ trợ bạn tìm khách!
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              Chỉ cần gửi thông tin căn nhà, đội ngũ Trang Nguyễn sẽ liên hệ xác
              minh và hỗ trợ kết nối khách mua, khách thuê phù hợp.
            </p>

            <a
              href="#dang-ky"
              className="mt-9 inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-8 py-4 font-bold text-ink shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:bg-gold-light"
            >
              ĐĂNG KÝ KÝ GỬI NGAY
              <span>↓</span>
            </a>

            <p className="mt-4 text-xs text-white/45">
              Tiếp nhận thông tin ký gửi nhà phố bán và cho thuê tại TP.HCM
            </p>
          </div>
        </section>

        {/* NHU CẦU: BÁN / CHO THUÊ */}
        <section className="mx-auto max-w-5xl px-4 pt-12 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
              Nhận ký gửi
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
              Bán nhà &amp; cho thuê nhà phố
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {NEEDS.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-gold/20 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-3xl">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BENEFITS */}
        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {BENEFITS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-ink/5 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-2xl">
                  {item.icon}
                </div>

                <h2 className="mt-4 font-bold text-ink">{item.title}</h2>

                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section className="mx-auto max-w-4xl px-4 pb-14 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
              Đơn giản và rõ ràng
            </p>

            <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
              Quy trình ký gửi
            </h2>

            <p className="mt-3 text-sm text-ink/60">
              Chỉ 3 bước để bắt đầu ký gửi căn nhà của bạn.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl border border-gold/20 bg-white p-6"
              >
                <span className="font-serif text-4xl font-extrabold text-gold/50">
                  {step.number}
                </span>

                <h3 className="mt-3 font-bold text-ink">{step.title}</h3>

                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FORM */}
        <section
          id="dang-ky"
          className="scroll-mt-24 bg-[#f0ede5] px-4 py-14 sm:px-6"
        >
          <div className="mx-auto max-w-2xl">
            <div className="mb-8 text-center">
              <span className="inline-flex rounded-full bg-gold/15 px-4 py-2 text-xs font-bold uppercase tracking-widest text-gold-dark">
                Đăng ký miễn phí
              </span>

              <h2 className="mt-4 font-serif text-3xl font-extrabold text-ink sm:text-4xl">
                Gửi thông tin căn nhà
              </h2>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink/60">
                Điền thông tin bên dưới. Trang Nguyễn sẽ liên hệ để xác minh và
                trao đổi về việc ký gửi bán hoặc cho thuê.
              </p>
            </div>

            <ConsignForm />

            <p className="mt-5 text-center text-xs text-ink/50">
              🔒 Thông tin được sử dụng để liên hệ và xử lý yêu cầu ký gửi.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
            Câu hỏi thường gặp
          </h2>

          <div className="mt-8 space-y-3">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-gold/20 bg-white p-5 open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink">
                  {f.q}
                  <span className="text-gold-dark transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-ink px-4 py-10 text-center text-white sm:px-6">
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">
            Bạn cần hỗ trợ trực tiếp?
          </h2>

          <p className="mt-2 text-sm text-white/60">
            Liên hệ Trang Nguyễn để trao đổi về căn nhà của bạn.
          </p>

          <a
            href={`tel:${SITE.phone}`}
            className="mt-6 inline-flex items-center gap-3 rounded-xl border border-gold/50 bg-gold/10 px-7 py-4 font-bold text-gold-light transition hover:bg-gold hover:text-ink"
          >
            <span className="text-xl">☎</span>
            {SITE.phoneDisplay}
          </a>
        </section>
      </main>
    </>
  );
}