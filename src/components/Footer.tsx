import { ArrowUpRight, Lock, MapPin, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  STORE_ADDRESS,
  WHATSAPP_DISPLAY,
} from '../data/catalog';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const generalWhatsUrl = buildWhatsAppUrl(
    'Olá! Vim pelo site da Casa das Scooters.'
  );

  return (
    <footer id="contato" className="bg-[#0e1715] text-[#cbd5d1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-[#1f302b]">
          <div>
            <p className="text-xl font-bold tracking-tight text-white font-display mb-3">
              Casa das <span className="text-[#34d399]">Scooters</span>
            </p>
            <p className="text-sm text-[#94a8a1] leading-relaxed max-w-xs">
              Sua loja completa de scooters elétricas, capacetes, retrovisores e oficina mecânica especializada em Camboriú.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#34d399]" aria-hidden="true" />
              <span>Endereço da Loja e Oficina</span>
            </h3>
            <p className="text-sm text-[#cbd5d1] leading-relaxed">
              {STORE_ADDRESS.street}
              <br />
              {STORE_ADDRESS.district}
              <br />
              {STORE_ADDRESS.cep}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#34d399]" aria-hidden="true" />
              <span>Atendimento WhatsApp</span>
            </h3>
            <p className="text-sm text-[#cbd5d1] tabular-nums mb-3">
              {WHATSAPP_DISPLAY}
            </p>
            <a
              href={generalWhatsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#34d399] hover:text-[#6ee7b7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34d399] rounded-sm"
            >
              <span>Iniciar conversa agora</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-[#94a8a1]">
            © 2026 Casa das Scooters — Todos os direitos reservados.
          </p>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#2c423b] hover:border-[#34d399] text-xs font-medium text-[#cbd5d1] hover:text-white transition-colors cursor-pointer whitespace-nowrap min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34d399]"
          >
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Área Restrita / Equipe</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
