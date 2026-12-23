import type { MediaItem } from "@/content/types";

/** An image, or a muted looping video when the file is an mp4 or webm. */
export const Media = ({ src, alt, className }: MediaItem & { className?: string }) =>
  /\.(mp4|webm)$/.test(src) ? (
    <video className={className} src={src} aria-label={alt || undefined} autoPlay loop muted playsInline />
  ) : (
    <img className={className} src={src} alt={alt} decoding="async" />
  );
