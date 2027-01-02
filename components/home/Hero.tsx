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
              I’m the founding AI engineer at <TextLink href={PROFILE.companyUrl}>{PROFILE.company}</TextLink> in
              Bangalore. AI agents leave long recordings of what they did, and I build the tools that find the step
              where one went wrong.
            </p>
            <p>
              Before that I spent a year at <TextLink href="https://thena.ai">Thena</TextLink> building customer
              support agents, and learned how much trouble two of them can cause on one ticket.
            </p>
            <p>The squiggles began with sleep recordings at IIT Delhi. The last one below is just a hill I like the look of.</p>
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
