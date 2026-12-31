"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Photo slot. Serves responsive WebP variants (public/photos/webp/) with
 * the JPEG as fallback, fading in on load over the navy slot background.
 * If the file is missing, the fallback art shows when given.
 */
export function Photo({
  src,
  alt,
  className = "",
  priority = false,
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Cached images can finish before hydration attaches onLoad.
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) setLoaded(true);
  }, []);

  if (failed) {
    return <>{children ?? null}</>;
  }

  const stem = src.replace(/^\/photos\//, "").replace(/\.jpg$/, "");
  const isPhoto = src.startsWith("/photos/") && src.endsWith(".jpg");
  const srcSet = isPhoto
    ? [480, 900, 1400].map((w) => `/photos/webp/${stem}-${w}.webp ${w}w`).join(", ")
    : undefined;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imgRef}
      src={src}
      srcSet={srcSet}
      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 900px"
      alt={alt}
      className={`h-full w-full object-cover transition-opacity duration-700 ease-out ${
        loaded ? "opacity-100" : "opacity-0"
      } ${className}`}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
    />
  );
}
