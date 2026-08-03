"use client";

import { useEffect, useRef } from "react";
import type { VideoHTMLAttributes } from "react";

type HlsVideoProps = {
  /** Path to the HLS playlist, e.g. "/hls/vid-1/master.m3u8". */
  src: string;
  /** Progressive fallback used when HLS can't play (very old browsers). */
  fallbackSrc?: string;
} & Omit<VideoHTMLAttributes<HTMLVideoElement>, "src">;

/**
 * Plays an HLS (.m3u8) stream with graceful degradation:
 *  - Safari / iOS play HLS natively via the source URL.
 *  - Everything else uses hls.js (loaded on demand).
 *  - Anything without HLS support falls back to the progressive mp4.
 *
 * Designed as a drop-in for the muted, looping background clips on the site.
 */
export function HlsVideo({
  src,
  fallbackSrc,
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  preload = "metadata",
  ...rest
}: HlsVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Safari & iOS: native HLS. Just point the element at the playlist.
    const canPlayNative = video.canPlayType("application/vnd.apple.mpegurl");
    if (canPlayNative) {
      video.src = src;
      return;
    }

    let destroyed = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let hls: any;

    import("hls.js")
      .then(({ default: Hls }) => {
        if (destroyed) return;

        if (Hls.isSupported()) {
          hls = new Hls({ enableWorker: true, lowLatencyMode: false });
          hls.loadSource(src);
          hls.attachMedia(video);
          return;
        }

        // No HLS at all — fall back to progressive mp4 if provided.
        if (fallbackSrc) {
          video.src = fallbackSrc;
        }
      })
      .catch(() => {
        if (!destroyed && fallbackSrc) video.src = fallbackSrc;
      });

    return () => {
      destroyed = true;
      if (hls) hls.destroy();
    };
  }, [src, fallbackSrc]);

  return (
    <video
      ref={videoRef}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      preload={preload}
      {...rest}
    />
  );
}
