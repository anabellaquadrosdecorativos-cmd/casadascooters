export type ProductCategory = 'todos' | 'scooter' | 'capacete' | 'espelho';

export interface Product {
  id: number;
  cat: Exclude<ProductCategory, 'todos'>;
  categoryLabel: string;
  spec: string;
  name: string;
  desc: string;
  price: number;
  stock: number;
  variant:
    | 'urban-500'
    | 'tui-mais-s'
    | 'yoyo-n9'
    | 'city-coco'
    | 'helmet-open'
    | 'helmet-wind'
    | 'helmet-darth'
    | 'mirror-8mm'
    | 'mirror-round'
    | 'mirror-adventure';
}

export interface WorkshopService {
  id: string;
  name: string;
  detail: string;
  price: number;
}

export interface InstallmentRecord {
  id: string;
  client: string;
  item: string;
  due: string;
  amount: number;
  status: 'vence-hoje' | 'em-dia';
  statusLabel: string;
  phone: string;
  message: string;
}

export interface ReminderItem {
  id: string;
  severity: 'danger' | 'warn' | 'info';
  label: string;
  title: string;
  detail: string;
  actionLabel: string;
  phone?: string;
  message?: string;
  targetTab?: 'estoque';
}

export interface PromoTemplate {
  id: string;
  title: string;
  audience: string;
  message: string;
}

export const WHATSAPP_NUMBER = '5551995297018';
export const WHATSAPP_DISPLAY = '(51) 99529-7018';
export const STORE_ADDRESS = {
  street: 'Rua Monte Agulhas Negras, 353 — Sala',
  district: 'Bairro Monte Alegre — Camboriú/SC',
  cep: 'CEP 88348-408',
};

export const STORAGE_KEY_PRODUCTS = 'cds_products';

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 1,
    cat: 'scooter',
    categoryLabel: 'Scooter Elétrica',
    spec: 'Dispensa CNH · 32 km/h',
    name: 'Xplore Scooter Elétrica Urban 500W',
    desc: 'Bateria removível 48V/12Ah, leve e ideal para o dia a dia.',
    price: 3329.1,
    stock: 4,
    variant: 'urban-500',
  },
  {
    id: 2,
    cat: 'scooter',
    categoryLabel: 'Scooter Elétrica',
    spec: '2 Lugares · 1000W',
    name: 'Scooter Elétrica Tui Mais-S',
    desc: 'Assento duplo, suspensão reforçada e autonomia de até 60 km.',
    price: 6745.24,
    stock: 2,
    variant: 'tui-mais-s',
  },
  {
    id: 3,
    cat: 'scooter',
    categoryLabel: 'Scooter Elétrica',
    spec: 'Chave NFC · Baú Incluso',
    name: 'Scooter Elétrica Yoyo Racing N9 1000W',
    desc: 'Partida por aproximação, bateria de lítio removível e baú traseiro.',
    price: 8099.1,
    stock: 3,
    variant: 'yoyo-n9',
  },
  {
    id: 4,
    cat: 'scooter',
    categoryLabel: 'Scooter Elétrica',
    spec: 'Estilo Chopper · 3000W',
    name: 'City Coco M2 Chopper 3000W',
    desc: 'Pneus largos, alta potência e bateria removível de longa duração.',
    price: 16602.0,
    stock: 1,
    variant: 'city-coco',
  },
  {
    id: 5,
    cat: 'capacete',
    categoryLabel: 'Capacete',
    spec: 'Leve & Urbano',
    name: 'Capacete Aberto Liberty Compact Pro Tork',
    desc: 'Viseira transparente de dupla curvatura e fecho micrométrico.',
    price: 91.07,
    stock: 8,
    variant: 'helmet-open',
  },
  {
    id: 6,
    cat: 'capacete',
    categoryLabel: 'Capacete',
    spec: 'Conforto Diário · 1,1 kg',
    name: 'Capacete Taurus Wind V3 Tecno',
    desc: 'Casco em ABS leve (1,1 kg) com forração hipoalergênica.',
    price: 145.0,
    stock: 1,
    variant: 'helmet-wind',
  },
  {
    id: 7,
    cat: 'capacete',
    categoryLabel: 'Capacete',
    spec: '4 em 1 · Viseira Solar',
    name: 'Capacete Darth Norisk',
    desc: 'Pala e máscara removíveis com viseira solar interna.',
    price: 759.9,
    stock: 3,
    variant: 'helmet-darth',
  },
  {
    id: 8,
    cat: 'espelho',
    categoryLabel: 'Retrovisor',
    spec: 'Rosca 8mm Padrão',
    name: 'Par Retrovisor 8mm Universal Scooter',
    desc: 'Lente convexa anti-ponto cego compatível com scooters elétricas.',
    price: 44.89,
    stock: 12,
    variant: 'mirror-8mm',
  },
  {
    id: 9,
    cat: 'espelho',
    categoryLabel: 'Retrovisor',
    spec: 'Estilo Clássico',
    name: 'Par Espelho Retrovisor Mini Redondo',
    desc: 'Acabamento compacto com articulação metálica ajustável.',
    price: 37.99,
    stock: 7,
    variant: 'mirror-round',
  },
  {
    id: 10,
    cat: 'espelho',
    categoryLabel: 'Retrovisor',
    spec: 'Rosca 10mm · Haste Longa',
    name: 'Par Retrovisor Adventure Fullpro 10mm',
    desc: 'Campo de visão ampliado para scooters maiores e motos.',
    price: 164.9,
    stock: 5,
    variant: 'mirror-adventure',
  },
];

export const WORKSHOP_SERVICES: WorkshopService[] = [
  {
    id: 'revisao-geral',
    name: 'Revisão Geral e Freios',
    detail: 'Regulagem de cabos, pastilhas, reaperto e checagem estrutural',
    price: 120,
  },
  {
    id: 'diagnostico-bateria',
    name: 'Diagnóstico Bateria e Controladora',
    detail: 'Teste de carga, células, carregador e módulo controlador',
    price: 90,
  },
  {
    id: 'troca-oleo',
    name: 'Troca de Óleo / Lubrificação',
    detail: 'Óleo para motos ou lubrificação completa de rolamentos e corrente',
    price: 60,
  },
  {
    id: 'troca-pneus',
    name: 'Troca de Pneus e Câmaras',
    detail: 'Substituição, calibragem e conferência de aro e válvula',
    price: 65,
  },
  {
    id: 'instalacao-acessorios',
    name: 'Instalação de Acessórios/Retrovisores',
    detail: 'Fixação segura de retrovisores, baú traseiro ou suportes',
    price: 40,
  },
];

export const STATIC_REMINDERS: ReminderItem[] = [
  {
    id: 'parcela-marcos',
    severity: 'danger',
    label: 'Vence hoje',
    title: 'Parcela Vencendo Hoje — Marcos Oliveira',
    detail: 'Parcela 3/6 (R$ 580,00) · Scooter Tui Mais-S',
    actionLabel: 'Cobrar no WhatsApp',
    phone: '51995297018',
    message:
      'Olá Marcos! Passando para lembrar que a parcela 3/6 da sua scooter na Casa das Scooters vence hoje. Qualquer dúvida estamos à disposição!',
  },
  {
    id: 'revisao-juliana',
    severity: 'warn',
    label: 'Revisão',
    title: 'Revisão de 6 Meses — Juliana Mendes',
    detail: 'Comprou Scooter Yoyo N9 há 6 meses · Revisão preventiva',
    actionLabel: 'Avisar Revisão',
    phone: '51995297018',
    message:
      'Olá Juliana! Tudo bem? Sua scooter completou 6 meses e já está na hora da revisão preventiva aqui na Casa das Scooters em Camboriú. Vamos agendar?',
  },
  {
    id: 'troca-oleo-rafael',
    severity: 'warn',
    label: 'Manutenção',
    title: 'Troca de Óleo / Manutenção — Rafael Costa',
    detail: 'Moto 150cc atingiu 3.000 km desde a última troca',
    actionLabel: 'Lembrar Troca',
    phone: '51995297018',
    message:
      'Olá Rafael! Aqui é da oficina Casa das Scooters. Passando para lembrar da troca de óleo programada da sua moto. Quer reservar um horário hoje?',
  },
];

export const INSTALLMENTS: InstallmentRecord[] = [
  {
    id: 'inst-1',
    client: 'Marcos Oliveira',
    item: 'Scooter Tui Mais-S (3/6)',
    due: 'Hoje',
    amount: 580,
    status: 'vence-hoje',
    statusLabel: 'Vence hoje',
    phone: '51995297018',
    message:
      'Olá Marcos! Lembrete amigável da sua parcela na Casa das Scooters.',
  },
  {
    id: 'inst-2',
    client: 'Fernanda Lima',
    item: 'Xplore Urban 500W (2/10)',
    due: 'Em 3 dias',
    amount: 350,
    status: 'em-dia',
    statusLabel: 'Em dia',
    phone: '51995297018',
    message:
      'Olá Fernanda! Passando para enviar o lembrete da sua próxima parcela.',
  },
];

export const PROMO_TEMPLATES: PromoTemplate[] = [
  {
    id: 'promo-city-coco',
    title: 'Lançamento: Nova Linha City Coco 3000W',
    audience: 'Ideal para clientes de modelos de entrada interessados em upgrade.',
    message:
      'Novidade na Casa das Scooters! Chegou a nova City Coco 3000W na nossa loja no Monte Alegre. Venha fazer um test-ride!',
  },
  {
    id: 'promo-combo',
    title: 'Combo Segurança: Capacete + Par de Retrovisores com 15% OFF',
    audience: 'Ótimo para oferecer a clientes que passaram pela oficina recentemente.',
    message:
      'Promoção relâmpago na Casa das Scooters: Capacete Urbano + Par de Retrovisores 8mm com 15% de desconto esta semana!',
  },
];

export function formatBRL(value: number): string {
  return Number(value).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function buildWhatsAppUrl(message: string, phone: string = WHATSAPP_NUMBER): string {
  const digits = phone.startsWith('55') ? phone : `55${phone.replace(/\D/g, '')}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function loadStoredProducts(): Product[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PRODUCTS);
    if (!raw) return DEFAULT_PRODUCTS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length !== DEFAULT_PRODUCTS.length) {
      return DEFAULT_PRODUCTS;
    }
    return DEFAULT_PRODUCTS.map((base) => {
      const saved = parsed.find((item: { id?: number; stock?: number }) => item.id === base.id);
      if (saved && typeof saved.stock === 'number' && saved.stock >= 0) {
        return { ...base, stock: Math.floor(saved.stock) };
      }
      return base;
    });
  } catch {
    return DEFAULT_PRODUCTS;
  }
}

export function saveProducts(products: Product[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
  } catch {
    // Ignore storage quota or private mode failures
  }
}
