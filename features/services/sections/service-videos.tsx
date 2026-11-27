import { useTranslations } from 'next-intl';
import { VideoWords } from '@/components/ui';
import { VIDEO, type VideoKey } from '@/lib/video';
import type { ServiceSlug } from '@/lib/domain';

/**
 * Service videos — Laura's talking pieces mapped to the consulting area they
 * belong to. Areas without a relevant clip (web design) render nothing.
 */
const SERVICE_VIDEOS: Partial<Record<ServiceSlug, VideoKey[]>> = {
  'creative-direction': ['coherencia', 'diagnostico', 'estrategia'],
  'digital-marketing': ['comunidad', 'activaciones', 'experiencias'],
  'image-consulting': ['presencia', 'proyeccion'],
};

export function ServiceVideos({ slug }: { slug: ServiceSlug }) {
  const t = useTranslations('video');
  const keys = SERVICE_VIDEOS[slug];
  if (!keys) return null;

  return (
    <VideoWords
      eyebrow={t('eyebrow')}
      heading={t('servicesHeading')}
      playLabel={t('play')}
      background="cream"
      items={keys.map((k) => ({
        video: VIDEO[k],
        title: t(`clips.${k}`),
      }))}
    />
  );
}
