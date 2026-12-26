export default function Icon({ name = "out", size = 18, className = "" }) {
  const paths = {
    code: "m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18",
    out: "M6 18 18 6M7 6h11v11", right: "M4 12h15m-6-6 6 6-6 6",
    down: "M12 4v15m-6-6 6 6 6-6", left: "M20 12H5m6 6-6-6 6-6",
    sun: "M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
    moon: "M20.9 13.4A9 9 0 0 1 10.6 3.1 9 9 0 1 0 20.9 13.4Z",
    menu: "M4 7h16M4 12h16M4 17h16", close: "m6 6 12 12M18 6 6 18",
    mail: "M3 5h18v14H3zM3 6l9 7 9-7", layers: "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5",
    check: "m5 12 4 4L19 6"
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}><path d={paths[name] || paths.out} /></svg>;
}
