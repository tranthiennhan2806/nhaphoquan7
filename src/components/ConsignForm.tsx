"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

type Status = "idle" | "loading" | "success" | "error";
type Item = { id: string; file: File; url: string };

const MAX_FILES = 10;

/** Nén ảnh phía client (tối đa 1800px, JPEG 0.82) để upload nhanh & không vượt giới hạn body của hosting. */
async function compress(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.size < 300 * 1024) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1800 / Math.max(bmp.width, bmp.height));
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bmp, 0, 0, w, h);
    const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.82));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file; // ví dụ HEIC trình duyệt không giải mã được → gửi nguyên bản
  }
}

export default function ConsignForm() {
  const [items, setItems] = useState<Item[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemsRef = useRef<Item[]>([]);
  itemsRef.current = items;

  useEffect(() => () => itemsRef.current.forEach((i) => URL.revokeObjectURL(i.url)), []);

  async function addFiles(list: FileList | null) {
    if (!list) return;
    setBusy(true);
    setError("");
    const picked = Array.from(list).filter((f) => f.type.startsWith("image/"));
    const room = MAX_FILES - items.length;
    if (picked.length > room) setError(`Chỉ được tải tối đa ${MAX_FILES} ảnh.`);
    const processed = await Promise.all(picked.slice(0, Math.max(room, 0)).map(compress));
    setItems((prev) => [
      ...prev,
      ...processed.map((file) => ({ id: crypto.randomUUID(), file, url: URL.createObjectURL(file) })),
    ]);
    setBusy(false);
    if (inputRef.current) inputRef.current.value = "";
  }

  function removeItem(id: string) {
    setItems((prev) => {
      const t = prev.find((i) => i.id === id);
      if (t) URL.revokeObjectURL(t.url);
      return prev.filter((i) => i.id !== id);
    });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (items.length === 0) {
      setError("Vui lòng tải lên hình ảnh nhà, sổ hồng và CCCD.");
      setStatus("error");
      return;
    }
    const form = e.currentTarget;
    const fd = new FormData(form);
    items.forEach((i) => fd.append("images", i.file));
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/consign", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Có lỗi xảy ra, vui lòng thử lại.");
      items.forEach((i) => URL.revokeObjectURL(i.url));
      setItems([]);
      form.reset();
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Có lỗi xảy ra.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-xl" role="status">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/20 text-3xl">🏠</div>
        <h3 className="mt-4 font-serif text-2xl font-bold">Ký gửi thành công!</h3>
        <p className="mt-2 text-ink/70">
          Trang Nguyễn đã nhận thông tin và sẽ liên hệ xác nhận sớm. Cần gấp, gọi{" "}
          <a href={`tel:${SITE.phone}`} className="font-bold text-gold-dark">
            {SITE.phoneDisplay}
          </a>
          .
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-gold-dark underline">
          Ký gửi thêm một căn khác
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-2xl bg-white p-6 shadow-xl sm:p-8">
      <div>
        <label htmlFor="c-name" className="label">Họ và tên chủ nhà *</label>
        <input id="c-name" name="fullName" required minLength={2} maxLength={100} autoComplete="name" placeholder="Nguyễn Văn A" className="field" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-phone" className="label">Số điện thoại *</label>
          <input id="c-phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" pattern="^(\+84|0)[0-9\s.\-]{9,13}$" placeholder="0912 345 678" className="field" />
        </div>
        <div>
          <label htmlFor="c-ward" className="label">Địa chỉ/ (nơi có nhà) *</label>
          <input id="c-ward" name="ward" required maxLength={150} placeholder="Ví dụ: 48 đường số 14, phường Tân Hưng" className="field" />
        </div>
      </div>

      <div>
        <span className="label">Hình ảnh nhà, sổ hồng &amp; CCCD *</span>
        <label
          htmlFor="c-files"
          className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gold/60 bg-sand/50 px-4 py-8 text-center transition hover:bg-sand"
        >
          <span className="text-3xl">📷</span>
          <span className="mt-2 text-sm font-semibold">{busy ? "Đang xử lý ảnh…" : "Bấm để chọn hoặc chụp ảnh"}</span>
          <span className="mt-1 text-xs text-ink/50">
            Ảnh nhà • Sổ hồng (các trang) • CCCD chủ sở hữu — tối đa {MAX_FILES} ảnh
          </span>
        </label>
        <input
          ref={inputRef}
          id="c-files"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
          multiple
          className="sr-only"
          onChange={(e) => addFiles(e.target.files)}
        />

        {items.length > 0 && (
          <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
            {items.map((i, idx) => (
              <li key={i.id} className="relative aspect-square overflow-hidden rounded-lg bg-sand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={i.url} alt={`Ảnh tải lên ${idx + 1}`} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeItem(i.id)}
                  aria-label={`Xóa ảnh ${idx + 1}`}
                  className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink/80 text-xs text-white hover:bg-brand-red"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-2 text-xs text-ink/50">
          🔒 Giấy tờ chỉ dùng để đối chiếu thông tin chính chủ trên sổ hồng, không chia sẻ cho bên thứ ba.
        </p>
      </div>

      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "error" && error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <button type="submit" disabled={status === "loading" || busy} className="btn-gold w-full !py-4 text-base">
        {status === "loading" ? "Đang gửi…" : "🏠 Gửi thông tin ký gửi"}
      </button>
    </form>
  );
}
