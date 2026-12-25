import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "../data";

export function ContactFooter() {
  return (
    <>
      <section className="bg-[#282727] px-5 py-[85px] text-[#f8f7f2] md:px-[max(40px,calc((100vw-1200px)/2))] md:py-[130px]" id="contact"><p className="mb-5 font-mono text-[11px] tracking-[1.15px] text-[#cbfa52]">HAVE A GOOD IDEA?</p><h2 className="text-[clamp(58px,8vw,115px)] font-semibold leading-[.96] tracking-[-4px] md:tracking-[-7px]">Let&apos;s make it<br/><em className="font-display font-medium">matter.</em></h2><a className="mt-[35px] flex w-max items-center gap-[9px] border-b border-[#8caa3b] pb-2 text-base text-[#cbfa52]" href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={25}/></a></section>
      <footer className="block bg-[#282727] px-5 py-[22px] font-mono text-[10px] leading-[2] tracking-[.5px] text-[#d4d2cd] md:flex md:items-center md:justify-between md:px-[max(40px,calc((100vw-1200px)/2))] md:py-[25px] md:leading-normal"><span>© 2026 MOHAK BHATTACHARYA</span><div className="my-2.5 flex gap-3 md:my-0 md:gap-[18px]"><a className="flex items-center gap-[5px]" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a className="flex items-center gap-[5px]" href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a className="flex items-center gap-[5px]" href={`mailto:${profile.email}`}><Mail size={16}/> Email</a></div><span className="flex items-center gap-[5px]"><MapPin size={14}/> {profile.location}</span></footer>
    </>
  );
}
