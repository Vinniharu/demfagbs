import { contact, site } from '@/lib/site';

const data = {
  '@context': 'https://schema.org',
  '@type': 'FinancialService',
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  image: `${site.url}/images/office-magboro.jpg`,
  telephone: contact.phones[0].href.replace('tel:', ''),
  email: contact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: contact.address.slice(0, 2).join(', '),
    addressLocality: 'Magboro',
    addressRegion: 'Ogun State',
    addressCountry: 'NG',
  },
  areaServed: 'Ogun State',
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '14:00' },
  ],
  sameAs: [contact.instagram.href, contact.facebook.href].filter(Boolean),
};

/** Business details for search engines. */
export default function BusinessJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
