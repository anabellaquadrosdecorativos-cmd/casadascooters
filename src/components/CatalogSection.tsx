import { MessageCircle, Plus } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatBRL,
  type Product,
  type ProductCategory,
} from '../data/catalog';
import { ProductIllustration } from './ProductIllustration';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: ProductCategory;
  onCategoryChange: (cat: ProductCategory) => void;
  onAddToCart: (product: Product) => void;
}

export function CatalogSection({
  products,
  activeCategory,
  onCategoryChange,
  onAddToCart,
}: CatalogSectionProps) {
  const counts = {
    todos: products.length,
    scooter: products.filter((p) => p.cat === 'scooter').length,
    capacete: products.filter((p) => p.cat === 'capacete').length,
    espelho: products.filter((p) => p.cat === 'espelho').length,
  };

  const filters: { id: ProductCategory; label: string }[] = [
    { id: 'todos', label: `Todos (${counts.todos})` },
    { id: 'scooter', label: `Scooters Elétricas (${counts.scooter})` },
    { id: 'capacete', label: `Capacetes (${counts.capacete})` },
    { id: 'espelho', label: `Espelhos Retrovisores (${counts.espelho})` },
  ];

  const filteredProducts =
    activeCategory === 'todos'
      ? products
      : products.filter((p) => p.cat === activeCategory);

  return (
    <section id="catalogo" className="py-16 sm:py-20 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f1715]">
              Catálogo Casa das Scooters
            </h2>
            <p className="text-base text-[#475569] mt-2 max-w-xl">
              Escolha os modelos e acessórios para montar seu orçamento e enviar direto para nossa equipe no WhatsApp.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5 p-1 bg-[#eaeef0]/70 rounded-xl w-fit"
            role="tablist"
            aria-label="Filtrar catálogo por categoria"
          >
            {filters.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(filter.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
                    isActive
                      ? 'bg-[#0f1715] text-white'
                      : 'text-[#475569] hover:text-[#0f1715]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const directMsg = `Olá, Casa das Scooters! Tenho interesse no produto: *${product.name}* (${formatBRL(product.price)}).`;
            const directUrl = buildWhatsAppUrl(directMsg);
            const isLowStock = product.stock <= 2;

            return (
              <article
                key={product.id}
                className="group bg-white border border-[#e2e6e3] rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b7c4be]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-3">
                    <span className="font-medium text-[#047857] truncate">
                      {product.spec}
                    </span>
                    <span
                      className={`shrink-0 tabular-nums font-medium ${
                        product.stock === 0
                          ? 'text-[#b91c1c]'
                          : isLowStock
                          ? 'text-[#b45309]'
                          : 'text-[#64748b]'
                      }`}
                    >
                      {product.stock === 0
                        ? 'Sob encomenda'
                        : product.stock === 1
                        ? 'Última unidade'
                        : `${product.stock} em estoque`}
                    </span>
                  </div>

                  <div className="aspect-[16/9] rounded-xl bg-[#f2f5f3] px-4 py-3 mb-4 flex items-center justify-center overflow-hidden">
                    <ProductIllustration variant={product.variant} />
                  </div>

                  <p className="text-xs font-medium text-[#64748b] mb-1">
                    {product.categoryLabel}
                  </p>
                  <h3 className="text-base sm:text-[17px] font-bold text-[#0f1715] leading-snug mb-1.5">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed mb-5">
                    {product.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#eef1ef]">
                  <div className="flex items-baseline justify-between mb-3.5">
                    <span className="text-xs text-[#64748b]">Valor à vista</span>
                    <span className="text-xl font-extrabold text-[#047857] tabular-nums tracking-tight">
                      {formatBRL(product.price)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#0f1715] hover:bg-[#1e2d28] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
                    >
                      <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Orçamento</span>
                    </button>

                    <a
                      href={directUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors whitespace-nowrap min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
