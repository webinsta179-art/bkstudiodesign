export function BlueprintDiagram({compact = false}: {compact?: boolean}) {
  return (
    <div
      className={`relative w-full h-full bg-[#352E28] text-[#F4EFE6] flex flex-col justify-between overflow-hidden ${
        compact ? 'p-6' : 'p-8 sm:p-10'
      }`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-[#C8BFB2] tabular-nums">
        <span>SHEET A-104 · GROUND &amp; LIGHTWELL SECTION</span>
        <span>SCALE 1:100</span>
      </div>

      <div className="my-4 flex items-center justify-center flex-1">
        <svg
          viewBox="0 0 420 230"
          className="w-full h-auto max-h-56"
          fill="none"
          aria-label="Architectural spatial zoning and daylight courtyard plan for a 10 Marla plot"
        >
          {/* Outer 35x70 Plot Boundary */}
          <rect x="20" y="18" width="380" height="184" stroke="#857A6E" strokeWidth="1" strokeDasharray="4 4" />

          {/* Main Building Mass */}
          <rect x="44" y="34" width="332" height="148" stroke="#F4EFE6" strokeWidth="1.4" />

          {/* Front Car Porch & Entry Veranda */}
          <rect x="44" y="34" width="110" height="72" stroke="#C8BFB2" strokeWidth="0.9" />
          <line x1="44" y1="70" x2="154" y2="70" stroke="#857A6E" strokeWidth="0.75" strokeDasharray="2 3" />

          {/* Central Double-Height Living & Courtyard Lightwell */}
          <rect x="154" y="34" width="112" height="148" stroke="#F4EFE6" strokeWidth="1.2" />
          <rect x="178" y="64" width="64" height="58" fill="#7D5A36" fillOpacity="0.32" stroke="#D8BE9E" strokeWidth="1.15" />
          <line x1="178" y1="64" x2="242" y2="122" stroke="#D8BE9E" strokeWidth="0.75" strokeOpacity="0.65" />
          <line x1="242" y1="64" x2="178" y2="122" stroke="#D8BE9E" strokeWidth="0.75" strokeOpacity="0.65" />

          {/* Rear Bedrooms & Kitchen Zone */}
          <rect x="266" y="34" width="110" height="74" stroke="#C8BFB2" strokeWidth="0.9" />
          <rect x="266" y="108" width="110" height="74" stroke="#C8BFB2" strokeWidth="0.9" />

          {/* Sun / Airflow Vector Arcs */}
          <path
            d="M210 12 C210 42, 210 62, 210 88"
            stroke="#E5C89F"
            strokeWidth="1.25"
            strokeDasharray="3 3"
          />
          <polygon points="210,94 206,86 214,86" fill="#E5C89F" />

          <path d="M150 93 L176 93" stroke="#D8BE9E" strokeWidth="1.1" />
          <path d="M244 93 L272 93" stroke="#D8BE9E" strokeWidth="1.1" />

          {/* Dimension Callouts */}
          <line x1="44" y1="214" x2="376" y2="214" stroke="#857A6E" strokeWidth="0.9" />
          <line x1="44" y1="209" x2="44" y2="219" stroke="#857A6E" strokeWidth="0.9" />
          <line x1="376" y1="209" x2="376" y2="219" stroke="#857A6E" strokeWidth="0.9" />

          {/* Labels */}
          <text x="99" y="60" fill="#E6DFD4" fontSize="8.5" textAnchor="middle" fontFamily="monospace">
            PORCH
          </text>
          <text x="99" y="148" fill="#E6DFD4" fontSize="8.5" textAnchor="middle" fontFamily="monospace">
            DRAWING / LOUNGE
          </text>
          <text x="210" y="96" fill="#F4EFE6" fontSize="8.5" textAnchor="middle" fontFamily="monospace">
            LIGHTWELL
          </text>
          <text x="321" y="75" fill="#E6DFD4" fontSize="8.5" textAnchor="middle" fontFamily="monospace">
            MASTER SUITE
          </text>
          <text x="321" y="149" fill="#E6DFD4" fontSize="8.5" textAnchor="middle" fontFamily="monospace">
            KITCHEN + COURT
          </text>
          <text x="210" y="226" fill="#C8BFB2" fontSize="8.5" textAnchor="middle" fontFamily="monospace">
            35 FT × 70 FT (10 MARLA ZONING)
          </text>
        </svg>
      </div>

      <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[11px] font-mono text-[#C8BFB2]">
        <span>PASSIVE STACK VENTILATION</span>
        <span>B-17 BYLAW COMPLIANT</span>
      </div>
    </div>
  );
}
