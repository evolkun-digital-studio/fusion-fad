import "server-only";

import { articles as fallbackArticles, type Article } from "./data";
import { getDatabase } from "./mongodb";

type ArticleDocument = Article & { status?: "draft" | "published"; publishedAt?: Date };

const isArticle = (value: Partial<ArticleDocument>): value is ArticleDocument =>
  typeof value.slug === "string" &&
  typeof value.title === "string" &&
  typeof value.dek === "string" &&
  typeof value.category === "string" &&
  typeof value.author === "string" &&
  typeof value.date === "string" &&
  typeof value.read === "string" &&
  typeof value.image === "string" &&
  Array.isArray(value.body) &&
  value.body.every((paragraph) => typeof paragraph === "string");

const plainArticle = (article: ArticleDocument): Article => ({
  slug: article.slug,
  title: article.title,
  dek: article.dek,
  category: article.category,
  author: article.author,
  date: article.date,
  read: article.read,
  image: article.image,
  body: article.body,
});

export async function getPublishedArticles(): Promise<Article[]> {
  if (!process.env.MONGODB_URI) return fallbackArticles;
  try {
    const db = await getDatabase();
    const documents = await db.collection<ArticleDocument>("articles").find({ status: "published" }).sort({ publishedAt: -1 }).toArray();
    const published = documents.filter(isArticle).map(plainArticle);
    return published.length ? published : fallbackArticles;
  } catch (error) {
    console.error("Could not load MongoDB articles; using bundled stories.", error);
    return fallbackArticles;
  }
}

export async function getArticleBySlug(slug: string) {
  const articles = await getPublishedArticles();
  return articles.find((article) => article.slug === slug) ?? null;
}

