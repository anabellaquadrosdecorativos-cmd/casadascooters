import { FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  Lock,
  MessageCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatBRL,
  INSTALLMENTS,
  PROMO_TEMPLATES,
  STATIC_REMINDERS,
  type Product,
} from '../data/catalog';

type AdminTab = 'lembretes' | 'estoque' | 'parcelas' | 'promocoes';

interface AdminModalProps {
  mode: 'closed' | 'login' | 'dashboard';
  products: Product[];
  onClose: () => void;
  onLoginSuccess: () => void;
  onSellItem: (productId: number) => void;
  onRestockItem: (productId: number) => void;
  onResetStock: () => void;
  onNotify: (message: string) => void;
}

export function AdminModal({
  mode,
  products,
  onClose,
  onLoginSuccess,
  onSellItem,
  onRestockItem,
  onResetStock,
  onNotify,
}: AdminModalProps) {
  const [password, setPassword] = useState('1234');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('lembretes');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (mode === 'closed') return null;

  const lowStockProducts = products.filter((p) => p.stock <= 2);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (password === '1234') {
      setError('');
      onLoginSuccess();
    } else {
      setError('Senha incorreta. Use 1234 para acessar a demonstração.');
    }
  };

  const handleCopyPromo = async (id: string, message: string) => {
    try {
      await navigator.clipboard.writeText(message);
      setCopiedId(id);
      onNotify('Texto da promoção copiado.');
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      onNotify('Não foi possível copiar automaticamente.');
    }
  };

  if (mode === 'login') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Acesso da equipe"
      >
        <div
          className="fixed inset-0 bg-[#0e1715]/60 backdrop-blur-[2px]"
          onClick={onClose}
          aria-hidden="true"
        />

        <div className="relative w-full max-w-md bg-white border border-[#e2e6e3] rounded-2xl p-6 sm:p-7 shadow-2xl">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="flex items-center gap-2.5">
              <Lock className="w-5 h-5 text-[#047857]" aria-hidden="true" />
              <h2 className="text-lg font-bold text-[#0f1715]">Acesso da Equipe</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar login"
              className="p-1.5 -mr-1.5 rounded-lg text-[#64748b] hover:text-[#0f1715] hover:bg-[#f0f3f1] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-sm text-[#475569] mb-5">
            Protótipo do painel interno da <strong className="text-[#0f1715]">Casa das Scooters</strong>. Senha de demonstração: <strong className="tabular-nums text-[#0f1715]">1234</strong>.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-pass" className="block text-sm font-semibold text-[#0f1715] mb-1.5">
                Senha da Loja
              </label>
              <input
                id="admin-pass"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#cbd5d1] text-sm text-[#0f1715] focus:outline-none focus:ring-2 focus:ring-[#059669] focus:border-[#059669]"
              />
              {error && (
                <p className="text-xs font-medium text-[#b91c1c] mt-1.5" role="alert">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full px-5 py-3 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
            >
              Entrar no Painel
            </button>
          </form>
        </div>
      </div>
    );
  }

  const reminderCount = STATIC_REMINDERS.length + (lowStockProducts.length > 0 ? 1 : 0);

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'lembretes', label: `Lembretes do Dia (${reminderCount})` },
    { id: 'estoque', label: 'Estoque & Vendas' },
    { id: 'parcelas', label: 'Parcelas & Crediário' },
    { id: 'promocoes', label: 'Promoções & Pós-Venda' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Painel interno da equipe"
    >
      <div
        className="fixed inset-0 bg-[#0e1715]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white border border-[#e2e6e3] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-5 border-b border-[#e2e6e3] flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#0f1715]">
              Bom dia, Equipe Casa das Scooters
            </h2>
            <p className="text-sm text-[#64748b] mt-0.5">
              Resumo de abertura da loja, lembretes do dia, estoque e pós-venda
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel"
            className="p-2 -mr-2 rounded-lg text-[#64748b] hover:text-[#0f1715] hover:bg-[#f0f3f1] cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pt-4 pb-3 border-b border-[#e2e6e3] bg-[#f7f8f7]">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Seções do painel interno">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer min-h-[38px] ${
                    isActive
                      ? 'bg-[#0f1715] text-white'
                      : 'text-[#475569] hover:bg-white hover:text-[#0f1715]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'lembretes' && (
            <div className="space-y-3">
              {STATIC_REMINDERS.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    item.severity === 'danger'
                      ? 'bg-[#fef2f2] border-[#fecaca]'
                      : 'bg-[#fffbeb] border-[#fde68a]'
                  }`}
                >
                  <div>
                    <p
                      className={`text-xs font-bold mb-1 ${
                        item.severity === 'danger' ? 'text-[#b91c1c]' : 'text-[#b45309]'
                      }`}
                    >
                      {item.label}
                    </p>
                    <p className="text-sm font-bold text-[#0f1715]">{item.title}</p>
                    <p className="text-sm text-[#475569] mt-0.5">{item.detail}</p>
                  </div>
                  {item.phone && item.message && (
                    <a
                      href={buildWhatsAppUrl(item.message, item.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[38px]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{item.actionLabel}</span>
                    </a>
                  )}
                </div>
              ))}

              {lowStockProducts.length > 0 && (
                <div className="p-4 rounded-xl border bg-[#f0f9ff] border-[#bae6fd] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold text-[#0369a1] mb-1">Estoque baixo</p>
                    <p className="text-sm font-bold text-[#0f1715]">
                      {lowStockProducts.length === 1
                        ? `${lowStockProducts[0].name} está com apenas ${lowStockProducts[0].stock} unidade(s)`
                        : `${lowStockProducts.length} produtos com 2 unidades ou menos`}
                    </p>
                    <p className="text-sm text-[#475569] mt-0.5">
                      {lowStockProducts
                        .map((p) => `${p.name} (${p.stock} un.)`)
                        .join(' · ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('estoque')}
                    className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#0f1715] hover:bg-[#1e2d28] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
                  >
                    Ver Estoque
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'estoque' && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <p className="text-sm text-[#475569]">
                  Registre vendas rápidas para atualizar o estoque no catálogo (salvo neste navegador).
                </p>
                <button
                  type="button"
                  onClick={onResetStock}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#0f1715] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Restaurar estoque inicial</span>
                </button>
              </div>

              <div className="overflow-x-auto border border-[#e2e6e3] rounded-xl">
                <table className="w-full text-left text-sm border-collapse">
                  <thead className="bg-[#f7f8f7] border-b border-[#e2e6e3] text-xs text-[#475569]">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Produto</th>
                      <th className="py-3 px-4 font-semibold whitespace-nowrap">Preço</th>
                      <th className="py-3 px-4 font-semibold whitespace-nowrap">Qtd. Atual</th>
                      <th className="py-3 px-4 font-semibold whitespace-nowrap">Status</th>
                      <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e6e3]">
                    {products.map((product) => {
                      const isLow = product.stock <= 2;
                      return (
                        <tr key={product.id} className="hover:bg-[#f7f8f7]/60">
                          <td className="py-3 px-4 font-medium text-[#0f1715]">
                            {product.name}
                          </td>
                          <td className="py-3 px-4 tabular-nums text-[#475569] whitespace-nowrap">
                            {formatBRL(product.price)}
                          </td>
                          <td className="py-3 px-4 tabular-nums font-bold text-[#0f1715] whitespace-nowrap">
                            {product.stock} un.
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <span
                              className={`text-xs font-semibold ${
                                product.stock === 0
                                  ? 'text-[#b91c1c]'
                                  : isLow
                                  ? 'text-[#b45309]'
                                  : 'text-[#047857]'
                              }`}
                            >
                              {product.stock === 0
                                ? 'Sem estoque'
                                : isLow
                                ? 'Estoque baixo'
                                : 'Normal'}
                            </span>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                disabled={product.stock === 0}
                                onClick={() => onSellItem(product.id)}
                                className="px-2.5 py-1.5 rounded-md bg-[#0f1715] hover:bg-[#1e2d28] disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold cursor-pointer transition-colors"
                              >
                                -1 Venda
                              </button>
                              <button
                                type="button"
                                onClick={() => onRestockItem(product.id)}
                                className="px-2.5 py-1.5 rounded-md bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold cursor-pointer transition-colors"
                              >
                                +1 Repor
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'parcelas' && (
            <div className="overflow-x-auto border border-[#e2e6e3] rounded-xl">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-[#f7f8f7] border-b border-[#e2e6e3] text-xs text-[#475569]">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Cliente</th>
                    <th className="py-3 px-4 font-semibold">Produto / Serviço</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Vencimento</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Valor</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Status</th>
                    <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e6e3]">
                  {INSTALLMENTS.map((record) => (
                    <tr key={record.id} className="hover:bg-[#f7f8f7]/60">
                      <td className="py-3 px-4 font-medium text-[#0f1715] whitespace-nowrap">
                        {record.client}
                      </td>
                      <td className="py-3 px-4 text-[#475569]">{record.item}</td>
                      <td className="py-3 px-4 text-[#475569] whitespace-nowrap">{record.due}</td>
                      <td className="py-3 px-4 tabular-nums font-semibold text-[#0f1715] whitespace-nowrap">
                        {formatBRL(record.amount)}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`text-xs font-semibold ${
                            record.status === 'vence-hoje'
                              ? 'text-[#b91c1c]'
                              : 'text-[#047857]'
                          }`}
                        >
                          {record.statusLabel}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <a
                          href={buildWhatsAppUrl(record.message, record.phone)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'promocoes' && (
            <div className="space-y-4">
              {PROMO_TEMPLATES.map((promo) => (
                <div
                  key={promo.id}
                  className="p-5 rounded-xl border border-[#e2e6e3] bg-[#f7f8f7]"
                >
                  <h3 className="text-base font-bold text-[#0f1715]">{promo.title}</h3>
                  <p className="text-sm text-[#475569] mt-1">{promo.audience}</p>
                  <p className="text-sm text-[#0f1715] bg-white border border-[#e2e6e3] rounded-lg p-3 mt-3">
                    {promo.message}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <a
                      href={buildWhatsAppUrl(promo.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Enviar no WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyPromo(promo.id, promo.message)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#cbd5d1] bg-white hover:border-[#0f1715] text-[#0f1715] text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                    >
                      {copiedId === promo.id ? (
                        <>
                          <Check className="w-4 h-4 text-[#059669]" />
                          <span>Texto copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copiar oferta</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
