export const SITE = {
  name: "Nhà Phố Quận 7",
  shortName: "Trang Nguyễn",
  parent: "Trang Nguyễn Real Estate",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nhaphoquan7.vn",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "0939046748",
  phoneDisplay: "0939.046.748",
  zalo: "https://zalo.me/0939046748",
  title: "Nhà phố Quận 7 – Mua bán, cho thuê, ký gửi | Trang Nguyễn Real Estate",
  description:
    "Trang Nguyễn Real Estate – chuyên nhà phố Quận 7 và lân cận. Tư vấn mua bán, cho thuê, ký gửi nhà phố, pháp lý rõ ràng. Có chứng chỉ hành nghề môi giới bất động sản do Sở Xây dựng TP.HCM cấp.",
  keywords: [
    "nhà phố quận 7",
    "mua nhà phố quận 7",
    "bán nhà phố quận 7",
    "cho thuê nhà phố quận 7",
    "ký gửi nhà phố",
    "môi giới bất động sản quận 7",
    "Trang Nguyễn Real Estate",
    "nhà phố Phú Mỹ Hưng",
    "nhà phố Nhà Bè",
  ],
} as const;

export const NAV = [
  { href: "/", label: "Trang chủ" },
  { href: "/ky-gui", label: "Ký gửi BĐS" },
  { href: "/bai-viet", label: "Bài viết" },
] as const;
