import { experience } from "../data";
import { SectionTitle } from "./SectionTitle";

export function Experience() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 pt-[75px] pb-[110px] md:px-10 md:pt-[126px]"><SectionTitle eyebrow="WHERE I&apos;VE CONTRIBUTED" title="Experience, in motion."/><div className="ml-0 max-w-[850px] md:ml-auto">{experience.map((item, i) => <article className="relative border-l border-[#d7d4cd] pb-9 pl-[30px]" key={item.org}><div className="absolute top-0 -left-[10px] grid size-5 place-items-center rounded-full bg-[#171717] font-mono text-[8px] text-[#cbfa52]">0{i+1}</div><div className="block gap-[25px] md:flex md:justify-between"><div><h3 className="m-0 text-xl font-semibold">{item.org}</h3><p className="my-[5px] font-display text-sm italic">{item.role}</p></div><time className="mt-2 block whitespace-nowrap font-mono text-[11px] md:mt-0">{item.date}</time></div><ul className="mt-[17px] mb-0 pl-[17px] text-sm leading-[1.65] text-[#585650]">{item.points.map(point => <li key={point}>{point}</li>)}</ul></article>)}</div></section>
  );
}
