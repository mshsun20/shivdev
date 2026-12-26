export default function Eyebrow({ number, children }) {
  return <div className="flex items-center gap-3 font-mono text-sm font-medium uppercase tracking-[0.13em] text-muted"><span className="text-signal">[{number}]</span><span className="h-px w-5 bg-line" />{children}</div>;
}
