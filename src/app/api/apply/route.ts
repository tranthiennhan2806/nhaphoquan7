import { NextResponse } from "next/server";
import { sendToDiscord } from "@/lib/discord";
import { clientIp, rateLimit } from "@/lib/rateLimit";
import { clean, isValidPhone, normalizePhone, safeDiscord } from "@/lib/validation";

export const runtime = "nodejs";

const VALID_NEEDS = [
  "Mua nhà phố",
  "Thuê nhà phố",
  "Bán / ký gửi nhà",
  "Cho thuê / ký gửi nhà",
] as const;

export async function POST(req: Request) {
  try {
    if (!rateLimit(`apply:${clientIp(req)}`, 5)) {
      return bad("Bạn gửi quá nhiều lần, vui lòng thử lại sau ít phút.", 429);
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) return bad("Dữ liệu không hợp lệ.");

    // Honeypot chống bot
    if (clean(body.website)) return NextResponse.json({ ok: true });

    const fullName = clean(body.fullName, 100);
    const phone = normalizePhone(clean(body.phone, 20));
    const need = clean(body.need, 100);
    const area = clean(body.area, 200);
    const budget = clean(body.budget, 100);

    if (fullName.length < 2) return bad("Vui lòng nhập họ tên.");
    if (!isValidPhone(phone)) return bad("Số điện thoại không hợp lệ.");
    if (!VALID_NEEDS.includes(need as (typeof VALID_NEEDS)[number])) return bad("Vui lòng chọn nhu cầu hợp lệ.");
    if (area.length < 2) return bad("Vui lòng nhập khu vực quan tâm.");

    await sendToDiscord({
      webhookUrl: process.env.DISCORD_WEBHOOK_LEAD,
      title: "🏠 KHÁCH ĐĂNG KÝ TƯ VẤN – NHÀ PHỐ QUẬN 7",
      color: 0xd4af37,
      fields: [
        { name: "👤 Họ tên", value: safeDiscord(fullName), inline: true },
        { name: "📞 Số điện thoại", value: phone, inline: true },
        { name: "🎯 Nhu cầu", value: need },
        { name: "📍 Khu vực", value: safeDiscord(area), inline: true },
        { name: "💰 Ngân sách", value: safeDiscord(budget || "—"), inline: true },
      ],
      footer: "Nhà Phố Quận 7 • Form đăng ký tư vấn",
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[apply]", e);
    return NextResponse.json(
      { ok: false, error: "Không gửi được thông tin, vui lòng thử lại hoặc gọi hotline." },
      { status: 500 },
    );
  }
}

function bad(error: string, status = 400) {
  return NextResponse.json({ ok: false, error }, { status });
}
