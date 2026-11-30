import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles } from "@/lib/data";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import ArticleCard from "@/components/ArticleCard";
import ReadProgress from "@/components/ReadProgress";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.dek } : {};
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <article>
      <ReadProgress />
      <header className="container article-hero">
        <p className="eyebrow">{a.category}</p>
        <Reveal as="h1" className="display h1" trigger="load" delay={0.2}>
          {a.title}
        </Reveal>
        <Reveal as="p" className="lead" trigger="load" delay={0.4}>
          {a.dek}
        </Reveal>
      </header>

      <Parallax className="article-media" src={a.image} alt={a.title} seed={a.slug} amount={15} priority />

      <div className="container article-body">
        <aside className="byline">
          <strong>{a.author}</strong>
          <span>{a.date}</span>
          <span>{a.read} read</span>
        </aside>
        <div className="prose">
          {a.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      <section className="container section" style={{ paddingTop: 0 }}>
        <div className="hairline" style={{ marginBottom: "3rem" }} />
        <h2 className="display h2" style={{ marginBottom: "3rem" }}>
          Keep <span className="italic">reading</span>
        </h2>
        <div className="list">
          {more.map((m) => (
            <ArticleCard key={m.slug} a={m} />
          ))}
        </div>
      </section>
    </article>
  );
}
