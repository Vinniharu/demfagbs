import Link from 'next/link';
import Logo from '@/components/Logo';
import { contact, credentials, nav, site } from '@/lib/site';

const link = 'inline-flex min-h-11 items-center text-white/85 underline-offset-4 transition-colors duration-200 hover:text-gold hover:underline lg:min-h-9';

export default function Footer() {
  return (
    <footer className="on-dark bg-forest-deep text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr_1.4fr]">
        <div>
          <Logo onDark />
          <p className="mt-5 font-display text-lg text-gold">{site.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display font-medium">Pages</h2>
          <ul className="mt-3">
            {[...nav, { href: '/apply', label: 'Apply for a loan' }].map((item) => (
              <li key={item.href}><Link href={item.href} className={link}>{item.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display font-medium">Talk to us</h2>
          <ul className="mt-3">
            {contact.phones.map((phone) => (
              <li key={phone.href}><a href={phone.href} className={link}>{phone.label}</a></li>
            ))}
            <li><a href={`mailto:${contact.email}`} className={link}>{contact.email}</a></li>
            <li><a href={contact.instagram.href} className={link}>Instagram {contact.instagram.label}</a></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display font-medium">Visit the office</h2>
          <address className="mt-4 text-white/85 not-italic">
            {contact.address.map((line) => <span key={line} className="block">{line}</span>)}
          </address>
          <dl className="mt-4 text-white/85">
            {contact.hours.map((h) => (
              <div key={h.days} className="flex flex-wrap gap-x-2"><dt>{h.days}:</dt><dd>{h.time}</dd></div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-3 py-6 text-sm text-white/75 lg:flex-row lg:justify-between">
          <p>{credentials.map((c) => c.title).join(' · ')}</p>
          <p>© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
