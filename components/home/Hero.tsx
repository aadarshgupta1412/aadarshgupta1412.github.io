import { PROFILE } from '@/content/site';
import { TextLink } from '../TextLink';
import { OneLine } from './OneLine';

export function Hero() {
  return (
    <section className="pt-12 md:pt-20">
      <div className="mx-auto grid max-w-[1080px] items-center gap-x-16 gap-y-10 px-5 sm:px-8 md:grid-cols-[1fr_200px]">
        <div>
          <h1 className="hero-title mb-7">
            Hi, I’m Aadarsh&nbsp;Gupta. <br />
            I read squiggly lines for&nbsp;a&nbsp;living.
          </h1>
          <div className="max-w-[56ch] space-y-4 text-lg">
            <p>
              Right now I’m the founding AI engineer at{' '}
              <TextLink href={PROFILE.companyUrl}>{PROFILE.company}</TextLink> in Bangalore. When an AI agent does
              something strange, I build the tools that find the moment it went wrong.
            </p>
            <p>
              Before that I was at <TextLink href="https://thena.ai">Thena</TextLink>, putting agents into customer support, where the model turned out to be the easy
              part. Keeping two of them from grabbing the same ticket was harder.
            </p>
            <p>It all started with brain waves at IIT Delhi. On days off, it’s mountains.</p>
          </div>
        </div>

        <TextLink href="/photography/" plain className="photo-print w-40 rotate-2 justify-self-start md:w-full">
          <img
            src={PROFILE.portrait}
            width={400}
            height={400}
            alt="Aadarsh Gupta smiling in front of a bright green moss wall"
            fetchPriority="high"
          />
          <span className="photo-caption">me, usually behind the camera</span>
        </TextLink>
      </div>

      <OneLine />
    </section>
  );
}
