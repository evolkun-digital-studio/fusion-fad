"use client";

import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  seed?: string;
  className?: string;
  priority?: boolean;
};

/** Plain <img> with a graceful fallback, so the demo never shows a broken image. */
export default function Media({ src, alt, seed = "fusionfad", className, priority }: Props) {
  const [url, setUrl] = useState(src);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setUrl(`https://picsum.photos/seed/${encodeURIComponent(seed)}/1200/1600?grayscale`)}
    />
  );
}
