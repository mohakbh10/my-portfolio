import { ArrowDownRight, Code2, MoveRight } from "lucide-react";
import { profile } from "../data";
import { RotatingWord } from "./RotatingWord";

export function Hero() {
  return (
    <>
      <section className="hero-section relative mx-auto flex min-h-[700px] max-w-[1280px] overflow-hidden px-5 pt-20 pb-10 md:min-h-[695px] md:px-10 md:pt-[104px] md:pb-[70px]" id="top">
        <div className="relative z-[1] w-full md:w-[60%]">
          <p className="mb-5 flex items-center gap-2 font-mono text-[11px] tracking-[1.15px] text-[#54524d]"><span className="relative inline-block size-[7px] rounded-full bg-[#83ac16] shadow-[0_0_0_4px_#e5f8b9]"/> AVAILABLE FOR INTERESTING WORK <span className="ml-1 text-[#a6a39b]">/</span> <span className="text-[#8c8983]">EST. 2026</span></p>
          <h1 className="hero-heading m-0 text-[52px] font-semibold leading-[.96] tracking-[-3px] md:text-[clamp(48px,6.1vw,87px)] md:tracking-[-5px]">Crafting digital<br/><RotatingWord/> <span className="hero-with-intent">with intent.</span></h1>
          <p className="my-[34px] max-w-[390px] leading-[1.55] text-[#5c5a55]">I&apos;m Mohak — a computer science student who enjoys turning ambitious ideas into thoughtful, tangible experiences.</p>
          <div className="flex items-center gap-4 md:gap-6"><a className="flex items-center gap-[13px] bg-[#171717] px-[19px] py-4 text-sm font-semibold text-white" href="#work">Explore my work <ArrowDownRight size={18}/></a><a className="flex items-center gap-[13px] border-b border-[#171717] py-[7px] text-sm font-semibold" href={`mailto:${profile.email}`}>Let&apos;s talk <MoveRight size={18}/></a></div>
        </div>
        <div className="hero-orbit absolute right-[-100px] bottom-[-5px] h-[370px] w-[370px] opacity-70 md:right-[1%] md:top-[50px] md:bottom-auto md:h-[570px] md:w-[580px] md:opacity-100" aria-label="Abstract connected system illustration">
          <div className="chrome-orb absolute top-[105px] left-[210px] size-[185px] rounded-full"/><div className="chrome-orb chrome-orb-small absolute right-[50px] bottom-[70px] size-[90px] rounded-full"/><div className="absolute top-[82px] left-[105px] size-[12px] rounded-full bg-[#cbfa52] shadow-[0_0_22px_5px_#cbfa52]"/>
          <svg className="hero-network h-full w-full" viewBox="0 0 520 520" fill="none"><defs><linearGradient id="chromeStroke" x1="80" y1="30" x2="440" y2="430" gradientUnits="userSpaceOnUse"><stop stopColor="#fff"/><stop offset=".28" stopColor="#626268"/><stop offset=".53" stopColor="#e9e9eb"/><stop offset=".72" stopColor="#77777d"/><stop offset="1" stopColor="#fdfdff"/></linearGradient><radialGradient id="chromeNode"><stop stopColor="#fff"/><stop offset=".45" stopColor="#d7d8dc"/><stop offset=".76" stopColor="#777980"/><stop offset="1" stopColor="#fafaff"/></radialGradient></defs><path d="M65 333 203 132l116 64 132-121"/><path d="m65 333 175 92 79-229 136 176"/><path d="m203 132 37 293"/><circle cx="65" cy="333" r="9"/><circle cx="203" cy="132" r="9"/><circle cx="319" cy="196" r="13"/><circle cx="451" cy="75" r="9"/><circle cx="455" cy="372" r="9"/><circle cx="240" cy="425" r="9"/></svg>
          <div className="absolute top-[60px] right-[85px] bg-[#f6f4ef] px-[7px] py-[5px] font-mono text-[10px] tracking-[1px]">BUILD / 01</div><div className="absolute top-[312px] left-[14px] bg-[#f6f4ef] px-[7px] py-[5px] font-mono text-[10px] tracking-[1px]">LEARN / 02</div><div className="absolute right-[48px] bottom-[55px] bg-[#f6f4ef] px-[7px] py-[5px] font-mono text-[10px] tracking-[1px]">SHIP / 03</div>
          <div className="absolute top-[275px] right-0 hidden size-[74px] rotate-12 items-center justify-center gap-1 rounded-full border border-[#171717] font-mono text-[8px] leading-[1.3] md:flex"><Code2 size={17}/><span>CS<br/>STUDENT</span></div>
        </div>
        <div className="absolute bottom-[37px] left-5 font-mono text-[10px] tracking-[1.3px] md:left-10">SCROLL TO DISCOVER <span className="ml-2.5 text-[17px]">↓</span></div>
      </section>
      <section className="chrome-marquee overflow-hidden py-[18px] font-mono text-[12px] font-medium tracking-[2.5px] whitespace-nowrap text-[#f6f4ef]"><div className="w-max animate-marquee">THINK <b className="mx-[15px] text-[#cbfa52]">✳</b> BUILD <b className="mx-[15px] text-[#c8b7ff]">✳</b> LEARN <b className="mx-[15px] text-[#cbfa52]">✳</b> ITERATE <b className="mx-[15px] text-[#c8b7ff]">✳</b> THINK <b className="mx-[15px] text-[#cbfa52]">✳</b> BUILD <b className="mx-[15px] text-[#c8b7ff]">✳</b> LEARN <b className="mx-[15px] text-[#cbfa52]">✳</b> ITERATE <b className="mx-[15px] text-[#c8b7ff]">✳</b></div></section>
    </>
  );
}
