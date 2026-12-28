import { Check } from 'lucide-react';
import ApplyBand from '@/components/ApplyBand';
import Button from '@/components/Button';
import PageHeader from '@/components/PageHeader';
import { additionalServices, documents, loanFacts, loans, steps } from '@/lib/site';

export const metadata = {
  title: 'Business loans',
  description: 'Weekly, short-term, MSME and business growth loans, plus group lending, for businesses in Ogun State. ₦100,000 to ₦5,000,000, repaid in 7 to 90 days.',
};

export default function Services() {
  return (
    <>
      <PageHeader
        title="Loans for the way your business works"
        lead="Restock for the week, cover a slow month or plan your next step. We agree the size and repayments with you, around your cash flow."
        image="/images/fabric.jpg"
        imageAlt="Woman arranging stacks of printed fabric on a stall"
      >
        <Button href="/apply">Apply for a loan</Button>
      </PageHeader>

      <section aria-label="Loan terms at a glance" className="bg-forest text-white">
        <dl className="wrap grid divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {loanFacts.map((fact) => (
            <div key={fact.label} className="py-5 md:px-8 md:py-8 md:first:pl-0">
              <dt className="text-white/80">{fact.label}</dt>
              <dd className="mt-1 font-display text-xl font-medium text-gold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="wrap">
          <h2 className="title-lg text-forest">Choose a loan</h2>
          <ul className="reveal mt-8 border-t border-line">
            {loans.map((loan) => (
              <li key={loan.name} className="grid gap-x-10 gap-y-3 border-b border-line py-8 lg:grid-cols-[16rem_1fr_20rem]">
                <h3 className="title-md text-forest">{loan.name}</h3>
                <p className="text-ink-soft">{loan.summary}</p>
                <p>
                  <span className="block font-semibold text-bronze">Good for</span>
                  {loan.suits}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="title-lg text-forest">What else we can help with</h2>
            <ul className="mt-6">
              {additionalServices.map((service) => (
                <li key={service} className="flex gap-3 border-b border-line py-3.5">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 text-leaf" />
                  {service}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="title-lg text-forest">What you need to apply</h2>
            {documents.map((group) => (
              <div key={group.who} className="mt-6">
                <h3 className="title-md text-forest">{group.who}</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-soft marker:text-bronze">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
            <p className="mt-6 border-l-2 border-gold pl-4 text-ink-soft">
              Collateral depends on loan size and risk. We offer secured and guarantor-backed loans, and smaller loans may not need collateral.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="wrap">
          <h2 className="title-lg text-forest">How it works</h2>
          <ol className="reveal mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-gold pt-5">
                <h3 className="title-md text-forest">{i + 1}. {step.title}</h3>
                <p className="mt-2 text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ApplyBand title="Not sure which loan fits?" text="Tell us about your business and the amount you need. We will help you choose." />
    </>
  );
}
