import { useState } from "react";

interface Props {
  src: string;
  alt: string;
  className?: string;
  fallback?: string;
  eager?: boolean;
}

/** Image that never shows a broken icon: falls back to a coloured tile if the URL fails. */
export default function Img({ src, alt, className = "", fallback = "☕", eager = false }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={alt}>
        {fallback}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
