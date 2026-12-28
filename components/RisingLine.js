// The arrow from the logo, reduced to one line.
export default function RisingLine({ className = '' }) {
  return (
    <svg viewBox="0 0 400 180" fill="none" aria-hidden className={className}>
      <path d="M6 172 150 74l62 40L386 14" stroke="currentColor" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M326 10h66v66" stroke="currentColor" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
