// Small, decorative prints. The archive and the home page share these covers.
const covers = new Map([
  ["synone-a-life-app-that-works-offline", <Offline key="Offline" />],
  ["two-sites-one-bun-workspace", <Workspace key="Workspace" />],
  ["architecture-for-the-agent-era", <Architecture key="Architecture" />],
  ["ui-ux-design-in-the-ai-era", <Design key="Design" />],
  ["building-grid-with-the-agents-it-runs", <Agents key="Agents" />],
  ["frontend-performance-under-real-traffic", <Speed key="Speed" />],
  ["building-multi-tenant-admin-systems", <Tenants key="Tenants" />],
  ["make-shipping-boring-on-purpose", <Shipping key="Shipping" />],
]);

function Offline() {
  return (
    <>
      <path fill="#f7cd98" d="M0 0H320V150H0Z" />
      <circle cx="182" cy="75" r="53" fill="#ee653d" />
      <path fill="#fff0cf" d="M40 59h95l-8-4H98l-10-7H61ZM198 76h103l-17-7h-34l-6-4h-20Z" />
      <path fill="#de8050" d="M0 75 54 47 114 84 144 77 195 100 261 64 320 88V150H0Z" />
      <path fill="#a84632" d="M0 76 55 93 85 83 157 111 227 93 280 70 320 60V150H0Z" />
      <path fill="#502939" d="M0 66 68 99 118 110 171 129 221 108 273 99 320 77V150H0Z" />
      <path fill="#ffe4aa" d="M137 112q46 19 15 21t-55 17h41q-7-6 28-12t-29-26" />
      <g fill="#2e202e">
        {[8, 24, 46, 59, 77, 233, 249, 277, 300, 312].map((x, i) => (
          <path key={x} d="M0 0 -12 29 -6 27 -16 47 -9 45 -20 69H20L9 45 16 47 6 27 12 29Z"
            transform={`translate(${x} 150) scale(${[1.3, 1, .63, .78, .5, .4, .54, .94, .7, 1.2][i]}) translate(0 -68)`} />
        ))}
      </g>
      <path d="M72 28q8 0 12 6 3-7 12-8m3 15q6 0 8 4 3-5 10-6" fill="none" stroke="#502939" strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

function Workspace() {
  return (
    <>
      <path fill="#b4cdfa" d="M0 0H320V150H0Z" />
      <path fill="#90aff0" d="M0 112 226 0h94v32L83 150H0Z" />
      <g stroke="#192e66" strokeWidth="3" strokeLinejoin="round">
        {[0, 1].map((i) => (
          <g key={i} transform={i ? "translate(138 55) rotate(-6)" : "translate(70 15) rotate(7)"}>
            <rect x="5" y="6" width="116" height="76" rx="8" fill="#192e66" />
            <rect width="116" height="76" rx="8" fill={i ? "#fffbee" : "#4e70ed"} />
            <path d="M0 17H116" />
            <path d="M9 9h4m4 0h4m4 0h4" stroke={i ? "#192e66" : "#fffbee"} />
            {i ? (
              <path d="m47 34-14 12 14 12m22-24 14 12-14 12M63 30 53 62" strokeWidth="5" fill="none" />
            ) : (
              <path d="M18 30h24v31H18Zm35 0h44v5H53Zm0 13h33v5H53Z" fill="#fffbee" stroke="none" />
            )}
          </g>
        ))}
      </g>
      <path fill="#fffbee" d="m47 77 4 14 14 4-14 4-4 14-4-14-14-4 14-4Zm210-61 3 11 11 3-11 3-3 11-3-11-11-3 11-3Z" />
    </>
  );
}

function Architecture() {
  return (
    <>
      <path fill="#164b48" d="M0 0H320V150H0Z" />
      <g stroke="#72b9a7" strokeWidth="1" opacity=".5">
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M${i * 44 - 256} 0l300 150m-300 0L${i * 44 + 44} 0`} />
        ))}
      </g>
      <g stroke="#163936" strokeWidth="2" strokeLinejoin="round">
        {[[160, 78], [108, 54], [212, 54], [160, 11]].map(([x, y], i) => (
          <g key={y + x} transform={`translate(${x} ${y})`}>
            <path fill={i === 3 ? "#ffe095" : "#bef4d5"} d="M0 0 46 23 0 46-46 23Z" />
            <path fill={i === 3 ? "#e6a655" : "#58caa6"} d="M-46 23 0 46V77L-46 54Z" />
            <path fill={i === 3 ? "#b36e3e" : "#249889"} d="M46 23 0 46V77L46 54Z" />
          </g>
        ))}
      </g>
    </>
  );
}

function Design() {
  return (
    <>
      <path fill="#e1cbf7" d="M0 0H320V150H0Z" />
      <g transform="rotate(-9 150 75)">
        <path fill="#ba92e6" d="M-10 30H330V34H-10ZM-10 116H330v4H-10ZM98-20h4v200h-4ZM188-20h4v200h-4Z" />
        <g fill="#7032ae">
          {Array.from({ length: 8 }, (_, i) => (
            <ellipse key={i} cx="145" cy="75" rx="10" ry="43" transform={`rotate(${i * 22.5} 145 75)`} />
          ))}
        </g>
        <circle cx="145" cy="75" r="13" fill="#f9da74" />
        <g stroke="#372052" strokeWidth="2.5" fill="#fffbee">
          <rect x="100" y="32" width="90" height="86" fill="none" />
          {[95, 185].map((x) => <path key={x} d={`M${x} 27h10v10h-10ZM${x} 113h10v10h-10Z`} />)}
        </g>
      </g>
      <path d="m185 83 16 57 11-17 16 20 12-9-16-20 19-6Z" fill="#2b193e" stroke="#fffbee" strokeWidth="4" strokeLinejoin="round" />
    </>
  );
}

function Agents() {
  return (
    <>
      <path fill="#ffdab3" d="M0 0H320V150H0Z" />
      <g fill="none" stroke="#b04633" strokeWidth="3">
        <path d="M0 49H89Q104 49 104 64V89Q104 104 119 104H320M0 106H88Q105 106 105 89V64Q105 49 121 49H320" />
        <circle fill="#fff9db" cx="105" cy="76" r="7" />
      </g>
      {[[45, 49], [267, 104], [45, 106], [267, 49]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="16" stroke="#6d3025" strokeWidth="2.5" fill={i < 2 ? "#ff8255" : "#fff4d9"} />
          <path d="M-4-3V3M4-3V3" stroke="#472428" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <g transform="rotate(6 177 76)" stroke="#57242d" strokeWidth="3">
        <rect x="133" y="42" width="94" height="76" fill="#57242d" rx="14" />
        <rect x="133" y="37" width="94" height="76" fill="#ff7451" rx="14" />
        <path d="M180 37V19" />
        <circle cx="180" cy="18" r="6" fill="#fff6d2" />
        <rect x="144" y="49" width="72" height="41" fill="#fff6d2" rx="12" />
        <path d="M163 65V75M197 65V75" strokeWidth="7" strokeLinecap="round" />
        <path d="M173 74q7 8 14 0M153 101h9m4 0h9" fill="none" strokeLinecap="round" />
      </g>
    </>
  );
}

function Speed() {
  return (
    <>
      <path fill="#b7ddf5" d="M0 0H320V150H0Z" />
      <path d="M0 20h85l-45 7H0ZM0 59h124L0 72ZM0 109h81L0 117ZM213 33H320v8ZM231 83H320v9Z" fill="#f7f8e5" />
      <path d="M0 128h320v22H0Z" fill="#5993d6" />
      <path d="M74 128a88 88 0 1 1 176 0Z" fill="#233872" />
      <path d="M76 116a86 86 0 0 1 172 0Z" fill="#fbf8df" stroke="#233872" strokeWidth="4" />
      {Array.from({ length: 15 }, (_, i) => (
        <path key={i} d="M162 42v15" stroke={i > 10 ? "#eb573f" : "#233872"} strokeWidth="6"
          transform={`rotate(${i * 12 - 84} 162 116)`} />
      ))}
      <path fill="#eb573f" d="M150 116 222 67 170 124Z" />
      <circle cx="162" cy="116" r="14" fill="#233872" />
      <circle cx="162" cy="116" r="6" fill="#fff9e2" />
    </>
  );
}

function Tenants() {
  return (
    <>
      <path fill="#f5ceca" d="M0 0H320V150H0Z" />
      <circle cx="221" cy="44" r="33" fill="#fff3bd" />
      <path fill="#ce858f" d="M0 92h30V62h47v30h155V77h55v19h33v54H0Z" />
      {([[62, 57, "#ed8c58"], [131, 26, "#9e4c70"], [200, 70, "#5c507b"]] as const).map(([x, y, color]) => (
        <g key={x} transform={`translate(${x} ${y})`} stroke="#502e50" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M0 140V0h58v140Z" fill={color} />
          <path d="M-4 0v-8h66v8Z" fill="#ffeece" />
          {[12, 40, 68, 96].map((dy) => (
            <path key={dy} transform={`translate(0 ${dy})`} d="M10 0h14v17H10Zm24 0h14v17H34Z" fill="#ffedb9" />
          ))}
        </g>
      ))}
    </>
  );
}

function Shipping() {
  return (
    <>
      <path fill="#a0e3d7" d="M0 0H320V150H0Z" />
      <circle cx="236" cy="50" r="32" fill="#fff8ce" />
      <path d="M0 45h97l-15-8H57l-9-6H0ZM263 65H320V53h-34Z" fill="#f0ffe8" />
      <g stroke="#103f54" strokeWidth="3" strokeLinejoin="round">
        <path d="M87 87V44h47v43M104 44V23" fill="#fef8df" />
        <path d="M104 22h26l-6 6 6 6h-26Z" fill="#f17847" />
        <path d="M98 58h23" strokeWidth="7" strokeDasharray="8 5" />
        <path d="M142 84V59h45v25Zm45 0V59h45v25Z" fill="#f18a51" />
        <path d="M163 59V35h45v24Z" fill="#ffdc7c" />
        <path d="M68 83h195l-37 42H91Z" fill="#185973" />
        <path d="M78 101h169" stroke="#ffe9b3" strokeWidth="5" />
      </g>
      {[0, 1].map((i) => (
        <path key={i} transform={`translate(${-i * 20} ${115 + i * 15})`} fill={i ? "#125572" : "#278e9e"}
          d={`M0 0 ${"q10 10 20 0t20 0 ".repeat(9)}v40H0Z`} />
      ))}
    </>
  );
}

export function ArticleCover({ slug, index }: { slug: string; index: number }) {

  return (
    <span className="block overflow-hidden rounded-xl">
      <svg
        aria-hidden
        viewBox="0 0 320 150"
        className="block w-full motion-safe:transition-transform motion-safe:duration-300 hover-capable:motion-safe:group-hover:scale-105"
      >
        {covers.get(slug) ?? (
          // Newly published posts get their own line pattern until a cover is added.
          <g>
            <path fill={["#f9daa2", "#c8d4fe", "#ace9d5", "#e2c7f1"][index % 4]} d="M0 0H320V150H0Z" />
            {Array.from({ length: 16 }, (_, i) => (
              <ellipse key={i} cx="160" cy="75" rx="112" ry="34" fill="none" stroke="#242038"
                strokeWidth="2" transform={`rotate(${i * (4 + index) - 40} 160 75)`} />
            ))}
          </g>
        )}
      </svg>
    </span>
  );
}
