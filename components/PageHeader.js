export default function PageHeader({ title, lead, children }) {
  return (
    <header className="border-b border-line bg-paper">
      <div className="wrap py-14 md:py-20">
        <h1 className="title-xl max-w-4xl text-forest">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg text-ink-soft md:text-xl">{lead}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}
