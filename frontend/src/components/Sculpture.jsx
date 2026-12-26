"use client";
import { useState } from "react";
export default function Sculpture() {
  const [failed, setFailed] = useState(false);
  return <figure className="relative overflow-hidden rounded-[7px] border border-line bg-[#121212] text-[#e0dfd8]">
    <div className="relative aspect-[1.25]">
      {failed ? <svg viewBox="0 0 500 400" className="absolute inset-0 size-full" role="img" aria-label="Abstract infinity loop"><defs><linearGradient id="metal"><stop stopColor="#444" /><stop offset=".5" stopColor="#ddd" /><stop offset="1" stopColor="#555" /></linearGradient></defs><path d="M250 200C185 74 46 89 46 200s139 126 204 0C315 74 454 89 454 200s-139 126-204 0Z" transform="rotate(-26 250 200)" fill="none" stroke="url(#metal)" strokeWidth="36" /></svg> : <img src="/continuum.webp" alt="A brushed metal ribbon loops and twists into an infinity shape" width="1280" height="1024" onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover" />}
    </div>
    <span aria-hidden="true" className="absolute top-3 left-4 font-mono text-acid">+</span><span aria-hidden="true" className="absolute top-3 right-4 font-mono text-acid">+</span>
    <figcaption className="flex justify-between gap-3 border-t border-[#363632] px-4 py-3 font-mono text-xs tracking-[0.11em]"><span>FIG. 01 — CONTINUUM</span><span>001 / ∞</span></figcaption>
  </figure>;
}
