'use client';

import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';
import Button from '@/components/Button';
import { contact } from '@/lib/site';

export default function MobileActionBar() {
  if (usePathname() === '/apply') return null;

  return (
    <>
      {/* Holds space so the fixed bar never covers the footer. */}
      <div aria-hidden className="h-[calc(4.5rem+env(safe-area-inset-bottom))] bg-forest-deep lg:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-white px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
        <Button href="/apply" className="flex-1">Apply for a loan</Button>
        <Button href={contact.phones[0].href} variant="outline" className="px-5" aria-label={`Call ${contact.phones[0].label}`}>
          <Phone aria-hidden className="size-4" />
          Call
        </Button>
      </div>
    </>
  );
}
