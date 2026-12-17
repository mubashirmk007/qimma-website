import Reveal from "./Reveal";

export default function PageHeader({
  title,
  intro,
  children,
  aside,
}: {
  title: string;
  intro: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="blueprint relative overflow-hidden border-b border-line">
      <div className="mx-auto grid max-w-7xl items-end gap-10 px-5 pb-14 pt-12 md:px-8 md:pb-20 md:pt-20 lg:grid-cols-[1fr_auto]">
        <Reveal>
          <h1 className="font-display max-w-[18ch] text-5xl font-semibold leading-[1.04] md:text-7xl">{title}</h1>
          <p className="mt-6 max-w-[60ch] text-lg text-ink-soft">{intro}</p>
          {children}
        </Reveal>
        {aside}
      </div>
    </section>
  );
}
