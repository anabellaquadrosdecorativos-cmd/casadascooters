import { useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, formatBRL, type Product } from '../data/catalog';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: number, delta: number) => void;
  onRemoveItem: (productId: number) => void;
  onClear: () => void;
  onNotify: (message: string) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClear,
  onNotify,
}: CartDrawerProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const total = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const lines = items
    .map(
      (item) =>
        `• ${item.quantity}x ${item.product.name} — ${formatBRL(
          item.product.price * item.quantity
        )}`
    )
    .join('\n');

  const whatsMessage = `Olá, *Casa das Scooters*! Gostaria de solicitar um orçamento:\n\n${lines}\n\n*Total Estimado:* ${formatBRL(
    total
  )}`;
  const whatsUrl = buildWhatsAppUrl(whatsMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsMessage);
      setCopied(true);
      onNotify('Lista do orçamento copiada.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('Não foi possível copiar automaticamente.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Seu orçamento"
    >
      <div
        className="fixed inset-0 bg-[#0e1715]/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative w-full max-w-md bg-white h-full flex flex-col border-l border-[#e2e6e3] shadow-2xl">
        <div className="px-6 py-5 border-b border-[#e2e6e3] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#047857]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#0f1715]">Seu Orçamento</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar orçamento"
            className="p-2 -mr-2 rounded-lg text-[#64748b] hover:text-[#0f1715] hover:bg-[#f0f3f1] transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-xl bg-[#f0f3f1] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#64748b]" aria-hidden="true" />
              </div>
              <p className="text-base font-semibold text-[#0f1715]">
                Seu orçamento está vazio
              </p>
              <p className="text-sm text-[#64748b] mt-1 max-w-xs">
                Adicione scooters, capacetes ou retrovisores do catálogo para montar seu pedido.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#e2e6e3]">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="py-4 first:pt-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#64748b]">{product.categoryLabel}</p>
                      <h3 className="text-sm font-semibold text-[#0f1715] leading-snug mt-0.5">
                        {product.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id)}
                      aria-label={`Remover ${product.name}`}
                      className="p-1.5 text-[#94a3b8] hover:text-[#b91c1c] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#cbd5d1] rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        aria-label={`Diminuir quantidade de ${product.name}`}
                        className="px-2.5 py-1.5 text-[#0f1715] hover:bg-[#f0f3f1] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-sm font-semibold tabular-nums text-[#0f1715]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        aria-label={`Aumentar quantidade de ${product.name}`}
                        className="px-2.5 py-1.5 text-[#0f1715] hover:bg-[#f0f3f1] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-sm font-bold text-[#047857] tabular-nums">
                      {formatBRL(product.price * quantity)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="px-6 py-5 border-t border-[#e2e6e3] bg-[#f7f8f7] space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-[#475569]">Total Estimado</span>
            <span className="text-xl font-extrabold text-[#0f1715] tabular-nums">
              {formatBRL(total)}
            </span>
          </div>

          {items.length > 0 ? (
            <>
              <a
                href={whatsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Finalizar Pedido no WhatsApp</span>
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#cbd5d1] bg-white hover:border-[#0f1715] text-xs font-semibold text-[#0f1715] transition-colors cursor-pointer min-h-[38px]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#059669]" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar lista</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClear}
                  className="px-3 py-2 rounded-lg text-xs font-semibold text-[#64748b] hover:text-[#b91c1c] transition-colors cursor-pointer min-h-[38px]"
                >
                  Limpar
                </button>
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="w-full px-5 py-3 rounded-lg bg-[#0f1715] hover:bg-[#1e2d28] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
            >
              Continuar vendo o catálogo
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
