import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles } from "@/lib/data";
import { getArticleBySlug, getPublishedArticles } from "@/lib/content";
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
  const a = await getArticleBySlug(slug);
  return a ? { title: a.title, description: a.dek } : {};
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const [a, published] = await Promise.all([getArticleBySlug(slug), getPublishedArticles()]);
  if (!a) notFound();
  const more = published.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <article>
      <ReadProgress />
      <header className="g12 article-hero">
        <div className="ah-text">
          <p className="sh-label">{a.category}</p>
          <Reveal as="h1" className="display h1" trigger="load" delay={0.2}>
            {a.title}
          </Reveal>
          <Reveal as="p" className="lead" trigger="load" delay={0.35}>
            {a.dek}
          </Reveal>
          <div className="ah-byline">
            <span className="ah-avatar" aria-hidden>
              {a.author.split(" ").map((w) => w[0]).join("").slice(0, 2)}
            </span>
            <div>
              <p className="ah-author">By {a.author}</p>
              <p className="ah-date">
                <time>{a.date}</time> <span aria-hidden>·</span> {a.read} read
              </p>
            </div>
          </div>
        </div>
        <Parallax className="ah-media" src={a.image} alt={a.title} seed={a.slug} amount={4} priority />
      </header>

      <div className="container article-body">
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
