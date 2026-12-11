import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { POSTS, formatDate, getPost } from "@/lib/posts";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `${SITE.url}/bai-viet/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/bai-viet/${post.slug}` },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: [{ url: "/images/og.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: "vi-VN",
      image: `${SITE.url}/images/og.jpg`,
      mainEntityOfPage: `${SITE.url}/bai-viet/${post.slug}`,
      author: { "@type": "Organization", name: SITE.name },
      publisher: {
        "@type": "Organization",
        name: SITE.name,
        logo: { "@type": "ImageObject", url: `${SITE.url}/images/logo.jpg` },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Bài viết", item: `${SITE.url}/bai-viet` },
        { "@type": "ListItem", position: 3, name: post.title, item: `${SITE.url}/bai-viet/${post.slug}` },
      ],
    },
  ];

  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <JsonLd data={ld} />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-ink/50">
          <Link href="/" className="hover:text-gold-dark">Trang chủ</Link> /{" "}
          <Link href="/bai-viet" className="hover:text-gold-dark">Bài viết</Link>
        </nav>

        <header className="mt-6">
          <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold-dark">{post.tag}</span>
          <h1 className="mt-4 font-serif text-3xl font-extrabold leading-tight sm:text-4xl">{post.title}</h1>
          <time dateTime={post.date} className="mt-3 block text-sm text-ink/50">
            Đăng ngày {formatDate(post.date)} • {SITE.name}
          </time>
        </header>

        <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/85">
          {post.blocks.map((b, i) => {
            if (b.type === "h2")
              return (
                <h2 key={i} className="pt-4 font-serif text-2xl font-bold text-ink">
                  {b.text}
                </h2>
              );
            if (b.type === "ul")
              return (
                <ul key={i} className="space-y-2.5">
                  {b.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <span className="mt-1 text-gold-dark">✔</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              );
            return <p key={i}>{b.text}</p>;
          })}
        </div>

        <aside className="mt-12 rounded-2xl bg-ink p-7 text-center text-white">
          <p className="font-serif text-2xl font-bold">Sẵn sàng bứt phá thu nhập?</p>
          <p className="mt-2 text-white/70">Đăng ký ngay hoặc gọi hotline để được tư vấn.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href="/#dang-ky" className="btn-gold">📩 Đăng ký tư vấn</Link>
            <a href={`tel:${SITE.phone}`} className="btn-outline">📞 {SITE.phoneDisplay}</a>
          </div>
        </aside>

        {related.length > 0 && (
          <section className="mt-12" aria-labelledby="lien-quan">
            <h2 id="lien-quan" className="font-serif text-2xl font-bold">Bài viết liên quan</h2>
            <ul className="mt-4 space-y-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/bai-viet/${p.slug}`} className="font-semibold text-gold-dark hover:underline">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </>
  );
}
