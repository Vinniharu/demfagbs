import { MapPin, MessageCircle } from 'lucide-react';
import ApplyBand from '@/components/ApplyBand';
import Button from '@/components/Button';
import Faq from '@/components/Faq';
import PageHeader from '@/components/PageHeader';
import { contact, faqs, whatsappLink } from '@/lib/site';

export const metadata = {
  title: 'Contact us',
  description: 'Call, WhatsApp or email Demfagbs Global Finance, or visit our office on Ifelodun Avenue, Magboro, Ogun State. Open Monday to Saturday.',
};

const link = 'inline-flex min-h-11 items-center font-display text-xl font-medium text-leaf underline-offset-4 hover:underline wrap-anywhere';

export default function Contact() {
  return (
    <>
      <PageHeader
        title="Call, message or come and see us"
        lead="Ask about a loan, check what documents you need, or arrange a visit."
        image="/images/office-magboro.jpg"
        imageAlt="The Demfagbs office building in Magboro, seen from the road"
        imagePosition="50% 30%"
      >
        <Button href={whatsappLink()} target="_blank" rel="noopener">
          <MessageCircle aria-hidden className="size-5" />
          Message us on WhatsApp
        </Button>
      </PageHeader>

      <section className="bg-white py-16 md:py-24">
        <div className="wrap grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1fr_1.3fr_1.3fr]">
          <div>
            <h2 className="title-md text-forest">Phone</h2>
            <ul className="mt-2">
              {contact.phones.map((phone) => <li key={phone.href}><a href={phone.href} className={link}>{phone.label}</a></li>)}
            </ul>
            <dl className="mt-3 text-ink-soft">
              {contact.hours.map((h) => (
                <div key={h.days}><dt className="inline">{h.days}: </dt><dd className="inline">{h.time}</dd></div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="title-md text-forest">Email and social</h2>
            <a href={`mailto:${contact.email}`} className={`${link} mt-2`}>{contact.email}</a>
            <p className="text-ink-soft">We reply within 24 business hours.</p>
            <p className="mt-4">
              Instagram:{' '}
              <a href={contact.instagram.href} className="inline-flex min-h-11 items-center font-semibold text-leaf underline underline-offset-4">{contact.instagram.label}</a>
            </p>
            <p>
              Facebook:{' '}
              {contact.facebook.href ? (
                <a href={contact.facebook.href} className="inline-flex min-h-11 items-center font-semibold text-leaf underline underline-offset-4">{contact.facebook.label}</a>
              ) : (
                <span className="font-semibold">{contact.facebook.label}</span>
              )}
            </p>
          </div>

          <div>
            <h2 className="title-md text-forest">Office</h2>
            <address className="mt-3 text-ink-soft not-italic">
              {contact.address.map((line) => <span key={line} className="block">{line}</span>)}
            </address>
            <Button href={contact.mapUrl} variant="outline" target="_blank" rel="noopener" className="mt-5">
              <MapPin aria-hidden className="size-4" />
              Get directions
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <h2 className="title-lg text-forest">Common questions</h2>
          <Faq items={faqs} />
        </div>
      </section>

      <ApplyBand />
    </>
  );
}
