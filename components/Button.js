import Link from 'next/link';

const styles = {
  primary: 'bg-forest text-white hover:bg-leaf',
  gold: 'bg-gold text-forest hover:bg-gold-soft',
  outline: 'border border-forest/30 bg-transparent text-forest hover:border-forest hover:bg-forest/5',
  outlineDark: 'border border-white/40 text-white hover:border-white hover:bg-white/10',
};

export function buttonClass(variant = 'primary', className = '') {
  return `inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 py-3 font-display text-base font-medium transition-colors duration-200 ${styles[variant]} ${className}`;
}

export default function Button({ href, variant, className, children, ...props }) {
  const classes = buttonClass(variant, className);
  if (!href) return <button className={classes} {...props}>{children}</button>;
  return href.startsWith('/') ? (
    <Link href={href} className={classes} {...props}>{children}</Link>
  ) : (
    <a href={href} className={classes} {...props}>{children}</a>
  );
}
