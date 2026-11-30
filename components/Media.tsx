"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  seed?: string;
  className?: string;
  priority?: boolean;
  mediaType?: "image" | "video";
  videoControls?: boolean;
};

/** Optimized image with a graceful fallback, so the demo never shows a broken image. */
export default function Media({ src, alt, seed = "fusionfad", className, priority, mediaType = "image", videoControls = false }: Props) {
  const [url, setUrl] = useState(src);
  // Follow a new src (the fallback below only replaces the current one after an error).
  const [prev, setPrev] = useState(src);
  if (src !== prev) {
    setPrev(src);
    setUrl(src);
  }
  const bypassOptimizer = url.startsWith("data:") || url.startsWith("blob:");

  if (mediaType === "video") {
    return (
      <video
        src={url}
        aria-label={alt}
        className={`h-full w-full object-cover ${className || ""}`}
        controls={videoControls}
        autoPlay={!videoControls}
        muted
        loop={!videoControls}
        playsInline
        preload="metadata"
      />
    );
  }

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
