export default function ProjectArt({ project }) {
  return <div aria-hidden="true" className="relative aspect-[1.65] overflow-hidden border-b border-line" style={{ backgroundColor: project.color }}>
    <svg viewBox="0 0 430 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <defs><pattern id={`grid-${project.id}`} width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0v18" fill="none" stroke="#1a1724" strokeOpacity=".12" /></pattern></defs>
      <rect width="430" height="260" fill={`url(#grid-${project.id})`} />
      <path d="M19 26h12m-6-6v12m375 202h12m-6-6v12" stroke="#20202a" opacity=".65" />
      {project.art === "orbit" && <g>
        <rect x="51" y="35" width="328" height="219" rx="9" fill="#61517f" opacity=".3" /><rect x="45" y="28" width="328" height="219" rx="8" fill="#181526" stroke="#413751" />
        <path d="M45 53h328M112 53v194" stroke="#3b344d" /><circle cx="59" cy="41" r="2.5" fill="#a689fa" /><circle cx="68" cy="41" r="2.5" fill="#6c6085" /><circle cx="77" cy="41" r="2.5" fill="#6c6085" />
        <text x="55" y="76" fill="#e9e1ff" fontSize="9" fontWeight="700">◉ ORBIT</text>
        {[94,111,128,145].map(y => <path key={y} d={`M57 ${y}h36`} stroke="#5d5275" strokeWidth="3" strokeLinecap="round" />)}
        <text x="127" y="76" fill="#f3ebff" fontSize="13" fontWeight="700">Overview</text>
        {["Active users","Events tracked","Retention"].map((label,i)=><g key={label} transform={`translate(${127+i*77} 88)`}><rect width="69" height="39" rx="4" fill="#252035" stroke="#423651"/><text x="6" y="13" fontSize="6.7" fill="#d9cbe8">{label}</text><text x="6" y="29" fontSize="12" fontWeight="700" fill="#f3ebff">{["24.8K","1.2M","78.4%"][i]}</text></g>)}
        <rect x="127" y="137" width="223" height="91" rx="5" fill="#201b30" stroke="#423651"/><text x="138" y="153" fill="#d9cbe8" fontSize="8">User activity</text>
        <path d="M139 173h198m-198 15h198m-198 15h198m-198 15h198" stroke="#40364e"/>
        <path d="M139 214c12-8 19-16 28-12s17 6 25-1 13-20 24-14 18 15 28 5 16-20 25-16 15 14 25 7 23-22 43-21v56H139Z" fill="#a689fa" opacity=".2"/>
        <path d="M139 214c12-8 19-16 28-12s17 6 25-1 13-20 24-14 18 15 28 5 16-20 25-16 15 14 25 7 23-22 43-21" stroke="#be9fff" fill="none" strokeWidth="2"/>
      </g>}
      {project.art === "forma" && <g>
        <rect x="58" y="39" width="327" height="202" rx="6" fill="#718356" opacity=".35"/><rect x="50" y="30" width="327" height="202" rx="6" fill="#f2f0e4"/>
        <path d="M50 57h327" stroke="#cecfbe"/><text x="64" y="48" fill="#252b1c" fontSize="12" fontWeight="700" letterSpacing="2">FORMA.</text>
        <text x="274" y="47" fill="#303729" fontSize="7">SHOP　 STUDIO　 BAG (0)</text><text x="67" y="87" fill="#4d5940" fontSize="7" letterSpacing="1">THE EVERYDAY COLLECTION</text>
        <text x="66" y="118" fontFamily="Georgia,serif" fill="#232a1c" fontSize="24">Objects for</text><text x="66" y="143" fontFamily="Georgia,serif" fill="#232a1c" fontSize="24" fontStyle="italic">slower living.</text>
        <rect x="67" y="163" width="68" height="19" rx="2" fill="#283322"/><text x="75" y="175" fill="#f3f2e9" fontSize="6.5">EXPLORE SHOP ↗</text>
        <rect x="217" y="65" width="151" height="154" fill="#a7b784"/><ellipse cx="297" cy="199" rx="57" ry="9" fill="#788458" opacity=".6"/>
        <path d="M283 105h28v19c0 10 21 13 24 40 3 20-8 34-38 34s-42-14-39-34c4-26 25-31 25-40z" fill="#504c32"/>
        <path d="M289 111v17c0 11-22 14-24 37-2 10 2 20 13 24" stroke="#85805b" strokeWidth="4" fill="none"/><ellipse cx="297" cy="105" rx="14" ry="4" fill="#363523"/>
      </g>}
      {project.art === "relay" && <g>
        <rect x="62" y="43" width="327" height="199" rx="7" fill="#436687" opacity=".3"/><rect x="52" y="33" width="327" height="199" rx="7" fill="#111c2b"/>
        <path d="M52 60h327" stroke="#34465a"/><circle cx="65" cy="47" r="3" fill="#ff9b9c"/><circle cx="76" cy="47" r="3" fill="#f0cb83"/><circle cx="87" cy="47" r="3" fill="#a7d7ab"/>
        <text x="184" y="50" fill="#c5d9ee" fontSize="9" fontFamily="monospace">relay / terminal</text><text x="68" y="86" fill="#a4ccff" fontSize="10" fontFamily="monospace">$ relay events --watch</text>
        <text x="68" y="106" fill="#e2eaf5" fontSize="9" fontFamily="monospace">Listening for deliveries...</text>
        {["invoice.created","payment.succeeded","customer.updated"].map((label,i)=><g key={label} transform={`translate(67 ${121+i*27})`}><rect width="296" height="21" rx="3" fill="#203045"/><text x="7" y="14" fill="#a6e3bc" fontSize="8" fontFamily="monospace">200 OK</text><text x="61" y="14" fill="#e2eaf5" fontSize="8" fontFamily="monospace">{label}</text><text x="255" y="14" fill="#bfd2e6" fontSize="8" fontFamily="monospace">{[42,38,51][i]}ms</text></g>)}
        <text x="68" y="217" fill="#a4ccff" fontSize="10" fontFamily="monospace">› _</text>
      </g>}
    </svg>
  </div>;
}
