type Field = { name: string; value: string; inline?: boolean };

type SendArgs = {
  webhookUrl: string | undefined;
  title: string;
  color: number;
  fields: Field[];
  files?: File[];
  footer?: string;
};

const MAX_DISCORD_FILE = 9.5 * 1024 * 1024; // Discord mặc định cho 10MB / request

/**
 * Gửi embed (kèm file ảnh nếu có) tới Discord Webhook.
 * Discord giới hạn 10 file / message và ~10MB tổng dung lượng, nên ta chia thành nhiều message nếu cần.
 */
export async function sendToDiscord({
  webhookUrl,
  title,
  color,
  fields,
  files = [],
  footer,
}: SendArgs): Promise<void> {
  if (!webhookUrl) throw new Error("Chưa cấu hình Discord webhook");

  const embed = {
    title,
    color,
    fields: fields.map((f) => ({
      name: f.name.slice(0, 256),
      value: (f.value || "—").slice(0, 1024),
      inline: f.inline ?? false,
    })),
    footer: footer ? { text: footer } : undefined,
    timestamp: new Date().toISOString(),
  };

  // Chia file thành các lô <= 10 file và <= ~9.5MB
  const batches: File[][] = [];
  let cur: File[] = [];
  let size = 0;
  for (const f of files) {
    if (cur.length >= 10 || size + f.size > MAX_DISCORD_FILE) {
      if (cur.length) batches.push(cur);
      cur = [];
      size = 0;
    }
    cur.push(f);
    size += f.size;
  }
  if (cur.length) batches.push(cur);
  if (batches.length === 0) batches.push([]);

  for (let i = 0; i < batches.length; i++) {
    const body = new FormData();
    const payload: Record<string, unknown> = {
      allowed_mentions: { parse: [] },
    };
    if (i === 0) {
      payload.embeds = [embed];
    } else {
      payload.content = `📎 Tiếp tục file đính kèm (${i + 1}/${batches.length}) – ${title}`;
    }
    body.append("payload_json", JSON.stringify(payload));

    for (let j = 0; j < batches[i].length; j++) {
      const f = batches[i][j];
      const ext = (f.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
      body.append(`files[${j}]`, f, `anh-${i * 10 + j + 1}.${ext || "jpg"}`);
    }

    const res = await fetch(`${webhookUrl}?wait=true`, { method: "POST", body });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`Discord ${res.status}: ${text.slice(0, 200)}`);
    }
  }
}
