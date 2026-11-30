"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  seed?: string;
  className?: string;
  priority?: boolean;
};

/** Optimized image with a graceful fallback, so the demo never shows a broken image. */
export default function Media({ src, alt, seed = "fusionfad", className, priority }: Props) {
  const [url, setUrl] = useState(src);
  const bypassOptimizer = url.startsWith("data:") || url.startsWith("blob:");

  return (
    <Image
      src={url}
      alt={alt}
      width={1200}
      height={1600}
      sizes="100vw"
      className={className}
      preload={priority}
      unoptimized={bypassOptimizer}
      onError={() => setUrl(`https://picsum.photos/seed/${encodeURIComponent(seed)}/1200/1600?grayscale`)}
    />
  );
}
