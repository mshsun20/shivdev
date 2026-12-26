import Link from "next/link";
import Icon from "./Icon";
export default function Logo() {
  return <Link href="/" aria-label="Alex Morgan, home" className="inline-flex min-h-11 items-center gap-3 rounded-sm">
    <span className="grid size-9 place-items-center rounded-[5px] bg-acid text-[#181d0c]"><Icon name="code" size={19} /></span>
    <span className="font-display text-[21px] font-bold tracking-tighter">
      Mriganka<span className="text-signal">.</span>Sekhar<span className="text-signal">.</span>Halder
    </span>
  </Link>;
}
