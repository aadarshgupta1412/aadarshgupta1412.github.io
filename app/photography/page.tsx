import { Page } from '@/components/Page';
import { PhotoGallery } from '@/components/PhotoGallery';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Photos from treks across India',
  description:
    'Photographs by Aadarsh Gupta from Kuari Pass, Nag Tibba, Devprayag, Kudremukh, Netravati, Hampi and Pondicherry.',
  path: '/photography/',
});

export default function PhotographyPage() {
  return (
    <Page title="Photos" intro="Treks, temples and one flute player. Open any of them to see it properly.">
      <PhotoGallery />
    </Page>
  );
}
