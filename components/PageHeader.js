import Image from 'next/image';

export default function PageHeader({ title, lead, image, imageAlt = '', imagePosition, children }) {
  const text = (
    <>
      <h1 className="title-xl max-w-4xl text-forest">{title}</h1>
      {lead && <p className="mt-5 max-w-2xl text-lg text-ink-soft md:text-xl">{lead}</p>}
      {children && <div className="mt-8">{children}</div>}
    </>
  );

  if (!image) {
    return (
      <header className="border-b border-line bg-paper">
        <div className="wrap py-14 md:py-20">{text}</div>
      </header>
    );
  }

  return (
    <header className="overflow-hidden border-b border-line bg-paper">
      <div className="wrap grid lg:min-h-[460px] lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col items-start justify-center py-12 md:py-16 lg:pr-14">{text}</div>
        <div className="relative -mx-5 h-64 sm:h-80 md:-mx-6 lg:mx-0 lg:h-auto">
          {/* On wide screens the photo runs to the edge of the window. */}
          <div className="absolute inset-0 lg:right-[calc((100vw-min(100vw,1248px))/-2-1.5rem)]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: imagePosition }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
