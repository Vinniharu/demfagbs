import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ApplyBand from '@/components/ApplyBand';
import PageHeader from '@/components/PageHeader';

export const metadata = {
  title: 'About us',
  description: 'Demfagbs Global Finance is a licensed money lender in Magboro, Ogun State, set up to give traders and small businesses fair access to credit.',
};

const values = [
  { title: 'Integrity', text: 'We are open and accountable in every transaction and every client relationship.' },
  { title: 'Accessibility', text: 'We meet businesses where they are, in markets, shops and communities, without unnecessary barriers.' },
  { title: 'Growth', text: 'We do well when our clients do well. Every loan is meant to move a business forward.' },
  { title: 'Community', text: 'We invest in the places we serve. From Magboro to Mowe, our work supports local jobs and trade.' },
];

const regions = [
  { name: 'Ogun State', status: 'Active now', text: 'Our base, serving Magboro, Arepo, Mowe, Ibafo and Ofada along the Lagos-Ibadan Expressway.' },
  { name: 'Lagos State', status: 'Expanding', text: 'We are working towards a physical presence for Lagos businesses.' },
  { name: 'Oyo State', status: 'Planned', text: 'A later step, to serve traders and enterprises in Oyo State.' },
];

export default function About() {
  return (
    <>
      <PageHeader
        title="We lend to the businesses that banks overlook"
        lead="Demfagbs Global Finance is a licensed money lender in Magboro, Ogun State, set up to give small businesses fair access to credit."
      />

      <section className="bg-white py-16 md:py-24">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <h2 className="title-lg text-forest">Why we started</h2>
            <div className="mt-6 max-w-xl space-y-5 text-lg text-ink-soft">
              <p>
                Too many small businesses in Nigeria, and in Ogun State especially, cannot get the credit they need to grow. For a trader or artisan, a bank loan often means too much paperwork, too long a wait and a bigger loan than the business needs.
              </p>
              <p>
                Our founders combined years in banking with close knowledge of the communities along the Lagos-Ibadan Expressway. The result is lending sized for small businesses, with quick decisions, fair pricing and people you can talk to.
              </p>
              <p>
                We opened in the second half of 2025 and paid out over ₦2.1 million in our first 48 hours.
              </p>
            </div>
          </div>
          <figure>
            <div className="reveal relative aspect-4/3 overflow-hidden rounded-lg">
              <Image
                src="/images/office-magboro.jpg"
                alt="The Demfagbs office building in Magboro, seen from the road"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-base text-ink-soft">Our office on Ifelodun Avenue, Magboro</figcaption>
          </figure>
        </div>
      </section>

      <section className="on-dark bg-forest py-16 text-white md:py-24">
        <div className="wrap grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-display text-lg font-medium text-gold">Our mission</h2>
            <p className="mt-3 font-display text-xl leading-snug font-medium md:text-2xl">
              To provide accessible, responsible financial solutions that empower MSMEs to grow, create jobs and strengthen local economies.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-medium text-gold">Our vision</h2>
            <p className="mt-3 font-display text-xl leading-snug font-medium md:text-2xl">
              To become a leading microfinance institution in Nigeria, recognized for reliability, integrity and impact in underserved communities.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <h2 className="title-lg text-forest">What we hold ourselves to</h2>
          <dl className="reveal grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {values.map((value) => (
              <div key={value.title}>
                <dt className="title-md text-forest">{value.title}</dt>
                <dd className="mt-2 text-ink-soft">{value.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="wrap">
          <h2 className="title-lg text-forest">Where we work</h2>
          <ul className="reveal mt-8 border-t border-line">
            {regions.map((region) => (
              <li key={region.name} className="grid gap-x-10 gap-y-1 border-b border-line py-6 md:grid-cols-[14rem_9rem_1fr]">
                <h3 className="title-md text-forest">{region.name}</h3>
                <p className="font-semibold text-bronze">{region.status}</p>
                <p className="text-ink-soft">{region.text}</p>
              </li>
            ))}
          </ul>
          <Link href="/team" className="mt-6 inline-flex min-h-11 items-center gap-2 font-display font-medium text-leaf underline-offset-4 hover:underline">
            Meet the people behind the company <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </section>

      <ApplyBand />
    </>
  );
}
