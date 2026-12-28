// Vector redraw of the globe, bars and arrow mark from the company flyer.
export function LogoMark({ className = '', title }) {
  return (
    <svg viewBox="12 7 68 64" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <defs>
        <clipPath id="globe">
          <circle cx="44" cy="39.5" r="29.2" />
        </clipPath>
      </defs>
      <circle cx="44" cy="39.5" r="31" fill="#fff" />
      <g clipPath="url(#globe)">
        <g fill="#0f2245">
          <path d="M13 41c0-13 7-23 17-29l3.200 1.200-2 3.500 2.300 2.300 2 2.200.8 3.300-3 2.300-2.800.6-3 2.700-3.300 2-2.800 2.400-1 2.300-3.600-.2z" />
          <path d="M34.500 11.800 41 9.500l8.300 1-.4 5-3.700 2.600-2.700 2-2 3.600-2.200-3.800-.6-4.300z" />
          <path d="m58.300 19.800 3.700-1.300-1 2.700-2.900 1.900z" />
          <path d="m64.500 33.700 6-5L75 36l-4.500-1.600-2.700 1.800z" />
        </g>
        <path d="m23.700 22.600 3.300-2.200 1.900 1.300-1.900 2.100-1.200 2.100z" fill="#fff" />
        <path d="M13 53.300 27.300 43.400V72H13z" fill="#1c87b0" />
        <path d="M30 41.500 38.300 35.800V72H30z" fill="#0f2245" />
        <path d="M30 41.500 38.300 35.800V54.500c-3-.2-3.800-2.600-8.300-3.500z" fill="#16984a" />
        <path d="M40.900 35.900 49.200 41.800V72h-8.300z" fill="#0f2245" />
        <path d="M51.800 41.800 60.200 35.300V72h-8.400z" fill="#16984a" />
        <path d="M62.800 37.500 75 38v34H62.800z" fill="#0f2245" />
      </g>
      <path d="M15.500 48 37.800 28.400q2.700-2.200 5.400-.2l7 5.300-1.200 5.300-8.300-5.600q-1.200-.8-2.400.1z" fill="#0f2245" />
      <path
        d="m50.200 33.500 13.700-14.700-4.200-3.900L78.300 10l-3.500 18.300-4.200-3.900-18 13.800q-1.800 1.300-3.600.6l-2.800-1.900z"
        fill="#16984a"
        stroke="#fff"
        strokeWidth="1"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
    </svg>
  );
}

export default function Logo({ onDark = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-11 w-auto shrink-0" />
      <span className="flex flex-col font-display leading-none">
        <span className={`text-lg leading-none font-bold tracking-tight ${onDark ? 'text-gold' : 'text-forest'}`}>DEMFAGBS</span>
        <span className={`mt-1.5 text-sm leading-none font-medium ${onDark ? 'text-white' : 'text-ink-soft'}`}>Global Finance</span>
      </span>
    </span>
  );
}
