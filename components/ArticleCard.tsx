import Media from "./Media";
import { TransitionLink } from "./Transition";
import type { Article } from "@/lib/data";

export default function ArticleCard({ a, className = "", size = "h3" }: { a: Article; className?: string; size?: "h2" | "h3" }) {
  return (
    <TransitionLink href={`/journal/${a.slug}`} className={`card ${className}`} data-cursor="Read">
      <div className="card-media">
        <Media src={a.image} alt={a.title} seed={a.slug} />
      </div>
      <div className="card-meta">
        <span>{a.category}</span>
        <span>{a.read}</span>
      </div>
      <h3 className={`display ${size} card-title`}>{a.title}</h3>
      <p className="card-dek">{a.dek}</p>
    </TransitionLink>
  );
}
