import { CopyEmail } from '@/components/CopyEmail';
import { EmailLink } from '@/components/EmailLink';
import { Icon } from '@/components/icons';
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
      <div className="mb-14 flex flex-wrap items-center gap-x-6 gap-y-4">
        <p className="break-words text-2xl font-bold sm:text-4xl">
          <EmailLink className="text-link" />
        </p>
        <CopyEmail />
      </div>
      <h2 className="mb-4 text-xl">Elsewhere</h2>
      <ul className="border-t border-hairline">
        {SOCIAL_LINKS.map(({ name, url, icon, about }) => (
          <li key={name} className="border-b border-hairline">
            <TextLink href={url} plain className="group flex items-center gap-4 py-4 sm:gap-5">
              <span className="text-ink transition-colors group-hover:text-river"><Icon name={icon} size={26} /></span>
              <span>
                <span className="group-link block text-lg font-bold leading-snug text-ink underline-offset-4">{name}</span>
                <span className="block text-[15px] leading-snug">{about}</span>
              </span>
            </TextLink>
          </li>
        ))}
      </ul>
    </Page>
  );
}
