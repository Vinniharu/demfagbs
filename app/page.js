import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import ApplyBand from '@/components/ApplyBand';
import BusinessJsonLd from '@/components/BusinessJsonLd';
import Button from '@/components/Button';
import Faq from '@/components/Faq';
import RisingLine from '@/components/RisingLine';
import { businesses, contact, credentials, faqs, loanFacts, loans, steps } from '@/lib/site';

const textLink = 'inline-flex min-h-11 items-center gap-2 font-display font-medium text-leaf underline-offset-4 hover:underline';

const reasons = [
  { lead: '27+ years', text: 'of banking experience behind our Managing Director, at Zenith Bank, Ecobank and First Bank.' },
  { lead: '350+ clients', text: 'served by our team.' },
  { lead: 'An office you can visit', text: 'in Magboro, open six days a week.' },
];

export default function Home() {
  return (
    <>
      <BusinessJsonLd />
      <section className="relative overflow-hidden bg-paper">
        <div className="wrap grid lg:min-h-[620px] lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col justify-center py-12 md:py-16 lg:py-20 lg:pr-14">
            <h1 className="title-hero text-forest">
              <span className="block">Financing Nigerian SMEs. </span>
              <span className="block">Building businesses. </span>
              <span className="block">Creating opportunities.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-soft md:text-xl">
              Loans and working capital for traders, shop owners and growing businesses across Ogun State.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/apply">Apply for a loan</Button>
              <Button href={contact.phones[0].href} variant="outline" className="max-sm:hidden">
                <Phone aria-hidden className="size-4" />
                {contact.phones[0].label}
              </Button>
            </div>
            <dl className="mt-10 grid gap-x-8 gap-y-4 border-t border-line pt-6 sm:grid-cols-[auto_auto_auto] sm:justify-between">
              {loanFacts.map((fact) => (
                <div key={fact.label} className="flex justify-between gap-4 sm:block">
                  <dt className="text-base text-ink-soft">{fact.label}</dt>
                  <dd className="font-display font-medium text-forest">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative -mx-5 h-[340px] sm:h-[440px] md:-mx-6 lg:mx-0 lg:h-auto">
            <div className="absolute inset-0 lg:right-[calc((100vw-min(100vw,1248px))/-2-1.5rem)]">
              <Image
                src="/images/hero-shopkeeper.jpg"
                alt="Smiling shopkeeper at the counter of a fully stocked provisions shop"
                fill
                preload
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[50%_42%]"
              />
              <RisingLine className="draw-line absolute bottom-6 left-5 w-52 text-gold md:left-6 lg:-left-10 lg:bottom-8 lg:w-80" />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Licences and registration" className="bg-forest text-white">
        <ul className="wrap grid divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {credentials.map((item) => (
            <li key={item.title} className="py-5 md:px-8 md:py-7 md:first:pl-0">
              <p className="font-display font-medium text-gold">{item.title}</p>
              <p className="text-base text-white/80">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="wrap">
          <h2 className="title-lg max-w-2xl text-forest">What kind of business do you run?</h2>
          <p className="mt-3 max-w-xl text-lg text-ink-soft">Choose the closest match to start your application.</p>

          <ul className="reveal mt-10 grid gap-x-6 gap-y-3 md:grid-cols-6 md:gap-y-10">
            {businesses.map((item, i) => (
              <li key={item.slug} className={i < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
                <Link href={`/apply?business=${item.slug}`} className="group flex items-center gap-4 border-b border-line pb-3 md:block md:border-0 md:pb-0">
                  <span className="relative block size-22 shrink-0 overflow-hidden rounded-lg md:aspect-3/2 md:h-auto md:w-full">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 88px"
                      style={{ objectPosition: item.position }}
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="flex flex-1 items-center justify-between gap-3 font-display text-lg font-medium text-forest md:mt-4">
                    {item.name}
                    <ArrowRight aria-hidden className="size-5 shrink-0 text-leaf transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div>
            <h2 className="title-lg text-forest">Loans that match how you trade</h2>
            <p className="mt-4 max-w-md text-lg text-ink-soft">
              Tell us how money moves through your business. We help you choose the right loan.
            </p>
            <Link href="/services" className={`mt-4 ${textLink}`}>
              Compare all loans <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <dl className="reveal border-t border-line">
            {loans.slice(0, 4).map((loan) => (
              <div key={loan.name} className="grid gap-x-8 gap-y-1 border-b border-line py-6 sm:grid-cols-[14rem_1fr]">
                <dt className="title-md text-forest">{loan.name}</dt>
                <dd className="text-ink-soft">{loan.summary}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="wrap">
          <h2 className="title-lg text-forest">From application to payout</h2>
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

      <section className="py-16 md:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="reveal relative aspect-4/3 overflow-hidden rounded-lg">
            <Image
              src="/images/office-magboro.jpg"
              alt="The Demfagbs office building in Magboro, seen from the road"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="title-lg text-forest">Know who you are borrowing from</h2>
            <ul className="mt-6">
              {reasons.map((reason) => (
                <li key={reason.lead} className="border-b border-line py-5 first:border-t">
                  <p className="font-display text-2xl font-semibold text-forest">{reason.lead}</p>
                  <p className="text-ink-soft">{reason.text}</p>
                </li>
              ))}
            </ul>
            <Link href="/team" className={`mt-5 ${textLink}`}>
              Meet the team <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <h2 className="title-lg text-forest">Questions people ask first</h2>
          <Faq items={faqs} />
        </div>
      </section>

      <ApplyBand />
    </>
  );
}
