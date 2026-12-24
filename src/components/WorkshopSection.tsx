import { useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, Wrench } from 'lucide-react';
import { buildWhatsAppUrl, formatBRL, WORKSHOP_SERVICES } from '../data/catalog';

interface WorkshopSectionProps {
  onNotify: (message: string) => void;
}

export function WorkshopSection({ onNotify }: WorkshopSectionProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(['revisao-geral']);
  const [nome, setNome] = useState('');
  const [modelo, setModelo] = useState('');
  const [turno, setTurno] = useState('Manhã (08:30 às 12:00)');
  const [obs, setObs] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedServices = useMemo(
    () => WORKSHOP_SERVICES.filter((s) => selectedIds.includes(s.id)),
    [selectedIds]
  );

  const totalEstimate = useMemo(
    () => selectedServices.reduce((acc, s) => acc + s.price, 0),
    [selectedServices]
  );

  const summaryMessage = useMemo(() => {
    const clientName = nome.trim() || 'Cliente';
    const vehicle = modelo.trim() || 'Não informado';
    const notes = obs.trim() || 'Sem observações';
    const lines = selectedServices.length
      ? selectedServices.map((s) => `• ${s.name} (${formatBRL(s.price)})`).join('\n')
      : '• Avaliação geral na oficina';

    return `ORÇAMENTO DE OFICINA — CASA DAS SCOOTERS\n\nCliente: ${clientName}\nVeículo: ${vehicle}\nTurno preferido: ${turno}\n\nServiços:\n${lines}\n\nEstimativa: ${formatBRL(totalEstimate)}\nObs: ${notes}`;
  }, [nome, modelo, turno, obs, selectedServices, totalEstimate]);

  const whatsUrl = buildWhatsAppUrl(summaryMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      onNotify('Resumo do agendamento copiado.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('Não foi possível copiar automaticamente.');
    }
  };

  return (
    <section id="oficina" className="py-16 sm:py-20 bg-white border-y border-[#e2e6e3] scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#047857] mb-2">
            <Wrench className="w-4 h-4" aria-hidden="true" />
            <span>Assistência Técnica e Revisão</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f1715]">
            Oficina Mecânica Especializada
          </h2>
          <p className="text-base text-[#475569] mt-2">
            Manutenção preventiva, troca de óleo, freios, baterias e revisão periódica recomendada a cada 6 meses.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Step 1: Service selector */}
          <div className="lg:col-span-7">
            <h3 className="text-base font-bold text-[#0f1715] mb-4">
              01. Selecione os serviços desejados
            </h3>

            <div className="divide-y divide-[#e2e6e3] border-y border-[#e2e6e3]">
              {WORKSHOP_SERVICES.map((service) => {
                const checked = selectedIds.includes(service.id);
                return (
                  <label
                    key={service.id}
                    className={`flex items-start justify-between gap-4 py-4 px-3 -mx-3 rounded-lg cursor-pointer transition-colors ${
                      checked ? 'bg-[#f2f8f5]' : 'hover:bg-[#f7f8f7]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleService(service.id)}
                        className="mt-1 h-4 w-4 rounded border-[#cbd5d1] text-[#059669] accent-[#059669] cursor-pointer"
                      />
                      <div>
                        <span className="block text-sm sm:text-base font-semibold text-[#0f1715]">
                          {service.name}
                        </span>
                        <span className="block text-sm text-[#64748b] mt-0.5">
                          {service.detail}
                        </span>
                      </div>
                    </div>
                    <span className="text-sm sm:text-base font-bold text-[#047857] tabular-nums whitespace-nowrap shrink-0">
                      {formatBRL(service.price)}
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="mt-5 flex items-baseline justify-between">
              <span className="text-sm font-medium text-[#475569]">
                Estimativa dos serviços selecionados ({selectedServices.length})
              </span>
              <span className="text-2xl font-extrabold text-[#047857] tabular-nums">
                {formatBRL(totalEstimate)}
              </span>
            </div>
          </div>

          {/* Step 2: Vehicle details */}
          <div className="lg:col-span-5 bg-[#f7f8f7] border border-[#e2e6e3] rounded-2xl p-6">
            <h3 className="text-base font-bold text-[#0f1715] mb-5">
              02. Dados da scooter ou moto
            </h3>

            <div className="space-y-4">
              <div>
                <label htmlFor="of-nome" className="block text-sm font-semibold text-[#0f1715] mb-1.5">
                  Seu Nome
                </label>
                <input
                  id="of-nome"
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex.: Carlos Silva"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#cbd5d1] text-sm text-[#0f1715] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#059669] focus:border-[#059669]"
                />
              </div>

              <div>
                <label htmlFor="of-modelo" className="block text-sm font-semibold text-[#0f1715] mb-1.5">
                  Modelo da Scooter ou Moto
                </label>
                <input
                  id="of-modelo"
                  type="text"
                  value={modelo}
                  onChange={(e) => setModelo(e.target.value)}
                  placeholder="Ex.: Scooter 1000W, City Coco, Biz..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#cbd5d1] text-sm text-[#0f1715] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#059669] focus:border-[#059669]"
                />
              </div>

              <div>
                <label htmlFor="of-turno" className="block text-sm font-semibold text-[#0f1715] mb-1.5">
                  Turno Preferido
                </label>
                <select
                  id="of-turno"
                  value={turno}
                  onChange={(e) => setTurno(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#cbd5d1] text-sm text-[#0f1715] focus:outline-none focus:ring-2 focus:ring-[#059669] focus:border-[#059669]"
                >
                  <option>Manhã (08:30 às 12:00)</option>
                  <option>Tarde (13:30 às 18:00)</option>
                </select>
              </div>

              <div>
                <label htmlFor="of-obs" className="block text-sm font-semibold text-[#0f1715] mb-1.5">
                  Observações ou Sintoma
                </label>
                <textarea
                  id="of-obs"
                  rows={3}
                  value={obs}
                  onChange={(e) => setObs(e.target.value)}
                  placeholder="Descreva o barulho, falha elétrica ou peça que precisa..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#cbd5d1] text-sm text-[#0f1715] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#059669] focus:border-[#059669] resize-none"
                />
              </div>

              <div className="pt-2 space-y-2.5">
                <a
                  href={whatsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enviar Orçamento no WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#cbd5d1] hover:border-[#0f1715] bg-white text-[#0f1715] text-sm font-medium transition-colors cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                      <span>Resumo copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copiar resumo do serviço</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
