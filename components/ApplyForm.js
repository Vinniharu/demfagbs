'use client';

import { useSearchParams } from 'next/navigation';
import { useRef, useState } from 'react';
import { Check, Copy, MessageCircle, Phone } from 'lucide-react';
import Button from '@/components/Button';
import { businesses, contact, loanRange, whatsappLink } from '@/lib/site';

const naira = (n) => `₦${n.toLocaleString('en-NG')}`;
const digits = (value) => value.replace(/\D/g, '');

const checks = {
  name: (v) => (v.trim() ? '' : 'Enter your full name.'),
  business: (v) => (v ? '' : 'Choose your type of business.'),
  amount: (v) => {
    const amount = Number(digits(v));
    if (!amount) return 'Enter the amount you need.';
    if (amount < loanRange.min) return `The smallest loan is ${naira(loanRange.min)}.`;
    if (amount > loanRange.max) return `The largest loan is ${naira(loanRange.max)}. For group loans, please call us.`;
    return '';
  },
  town: (v) => (v.trim() ? '' : 'Enter the town or area where you trade.'),
};

function buildMessage(values) {
  const lines = [
    'Hello Demfagbs Global Finance, I would like to apply for a loan.',
    '',
    `Name: ${values.name.trim()}`,
    `Business: ${values.business}`,
    `Amount: ${naira(Number(digits(values.amount)))}`,
    `Location: ${values.town.trim()}`,
  ];
  if (values.note.trim()) lines.push(`Details: ${values.note.trim()}`);
  return lines.join('\n');
}

const control = 'mt-2 block min-h-12 w-full rounded-md border bg-white px-4 py-3 text-ink focus:border-leaf';

function Field({ id, label, hint, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold text-ink">{label}</label>
      {hint && <p id={`${id}-hint`} className="text-base text-ink-soft">{hint}</p>}
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-2 font-medium text-alert">{error}</p>}
    </div>
  );
}

export function ApplyFormFromUrl() {
  const slug = useSearchParams().get('business');
  return <ApplyForm initialBusiness={businesses.find((b) => b.slug === slug)?.name} />;
}

export default function ApplyForm({ initialBusiness = '' }) {
  const [values, setValues] = useState({ name: '', business: initialBusiness, amount: '', town: '', note: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [copyState, setCopyState] = useState('idle');
  const formRef = useRef(null);

  const update = (event) => {
    const { name } = event.target;
    let { value } = event.target;
    if (name === 'amount') {
      const raw = digits(value).slice(0, 9);
      value = raw ? Number(raw).toLocaleString('en-NG') : '';
    }
    setValues((v) => ({ ...v, [name]: value }));
    setMessage('');
    setCopyState('idle');
    // Clear an error as soon as it is fixed, but do not raise new ones mid-typing.
    if (errors[name] && !checks[name](value)) setErrors((e) => ({ ...e, [name]: '' }));
  };

  const validate = (event) => {
    const { name, value } = event.target;
    if (value) setErrors((e) => ({ ...e, [name]: checks[name](value) }));
  };

  const submit = (event) => {
    event.preventDefault();
    const found = Object.fromEntries(Object.entries(checks).map(([key, check]) => [key, check(values[key])]));
    setErrors(found);
    const firstInvalid = Object.keys(checks).find((key) => found[key]);
    if (firstInvalid) {
      formRef.current.elements[firstInvalid].focus();
      return;
    }
    const text = buildMessage(values);
    setMessage(text);
    window.open(whatsappLink(text), '_blank', 'noopener');
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopyState('done');
    } catch {
      setCopyState('failed');
    }
  };

  const field = (id, hinted) => ({
    id,
    name: id,
    value: values[id],
    onChange: update,
    onBlur: validate,
    'aria-required': true,
    'aria-invalid': Boolean(errors[id]),
    'aria-describedby': [hinted && `${id}-hint`, errors[id] && `${id}-error`].filter(Boolean).join(' ') || undefined,
    className: `${control} ${errors[id] ? 'border-alert' : 'border-ink-soft/60'}`,
  });

  return (
    <>
      <form ref={formRef} onSubmit={submit} noValidate className="mt-10 max-w-xl space-y-6">
        <Field id="name" label="Full name" error={errors.name}>
          <input type="text" autoComplete="name" maxLength={80} {...field('name')} />
        </Field>

        <Field id="business" label="Type of business" error={errors.business}>
          <select {...field('business')}>
            <option value="">Choose one</option>
            {businesses.map((b) => <option key={b.slug}>{b.name}</option>)}
            <option>Cooperative or group</option>
            <option>Something else</option>
          </select>
        </Field>

        <Field id="amount" label="Amount you need (₦)" hint={`From ${naira(loanRange.min)} to ${naira(loanRange.max)}`} error={errors.amount}>
          <input type="text" inputMode="numeric" autoComplete="off" {...field('amount', true)} />
        </Field>

        <Field id="town" label="Town or area" error={errors.town}>
          <input type="text" autoComplete="address-level2" maxLength={80} {...field('town')} />
        </Field>

        <Field id="note" label="What is the loan for? (optional)" hint="Please leave out your BVN, ID numbers and bank details.">
          <textarea
            id="note"
            name="note"
            rows={3}
            maxLength={400}
            value={values.note}
            onChange={update}
            aria-describedby="note-hint"
            className={`${control} border-ink-soft/60`}
          />
        </Field>

        <Button type="submit" className="w-full sm:w-auto">
          <MessageCircle aria-hidden className="size-5" />
          Continue on WhatsApp
        </Button>
      </form>

      <div role="status" className="max-w-xl">
        {message && (
          <div className="mt-8 rounded-lg border border-line bg-white p-5 md:p-6">
            <h2 className="title-md text-forest">Your message is ready in WhatsApp</h2>
            <p className="mt-2 text-ink-soft">
              Press send there to reach us. If WhatsApp did not open, copy the message or call us instead.
            </p>
            <pre className="mt-4 border-l-2 border-gold pl-4 font-sans text-base wrap-anywhere whitespace-pre-wrap">{message}</pre>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={whatsappLink(message)} target="_blank" rel="noopener">Open WhatsApp again</Button>
              <Button type="button" variant="outline" onClick={copy}>
                {copyState === 'done' ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
                {copyState === 'done' ? 'Message copied' : 'Copy message'}
              </Button>
              <Button href={contact.phones[0].href} variant="outline">
                <Phone aria-hidden className="size-4" /> Call us
              </Button>
            </div>
            {copyState === 'failed' && (
              <p className="mt-3 font-medium text-alert">Copying was blocked. Select the message above and copy it.</p>
            )}
          </div>
        )}
      </div>
    </>
  );
}
