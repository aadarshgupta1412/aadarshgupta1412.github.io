import { EmailLink } from '@/components/EmailLink';
import { SocialIcon } from '@/components/icons';
import { Page } from '@/components/Page';
import { TextLink } from '@/components/TextLink';
import { SOCIAL_LINKS } from '@/content/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact',
  description: 'Get in touch with Aadarsh Gupta, AI engineer in Bangalore, by email, LinkedIn or GitHub.',
  path: '/contact/',
});

export default function ContactPage() {
  return (
    <Page
      width="narrow"
      title="Say hello"
      intro="I’m in Bangalore, and email is the best way to reach me. Tell me about an agent that misbehaved, a question about the sleep work, or a trail I should walk."
    >
      <p className="mb-14 break-words font-display text-2xl font-bold sm:text-4xl">
        <EmailLink className="text-link" />
      </p>
      <h2 className="mb-4 text-xl">Elsewhere</h2>
      <ul className="space-y-1">
        {SOCIAL_LINKS.map(({ name, url, icon }) => (
          <li key={name}>
            <TextLink href={url} plain className="group inline-flex min-h-11 items-center gap-3 text-lg text-ink">
              <SocialIcon name={icon} />
              <span className="group-link underline-offset-4">{name}</span>
            </TextLink>
          </li>
        ))}
      </ul>
    </Page>
  );
}
