"use client";
import React from "react";
import PageIntro from "../PageIntro";
import Availability from "../Availability";
import Icon from "../Icon";
import { budgets, services } from "@/data/projects";

const frame = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";
const primary = "inline-flex min-h-12 items-center justify-center gap-3 rounded-[5px] bg-acid px-5 text-sm font-bold text-[#181d0c] hover:bg-[#e3ff91]";
const secondary = "inline-flex min-h-12 items-center justify-center gap-3 rounded-[5px] border border-line px-5 text-sm font-semibold text-ink hover:bg-panel";
const field = "min-h-12 w-full rounded-[4px] border border-line bg-canvas px-3.5 text-sm text-ink placeholder:text-muted";

const HirePage = () => {
  const [draft,setDraft] = React.useState(null);
  const [copy,setCopy] = React.useState("");
  const draftRef = React.useRef(null);
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@alexmorgan.example";

  const prepare = React.useCallback((event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = `Hi Alex,\n\n${data.get("brief")}\n\nProject type: ${data.get("type")}\nBudget: ${data.get("budget")}\n\n${data.get("name")}\n${data.get("email")}`;
    setCopy(""); setDraft({text,url:`mailto:${email}?subject=${encodeURIComponent(`Project inquiry: ${data.get("type")}`)}&body=${encodeURIComponent(text)}`});
    setTimeout(()=>draftRef.current?.focus(),0);
  }, [email]);

  const copyDraft = React.useCallback(async () => {
    try { await navigator.clipboard.writeText(draft.text); setCopy("Draft copied."); }
    catch { setCopy("Couldn't copy automatically. Select and copy the draft above."); }
  }, [draft]);

  return <section className={`${frame} py-12 lg:py-18`}>
    <PageIntro number="03" label="Hire" title="Let's build something">Tell me what you’re working on, where you need help, and what a good outcome would look like.</PageIntro>
    <div className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
      <aside className="rounded-[7px] border border-line bg-panel p-6 sm:p-8"><Availability/><h2 className="mt-5 font-display text-4xl font-semibold tracking-[-0.055em]">How I can help</h2><div className="mt-4 divide-y divide-line">{services.map(([title,description],i)=><div key={title} className="flex gap-4 py-4"><span className="pt-0.5 font-mono text-sm text-signal">0{i+1}</span><div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{description}</p></div></div>)}</div></aside>
      <form onSubmit={prepare} className="rounded-[7px] border border-line p-6 sm:p-8">
        <h2 className="font-display text-3xl font-semibold tracking-tighter">Project inquiry</h2><p className="mt-2 text-sm leading-relaxed text-muted">This form prepares an email draft on your device. It does not send or store submissions.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium">
            Your name<input name="name" required maxLength={100} autoComplete="name" placeholder="Jamie Lee" className={field}/>
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Email address<input name="email" type="email" required maxLength={150} autoComplete="email" placeholder="jamie@example.com" className={field}/>
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Project type<select name="type" required defaultValue="" className={field}>
              <option value="" disabled>Select a project type</option>
              {services.map(([title])=><option key={title}>{title}</option>)}
              <option>Something else</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Budget<select name="budget" defaultValue="Not sure yet" className={field}>
              {budgets.map(b=><option key={b}>{b}</option>)}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium sm:col-span-2">
            What are you building?<textarea name="brief" required maxLength={1400} rows={5} placeholder="A little about your project, timeline, and goals…" className={`${field} resize-y py-3`}/>
          </label>
        </div>
        <button className={`${primary} mt-5 cursor-pointer`} type="submit">Prepare inquiry <Icon name="right" size={17}/></button>
        {draft && <div ref={draftRef} tabIndex={-1} className="mt-6 rounded-[5px] border border-line bg-panel p-4"><h3 className="flex items-center gap-2 font-semibold"><Icon name="check" size={17}/> Your draft is ready</h3><p className="mt-2 text-sm leading-relaxed text-muted">Confirm the recipient address ({email}) before sending.</p><textarea aria-label="Prepared inquiry draft" readOnly value={draft.text} rows={5} className={`${field} mt-3 resize-y py-3`}/><div className="mt-3 flex flex-wrap gap-2"><a className={primary} href={draft.url}>Open email draft <Icon name="mail" size={16}/></a><button type="button" className={`${secondary} cursor-pointer`} onClick={copyDraft}>Copy draft</button></div><p role="status" className="mt-2 text-sm text-muted">{copy}</p></div>}
      </form>
    </div>
  </section>;
}

export default React.memo(HirePage);
