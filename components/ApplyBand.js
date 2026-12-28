import Image from 'next/image';
import { Phone } from 'lucide-react';
import Button from '@/components/Button';
import { contact } from '@/lib/site';

export default function ApplyBand({
  title = 'Tell us what your business needs',
  text = 'It takes about two minutes. Your details open in WhatsApp, and you press send.',
}) {
  return (
    <section className="on-dark overflow-hidden bg-forest text-white">
      <div className="grid lg:grid-cols-2">
        <div className="wrap py-16 md:py-24 lg:mr-0 lg:max-w-[624px] lg:pr-16">
          <h2 className="title-lg">{title}</h2>
          <p className="mt-4 max-w-md text-lg text-white/85">{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/apply" variant="gold">Apply for a loan</Button>
            <Button href={contact.phones[0].href} variant="outlineDark">
              <Phone aria-hidden className="size-4" />
              {contact.phones[0].label}
            </Button>
          </div>
        </div>
        <div className="relative h-56 sm:h-72 lg:h-auto">
          <Image
            src="/images/lagos-street.jpg"
            alt="Lagos market street from above, lined with traders' umbrellas and yellow buses"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
