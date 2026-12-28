import { Suspense } from 'react';
import { Phone } from 'lucide-react';
import ApplyForm, { ApplyFormFromUrl } from '@/components/ApplyForm';
import { contact, documents, steps } from '@/lib/site';

export const metadata = {
  title: 'Apply for a loan',
  description: 'Send a loan enquiry to Demfagbs Global Finance on WhatsApp. Borrow ₦100,000 to ₦5,000,000 for your shop, stall or business in Ogun State.',
};

export default function Apply() {
  return (
    <div className="wrap grid gap-12 py-12 md:py-16 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
      <div>
        <h1 className="title-xl text-forest">Apply for a loan</h1>
        <p className="mt-4 max-w-xl text-lg text-ink-soft">
          Fill in the basics and we will open WhatsApp with your message ready. Nothing is sent until you press send.
        </p>
        <Suspense fallback={<ApplyForm />}>
          <ApplyFormFromUrl />
        </Suspense>
      </div>

      <aside className="lg:border-l lg:border-line lg:pl-12">
        <h2 className="title-md text-forest">Prefer to talk?</h2>
        <ul className="mt-2">
          {contact.phones.map((phone) => (
            <li key={phone.href}>
              <a href={phone.href} className="inline-flex min-h-11 items-center gap-2 text-lg font-medium text-leaf underline-offset-4 hover:underline">
                <Phone aria-hidden className="size-4" /> {phone.label}
              </a>
            </li>
          ))}
        </ul>

        <h2 className="title-md mt-10 text-forest">What happens next</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-ink-soft marker:font-medium marker:text-bronze">
          {steps.slice(1).map((step) => <li key={step.title}>{step.text}</li>)}
        </ol>

        <h2 className="title-md mt-10 text-forest">Have these ready</h2>
        {documents.map((group) => (
          <div key={group.who} className="mt-4">
            <h3 className="font-semibold">{group.who}</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-ink-soft marker:text-bronze">
              {group.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </aside>
    </div>
  );
}
