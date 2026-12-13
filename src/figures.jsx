// Technical diagrams drawn as SVG. Each figure is referenced from a question by its key:
//   { ..., figure: "lan-basic" }
// To add a figure, add a component to FIGURES below.
import React from "react";

const NAVY = "#0c2546", NAVY2 = "#1d4479", LINE = "#4a5568", GOLD = "#b8913a", LIGHT = "#e7edf6", RED = "#b42318", GREEN = "#1f9d55", AMBER = "#e8a317";

function Fig({ w = 640, h = 300, label, children }) {
  return (
    <svg className="fig-svg" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} xmlns="http://www.w3.org/2000/svg" style={{ fontFamily: "inherit" }}>
      <rect x="0" y="0" width={w} height={h} fill="#fff" />
      {children}
    </svg>
  );
}
const T = ({ x, y, children, size = 12, anchor = "middle", weight = 500, fill = "#15202e", mono }) =>
  <text x={x} y={y} fontSize={size} textAnchor={anchor} fontWeight={weight} fill={fill} fontFamily={mono ? "Consolas, 'Courier New', monospace" : undefined}>{children}</text>;
const Marker = ({ x, y, n }) => <g><circle cx={x} cy={y} r="11" fill="#fff" stroke="#343a40" strokeWidth="1.6" /><T x={x} y={y + 4.5} size={12} weight={700} fill="#212529">{n}</T></g>;
const Line = ({ x1, y1, x2, y2, color = LINE, w = 2.5, dash }) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />;

/* ---- device icons (centered on x,y) ---- */
const PC = ({ x, y, label }) => (
  <g>
    <rect x={x - 20} y={y - 18} width="40" height="28" rx="3" fill="#fff" stroke={NAVY} strokeWidth="2" />
    <rect x={x - 16} y={y - 14} width="32" height="20" fill="#dbe6f5" />
    <line x1={x} y1={y + 10} x2={x} y2={y + 16} stroke={NAVY} strokeWidth="2" />
    <line x1={x - 10} y1={y + 17} x2={x + 10} y2={y + 17} stroke={NAVY} strokeWidth="2.5" />
    {label && <T x={x} y={y + 33} size={11}>{label}</T>}
  </g>
);
const Laptop = ({ x, y, label }) => (
  <g>
    <rect x={x - 16} y={y - 14} width="32" height="20" rx="2" fill="#dbe6f5" stroke={NAVY} strokeWidth="2" />
    <path d={`M${x - 22} ${y + 8} h44 l-4 5 h-36 z`} fill="#fff" stroke={NAVY} strokeWidth="2" />
    {label && <T x={x} y={y + 28} size={11}>{label}</T>}
  </g>
);
const Server = ({ x, y, label }) => (
  <g>
    <rect x={x - 16} y={y - 26} width="32" height="52" rx="3" fill="#fff" stroke={NAVY} strokeWidth="2" />
    {[-14, -2, 10].map(d => <g key={d}><line x1={x - 10} y1={y + d} x2={x + 4} y2={y + d} stroke={NAVY2} strokeWidth="2" /><circle cx={x + 9} cy={y + d} r="2" fill={GREEN} /></g>)}
    {label && <T x={x} y={y + 42} size={11}>{label}</T>}
  </g>
);
const Printer = ({ x, y, label }) => (
  <g>
    <rect x={x - 13} y={y - 20} width="26" height="12" fill="#fff" stroke={NAVY} strokeWidth="2" />
    <rect x={x - 22} y={y - 9} width="44" height="20" rx="3" fill="#fff" stroke={NAVY} strokeWidth="2" />
    <rect x={x - 13} y={y + 5} width="26" height="10" fill="#fff" stroke={NAVY} strokeWidth="2" />
    {label && <T x={x} y={y + 30} size={11}>{label}</T>}
  </g>
);
const Router = ({ x, y, label }) => (
  <g>
    <ellipse cx={x} cy={y + 6} rx="28" ry="10" fill={NAVY2} />
    <rect x={x - 28} y={y - 6} width="56" height="12" fill={NAVY2} />
    <ellipse cx={x} cy={y - 6} rx="28" ry="10" fill={NAVY} stroke="#fff" strokeWidth="1" />
    <path d={`M${x - 14} ${y - 6} h28 M${x + 9} ${y - 10} l5 4 -5 4 M${x - 9} ${y - 10} l-5 4 5 4`} stroke="#fff" strokeWidth="1.8" fill="none" />
    {label && <T x={x} y={y + 32} size={11}>{label}</T>}
  </g>
);
const Switch = ({ x, y, label, w = 76 }) => (
  <g>
    <rect x={x - w / 2} y={y - 12} width={w} height="24" rx="3" fill={NAVY2} />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={x - w / 2 + 8 + i * ((w - 16) / 6)} y={y - 5} width="7" height="8" fill="#fff" opacity=".85" />)}
    {label && <T x={x} y={y + 28} size={11}>{label}</T>}
  </g>
);
const Modem = ({ x, y, label }) => (
  <g>
    <rect x={x - 26} y={y - 12} width="52" height="24" rx="4" fill="#fff" stroke={NAVY} strokeWidth="2" />
    {[0, 1, 2, 3].map(i => <circle key={i} cx={x - 15 + i * 10} cy={y} r="2.6" fill={GREEN} />)}
    {label && <T x={x} y={y + 28} size={11}>{label}</T>}
  </g>
);
const AP = ({ x, y, label }) => (
  <g>
    <path d={`M${x - 20} ${y + 6} a20 12 0 0 1 40 0 z`} fill="#fff" stroke={NAVY} strokeWidth="2" />
    <circle cx={x} cy={y} r="2.5" fill={GREEN} />
    {[10, 17].map(r => <path key={r} d={`M${x - r} ${y - 10 - r / 2} a${r} ${r} 0 0 1 ${2 * r} 0`} fill="none" stroke={NAVY2} strokeWidth="1.8" />)}
    {label && <T x={x} y={y + 24} size={11}>{label}</T>}
  </g>
);
const Cloud = ({ x, y, label = "Internet" }) => (
  <g>
    <path d={`M${x - 34} ${y + 14} a14 14 0 0 1 2 -28 a18 18 0 0 1 32 -6 a15 15 0 0 1 28 10 a12 12 0 0 1 -2 24 z`} fill={LIGHT} stroke={NAVY2} strokeWidth="2" />
    <T x={x + 2} y={y + 6} size={12} weight={600} fill={NAVY}>{label}</T>
  </g>
);
const Wireless = ({ x1, y1, x2, y2 }) => <Line x1={x1} y1={y1} x2={x2} y2={y2} color={NAVY2} w={1.6} dash="4 4" />;

/* ---------------- Network diagrams ---------------- */
function LanBasic() {
  return (
    <Fig h={330} label="Small office network with numbered devices">
      <Cloud x={70} y={70} />
      <Line x1={108} y1={70} x2={168} y2={70} />
      <Modem x={195} y={70} /><Marker x={195} y={40} n="1" />
      <Line x1={221} y1={70} x2={292} y2={70} />
      <Router x={320} y={70} /><Marker x={320} y={36} n="2" />
      <Line x1={320} y1={86} x2={320} y2={150} />
      <Switch x={320} y={162} /><Marker x={372} y={146} n="3" />
      {[[110, 262, "PC"], [200, 262, "PC"], [290, 262, "Printer"], [380, 262, "Server"]].map(([x, y, l], i) => (
        <g key={i}><Line x1={300 + i * 8 - 12} y1={174} x2={x} y2={y - 30} />{l === "PC" ? <PC x={x} y={y} label={l} /> : l === "Printer" ? <Printer x={x} y={y} label={l} /> : <Server x={x} y={y} label={l} />}</g>
      ))}
      <Line x1={358} y1={162} x2={500} y2={162} />
      <AP x={520} y={160} /><Marker x={556} y={140} n="4" />
      <Laptop x={480} y={262} label="Laptop" /><Laptop x={580} y={262} label="Laptop" />
      <Wireless x1={512} y1={176} x2={484} y2={244} /><Wireless x1={528} y1={176} x2={576} y2={244} />
    </Fig>
  );
}

function LanRouterPorts() {
  // Router back panel with WAN + LAN ports; the modem is plugged into LAN 1 (wrong).
  const px = [360, 410, 450, 490, 530];
  return (
    <Fig h={320} label="Router back panel with modem connected to a LAN port">
      <Cloud x={70} y={60} />
      <Line x1={108} y1={60} x2={150} y2={60} />
      <Modem x={180} y={60} label="ISP modem" />
      <rect x={320} y={110} width={250} height={60} rx="6" fill="#fff" stroke={NAVY} strokeWidth="2" />
      <T x={314} y={145} size={11} weight={600} fill={NAVY} anchor="end">Router (rear panel)</T>
      {px.map((x, i) => (
        <g key={i}>
          <rect x={x - 14} y={126} width="28" height="22" rx="2" fill={i === 0 ? "#2b5aa8" : "#e9ecf2"} stroke={NAVY} strokeWidth="1.5" />
          <T x={x} y={163} size={10} weight={600}>{i === 0 ? "WAN" : `LAN ${i}`}</T>
        </g>
      ))}
      {/* A: modem -> LAN1 */}
      <path d={`M206 60 C 300 60, 410 60, 410 126`} stroke={LINE} strokeWidth="2.5" fill="none" />
      <Marker x={300} y={60} n="A" />
      {/* B: LAN2 -> switch */}
      <path d="M450 148 C 450 210, 330 200, 300 232" stroke={LINE} strokeWidth="2.5" fill="none" />
      <Marker x={390} y={205} n="B" />
      <Switch x={280} y={244} label="Office switch" />
      <Line x1={250} y1={256} x2={120} y2={280} /><PC x={100} y={290} />
      <Marker x={180} y={268} n="C" />
      <Line x1={310} y1={256} x2={440} y2={280} /><Server x={470} y={282} />
      <Marker x={380} y={268} n="D" />
    </Fig>
  );
}

function Topologies() {
  const panel = (ox, title, body) => (
    <g transform={`translate(${ox},0)`}>
      <rect x="6" y="10" width="148" height="190" rx="8" fill="#fff" stroke="#d5dce6" />
      <Marker x={30} y={34} n={title} />
      {body}
    </g>
  );
  const node = (x, y) => <rect x={x - 9} y={y - 7} width="18" height="14" rx="2" fill="#dbe6f5" stroke={NAVY} strokeWidth="1.8" />;
  const ring = [[80, 60], [125, 95], [110, 150], [50, 150], [35, 95]];
  const mesh = [[80, 58], [128, 98], [110, 158], [50, 158], [32, 98]];
  return (
    <Fig h={215} label="Four network topologies labelled A to D">
      {panel(0, "A", <>{ring.map((p, i) => { const q = ring[(i + 1) % ring.length]; return <Line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />; })}{ring.map((p, i) => <g key={i}>{node(...p)}</g>)}</>)}
      {panel(160, "B", <>{[[80, 52], [135, 100], [110, 160], [50, 160], [25, 100]].map((p, i) => <g key={i}><Line x1={80} y1={110} x2={p[0]} y2={p[1]} />{node(...p)}</g>)}<rect x={62} y={101} width="36" height="18" rx="3" fill={NAVY2} /></>)}
      {panel(320, "C", <><Line x1={22} y1={110} x2={138} y2={110} w={4} /><circle cx={22} cy={110} r="4" fill={NAVY} /><circle cx={138} cy={110} r="4" fill={NAVY} />{[40, 80, 120].map(x => <g key={x}><Line x1={x} y1={110} x2={x} y2={72} />{node(x, 65)}</g>)}{[60, 100].map(x => <g key={x}><Line x1={x} y1={110} x2={x} y2={148} />{node(x, 155)}</g>)}</>)}
      {panel(480, "D", <>{mesh.map((p, i) => mesh.slice(i + 1).map((q, j) => <Line key={`${i}-${j}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} w={1.8} />))}{mesh.map((p, i) => <g key={i}>{node(...p)}</g>)}</>)}
    </Fig>
  );
}

function SubnetDiagram() {
  const pcs = [
    ["PC1", "192.168.1.10", "255.255.255.0", "192.168.1.1"],
    ["PC2", "192.168.1.11", "255.255.255.0", "192.168.1.1"],
    ["PC3", "192.168.2.12", "255.255.255.0", "192.168.1.1"],
    ["PC4", "192.168.1.13", "255.255.255.0", "192.168.1.1"]
  ];
  return (
    <Fig h={330} label="Router, switch and four PCs with IP settings">
      <Cloud x={90} y={55} />
      <Line x1={128} y1={55} x2={290} y2={55} />
      <Router x={320} y={55} />
      <T x={410} y={52} size={11} anchor="start" weight={600}>LAN interface</T>
      <T x={410} y={67} size={11} anchor="start" mono>192.168.1.1 /24</T>
      <Line x1={320} y1={71} x2={320} y2={118} />
      <Switch x={320} y={130} />
      {pcs.map((p, i) => { const x = 85 + i * 157; return (
        <g key={i}>
          <Line x1={290 + i * 20} y1={142} x2={x} y2={186} />
          <PC x={x} y={204} />
          <rect x={x - 72} y={232} width="144" height="78" rx="6" fill="#fff" stroke="#d5dce6" />
          <T x={x} y={250} size={12} weight={700} fill={NAVY}>{p[0]}</T>
          <T x={x - 64} y={267} size={10.5} anchor="start" mono>IP  {p[1]}</T>
          <T x={x - 64} y={282} size={10.5} anchor="start" mono>MSK {p[2]}</T>
          <T x={x - 64} y={297} size={10.5} anchor="start" mono>GW  {p[3]}</T>
        </g>
      ); })}
    </Fig>
  );
}

function StructuredCabling() {
  return (
    <Fig h={300} label="Structured cabling from work area to equipment room">
      <rect x="10" y="30" width="190" height="240" rx="8" fill="#fff" stroke="#d5dce6" />
      <T x={105} y={50} size={12} weight={700} fill={NAVY}>Work area (office)</T>
      <rect x="220" y="30" width="200" height="240" rx="8" fill="#fff" stroke="#d5dce6" />
      <T x={320} y={50} size={12} weight={700} fill={NAVY}>Telecom room (floor)</T>
      <rect x="440" y="30" width="190" height="240" rx="8" fill="#fff" stroke="#d5dce6" />
      <T x={535} y={50} size={12} weight={700} fill={NAVY}>Main equipment room</T>
      <PC x={60} y={190} />
      <rect x="150" y="175" width="26" height="34" rx="3" fill="#fff" stroke={NAVY} strokeWidth="2" /><rect x="157" y="186" width="12" height="10" fill={NAVY2} />
      <T x={163} y={228} size={10}>Wall outlet</T>
      <Line x1={80} y1={192} x2={150} y2={192} /><Marker x={112} y={176} n="1" />
      <path d="M163 175 V 90 H 270 V 120" stroke={NAVY2} strokeWidth="3" fill="none" />
      <Marker x={215} y={90} n="2" />
      <T x={215} y={76} size={10} fill="#4a5568">in ceiling / wall</T>
      <rect x="250" y="120" width="140" height="22" rx="2" fill="#2d3748" />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={258 + i * 16} y={127} width="9" height="8" fill="#fff" />)}
      <T x={320} y={156} size={10}>Patch panel</T>
      <Switch x={320} y={200} w={140} />
      <T x={320} y={226} size={10}>Access switch</T>
      <path d="M266 142 C 240 170, 240 180, 270 194" stroke={GOLD} strokeWidth="2.5" fill="none" /><Marker x={238} y={168} n="3" />
      <path d="M390 200 H 520" stroke="#0ea5a4" strokeWidth="3.5" fill="none" /><Marker x={455} y={200} n="4" />
      <T x={455} y={222} size={10} fill="#4a5568">fiber</T>
      <rect x="510" y="150" width="90" height="100" rx="4" fill={NAVY} />
      {[0, 1, 2, 3].map(i => <rect key={i} x={520} y={160 + i * 22} width="70" height="14" rx="2" fill={NAVY2} />)}
      <T x={555} y={266} size={10}>Core switch / servers</T>
    </Fig>
  );
}

function FiberTxRx() {
  const sfp = (x, label) => (
    <g>
      <rect x={x - 60} y={60} width="120" height="70" rx="6" fill={NAVY2} />
      <T x={x} y={52} size={12} weight={700} fill={NAVY}>{label}</T>
      <rect x={x - 30} y={80} width="60" height="34" rx="3" fill="#e9ecf2" />
      <circle cx={x - 13} cy={97} r="7" fill="#fff" stroke={NAVY} /><circle cx={x + 13} cy={97} r="7" fill="#fff" stroke={NAVY} />
      <T x={x - 13} y={76} size={10} weight={700} fill="#fff">Tx</T><T x={x + 13} y={76} size={10} weight={700} fill="#fff">Rx</T>
    </g>
  );
  return (
    <Fig h={262} label="Two switches connected by a duplex fiber patch cord">
      {sfp(130, "Switch A (SFP port)")}
      {sfp(510, "Switch B (SFP port)")}
      <path d="M117 104 C 117 200, 497 200, 497 104" stroke="#0ea5a4" strokeWidth="3" fill="none" />
      <path d="M143 104 C 143 172, 523 172, 523 104" stroke="#f08c00" strokeWidth="3" fill="none" />
      <line x1="190" y1="222" x2="220" y2="222" stroke="#0ea5a4" strokeWidth="3" /><T x={228} y={226} size={11} anchor="start">Strand 1: Switch A Tx → Switch B Tx</T>
      <line x1="190" y1="244" x2="220" y2="244" stroke="#f08c00" strokeWidth="3" /><T x={228} y={248} size={11} anchor="start">Strand 2: Switch A Rx → Switch B Rx</T>
      <T x={320} y={24} size={11} fill="#4a5568">Link LED on both ports: OFF</T>
    </Fig>
  );
}

function PoeAP() {
  return (
    <Fig h={260} label="Access point connected to a switch">
      <rect x="40" y="30" width="560" height="14" fill="#e2e8f0" />
      <T x={320} y={22} size={10} fill="#4a5568">Ceiling</T>
      <AP x={420} y={70} />
      <T x={470} y={74} size={11} anchor="start">Status LED: off</T>
      <path d="M420 82 V 120 H 220 V 168" stroke={LINE} strokeWidth="2.5" fill="none" />
      <T x={320} y={112} size={11}>Cat6 cable (tested OK)</T>
      <rect x="110" y="168" width="220" height="40" rx="4" fill={NAVY2} />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={122 + i * 17} y={180} width="11" height="10" fill="#fff" />)}
      <T x={220} y={226} size={11} weight={600}>24-port Gigabit switch  ·  Model GS-24 (non-PoE)</T>
      <T x={220} y={244} size={10} fill="#4a5568">No power adapter connected to the AP</T>
    </Fig>
  );
}

/* ---------------- Cables and connectors ---------------- */
function CableSections() {
  const pairColors = ["#f08c00", "#2b8a3e", "#1c64d6", "#8b5a2b"];
  const pairs = (cx, cy) => [[-13, -13], [13, -13], [-13, 13], [13, 13]].map(([dx, dy], i) => (
    <g key={i}><circle cx={cx + dx - 5} cy={cy + dy} r="6" fill={pairColors[i]} /><circle cx={cx + dx + 5} cy={cy + dy} r="6" fill="#fff" stroke={pairColors[i]} strokeWidth="2.5" /></g>
  ));
  const box = (ox, n, children, caption) => (
    <g transform={`translate(${ox},0)`}>
      <rect x="6" y="10" width="148" height="200" rx="8" fill="#fff" stroke="#d5dce6" />
      <Marker x={28} y={32} n={n} />
      {children}
      <T x={80} y={196} size={10} fill="#4a5568">{caption}</T>
    </g>
  );
  return (
    <Fig h={220} label="Cross-sections of four cable types labelled A to D">
      {box(0, "A", <>
        <circle cx="80" cy="110" r="52" fill="#2d3748" />
        <circle cx="80" cy="110" r="45" fill="none" stroke="#a0aec0" strokeWidth="6" strokeDasharray="3 2" />
        <circle cx="80" cy="110" r="38" fill="#f7fafc" />
        <circle cx="80" cy="110" r="7" fill="#c47f2c" />
      </>, "core, insulator, braid")}
      {box(160, "B", <>
        <circle cx="80" cy="110" r="52" fill="#5b7fb8" /><circle cx="80" cy="110" r="47" fill="#f7fafc" />
        {pairs(80, 110)}
      </>, "4 twisted pairs")}
      {box(320, "C", <>
        <circle cx="80" cy="110" r="52" fill="#5b7fb8" />
        <circle cx="80" cy="110" r="47" fill="none" stroke="#a0aec0" strokeWidth="5" strokeDasharray="3 2" />
        <circle cx="80" cy="110" r="42" fill="#cbd5e0" /><circle cx="80" cy="110" r="39" fill="#f7fafc" />
        {[[-13, -13], [13, -13], [-13, 13], [13, 13]].map(([dx, dy], i) => <circle key={i} cx={80 + dx} cy={110 + dy} r="13" fill="#d9dee7" stroke="#a0aec0" strokeWidth="1.5" />)}
        {pairs(80, 110)}
        <circle cx="120" cy="80" r="3" fill="#a0aec0" />
      </>, "foil pairs + braid")}
      {box(480, "D", <>
        <circle cx="80" cy="110" r="52" fill="#e8a317" />
        <circle cx="80" cy="110" r="44" fill="#f3e3b5" />
        <circle cx="80" cy="110" r="30" fill="#e2e8f0" stroke="#a0aec0" />
        <circle cx="80" cy="110" r="16" fill="#cbe9f5" stroke="#7fb8d1" />
        <circle cx="80" cy="110" r="4" fill="#2b8ac4" />
      </>, "core, cladding, buffer")}
    </Fig>
  );
}

function FiberModes() {
  const fiber = (y, core, label, sub, rays) => (
    <g>
      <rect x="40" y={y - 30} width="430" height="60" rx="4" fill="#e2e8f0" />
      <rect x="40" y={y - core / 2} width="430" height={core} fill="#cbe9f5" />
      {rays}
      <T x={490} y={y - 4} size={12} anchor="start" weight={700} fill={NAVY}>{label}</T>
      <T x={490} y={y + 13} size={11} anchor="start" fill="#4a5568">{sub}</T>
    </g>
  );
  return (
    <Fig h={240} label="Light paths in two types of optical fiber">
      <T x={50} y={26} size={11} anchor="start" fill="#4a5568">Grey: cladding · Blue: core · Lines: light paths</T>
      {fiber(80, 8, "Fiber 1", "core ≈ 9 µm", <Line x1={40} y1={80} x2={470} y2={80} color={RED} w={2} />)}
      {fiber(180, 40, "Fiber 2", "core ≈ 50 µm",
        <>
          <polyline points="40,180 100,161 160,199 220,161 280,199 340,161 400,199 470,175" fill="none" stroke={RED} strokeWidth="1.6" />
          <polyline points="40,180 130,163 220,197 310,163 400,197 470,171" fill="none" stroke="#f08c00" strokeWidth="1.6" />
          <Line x1={40} y1={180} x2={470} y2={180} color={GOLD} w={1.6} />
        </>)}
    </Fig>
  );
}

function Connectors() {
  const box = (ox, n, children) => (
    <g transform={`translate(${ox},0)`}>
      <rect x="6" y="10" width="148" height="190" rx="8" fill="#fff" stroke="#d5dce6" />
      <Marker x={28} y={32} n={n} />
      {children}
    </g>
  );
  return (
    <Fig h={210} label="Four network connectors labelled A to D">
      {box(0, "A", <>
        <rect x="48" y="60" width="64" height="70" rx="4" fill="#eaf2fb" stroke={NAVY} strokeWidth="2" opacity=".95" />
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={53 + i * 7.3} y={64} width="4" height="16" fill="#c9a227" />)}
        <path d="M66 130 h28 v40 h-28 z" fill="#3b82c4" />
        <path d="M60 100 l-12 -26" stroke={NAVY} strokeWidth="3" />
        <T x={80} y={188} size={10} fill="#4a5568">8 gold pins, locking clip</T>
      </>)}
      {box(160, "B", <>
        {[50, 84].map(x => <g key={x}><rect x={x} y="60" width="26" height="62" rx="3" fill="#0ea5a4" /><rect x={x + 9} y="44" width="8" height="18" fill="#f7fafc" stroke="#a0aec0" /></g>)}
        <rect x="46" y="88" width="68" height="14" fill="#0b8382" />
        <path d="M62 122 v44 M96 122 v44" stroke="#0ea5a4" strokeWidth="6" />
        <T x={80} y={188} size={10} fill="#4a5568">small, duplex, latch</T>
      </>)}
      {box(320, "C", <>
        <rect x="52" y="56" width="56" height="64" rx="4" fill="#1c64d6" />
        <rect x="62" y="66" width="36" height="44" rx="2" fill="#3b82f6" />
        <rect x="76" y="38" width="8" height="20" fill="#f7fafc" stroke="#a0aec0" />
        <path d="M70 120 l4 14 h12 l4 -14 z" fill="#1c64d6" /><path d="M80 134 v36" stroke="#e8a317" strokeWidth="6" />
        <T x={80} y={188} size={10} fill="#4a5568">square, push-pull</T>
      </>)}
      {box(480, "D", <>
        <rect x="56" y="60" width="48" height="40" rx="3" fill="#a0aec0" />
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={56} y1={64 + i * 6} x2={104} y2={66 + i * 6} stroke="#718096" strokeWidth="1.5" />)}
        <rect x="78" y="42" width="4" height="20" fill="#c47f2c" />
        <rect x="62" y="100" width="36" height="24" fill="#cbd5e0" /><path d="M80 124 v46" stroke="#2d3748" strokeWidth="9" />
        <T x={80} y={188} size={10} fill="#4a5568">threaded, centre pin</T>
      </>)}
    </Fig>
  );
}

function CatJackets() {
  const rows = [["A", "CAT5e  U/UTP  24AWG  4PR  100MHz", "#5b7fb8"], ["B", "CAT6  U/UTP  23AWG  4PR  250MHz", "#3b82c4"], ["C", "CAT6A  F/UTP  23AWG  4PR  500MHz", "#2b5aa8"]];
  return (
    <Fig h={220} label="Three cable jackets with printed markings">
      {rows.map(([n, txt, c], i) => (
        <g key={n}>
          <Marker x={34} y={50 + i * 62} n={n} />
          <rect x="60" y={32 + i * 62} width="560" height="36" rx="18" fill={c} />
          <T x={340} y={55 + i * 62} size={13} weight={700} fill="#fff" mono>{txt}</T>
        </g>
      ))}
    </Fig>
  );
}

const WIRE = {
  wo: ["#fff", "#f08c00", "W/O"], o: ["#f08c00", null, "O"], wg: ["#fff", "#2b8a3e", "W/G"], g: ["#2b8a3e", null, "G"],
  wb: ["#fff", "#1c64d6", "W/Bl"], b: ["#1c64d6", null, "Bl"], wbr: ["#fff", "#8b5a2b", "W/Br"], br: ["#8b5a2b", null, "Br"]
};
const T568A = ["wg", "g", "wo", "b", "wb", "o", "wbr", "br"];
const T568B = ["wo", "o", "wg", "b", "wb", "g", "wbr", "br"];
function Plug({ x, y, wires, title }) {
  return (
    <g>
      <T x={x + 66} y={y - 12} size={12} weight={700} fill={NAVY}>{title}</T>
      <rect x={x} y={y} width="132" height="150" rx="6" fill="#eef4fb" stroke={NAVY} strokeWidth="2" opacity=".95" />
      {wires.map((k, i) => {
        const [base, stripe, lab] = WIRE[k]; const wx = x + 10 + i * 14.5;
        return (
          <g key={i}>
            <rect x={wx} y={y + 10} width="10" height="130" fill={base} stroke="#94a3b8" strokeWidth=".8" />
            {stripe && Array.from({ length: 9 }).map((_, j) => <rect key={j} x={wx} y={y + 14 + j * 14} width="10" height="5" fill={stripe} />)}
            <T x={wx + 5} y={y + 166} size={10} weight={700}>{i + 1}</T>
            <text x={wx + 5} y={y + 180 + (i % 2) * 11} fontSize="8.5" textAnchor="middle" fill="#4a5568">{lab}</text>
          </g>
        );
      })}
    </g>
  );
}
const WiringFig = ({ a, b, labelA = "End 1", labelB = "End 2", note }) => (
  <Fig h={272} label="RJ45 wiring sequence at both cable ends">
    <Plug x={110} y={40} wires={a} title={labelA} />
    <Plug x={400} y={40} wires={b} title={labelB} />
    <T x={320} y={262} size={10.5} fill="#4a5568">{note || "Viewed from the front, clip facing down, pin 1 on the left. W = white stripe."}</T>
  </Fig>
);
const SPLIT = ["wo", "o", "wg", "g", "wb", "b", "wbr", "br"];

function CableTester() {
  const unit = (x, title, lit) => (
    <g>
      <rect x={x} y="40" width="220" height="150" rx="12" fill="#2d3748" />
      <T x={x + 110} y={66} size={12} weight={700} fill="#fff">{title}</T>
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i}>
          <circle cx={x + 26 + i * 24} cy={110} r="8" fill={lit[i] ? "#48bb78" : "#4a5568"} stroke="#1a202c" />
          <T x={x + 26 + i * 24} y={136} size={11} weight={700} fill="#e2e8f0">{i + 1}</T>
        </g>
      ))}
      <rect x={x + 85} y="150" width="50" height="26" rx="3" fill="#1a202c" />
    </g>
  );
  return (
    <Fig h={262} label="Cable tester main and remote units">
      {unit(60, "Main unit", [1, 1, 1, 1, 1, 1, 1, 1])}
      {unit(360, "Remote unit", [1, 1, 1, 0, 1, 1, 1, 1])}
      <path d="M170 190 C 170 222, 470 222, 470 190" stroke={LINE} strokeWidth="3" fill="none" />
      <T x={320} y={250} size={11} fill="#4a5568">LEDs light one by one, 1 → 8. Remote LED 4 never lights.</T>
    </Fig>
  );
}

function SwitchLeds() {
  const ports = [["G", 1], ["G", 1], ["off", 1], ["G", 1], ["G", 1], ["A", 1], ["G", 1], ["off", 0]];
  return (
    <Fig h={250} label="Eight-port switch front panel with port LEDs">
      <rect x="60" y="40" width="520" height="110" rx="8" fill={NAVY} />
      <T x={110} y={86} size={11} weight={700} fill="#fff">PWR</T><circle cx={140} cy={82} r="5" fill="#48bb78" />
      {ports.map(([s, cab], i) => { const x = 170 + i * 50; return (
        <g key={i}>
          <circle cx={x + 16} cy={82} r="5" fill={s === "G" ? "#48bb78" : s === "A" ? AMBER : "#4a5568"} />
          <rect x={x} y={96} width="32" height="28" rx="2" fill="#1a202c" stroke="#a0aec0" />
          <T x={x + 16} y={64} size={11} weight={700} fill="#fff">{i + 1}</T>
          {cab ? <path d={`M${x + 16} 124 V 210`} stroke="#3b82c4" strokeWidth="6" /> : null}
        </g>
      ); })}
      <T x={320} y={236} size={10.5} fill="#4a5568">Green = link up · Amber = port fault/blocked · Unlit = no link. Ports 1 to 7 have cables connected.</T>
    </Fig>
  );
}

function ModemLeds() {
  const leds = [["Power", "#48bb78"], ["Fiber/DSL", "#48bb78"], ["Internet", RED], ["Wi-Fi", "#48bb78"], ["LAN 1", "#48bb78"]];
  return (
    <Fig h={200} label="Modem-router front panel status lights">
      <rect x="80" y="50" width="480" height="90" rx="14" fill="#f1f5f9" stroke={NAVY} strokeWidth="2" />
      {leds.map(([l, c], i) => (
        <g key={l}>
          <circle cx={140 + i * 90} cy={82} r="9" fill={c} />
          <T x={140 + i * 90} y={116} size={12} weight={600}>{l}</T>
        </g>
      ))}
      <T x={320} y={172} size={11} fill="#4a5568">Internet light is solid red. All other lights are green.</T>
    </Fig>
  );
}

function RackLoop() {
  const ppY = 70, swY = 170, x0 = 110, step = 36;
  const ppx = i => x0 + i * step + 13, swx = i => x0 + i * step + 13;
  const cords = [[1, 0, 0, "1"], [1, 1, 1, "2"], [2, 4, 5, "3"], [1, 3, 3, "4"]];
  return (
    <Fig h={300} label="Network rack with patch panel, switch and four numbered patch cords">
      <rect x="80" y="30" width="480" height="260" rx="6" fill="#e2e8f0" stroke="#a0aec0" />
      <rect x="95" y={ppY - 22} width="450" height="44" rx="3" fill="#2d3748" />
      <T x={320} y={ppY - 28} size={11} weight={600}>Patch panel (to office wall outlets)</T>
      <rect x="95" y={swY - 22} width="450" height="44" rx="3" fill={NAVY2} />
      <T x={470} y={swY + 40} size={11} weight={600}>Access switch</T>
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i}>
          <rect x={x0 + i * step} y={ppY - 8} width="26" height="18" fill="#fff" /><T x={ppx(i)} y={ppY + 20} size={9} fill="#e2e8f0">{i + 1}</T>
          <rect x={x0 + i * step} y={swY - 8} width="26" height="18" fill="#fff" /><T x={swx(i)} y={swY - 12} size={9} fill="#e2e8f0">{i + 1}</T>
        </g>
      ))}
      {cords.map(([kind, a, b, n]) => kind === 1
        ? <g key={n}><path d={`M${ppx(a)} ${ppY + 1} C ${ppx(a) - 20} ${ppY + 50}, ${swx(b) - 20} ${swY - 50}, ${swx(b)} ${swY + 1}`} stroke={GOLD} strokeWidth="4" fill="none" /><Marker x={ppx(a) - 14} y={(ppY + swY) / 2} n={n} /></g>
        : <g key={n}><path d={`M${swx(a)} ${swY + 1} C ${swx(a)} ${swY + 60}, ${swx(b)} ${swY + 60}, ${swx(b)} ${swY + 1}`} stroke={GOLD} strokeWidth="4" fill="none" /><Marker x={(swx(a) + swx(b)) / 2} y={swY + 58} n={n} /></g>)}
    </Fig>
  );
}

/* ---------------- Screens ---------------- */
function Terminal({ lines, title = "Command Prompt" }) {
  const h = 54 + lines.length * 19;
  return (
    <Fig h={h} label={title}>
      <rect x="10" y="8" width="620" height={h - 16} rx="8" fill="#0c1220" />
      <rect x="10" y="8" width="620" height="26" rx="8" fill="#1f2937" /><rect x="10" y="26" width="620" height="8" fill="#1f2937" />
      <T x={26} y={26} size={11} anchor="start" fill="#cbd5e1">{title}</T>
      {lines.map((l, i) => <text key={i} x="24" y={54 + i * 19} fontSize="12.5" fill={l.startsWith("C:\\") ? "#93c5fd" : "#e5e7eb"} fontFamily="Consolas, 'Courier New', monospace" xmlSpace="preserve">{l}</text>)}
    </Fig>
  );
}
function Dialog({ title, body }) {
  return (
    <Fig h={172} label={title}>
      <rect x="80" y="14" width="480" height="146" rx="8" fill="#fff" stroke="#94a3b8" />
      <rect x="80" y="14" width="480" height="30" rx="8" fill="#f1f5f9" /><rect x="80" y="36" width="480" height="8" fill="#f1f5f9" />
      <T x={96} y={34} size={12} anchor="start" weight={600}>{title}</T>
      <circle cx="120" cy="80" r="15" fill="#e8a317" /><T x={120} y={86} size={16} weight={800} fill="#fff">!</T>
      {body.map((l, i) => <T key={i} x={148} y={74 + i * 18} size={12} anchor="start">{l}</T>)}
      <rect x="480" y="126" width="64" height="24" rx="4" fill="#1c64d6" /><T x={512} y={142} size={11} fill="#fff" weight={600}>OK</T>
    </Fig>
  );
}

export const FIGURES = {
  "lan-basic": LanBasic,
  "lan-router-ports": LanRouterPorts,
  "topologies": Topologies,
  "subnet-diagram": SubnetDiagram,
  "structured-cabling": StructuredCabling,
  "fiber-txrx": FiberTxRx,
  "poe-ap": PoeAP,
  "cable-sections": CableSections,
  "fiber-modes": FiberModes,
  "connectors": Connectors,
  "cat-jackets": CatJackets,
  "wiring-straight": () => <WiringFig a={T568B} b={T568B} />,
  "wiring-cross": () => <WiringFig a={T568A} b={T568B} />,
  "wiring-split": () => <WiringFig a={SPLIT} b={SPLIT} note="Both ends were crimped in this order (clip down, pin 1 on the left)." />,
  "wiring-b-reference": () => <WiringFig a={T568B} b={["wo", "o", "wg", "b", "wb", "g", "br", "wbr"]} labelA="End 1" labelB="End 2" />,
  "cable-tester": CableTester,
  "switch-leds": SwitchLeds,
  "modem-leds": ModemLeds,
  "rack-loop": RackLoop,
  "ipconfig-apipa": () => <Terminal lines={[
    "C:\\> ipconfig", "", "Ethernet adapter Ethernet:", "",
    "   Connection-specific DNS Suffix  . :",
    "   Autoconfiguration IPv4 Address. . : 169.254.87.14",
    "   Subnet Mask . . . . . . . . . . . : 255.255.0.0",
    "   Default Gateway . . . . . . . . . :"]} />,
  "ipconfig-gateway": () => <Terminal lines={[
    "C:\\> ipconfig", "", "Ethernet adapter Ethernet:", "",
    "   IPv4 Address. . . . . . . . . . . : 192.168.10.45",
    "   Subnet Mask . . . . . . . . . . . : 255.255.255.0",
    "   Default Gateway . . . . . . . . . : 192.168.1.1",
    "", "C:\\> ping 192.168.10.20      (department printer)",
    "Reply from 192.168.10.20: bytes=32 time<1ms TTL=128"]} />,
  "nslookup-fail": () => <Terminal lines={[
    "C:\\> ping 8.8.8.8",
    "Reply from 8.8.8.8: bytes=32 time=21ms TTL=117",
    "Reply from 8.8.8.8: bytes=32 time=20ms TTL=117", "",
    "C:\\> nslookup www.example.com",
    "DNS request timed out.",
    "    timeout was 2 seconds.",
    "Server:  UnKnown",
    "Address:  192.168.10.250", "",
    "*** Request to UnKnown timed-out"]} />,
  "tracert": () => <Terminal lines={[
    "C:\\> tracert 203.0.113.80", "",
    "Tracing route to 203.0.113.80 over a maximum of 30 hops", "",
    "  1    <1 ms    <1 ms    <1 ms  192.168.10.1",
    "  2     3 ms     2 ms     3 ms  10.20.0.1",
    "  3     *        *        *     Request timed out.",
    "  4     *        *        *     Request timed out.",
    "  5     *        *        *     Request timed out."]} />,
  "ping-sequence": () => <Terminal lines={[
    "C:\\> ping 127.0.0.1           Reply from 127.0.0.1: time<1ms",
    "C:\\> ping 192.168.10.37       Reply from 192.168.10.37: time<1ms",
    "C:\\> ping 192.168.10.1        Request timed out.",
    "C:\\> ping 192.168.10.52       Request timed out.     (colleague's PC)",
    "", "Link light on the PC network port: OFF"]} />,
  "ip-conflict": () => <Dialog title="Windows - System Error" body={["Windows has detected an IP address conflict.", "Another system on this network is using your", "IP address. Contact your network administrator."]} />,
  "print-queue": () => <Terminal title="Printer queue: HR-Printer-2F (Network)" lines={[
    "Document name            Status          Owner      Pages  Submitted",
    "Leave_Request.docx       Error - Printing  m.salim     2    09:02",
    "Monthly_Report.xlsx      Waiting           a.harthi    6    09:05",
    "Contract_Draft.pdf       Waiting           s.balushi  14    09:11",
    "Meeting_Agenda.docx      Waiting           k.rashdi    1    09:14", "",
    "Printer panel: Ready · Paper OK · Toner 60%",
    "C:\\> ping 10.10.5.40   (printer IP)   Reply from 10.10.5.40: time=1ms"]} />
};

export function Figure({ name }) {
  const F = FIGURES[name];
  if (!F) return null;
  return <figure className="q-figure"><F /></figure>;
}
