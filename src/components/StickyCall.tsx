import { SITE } from "@/lib/site";

export default function StickyCall() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-gold/30 bg-ink/95 p-3 backdrop-blur md:hidden">
      <a href={`tel:${SITE.phone}`} className="btn-gold flex-1">
        📞 Gọi ngay
      </a>
      <a
        href={`https://zalo.me/${SITE.phone}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-outline flex-1"
      >
        💬 Zalo
      </a>
    </div>
  );
}
