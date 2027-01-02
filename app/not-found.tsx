import type { Metadata } from 'next';
import { Page } from '@/components/Page';
import { TextLink } from '@/components/TextLink';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <Page
      title="Off the trail"
      intro={<>There’s no page here. You could <TextLink href="/">head home</TextLink>, or see <TextLink href="/projects/">what I work on</TextLink>.</>}
    >
      {null}
    </Page>
  );
}
