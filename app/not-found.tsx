import type { Metadata } from 'next';
import { Page } from '@/components/Page';
import { TextLink } from '@/components/TextLink';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <Page
      title="Off the trail"
      intro={<>There’s no page here. The bird has a map, or you can <TextLink href="/">head home</TextLink>.</>}
    >
      {null}
    </Page>
  );
}
