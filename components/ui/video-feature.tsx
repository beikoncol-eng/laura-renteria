'use client';

import { useRef, useState } from 'react';
import type { LauraVideo } from '@/lib/video';

/**
 * VideoFeature — a single vertical (9:16) editorial video card. Shows the poster
 * with a quiet play affordance; on click it plays with sound and native
 * controls. Nothing autoplays, nothing loops — these are talking pieces, not
 * ambient background. `preload="none"` keeps the page light until the visitor
 * chooses to watch.
 */
export interface VideoFeatureProps {
  video: LauraVideo;
  /** Short caption shown under the frame; also the accessible play label. */
  title: string;
  playLabel: string;
}

export function VideoFeature({ video, title, playLabel }: VideoFeatureProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    const el = ref.current;
    if (!el) return;
    void el.play();
    setPlaying(true);
  };

  return (
    <figure className="group w-full">
      <div className="bg-cream relative aspect-[9/16] w-full overflow-hidden rounded-[10px] ring-1 ring-[color:var(--color-border)]">
        <video
          ref={ref}
          src={video.src}
          poster={video.poster}
          width={video.width}
          height={video.height}
          playsInline
          preload="none"
          controls={playing}
          onEnded={() => setPlaying(false)}
          className="h-full w-full object-cover"
        />
        {!playing && (
          <button
            type="button"
            onClick={start}
            aria-label={`${playLabel}: ${title}`}
            className="absolute inset-0 flex items-center justify-center bg-black/5 transition-colors duration-500 hover:bg-black/15 focus-visible:bg-black/15"
          >
            <span className="bg-paper/92 text-ink flex h-16 w-16 items-center justify-center rounded-full shadow-[0_10px_30px_-10px_rgba(20,20,20,0.5)] backdrop-blur-sm transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
              <svg
                width="20"
                height="22"
                viewBox="0 0 20 22"
                fill="currentColor"
                aria-hidden
                className="ml-[3px]"
              >
                <path d="M0 0l20 11L0 22z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      {title ? (
        <figcaption className="font-body text-muted pt-[var(--space-16)] text-[0.9375rem] leading-[1.5]">
          {title}
        </figcaption>
      ) : null}
    </figure>
  );
}
