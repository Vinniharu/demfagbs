import { Plus } from 'lucide-react';

export default function Faq({ items }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} name="faq" className="group border-b border-line">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-lg font-medium text-forest [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus aria-hidden className="size-5 shrink-0 text-leaf transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <p className="max-w-2xl pb-6 text-ink-soft">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
