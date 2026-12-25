"use client";

import { useState, type ReactNode } from "react";

/**
 * Photo slot. Shows the image at `src` (for example /photos/portrait.jpg).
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

  if (failed) {
    return <>{children ?? null}</>;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={`h-full w-full object-cover ${className}`}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
