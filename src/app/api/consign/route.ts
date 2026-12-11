import { NextResponse } from "next/server";
import { sendToDiscord } from "@/lib/discord";
import { clientIp, rateLimit } from "@/lib/rateLimit";
import {
  ALLOWED_MIME,
  MAX_FILES,
  MAX_FILE_SIZE,
  MAX_TOTAL_SIZE,
  clean,
  isValidPhone,
  normalizePhone,
  safeDiscord,
} from "@/lib/validation";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    if (!rateLimit(`consign:${clientIp(req)}`, 4)) {
      return bad("Bạn gửi quá nhiều lần, vui lòng thử lại sau ít phút.", 429);
    }

    const form = await req.formData();

    if (clean(form.get("website"))) return NextResponse.json({ ok: true }); // honeypot

    const fullName = clean(form.get("fullName"), 100);
    const phone = normalizePhone(clean(form.get("phone"), 20));
    const ward = clean(form.get("ward"), 150);

    if (fullName.length < 2) return bad("Vui lòng nhập họ tên.");
    if (!isValidPhone(phone)) return bad("Số điện thoại không hợp lệ.");
    if (ward.length < 2) return bad("Vui lòng nhập phường.");

    const files = form.getAll("images").filter((f): f is File => f instanceof File && f.size > 0);
    if (files.length === 0) return bad("Vui lòng tải lên hình ảnh nhà và giấy tờ.");
    if (files.length > MAX_FILES) return bad(`Tối đa ${MAX_FILES} hình ảnh.`);

    let total = 0;
    for (const f of files) {
      const type = f.type || "";
      if (!ALLOWED_MIME.includes(type)) return bad("Chỉ chấp nhận ảnh JPG, PNG, WEBP.");
      if (f.size > MAX_FILE_SIZE) return bad("Mỗi ảnh tối đa 8MB.");
      total += f.size;
    }
    if (total > MAX_TOTAL_SIZE) return bad("Tổng dung lượng ảnh quá lớn.");

    await sendToDiscord({
      webhookUrl: process.env.DISCORD_WEBHOOK_CONSIGN,
      title: "🏠 KÝ GỬI BĐS MỚI – NHÀ PHỐ CHO THUÊ",
      color: 0xb3222a,
      fields: [
        { name: "👤 Chủ nhà", value: safeDiscord(fullName), inline: true },
        { name: "📞 Số điện thoại", value: phone, inline: true },
        { name: "📍 Phường", value: safeDiscord(ward), inline: true },
        { name: "🖼️ Số ảnh đính kèm", value: `${files.length} (ảnh nhà, sổ hồng, CCCD)`, inline: true },
      ],
      files,
      footer: "Nhà Phố Quận 7 • Form ký gửi BĐS",
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[consign]", e);
    return bad("Không gửi được thông tin, vui lòng thử lại hoặc gọi hotline.", 500);
  }
}

function bad(error: string, status = 400) {
  return NextResponse.json({ ok: false, error }, { status });
}
