'use client';

interface MediaPreviewProps {
  url?: string;
  type?: string;
  alt?: string;
  className?: string;
  controls?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
}

export function isVideoMedia(url?: string, type?: string) {
  if (type === 'video') return true;
  if (!url) return false;
  return /\.(mp4|webm|ogg|mov)(\?|$)/i.test(url);
}

export default function MediaPreview({
  url,
  type,
  alt = 'Media Printex',
  className = 'w-full h-full object-cover',
  controls = false,
  autoPlay = false,
  loop = false,
  muted = true,
}: MediaPreviewProps) {
  const src = url || 'https://placehold.co/800x600?text=Printex';

  if (isVideoMedia(url, type)) {
    return (
      <video
        src={src}
        className={className}
        controls={controls}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        playsInline
      />
    );
  }

  return <img src={src} alt={alt} className={className} />;
}