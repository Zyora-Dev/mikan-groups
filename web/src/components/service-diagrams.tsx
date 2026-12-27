import { useId } from "react";

/** Line diagrams for the specialist engineering panels, drawn on the dark
 *  ground they sit on. Green is the part being discussed. */
const G = "#00A651", W = "#ffffff", S = "#8fa3b5", O = "#F7941D";
const T = { fill: W, fontSize: 13, fontWeight: 600 } as const;

export function ServiceDiagram({ name }: { name: "pipe" | "laminate" | "mixing" }) {
  if (name === "pipe") return <Pipe />;
  if (name === "laminate") return <Laminate />;
  return <Mixing />;
}

function Arrow({ id, color }: { id: string; color: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10Z" fill={color} />
    </marker>
  );
}

/** Cold position dashed, hot position solid: the loop takes up the growth. */
function Pipe() {
  const id = useId();
  return (
    <svg viewBox="0 0 400 260" className="w-full" role="img" aria-label="A pipe between two anchors. As it warms, the expansion loop closes slightly and takes up the thermal movement.">
      <defs><Arrow id={id} color={O} /></defs>
      <path d="M44 184H118Q132 184 132 170V88Q132 74 146 74H254Q268 74 268 88V170Q268 184 282 184H356" fill="none" stroke={S} strokeWidth="2" strokeDasharray="6 6" />
      <path d="M44 184H132Q146 184 147 170L152 88Q153 74 167 74H233Q247 74 248 88L253 170Q254 184 268 184H356" fill="none" stroke={G} strokeWidth="13" strokeLinejoin="round" />
      <path d="M44 184H132Q146 184 147 170L152 88Q153 74 167 74H233Q247 74 248 88L253 170Q254 184 268 184H356" fill="none" stroke="#5fd598" strokeWidth="3" transform="translate(0 -3)" />
      {[36, 352].map((x) => (
        <g key={x} stroke={W} strokeWidth="2">
          <path d={`M${x} 162H${x + 12}V206H${x}Z`} fill={W} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x - 6 + i * 6} 216L${x + i * 6} 206`} />)}
        </g>
      ))}
      {[92, 300].map((x) => (
        <g key={x} stroke={W} strokeWidth="2.5" fill="none">
          <path d={`M${x - 12} 172H${x + 12}M${x - 12} 196H${x + 12}M${x} 196V210M${x - 10} 210H${x + 10}`} />
        </g>
      ))}
      {["M76 146H122", "M324 146H278"].map((d) => (
        <path key={d} d={d} stroke={O} strokeWidth="2.5" markerEnd={`url(#${id})`} fill="none" />
      ))}
      <text x="200" y="50" textAnchor="middle" {...T}>Expansion loop</text>
      <text x="200" y="132" textAnchor="middle" {...T} fill={O}>Thermal</text>
      <text x="200" y="149" textAnchor="middle" {...T} fill={O}>movement</text>
      <text x="42" y="238" textAnchor="middle" {...T}>Anchor</text>
      <text x="92" y="238" textAnchor="middle" {...T}>Guide</text>
      <text x="300" y="238" textAnchor="middle" {...T}>Guide</text>
      <text x="358" y="238" textAnchor="middle" {...T}>Anchor</text>
    </svg>
  );
}

/** Plies stepped back from the edge, so each fibre direction is visible. */
function Laminate() {
  const id = useId();
  const plies = [
    { w: 300, a: 90, c: "#1f3a4d", l: "90°" },
    { w: 230, a: -45, c: "#0b5e3a", l: "−45°" },
    { w: 160, a: 45, c: "#1f3a4d", l: "+45°" },
    { w: 90, a: 0, c: G, l: "0°" },
  ];
  return (
    <svg viewBox="0 0 400 260" className="w-full" role="img" aria-label="Four laminate layers cut back in steps, with fibres running at 0, plus 45, minus 45 and 90 degrees.">
      <defs>
        {plies.map((p, i) => (
          <pattern key={p.l} id={`${id}${i}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform={`rotate(${-p.a})`}>
            <rect width="7" height="7" fill={p.c} />
            <path d="M0 3.5H7" stroke={W} strokeOpacity=".6" strokeWidth="1.3" />
          </pattern>
        ))}
      </defs>
      {plies.map((p, i) => (
        <g key={p.l} transform={`translate(${50 - i * 0} ${62 - i * 9})`}>
          <path d={`M0 128L0 138H${p.w}V0L${p.w} 128Z`} fill="#0a121b" />
          <rect width={p.w} height="132" fill={`url(#${id}${i})`} stroke={W} strokeWidth="1.5" />
        </g>
      ))}
      {plies.map((p, i) => {
        const x = 50 + (i === 3 ? p.w / 2 : (p.w + plies[i + 1].w) / 2);
        return (
          <g key={p.l}>
            <path d={`M${x} ${176 - i * 9}V212`} stroke={W} strokeWidth="1.5" />
            <circle cx={x} cy={176 - i * 9} r="3" fill={W} />
            <text x={x} y="231" textAnchor="middle" {...T} fontSize={14}>{p.l}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Section through an agitated tank: loops above and below the impeller. */
function Mixing() {
  const id = useId();
  return (
    <svg viewBox="0 0 400 260" className="w-full" role="img" aria-label="Section through a stirred tank showing the free surface, baffles, impeller and the liquid circulating above and below it.">
      <defs><Arrow id={id} color={G} /></defs>
      <path d="M62 66H258V196Q258 232 160 232Q62 232 62 196Z" fill="#29ABE2" fillOpacity=".14" />
      <path d="M62 40V196Q62 232 160 232Q258 232 258 196V40" fill="none" stroke={W} strokeWidth="3" />
      <path d="M62 66H258" stroke="#29ABE2" strokeWidth="2" strokeDasharray="8 5" />
      <path d="M71 84V188M249 84V188" stroke={S} strokeWidth="7" />
      <path d="M160 20V160" stroke={W} strokeWidth="4" />
      <rect x="146" y="8" width="28" height="24" fill={W} />
      <path d="M124 154L196 166M124 166L196 154" stroke={W} strokeWidth="6" />
      <g fill="none" stroke={G} strokeWidth="3" markerEnd={`url(#${id})`}>
        <path d="M196 158C232 152 240 126 236 106C231 84 184 84 178 110C175 124 176 134 178 142" />
        <path d="M124 158C88 152 80 126 84 106C89 84 136 84 142 110C145 124 144 134 142 142" />
        <path d="M200 168C234 172 238 196 222 206C204 216 180 206 174 178" />
        <path d="M120 168C86 172 82 196 98 206C116 216 140 206 146 178" />
      </g>
      <g stroke={W} strokeWidth="1.5">
        <path d="M244 66H288M249 118H288M196 162H226L288 170" fill="none" />
        <circle cx="244" cy="66" r="3" fill={W} /><circle cx="249" cy="118" r="3" fill={W} /><circle cx="196" cy="162" r="3" fill={W} />
      </g>
      <text x="296" y="70" {...T}>Free surface</text>
      <text x="296" y="122" {...T}>Baffle</text>
      <text x="296" y="175" {...T}>Impeller</text>
    </svg>
  );
}
