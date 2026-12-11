
"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

type Status = "idle" | "loading" | "success" | "error";

export default function ApplyForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const fd = new FormData(form);

    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fd.entries())),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok) {
        throw new Error(
          data.error || "Có lỗi xảy ra, vui lòng thử lại."
        );
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Có lỗi xảy ra."
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="rounded-2xl bg-white p-8 text-center shadow-xl"
        role="status"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/20 text-3xl">
          ✅
        </div>

        <h3 className="mt-4 font-serif text-2xl font-bold">
          Đăng ký thành công!
        </h3>

        <p className="mt-2 text-ink/70">
          Cảm ơn bạn. Trang Nguyễn sẽ liên hệ trong thời gian sớm nhất.
          Cần gấp, gọi{" "}
          <a
            href={`tel:${SITE.phone}`}
            className="font-bold text-gold-dark"
          >
            {SITE.phoneDisplay}
          </a>
          .
        </p>

        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-gold-dark underline"
        >
          Gửi thêm một yêu cầu khác
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-2xl bg-white p-6 shadow-xl sm:p-8"
      noValidate={false}
    >
      {/* Họ và tên */}
      <div>
        <label htmlFor="fullName" className="label">
          Họ và tên *
        </label>

        <input
          id="fullName"
          name="fullName"
          required
          minLength={2}
          maxLength={100}
          autoComplete="name"
          placeholder="Nguyễn Văn A"
          className="field"
        />
      </div>

      {/* Số điện thoại */}
      <div>
        <label htmlFor="phone" className="label">Số điện thoại / Zalo *</label>
        <input id="phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel"
          pattern="^(\\+84|0)[0-9\\s.\\-]{9,13}$" placeholder="0912 345 678" className="field" />
      </div>

      {/* Nhu cầu */}
      <fieldset>
        <legend className="label">Nhu cầu *</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { value: "Mua nhà phố", description: "Tìm nhà phố để ở hoặc đầu tư." },
            { value: "Thuê nhà phố", description: "Thuê nhà nguyên căn, mặt bằng." },
            { value: "Bán / ký gửi nhà", description: "Bán căn nhà của bạn." },
            { value: "Cho thuê / ký gửi nhà", description: "Tìm khách thuê cho nhà của bạn." },
          ].map((item, index) => (
            <label key={item.value}
              className="flex cursor-pointer items-start gap-3 rounded-xl border border-ink/15 p-4 transition hover:border-gold/60 has-[:checked]:border-gold has-[:checked]:bg-gold/10">
              <input type="radio" name="need" value={item.value} required defaultChecked={index === 0} className="mt-1 h-4 w-4 accent-gold" />
              <span className="min-w-0">
                <span className="block text-sm font-bold text-ink">{item.value}</span>
                <span className="mt-1 block text-xs text-ink/55">{item.description}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Khu vực */}
      <div>
        <label htmlFor="area" className="label">Khu vực quan tâm *</label>
        <input id="area" name="area" required minLength={2} maxLength={200}
          placeholder="Ví dụ: Quận 7, Phú Mỹ Hưng, Nhà Bè…" className="field" />
      </div>

      {/* Ngân sách */}
      <div>
        <label htmlFor="budget" className="label">Ngân sách / giá mong muốn</label>
        <input id="budget" name="budget" maxLength={100} placeholder="Ví dụ: 7 – 8 tỷ" className="field" />
      </div>

      {/* Honeypot chống bot */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      {/* Thông báo lỗi */}
      {status === "error" && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {error}
        </p>
      )}

      {/* Nút đăng ký */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-gold w-full !py-4 text-base"
      >
        {status === "loading"
          ? "Đang gửi…"
          : "📩 Đăng ký tư vấn ngay"}
      </button>

      <p className="text-center text-xs text-ink/50">
        Thông tin chỉ dùng để liên hệ tư vấn • Được bảo mật
      </p>
    </form>
  );
}
