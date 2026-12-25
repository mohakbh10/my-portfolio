import { MoveRight, Sparkles } from "lucide-react";
import { profile, skills } from "../data";

export function About() {
  return (
    <section className="grid grid-cols-1 gap-[45px] bg-[#e9e6dd] px-5 py-[75px] md:grid-cols-[1.12fr_.88fr] md:gap-20 md:px-[max(40px,calc((100vw-1200px)/2))] md:py-[126px]" id="about"><div><p className="mb-5 font-mono text-[11px] tracking-[1.15px] text-[#54524d]">THE PERSON BEHIND THE SCREEN</p><h2 className="text-[clamp(42px,5vw,66px)] font-semibold leading-[.96] tracking-[-4px]">Curious by nature.<br/><em className="font-display font-medium">Intentional</em> by design.</h2><p className="my-[30px] max-w-[470px] leading-[1.6] text-[#595750]">I&apos;m currently pursuing a B.Tech in Computer Science at KIIT, with a particular pull toward building useful web products and exploring intelligent systems.</p><a className="flex items-center gap-[7px] text-[13px] font-semibold" href={`mailto:${profile.email}`}>Get in touch <MoveRight size={18}/></a></div><div className="bg-[#171717] p-[25px] text-[#f8f7f2]"><div className="flex gap-2.5 border-b border-[#545454] pb-5 font-mono text-[11px] tracking-[1px] text-[#cbfa52]"><Sparkles size={18}/><span>MY TOOLKIT</span></div>{skills.map(([label, value], i) => <div className="grid grid-cols-[38px_1fr] border-b border-[#424242] py-4" key={label}><span className="font-mono text-[10px] text-[#96938d]">0{i+1}</span><div><strong className="text-sm">{label}</strong><p className="mt-[5px] mb-0 text-[13px] leading-[1.4] text-[#bbb8b1]">{value}</p></div></div>)}</div></section>
  );
}
