import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-serif text-7xl font-extrabold text-gold">404</p>
      <h1 className="mt-4 text-2xl font-bold">Không tìm thấy trang</h1>
      <p className="mt-2 text-ink/70">Trang bạn tìm không tồn tại hoặc đã được di chuyển.</p>
      <Link href="/" className="btn-gold mt-6">Về trang chủ</Link>
    </section>
  );
}
