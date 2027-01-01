import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import ApplyBand from '@/components/ApplyBand';
import PageHeader from '@/components/PageHeader';
import { team } from '@/lib/team';

export const metadata = {
  title: 'Management team',
  description: 'Meet the people who run Demfagbs Global Finance, with experience from First Bank, Zenith Bank, Ecobank, UBA and Polaris Bank.',
};

function Highlights({ items }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 text-ink-soft marker:text-bronze">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function Profile({ member }) {
  return (
    <details className="group mt-3">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-display font-medium text-leaf underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
        Read full profile<span className="sr-only"> of {member.name}</span>
        <ChevronDown aria-hidden className="size-4 transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <div className="max-w-3xl space-y-4 pt-3 text-ink-soft">
        {member.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </details>
  );
}

export default function Team() {
  const leaders = team.filter((member) => member.photo);
  const others = team.filter((member) => !member.photo);

  return (
    <>
      <PageHeader
        title="The people you will deal with"
        lead="Our team has worked at First Bank, Zenith Bank, Ecobank, UBA and Polaris Bank, and now puts that experience to work for small businesses."
      />

      <section className="bg-white py-16 md:py-24">
        <div className="wrap space-y-16 md:space-y-24">
          {leaders.map((lead, index) => (
            <article key={lead.name} className="grid items-start gap-8 md:grid-cols-[18rem_1fr] md:gap-12 lg:grid-cols-[24rem_1fr] lg:gap-16">
              <div className="relative aspect-square w-full max-w-sm overflow-hidden rounded-lg">
                <Image src={lead.photo} alt={lead.name} fill preload={index === 0} sizes="(min-width: 1024px) 24rem, (min-width: 768px) 18rem, 100vw" className="object-cover" />
              </div>
              <div>
                <h2 className="title-lg text-forest">{lead.name}</h2>
                <p className="mt-2 text-lg font-semibold">{lead.role}</p>
                <p className="mt-1 mb-6 text-ink-soft">{lead.credentials}</p>
                <Highlights items={lead.highlights} />
                <Profile member={lead} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap">
          <h2 className="title-lg text-forest">Management team</h2>
          <ul className="mt-8 border-t border-line">
            {others.map((member) => (
              <li key={member.name} className="grid gap-x-12 gap-y-4 border-b border-line py-8 lg:grid-cols-[24rem_1fr]">
                <div>
                  <h3 className="title-md text-forest">{member.name}</h3>
                  <p className="mt-1 font-semibold">{member.role}</p>
                  <p className="text-ink-soft">{member.credentials}</p>
                </div>
                <div>
                  <Highlights items={member.highlights} />
                  <Profile member={member} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ApplyBand title="Talk to the team" text="Send us your details, or call and speak to someone directly." />
    </>
  );
}
