import { Mail, Phone } from 'lucide-react';
import Button from '@/components/Button';
import PageHeader from '@/components/PageHeader';
import RisingLine from '@/components/RisingLine';
import { contact, projections, roadmap } from '@/lib/site';

export const metadata = {
  title: 'Investors',
  description: 'How Demfagbs Global Finance lends, earns and plans to grow, with our roadmap to 2031 and projections for 2029.',
};

const revenue = [
  { title: 'Interest income', text: 'Our main source of revenue, earned on working capital and MSME loans of 7 to 90 days.' },
  { title: 'Processing and management fees', text: 'Standard fees for credit processing, documentation and management on each loan.' },
  { title: 'Late repayment penalties', text: 'Charges that encourage repayment on time.' },
  { title: 'Investment income', text: 'Returns from fixed debt investments, treasury placements and cooperative management commissions.' },
];

const mailto = `mailto:${contact.email}?subject=${encodeURIComponent('Investor information pack')}`;

export default function Investors() {
  return (
    <>
      <PageHeader
        title="Growing with small businesses in Southwest Nigeria"
        lead="We are looking for strategic investors and debt capital providers who share our aim of wider access to credit."
        image="/images/lagos-street.jpg"
        imageAlt="Lagos market street from above, with traders' umbrellas, cars and motorbikes"
      >
        <Button href={mailto}>
          <Mail aria-hidden className="size-4" />
          Request the investor pack
        </Button>
      </PageHeader>

      <section className="bg-white py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="title-lg text-forest">How the business works</h2>
            <div className="mt-6 max-w-xl space-y-5 text-lg text-ink-soft">
              <p>
                We raise debt capital from individual investors, institutional partners and development finance institutions, and lend it to small businesses as short-term working capital and MSME credit.
              </p>
              <p>
                Interest from those loans covers our operations and the returns due to capital providers. We grow the loan book in step with our ability to manage risk.
              </p>
              <p>
                Our GRUBIES banking software connects to the Credit Registry, so we can assess applicants quickly and watch the portfolio in real time.
              </p>
            </div>
          </div>
          <div>
            <h2 className="title-lg text-forest">Where revenue comes from</h2>
            <dl className="mt-6 border-t border-line">
              {revenue.map((item) => (
                <div key={item.title} className="border-b border-line py-4">
                  <dt className="font-display font-medium text-forest">{item.title}</dt>
                  <dd className="text-ink-soft">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap">
          <div className="flex items-end justify-between gap-8">
            <h2 className="title-lg text-forest">Our roadmap</h2>
            <RisingLine className="w-28 text-gold md:w-44" />
          </div>
          <ol className="reveal mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
            {roadmap.map((stage) => (
              <li key={stage.year} className="border-t-2 border-forest pt-5">
                <h3>
                  <span className="block font-display text-3xl font-semibold text-forest">{stage.year}</span>
                  <span className="title-md mt-2 block text-forest">{stage.title}</span>
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-soft marker:text-bronze">
                  {stage.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="on-dark bg-forest py-16 text-white md:py-24">
        <div className="wrap">
          <h2 className="title-lg">What we project for 2029</h2>
          <dl className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {projections.map((item) => (
              <div key={item.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-white/85">{item.label}</dt>
                <dd className="font-display text-3xl font-semibold text-gold">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-2xl border-t border-white/20 pt-6 text-white/80">
            These are our own forward-looking projections. They are targets, not guarantees, and actual results may differ.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="wrap">
          <h2 className="title-lg text-forest">Discuss investing with us</h2>
          <p className="mt-4 max-w-xl text-lg text-ink-soft">Email us for the detailed investor pack, or call to arrange a conversation with management.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={mailto}><Mail aria-hidden className="size-4" /> Request the investor pack</Button>
            <Button href={contact.phones[0].href} variant="outline"><Phone aria-hidden className="size-4" /> {contact.phones[0].label}</Button>
          </div>
        </div>
      </section>
    </>
  );
}
