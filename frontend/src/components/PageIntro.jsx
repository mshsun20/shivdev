import Eyebrow from "./Eyebrow";
export default function PageIntro({ number, label, title, children }) {
  return <div className="mb-9 border-b border-line pb-8 sm:mb-11 sm:pb-10">
    <Eyebrow number={number}>{label}</Eyebrow>
    <h1 className="mt-4 font-display text-[clamp(3.3rem,8vw,7.25rem)] leading-[0.95] font-bold tracking-[-0.08em]">{title}<span className="text-signal">.</span></h1>
    <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{children}</p>
  </div>;
}
