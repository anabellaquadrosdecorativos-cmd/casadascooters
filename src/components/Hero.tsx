import { ArrowRight } from 'lucide-react';
import { HeroScooterShowcase } from './ProductIllustration';

const HIGHLIGHTS = [
  { label: 'Regulamentação', value: 'Dispensa CNH', detail: 'Modelos até 32 km/h' },
  { label: 'Autonomia', value: 'Até 60 km', detail: 'Bateria removível de lítio' },
  { label: 'Assistência', value: 'Oficina Própria', detail: 'Revisão recomendada a cada 6 meses' },
  { label: 'Atendimento', value: 'Direto no WhatsApp', detail: 'Orçamento rápido na loja' },
];

export function Hero() {
  return (
    <section className="bg-white border-b border-[#e2e6e3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#047857] mb-4">
              Monte Alegre, Camboriú/SC <span aria-hidden="true" className="mx-1.5 text-[#94a3b8]">·</span> Venda e Oficina Especializada
            </p>

            <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold tracking-tight leading-[1.08] text-[#0f1715] mb-5">
              Mobilidade elétrica, acessórios e assistência técnica completa
            </h1>

            <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl mb-8">
              Scooters elétricas que dispensam CNH, capacetes urbanos, retrovisores e oficina mecânica especializada com orçamento rápido pelo WhatsApp.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#catalogo"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2"
              >
                <span>Ver Catálogo</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#oficina"
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg border border-[#cbd5d1] hover:border-[#0f1715] text-[#0f1715] font-semibold text-sm sm:text-base transition-colors whitespace-nowrap min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2"
              >
                Agendar na Oficina
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroScooterShowcase />
          </div>
        </div>

        {/* Full-width 4-column summary strip */}
        <div className="mt-12 pt-8 border-t border-[#e2e6e3] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <p className="text-xs font-medium text-[#64748b]">{item.label}</p>
              <p className="text-lg font-bold text-[#0f1715] mt-1 tabular-nums">{item.value}</p>
              <p className="text-sm text-[#64748b] mt-0.5">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
