import { ArrowUpRight } from "lucide-react";
import { projects } from "../data";
import { SectionTitle } from "./SectionTitle";

export function Projects() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-[75px] md:px-10 md:py-[126px]" id="work">
      <SectionTitle eyebrow="SELECTED WORK" title="Things I&apos;m building."/>
      <div className="grid grid-cols-1 gap-[15px] md:grid-cols-2">{projects.map(p => <article className={`project-card relative flex min-h-[430px] flex-col overflow-hidden rounded-[22px] p-[25px] md:min-h-[484px] ${p.tone === "violet" ? "bg-[#b9a2ff]" : "bg-[#cbfa52]"}`} key={p.name}><div className="flex justify-between font-mono text-[11px] tracking-[1px]"><span>{p.number}</span><span className="-mt-[5px] rounded-[20px] border border-[#333] px-[9px] py-[5px]">{p.status}</span></div><div className="relative pt-[72px]"><p className="font-mono text-[11px] tracking-[1px]">{p.type}</p><h3 className="my-2 text-[45px] font-semibold tracking-[-3px] md:text-[53px]">{p.name}</h3><div className="absolute top-[30px] right-[7%] font-display text-[130px] opacity-35">{p.name === "MoneyLens" ? "₹" : "✦"}</div></div><div className="relative z-[1] mt-auto max-w-[90%]"><p className="text-[15px] leading-[1.45]">{p.copy}</p><div className="my-[17px] flex flex-wrap gap-[6px]">{p.stack.map(x => <span className="rounded-[15px] border border-[#4b4b4b] px-[7px] py-[5px] font-mono text-[10px]" key={x}>{x}</span>)}</div><a className="mt-5 flex items-center gap-[7px] text-[13px] font-semibold" href="#contact">View case study <ArrowUpRight size={16}/></a></div></article>)}</div>
    </section>
  );
}
