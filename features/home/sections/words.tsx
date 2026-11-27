import { useTranslations } from 'next-intl';
import { VideoWords } from '@/components/ui';
import { VIDEO } from '@/lib/video';

/**
 * In her words — a single featured clip on the Home page (brand coherence),
 * pairing Laura's voice with the manifesto. Content, not chrome.
 */
export function WordsFromLaura() {
  const t = useTranslations('video');
  return (
    <VideoWords
      eyebrow={t('eyebrow')}
      heading={t('homeHeading')}
      playLabel={t('play')}
      items={[{ video: VIDEO.coherencia, title: t('clips.coherencia') }]}
    />
  );
}
