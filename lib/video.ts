/**
 * Video registry — Laura's short talking pieces (vertical 9:16, web-optimised
 * from the studio session). Each entry is a self-contained clip with its poster.
 * Copy (titles) resolves from the `video.clips.<key>` message namespace.
 */
export interface LauraVideo {
  src: string;
  poster: string;
  width: number;
  height: number;
}

const DIR = '/assets/videos/laura';
const clip = (slug: string): LauraVideo => ({
  src: `${DIR}/${slug}.mp4`,
  poster: `${DIR}/${slug}.jpg`,
  width: 1080,
  height: 1920,
});

export const VIDEO = {
  renacer: clip('laura-01-renacer'),
  historia: clip('laura-02-tu-historia'),
  diagnostico: clip('laura-03-diagnostico-marca'),
  estrategia: clip('laura-04-estrategia'),
  comunidad: clip('laura-05-comunidad'),
  activaciones: clip('laura-06-activaciones'),
  experiencias: clip('laura-07-experiencias'),
  presencia: clip('laura-08-presencia'),
  coherencia: clip('laura-09-coherencia'),
  proyeccion: clip('laura-10-proyeccion'),
} as const;

export type VideoKey = keyof typeof VIDEO;
