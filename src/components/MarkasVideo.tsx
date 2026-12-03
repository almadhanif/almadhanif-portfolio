'use client';

import { useEffect, useRef } from 'react';

type Props = { video: string; poster: string; alt: string; caption?: string; priority?: boolean };

/**
 * Klip loop demo Markas. Diputar hanya saat terlihat (IntersectionObserver); dengan prefers-reduced-motion
 * klip tidak berputar sendiri (poster + kontrol bawaan). Tanpa JS: poster tetap tampil.
 */
export function MarkasVideo({ video, poster, alt, caption, priority }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.controls = true; // tanpa gerak otomatis: poster + kontrol bawaan
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) void el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
      <video
        ref={ref}
        poster={poster}
        aria-label={alt}
        width={1280}
        height={720}
        muted
        loop
        playsInline
        preload={priority ? 'auto' : 'metadata'}
        className="block aspect-video h-auto w-full bg-[#f6f4ef] object-cover"
      >
        <source src={video} type="video/webm" />
      </video>
      {caption ? <figcaption className="border-t border-line bg-surface-alt px-4 py-2.5 text-[12.5px] font-semibold text-muted">{caption}</figcaption> : null}
    </figure>
  );
}
