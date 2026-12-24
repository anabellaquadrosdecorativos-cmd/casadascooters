import type { Product } from '../data/catalog';

interface ProductIllustrationProps {
  variant: Product['variant'];
}

export function ProductIllustration({ variant }: ProductIllustrationProps) {
  switch (variant) {
    case 'urban-500':
      return (
        <svg viewBox="0 0 280 150" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="u500-body" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f1715" />
              <stop offset="100%" stopColor="#263832" />
            </linearGradient>
          </defs>
          <ellipse cx="140" cy="128" rx="92" ry="6" fill="#0f1715" opacity="0.08" />
          {/* Rear wheel */}
          <circle cx="80" cy="106" r="21" fill="none" stroke="#0f1715" strokeWidth="7" />
          <circle cx="80" cy="106" r="8" fill="#059669" />
          {/* Front wheel */}
          <circle cx="204" cy="106" r="21" fill="none" stroke="#0f1715" strokeWidth="7" />
          <circle cx="204" cy="106" r="8" fill="#e2e6e3" stroke="#0f1715" strokeWidth="2.5" />
          {/* Deck & frame */}
          <path d="M80 106 L108 106 L176 106 L192 52 L175 40" fill="none" stroke="url(#u500-body)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Battery pack */}
          <rect x="108" y="92" width="52" height="15" rx="4" fill="#059669" />
          {/* Seat post & saddle */}
          <path d="M112 92 L106 66" stroke="#0f1715" strokeWidth="6" strokeLinecap="round" />
          <path d="M88 66 Q108 58 126 66 L122 71 L92 71 Z" fill="#0f1715" />
          {/* Handlebar & headlight */}
          <path d="M167 42 L188 40" stroke="#0f1715" strokeWidth="5.5" strokeLinecap="round" />
          <rect x="190" y="45" width="9" height="7" rx="3" fill="#10b981" />
          {/* Rear rack hint */}
          <path d="M74 84 L96 84" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'tui-mais-s':
      return (
        <svg viewBox="0 0 280 150" className="w-full h-full" aria-hidden="true">
          <ellipse cx="140" cy="128" rx="96" ry="6" fill="#0f1715" opacity="0.08" />
          {/* Wheels */}
          <circle cx="76" cy="104" r="23" fill="none" stroke="#0f1715" strokeWidth="8" />
          <circle cx="76" cy="104" r="9" fill="#059669" />
          <circle cx="206" cy="104" r="23" fill="none" stroke="#0f1715" strokeWidth="8" />
          <circle cx="206" cy="104" r="9" fill="#e2e6e3" stroke="#0f1715" strokeWidth="2.5" />
          {/* Dual body */}
          <path d="M72 88 L156 88 L174 102 L198 102 L206 104" fill="none" stroke="#0f1715" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M84 88 L98 70 L160 70 L176 92 L106 96 Z" fill="#1e2d28" />
          {/* Emerald side stripe */}
          <path d="M98 79 L154 79" stroke="#10b981" strokeWidth="3.5" strokeLinecap="round" />
          {/* Long double seat */}
          <path d="M76 68 Q112 58 152 65 L154 72 L78 72 Z" fill="#0f1715" />
          {/* Backrest */}
          <path d="M74 68 L69 48" stroke="#0f1715" strokeWidth="5.5" strokeLinecap="round" />
          <rect x="62" y="42" width="12" height="10" rx="4" fill="#0f1715" />
          {/* Front fork & shield */}
          <path d="M180 96 L192 46 L176 38" fill="none" stroke="#0f1715" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M192 46 L199 78" stroke="#047857" strokeWidth="5" strokeLinecap="round" />
          <circle cx="198" cy="49" r="5" fill="#10b981" />
        </svg>
      );

    case 'yoyo-n9':
      return (
        <svg viewBox="0 0 280 150" className="w-full h-full" aria-hidden="true">
          <ellipse cx="140" cy="128" rx="96" ry="6" fill="#0f1715" opacity="0.08" />
          {/* Wheels */}
          <circle cx="84" cy="105" r="22" fill="none" stroke="#0f1715" strokeWidth="7.5" />
          <circle cx="84" cy="105" r="8" fill="#059669" />
          <circle cx="204" cy="105" r="22" fill="none" stroke="#0f1715" strokeWidth="7.5" />
          <circle cx="204" cy="105" r="8" fill="#e2e6e3" stroke="#0f1715" strokeWidth="2.5" />
          {/* Rear top case (baú) */}
          <rect x="44" y="42" width="38" height="30" rx="7" fill="#047857" />
          <path d="M44 54 L82 54" stroke="#0f1715" strokeWidth="2.5" opacity="0.35" />
          {/* Frame & fairing */}
          <path d="M84 74 L148 74 L166 100 L196 100" fill="none" stroke="#0f1715" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M88 72 L144 72 L152 94 L102 94 Z" fill="#0f1715" />
          {/* NFC badge line */}
          <path d="M112 83 L134 83" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
          {/* Front fairing */}
          <path d="M172 98 L184 52 L198 62 L204 105" fill="none" stroke="#0f1715" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M180 48 L194 40 L174 36" fill="none" stroke="#0f1715" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M196 50 L204 54" stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
          {/* Seat */}
          <path d="M88 66 Q116 58 148 66 L146 72 L90 72 Z" fill="#1e2d28" />
        </svg>
      );

    case 'city-coco':
      return (
        <svg viewBox="0 0 280 150" className="w-full h-full" aria-hidden="true">
          <ellipse cx="140" cy="128" rx="104" ry="6" fill="#0f1715" opacity="0.1" />
          {/* Fat Chopper wheels */}
          <circle cx="72" cy="102" r="26" fill="none" stroke="#0f1715" strokeWidth="11" />
          <circle cx="72" cy="102" r="9" fill="#059669" />
          <circle cx="212" cy="102" r="26" fill="none" stroke="#0f1715" strokeWidth="11" />
          <circle cx="212" cy="102" r="9" fill="#e2e6e3" stroke="#0f1715" strokeWidth="2.5" />
          {/* Low slung chopper frame */}
          <path d="M72 102 L106 104 L168 104 L182 86 L212 102" fill="none" stroke="#0f1715" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M98 100 L108 74 L158 74 L170 100" fill="none" stroke="#047857" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          {/* Long raked chopper fork */}
          <path d="M212 102 L176 40" stroke="#0f1715" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M164 38 L184 32" stroke="#0f1715" strokeWidth="5.5" strokeLinecap="round" />
          {/* Fat saddle */}
          <path d="M84 74 Q114 66 138 74 L134 80 L88 80 Z" fill="#0f1715" />
          {/* Rear fender arc */}
          <path d="M46 92 A29 29 0 0 1 94 78" fill="none" stroke="#0f1715" strokeWidth="4.5" strokeLinecap="round" />
          {/* Headlight */}
          <circle cx="190" cy="54" r="6" fill="#10b981" />
        </svg>
      );

    case 'helmet-open':
      return (
        <svg viewBox="0 0 280 150" className="w-full h-full" aria-hidden="true">
          <ellipse cx="140" cy="126" rx="64" ry="6" fill="#0f1715" opacity="0.08" />
          {/* Shell */}
          <path d="M92 98 C82 54 108 26 144 26 C174 26 196 46 198 76 L176 76 C174 92 162 104 146 108 L108 112 C98 112 94 106 92 98 Z" fill="#0f1715" />
          {/* Highlight curve */}
          <path d="M112 42 C126 34 150 33 166 42" fill="none" stroke="#34d399" strokeWidth="3.5" strokeLinecap="round" />
          {/* Clear visor */}
          <path d="M158 54 L204 54 C208 68 205 84 196 92 L162 88 Z" fill="#d1fae5" fillOpacity="0.65" stroke="#047857" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Pivot bolt */}
          <circle cx="158" cy="60" r="4" fill="#e2e6e3" />
          {/* Chin strap */}
          <path d="M132 108 L142 122 L156 108" fill="none" stroke="#475569" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'helmet-wind':
      return (
        <svg viewBox="0 0 280 150" className="w-full h-full" aria-hidden="true">
          <ellipse cx="140" cy="126" rx="66" ry="6" fill="#0f1715" opacity="0.08" />
          {/* Modern compact shell */}
          <path d="M88 94 C82 48 112 24 148 24 C178 24 202 44 204 72 L192 98 L166 108 L104 108 C94 108 89 102 88 94 Z" fill="#1e2d28" />
          {/* Emerald vent accent */}
          <path d="M126 32 C142 29 156 31 168 38" fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round" />
          {/* Visor area */}
          <path d="M148 54 L202 56 C204 70 200 84 192 92 L154 90 C148 80 146 66 148 54 Z" fill="#0f1715" stroke="#34d399" strokeWidth="2" />
          {/* Reflection line */}
          <path d="M162 63 L188 64" stroke="#6ee7b7" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
          {/* Lower trim */}
          <path d="M98 104 L168 104" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'helmet-darth':
      return (
        <svg viewBox="0 0 280 150" className="w-full h-full" aria-hidden="true">
          <ellipse cx="140" cy="126" rx="68" ry="6" fill="#0f1715" opacity="0.1" />
          {/* Full modular shell */}
          <path d="M86 92 C82 48 110 24 146 24 C178 24 200 44 202 72 L208 98 L180 112 L106 112 C94 112 88 104 86 92 Z" fill="#0f1715" />
          {/* Removable peak / pala */}
          <path d="M132 34 L214 42 L198 50 L152 46 Z" fill="#047857" />
          {/* Solar inner visor */}
          <path d="M146 56 L202 58 L196 78 L152 76 Z" fill="#059669" fillOpacity="0.45" stroke="#34d399" strokeWidth="2" strokeLinejoin="round" />
          {/* Lower removable mask */}
          <path d="M150 82 L205 84 L204 100 L176 110 L148 102 Z" fill="#1e2d28" stroke="#0f1715" strokeWidth="2" />
          <path d="M174 91 L194 92 M174 98 L192 98" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'mirror-8mm':
      return (
        <svg viewBox="0 0 280 150" className="w-full h-full" aria-hidden="true">
          <ellipse cx="140" cy="126" rx="82" ry="5" fill="#0f1715" opacity="0.07" />
          {/* Left mirror */}
          <path d="M110 118 L110 92 L78 60" fill="none" stroke="#0f1715" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M46 46 Q74 34 94 52 Q86 72 56 68 Q40 60 46 46 Z" fill="#d1fae5" stroke="#0f1715" strokeWidth="4" />
          <path d="M56 50 L74 44" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          {/* Right mirror */}
          <path d="M170 118 L170 92 L202 60" fill="none" stroke="#0f1715" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M234 46 Q206 34 186 52 Q194 72 224 68 Q240 60 234 46 Z" fill="#d1fae5" stroke="#0f1715" strokeWidth="4" />
          <path d="M224 50 L206 44" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          {/* 8mm thread caps */}
          <rect x="103" y="106" width="14" height="10" rx="2" fill="#047857" />
          <rect x="163" y="106" width="14" height="10" rx="2" fill="#047857" />
        </svg>
      );

    case 'mirror-round':
      return (
        <svg viewBox="0 0 280 150" className="w-full h-full" aria-hidden="true">
          <ellipse cx="140" cy="126" rx="76" ry="5" fill="#0f1715" opacity="0.07" />
          {/* Left classic round */}
          <path d="M114 116 L114 88 L88 64" fill="none" stroke="#0f1715" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="76" cy="52" r="24" fill="#d1fae5" stroke="#0f1715" strokeWidth="4.5" />
          <path d="M62 44 A16 16 0 0 1 78 36" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          {/* Right classic round */}
          <path d="M166 116 L166 88 L192 64" fill="none" stroke="#0f1715" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="204" cy="52" r="24" fill="#d1fae5" stroke="#0f1715" strokeWidth="4.5" />
          <path d="M190 44 A16 16 0 0 1 206 36" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="114" cy="108" r="5" fill="#059669" />
          <circle cx="166" cy="108" r="5" fill="#059669" />
        </svg>
      );

    case 'mirror-adventure':
      return (
        <svg viewBox="0 0 280 150" className="w-full h-full" aria-hidden="true">
          <ellipse cx="140" cy="126" rx="88" ry="5" fill="#0f1715" opacity="0.08" />
          {/* Left long-arm adventure */}
          <path d="M116 118 L112 80 L76 50" fill="none" stroke="#0f1715" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 44 L80 34 L94 56 L46 66 Z" fill="#d1fae5" stroke="#0f1715" strokeWidth="4" strokeLinejoin="round" />
          <path d="M48 48 L74 42" stroke="#047857" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
          {/* Right long-arm adventure */}
          <path d="M164 118 L168 80 L204 50" fill="none" stroke="#0f1715" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M244 44 L200 34 L186 56 L234 66 Z" fill="#d1fae5" stroke="#0f1715" strokeWidth="4" strokeLinejoin="round" />
          <path d="M232 48 L206 42" stroke="#047857" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
          {/* 10mm reinforced mounts */}
          <rect x="108" y="102" width="16" height="14" rx="3" fill="#047857" />
          <rect x="156" y="102" width="16" height="14" rx="3" fill="#047857" />
        </svg>
      );
  }
}

export function HeroScooterShowcase() {
  return (
    <div className="relative h-full min-h-[300px] lg:min-h-[380px] rounded-2xl bg-[#0e1715] border border-[#1f302b] p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between text-xs text-[#94a8a1]">
        <span>Destaque da loja</span>
        <span className="tabular-nums">500W — 3000W</span>
      </div>

      <div className="my-auto py-4">
        <svg viewBox="0 0 420 220" className="w-full h-auto max-h-[240px]" aria-hidden="true">
          <defs>
            <linearGradient id="hero-frame" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f8faf9" />
              <stop offset="100%" stopColor="#cbd7d2" />
            </linearGradient>
            <radialGradient id="hero-glow" cx="50%" cy="62%" r="45%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Ambient studio ground light */}
          <ellipse cx="210" cy="175" rx="165" ry="45" fill="url(#hero-glow)" />
          <line x1="40" y1="184" x2="380" y2="184" stroke="#223630" strokeWidth="1.5" />

          {/* Rear wheel */}
          <circle cx="116" cy="150" r="34" fill="#0e1715" stroke="#e2ece8" strokeWidth="10" />
          <circle cx="116" cy="150" r="14" fill="#10b981" />
          <circle cx="116" cy="150" r="5" fill="#0e1715" />

          {/* Front wheel */}
          <circle cx="312" cy="150" r="34" fill="#0e1715" stroke="#e2ece8" strokeWidth="10" />
          <circle cx="312" cy="150" r="14" fill="#1e2d28" stroke="#6ee7b7" strokeWidth="2.5" />
          <circle cx="312" cy="150" r="5" fill="#e2ece8" />

          {/* Chassis & fairing */}
          <path
            d="M116 150 L152 150 L256 150 L282 132 L294 68 L272 52"
            fill="none"
            stroke="url(#hero-frame)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M126 112 L236 112 L254 140 L146 140 Z"
            fill="#1a2924"
            stroke="#2f4a41"
            strokeWidth="2"
          />
          {/* Battery strip */}
          <rect x="160" y="122" width="66" height="8" rx="4" fill="#10b981" />

          {/* Rear carrier & top box */}
          <rect x="66" y="64" width="54" height="40" rx="8" fill="#047857" stroke="#34d399" strokeWidth="1.5" />
          <path d="M120 84 L132 106" stroke="#cbd7d2" strokeWidth="4" strokeLinecap="round" />

          {/* Dual saddle */}
          <path d="M126 102 Q170 88 228 100 L226 110 L128 110 Z" fill="#f1f5f3" />

          {/* Front shield & fork */}
          <path d="M294 70 L312 150" stroke="#e2ece8" strokeWidth="7" strokeLinecap="round" />
          <path d="M262 52 L290 48" stroke="#f8faf9" strokeWidth="7" strokeLinecap="round" />
          <path d="M297 72 L309 78" stroke="#34d399" strokeWidth="7" strokeLinecap="round" />
          {/* Mirror */}
          <path d="M266 49 L258 30 L242 26" fill="none" stroke="#94a8a1" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="pt-4 border-t border-[#1f302b] flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-white">Modelos pronta entrega</p>
          <p className="text-xs text-[#94a8a1] mt-0.5">
            Xplore Urban · Tui Mais-S · Yoyo Racing N9 · City Coco M2
          </p>
        </div>
        <span className="text-sm font-semibold text-[#34d399] whitespace-nowrap tabular-nums">
          A partir de R$ 3.329,10
        </span>
      </div>
    </div>
  );
}
