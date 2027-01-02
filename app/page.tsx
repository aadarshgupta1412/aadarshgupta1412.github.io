import { CopyEmail } from '@/components/CopyEmail';
import { EmailLink } from '@/components/EmailLink';
import { Hero } from '@/components/home/Hero';
import { Work } from '@/components/home/Work';
import { JsonLd } from '@/components/JsonLd';
import { NoteList } from '@/components/NoteList';
import { Container } from '@/components/Page';
import { PhotoImage } from '@/components/PhotoImage';
import { TextLink } from '@/components/TextLink';
import { SocialLinks } from '@/components/SocialLinks';
import { PHOTOS } from '@/content/photos';
import { SITE } from '@/content/site';
import { pageMetadata, personSchema } from '@/lib/seo';

export const metadata = {
  ...pageMetadata({ title: SITE.title, description: SITE.description, path: '/', type: 'profile' }),
  title: { absolute: SITE.title },
};

const PRINTS = [
  { id: 'nag-tibba', tilt: '-rotate-2' },
  { id: 'kuari-night', tilt: 'rotate-1 sm:mt-10' },
  { id: 'confluence', tilt: '-rotate-1 sm:mt-3' },
];

export default function Home() {
  return (
    <>
      <JsonLd data={personSchema} />
      <Hero />

      <section data-bird="projects" className="mt-24 md:mt-36" aria-labelledby="work">
        <Container>
          <h2 id="work" className="section-title mb-14 md:mb-20">What I’ve been working on</h2>
          <Work />
        </Container>
      </section>

      <section data-bird="photography" className="mt-28 md:mt-40" aria-labelledby="photos">
        <Container>
          <h2 id="photos" className="section-title mb-3">And then I go for a walk</h2>
          <p className="mb-10 max-w-[56ch] text-lg">
            Treks in Uttarakhand and Karnataka, mostly.{' '}
            <TextLink href="/photography/">All the photos</TextLink>
          </p>
          <ul className="grid gap-8 sm:grid-cols-3 sm:gap-6">
            {PRINTS.map(({ id, tilt }) => {
              const photo = PHOTOS.find((item) => item.id === id)!;
              return (
                <li key={id} className={tilt}>
                  <TextLink href="/photography/" plain className="photo-print">
                    <PhotoImage photo={photo} sizes="(min-width: 640px) 330px, 90vw" className="aspect-[4/3] object-cover" />
                    <span className="photo-caption">{photo.title}. {photo.note}</span>
                  </TextLink>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section data-bird="blog" className="mt-28 md:mt-40" aria-labelledby="notes">
        <Container>
          <h2 id="notes" className="section-title mb-8">Things I wrote down</h2>
          <NoteList headingLevel="h3" limit={3} />
          <p className="mt-6 text-lg"><TextLink href="/blog/">All the notes</TextLink></p>
        </Container>
      </section>

      <section data-bird="contact" className="mt-28 md:mt-40" aria-labelledby="contact">
        <Container>
          <h2 id="contact" className="section-title mb-4">Say hello</h2>
          <p className="max-w-[56ch] text-lg">
            Send me a strange agent run, a question about sleep, or a trail near Bangalore I should walk.
          </p>
          <div className="mb-4 mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <p className="text-xl font-bold sm:text-2xl"><EmailLink className="text-link" /></p>
            <CopyEmail />
          </div>
          <SocialLinks />
        </Container>
      </section>
    </>
  );
}
