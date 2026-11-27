import { Section, Container, Grid } from '@/components/layout';
import type { SectionBackground } from '@/components/layout/section';
import { Text } from '@/components/typography';
import { Reveal } from './reveal';
import { VideoFeature } from './video-feature';
import type { LauraVideo } from '@/lib/video';

/**
 * VideoWords — the shared "in her words" block: Laura's short talking pieces
 * presented as vertical cards. One clip reads as a feature (heading left, frame
 * right); two or three as a quiet grid. Same editorial rhythm, motion and
 * framing as the rest of the site — the clips are content, never chrome.
 */
export interface VideoWordsItem {
  video: LauraVideo;
  title: string;
}

export interface VideoWordsProps {
  eyebrow: string;
  heading: string;
  playLabel: string;
  items: VideoWordsItem[];
  background?: SectionBackground;
}

export function VideoWords({
  eyebrow,
  heading,
  playLabel,
  items,
  background = 'transparent',
}: VideoWordsProps) {
  if (items.length === 0) return null;
  const single = items.length === 1;

  if (single) {
    const item = items[0]!;
    return (
      <Section background={background} className="overflow-hidden">
        <Container>
          <Grid md={12} gap={64} className="items-center">
            <div className="md:col-span-6">
              <Reveal>
                <Text variant="label" as="p" className="mb-[var(--space-24)]">
                  {eyebrow}
                </Text>
                <Text as="h2" variant="display-m" className="max-w-[16ch]">
                  {heading}
                </Text>
              </Reveal>
            </div>
            <Reveal
              variant="image"
              delay={0.1}
              className="mx-auto w-full max-w-[20rem] md:col-span-4 md:col-start-9"
            >
              <VideoFeature
                video={item.video}
                title={item.title}
                playLabel={playLabel}
              />
            </Reveal>
          </Grid>
        </Container>
      </Section>
    );
  }

  const cols =
    items.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';

  return (
    <Section background={background} className="overflow-hidden">
      <Container>
        <Reveal className="mb-[var(--space-64)] max-w-[40rem]">
          <Text variant="label" as="p" className="mb-[var(--space-24)]">
            {eyebrow}
          </Text>
          <Text as="h2" variant="display-m">
            {heading}
          </Text>
        </Reveal>
        <div
          className={`mx-auto grid grid-cols-1 gap-x-[var(--space-40)] gap-y-[var(--space-64)] ${
            items.length === 2 ? 'max-w-[42rem]' : 'max-w-[62rem]'
          } ${cols}`}
        >
          {items.map((it, i) => (
            <Reveal
              key={it.video.src}
              variant="image"
              delay={i * 0.08}
              className="mx-auto w-full max-w-[20rem]"
            >
              <VideoFeature
                video={it.video}
                title={it.title}
                playLabel={playLabel}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
