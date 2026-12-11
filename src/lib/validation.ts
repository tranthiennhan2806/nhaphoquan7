export const PHONE_RE = /^(0|\+84)(3|5|7|8|9)\d{8}$/;

export function normalizePhone(raw: string): string {
  return raw.replace(/[\s.\-()]/g, "");
}

export function isValidPhone(raw: string): boolean {
  return PHONE_RE.test(normalizePhone(raw));
}

export function clean(v: FormDataEntryValue | null | undefined, max = 300): string {
  return String(v ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, max);
}

/** Chặn @everyone / @here / mention trong nội dung gửi lên Discord */
export function safeDiscord(text: string): string {
  return text.replace(/@/g, "@​");
}

export function isValidDob(iso: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return false;
  const age = (Date.now() - d.getTime()) / (365.25 * 24 * 3600 * 1000);
  return age >= 16 && age <= 70;
}

export const MAX_FILES = 10;
export const MAX_FILE_SIZE = 8 * 1024 * 1024; // 8MB / file (Discord webhook giới hạn ~10MB/request ở server thường)
export const MAX_TOTAL_SIZE = 24 * 1024 * 1024;
export const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];
