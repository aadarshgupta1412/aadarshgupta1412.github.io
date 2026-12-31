import { SOCIAL_LINKS } from '@/content/site';
import { EmailLink } from './EmailLink';
import { Icon, type IconName } from './icons';
import { TextLink } from './TextLink';

const LINK = 'group inline-flex min-h-11 items-center gap-2 text-ink';

function Label({ icon, name }: { icon: IconName; name: string }) {
  return (
    <>
      <Icon name={icon} size={18} />
      <span className="group-link underline-offset-4">{name}</span>
    </>
  );
}

/** Icons and names in a row, for the footer and other tight spots. */
export function SocialLinks({ withEmail = false, className = '' }: { withEmail?: boolean; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 ${className}`}>
      {withEmail && (
        <li><EmailLink className={LINK}><Label icon="email" name="Email" /></EmailLink></li>
      )}
      {SOCIAL_LINKS.map(({ name, url, icon }) => (
        <li key={name}>
          <TextLink href={url} plain className={LINK}><Label icon={icon} name={name} /></TextLink>
        </li>
      ))}
    </ul>
  );
}
