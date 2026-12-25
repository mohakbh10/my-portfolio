type SectionTitleProps = {
  eyebrow: string;
  title: string;
};

export function SectionTitle({ eyebrow, title }: SectionTitleProps) {
  return (
    <div className="mb-8 block md:mb-12 md:grid md:grid-cols-[180px_1fr] md:items-baseline">
      <span className="mb-3 block font-mono text-[11px] tracking-[1px] text-[#5a5752] md:mb-0">{eyebrow}</span>
      <h2 className="text-[clamp(38px,4.5vw,62px)] font-semibold leading-[.96] tracking-[-3px]">{title}</h2>
    </div>
  );
}
