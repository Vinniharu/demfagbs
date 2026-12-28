'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import Button from '@/components/Button';
import Logo from '@/components/Logo';
import { contact, nav } from '@/lib/site';

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia('(min-width: 1024px)');
    const close = () => setOpen(false);
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        close();
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab') return;
      // Keep focus inside the header while the menu covers the page.
      const items = [...headerRef.current.querySelectorAll('a, button')].filter((el) => el.offsetParent !== null);
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Demfagbs Global Finance, home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative flex min-h-11 items-center px-4 font-medium transition-colors duration-200 after:absolute after:inset-x-4 after:bottom-1.5 after:h-0.5 after:transition-colors after:duration-200 ${
                  active ? 'text-forest after:bg-gold' : 'text-ink-soft after:bg-transparent hover:text-forest'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Button href="/apply" className="ml-4 min-h-11 py-2">Apply for a loan</Button>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 flex size-12 items-center justify-center rounded-md text-forest lg:hidden"
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="menu-in absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-white lg:hidden">
          <nav aria-label="Main" className="wrap flex min-h-full flex-col pt-4 pb-8">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === item.href ? 'page' : undefined}
                className="flex min-h-16 items-center border-b border-line font-display text-2xl font-medium text-forest aria-[current=page]:text-leaf"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-auto flex flex-col gap-3 pt-8">
              <Button href="/apply" onClick={() => setOpen(false)}>Apply for a loan</Button>
              <Button href={contact.phones[0].href} variant="outline">
                <Phone aria-hidden className="size-4" />
                {contact.phones[0].label}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
