import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
  points: number;
  xp: number;
  level: number;
  streak: number;
  lastCheckIn: string | null;
  scratchCards: number;
  isClubMember: boolean;
  balance: number;
}

export interface Terminal {
  id: string;
  name: string;
  location: string;
}

export interface Mission {
  id: string;
  title: string;
  reward: number;
  progress: number;
  total: number;
  completed: boolean;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  image: string;
  terminalId: string;
}

export interface Store {
  id: string;
  name: string;
  terminalId: string;
  image: string;
  rating: number;
  prepTime: string;
}

export interface MenuItem {
  id: string;
  storeId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isPopular?: boolean;
  isFast?: boolean;
}

export interface Order {
  id: string;
  storeName: string;
  itemName: string;
  price: number;
  status: 'preparing' | 'ready' | 'picked_up';
  timestamp: string;
}

export interface Professional {
  id: string;
  name: string;
  avatar: string;
  category: string;
  description: string;
  rating: number;
  reviewsCount: number;
  location: string;
  skills: string[];
  isHighlighted?: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
}

export interface ServiceRequest {
  id: string;
  userId: string;
  userName: string;
  category: string;
  description: string;
  location: string;
  status: 'open' | 'closed';
  timestamp: string;
}

export interface Proposal {
  id: string;
  requestId: string;
  professionalId: string;
  professionalName: string;
  professionalAvatar: string;
  price?: number;
  message: string;
  timestamp: string;
}

export interface Review {
  id: string;
  professionalId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  timestamp: string;
}

export interface ProtectionPlan {
  id: string;
  name: string;
  price: number;
  benefits: string[];
  color: string;
}

export interface ProtectionSubscription {
  id: string;
  userId: string;
  planId: string;
  startDate: string;
  status: 'active' | 'expired' | 'canceled';
}

export interface ProtectionBenefitUsage {
  id: string;
  subscriptionId: string;
  benefitName: string;
  storeName: string;
  timestamp: string;
  status: 'used' | 'pending';
}

export interface PartnerStore {
  id: string;
  name: string;
  location: string;
  terminalId: string;
  rating: number;
}

export interface CreditRequest {
  id: string;
  userId: string;
  fullName: string;
  cpf: string;
  phone: string;
  address: string;
  profession: string;
  income: number;
  workTime: string;
  status: 'pending' | 'approved' | 'rejected';
  requestedAmount: number;
  approvedAmount?: number;
  timestamp: string;
}

export interface Loan {
  id: string;
  userId: string;
  amount: number;
  totalToPay: number;
  dueDate: string;
  status: 'active' | 'paid' | 'overdue';
  timestamp: string;
}

export interface CreditPayment {
  id: string;
  loanId: string;
  amount: number;
  timestamp: string;
}

export interface WalletTransaction {
  id: string;
  type: 'deposit' | 'transfer' | 'payment';
  amount: number;
  description: string;
  timestamp: string;
  status: 'completed' | 'pending';
}

export interface AccessoryProduct {
  id: string;
  name: string;
  category: string;
  compatibility: string;
  price: number;
  points: number;
  image: string;
  label?: 'MAIS VENDIDO' | 'OFERTA' | 'ÚLTIMAS UNIDADES' | 'PROMOÇÃO DO TERMINAL';
}

export interface AccessoryCategory {
  id: string;
  name: string;
  icon: string;
}

export interface AccessoryPromotion {
  id: string;
  title: string;
  originalPrice: number;
  promoPrice: number;
  image: string;
}

export interface TourismOffer {
  id: string;
  title: string;
  description: string;
  price: number | 'GRÁTIS';
  duration: string;
  image: string;
  label?: 'OFERTA' | 'HOJE' | 'PATROCINADO';
  category: string;
  isHero?: boolean;
  heroText?: string;
  difficulty?: 'Fácil' | 'Moderado' | 'Difícil';
  details: {
    includes: string[];
    howItWorks: string;
    howToGetThere: string;
    returnTip: string;
  };
  points: number;
}

export interface TourismReservation {
  id: string;
  offerId: string;
  offerTitle: string;
  date: string;
  time: string;
  terminalId: string;
  status: 'confirmed' | 'completed';
  qrCode: string;
}

export interface PraiaKit {
  id: string;
  name: string;
  description: string;
  price: number;
  points: number;
  image: string;
  label?: 'OFERTA' | 'MAIS VENDIDO' | 'FAMÍLIA';
  isReturnable?: boolean;
}

export interface PraiaProduct {
  id: string;
  name: string;
  price: number;
  points: number;
  image: string;
}

export interface PraiaPier {
  id: string;
  name: string;
  location: string;
}

export const PRAIA_KITS: PraiaKit[] = [
  {
    id: 'k1',
    name: 'Kit "Básico Praia"',
    description: 'Água + refrigerante + snack + gelo',
    price: 29.90,
    points: 15,
    image: 'https://lh3.googleusercontent.com/d/1lshRr3SBquis327R24Rq5Pk0h_WtV6xd',
    label: 'OFERTA'
  },
  {
    id: 'k2',
    name: 'Kit "Cerveja & Gelo"',
    description: '6 cervejas + gelo',
    price: 49.90,
    points: 25,
    image: 'https://lh3.googleusercontent.com/d/1qmwgz34oRgbEU-7sfRVpsF-gvfkjlbJv',
    label: 'MAIS VENDIDO'
  },
  {
    id: 'k3',
    name: 'Kit "Petisco Completo"',
    description: 'azeitona + salame + ovo de codorna + snacks',
    price: 39.90,
    points: 20,
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 'k4',
    name: 'Kit "Açaí + Frutas"',
    description: 'açaí no potinho + salada de frutas + água de coco',
    price: 34.90,
    points: 20,
    image: 'https://lh3.googleusercontent.com/d/1PHsn9Cq12xFOQC-bWQRdmX0zptNzOf8k'
  },
  {
    id: 'k5',
    name: 'Kit "Gourmet Sacolé"',
    description: '4 sacolés gourmet + bebida',
    price: 29.90,
    points: 15,
    image: 'https://lh3.googleusercontent.com/d/1bbsKLIN2k-zpjol-FV8J1Rj3RdckIG25'
  },
  {
    id: 'k6',
    name: 'Kit "Conforto"',
    description: 'cooler + gelo + bebidas (ex: 6 cervejas) + ganhe bonus retornavel 2 cadeiras',
    price: 99.90,
    points: 45,
    image: 'https://lh3.googleusercontent.com/d/1OZtYITLKB_kzkD_x5mZo-0G2dsYl0vgr',
    isReturnable: true,
    label: 'FAMÍLIA'
  }
];

export const PRAIA_PRODUCTS: PraiaProduct[] = [
  { id: 'p1', name: 'Cerveja (lata)', price: 6.50, points: 5, image: 'https://images.unsplash.com/photo-1618885472179-5e474019f2a9?auto=format&fit=crop&q=80&w=200&h=200' },
  { id: 'p2', name: 'Água', price: 4.00, points: 2, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&q=80&w=200&h=200' },
  { id: 'p3', name: 'Refrigerante', price: 6.00, points: 4, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=200&h=200' },
  { id: 'p4', name: 'Água de coco', price: 8.00, points: 6, image: 'https://lh3.googleusercontent.com/d/1d_Hz9ZZIdn2rz2-fpozgj4vGf-fLQ-kP' },
  { id: 'p5', name: 'Gelo (extra)', price: 12.00, points: 8, image: 'https://images.unsplash.com/photo-1551731359-2b34fc5d0d2a?auto=format&fit=crop&q=80&w=200&h=200' },
  { id: 'p6', name: 'Snacks / biscoitos', price: 7.50, points: 5, image: 'https://images.unsplash.com/photo-15994906592b3-e3b9c07593cd?auto=format&fit=crop&q=80&w=200&h=200' },
  { id: 'p7', name: 'Amendoim', price: 5.00, points: 3, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=200&h=200' },
  { id: 'p8', name: 'Açaí', price: 18.00, points: 12, image: 'https://lh3.googleusercontent.com/d/11FppklcbjbYQIgcQlQDjB11YA5KFzw_H' },
  { id: 'p9', name: 'Salada de frutas', price: 15.00, points: 10, image: 'https://lh3.googleusercontent.com/d/1l9G0MHs_qmu_qZZohtEIYFep2yz2CTZp' },
  { id: 'p10', name: 'Sacolé gourmet', price: 8.00, points: 6, image: 'https://lh3.googleusercontent.com/d/1bbsKLIN2k-zpjol-FV8J1Rj3RdckIG25' },
];

export const PRAIA_PIERS: PraiaPier[] = [
  { id: 'pier-barra', name: 'Pier Barra', location: 'Barra da Tijuca' },
  { id: 'pier-gigoia', name: 'Pier Ilha da Gigóia', location: 'Barra da Tijuca' },
  { id: 'pier-lagoa', name: 'Pier Lagoa (Marapendi)', location: 'Barra da Tijuca' },
];

export const TERMINALS: Terminal[] = [
  { id: 'rio-das-pedras', name: 'Terminal Rio das Pedras', location: 'Rio de Janeiro' },
  { id: 'muzema', name: 'Terminal Muzema', location: 'Rio de Janeiro' },
  { id: 'linha-amarela', name: 'Terminal Linha Amarela', location: 'Rio de Janeiro' },
  { id: 'gardenia-azul', name: 'Terminal Gardênia Azul', location: 'Rio de Janeiro' },
  { id: 'jardim-oceanico', name: 'Terminal Jardim Oceânico', location: 'Rio de Janeiro' },
];

export const INITIAL_USER: User = {
  id: 'user-1',
  name: 'Sérgio',
  avatar: 'https://lh3.googleusercontent.com/d/1TZlQRoi0GQwUgt7HVs6GQDyf3OAajIyr',
  points: 450,
  xp: 1200,
  level: 5,
  streak: 3,
  lastCheckIn: null,
  scratchCards: 2,
  isClubMember: false,
  balance: 124.50,
};

export const STORES: Store[] = [
  { id: 's1', name: 'Lanchonete Express', terminalId: 'rio-das-pedras', image: 'https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?auto=format&fit=crop&q=80&w=400&h=300', rating: 4.8, prepTime: '5-10 min' },
  { id: 's2', name: 'Café do Terminal', terminalId: 'rio-das-pedras', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=400&h=300', rating: 4.5, prepTime: '3-5 min' },
  { id: 's3', name: 'Rei do Pão de Queijo', terminalId: 'rio-das-pedras', image: 'https://images.unsplash.com/photo-1634141510639-d691d86f47be?auto=format&fit=crop&q=80&w=400&h=300', rating: 4.9, prepTime: '2-4 min' },
];

export const MENU_ITEMS: MenuItem[] = [
  { id: 'i1', storeId: 's1', name: 'Combo Salgado + Refri', description: 'Coxinha grande + Guaravita 290ml', price: 12.50, image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=400&h=300', isPopular: true },
  { id: 'i2', storeId: 's2', name: 'Combo Café da Manhã', description: 'Café com leite + Pão na chapa', price: 9.90, image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&q=80&w=400&h=300', isFast: true },
  { id: 'i3', storeId: 's3', name: 'Porção de Pão de Queijo', description: '6 unidades quentinhas', price: 7.00, image: 'https://images.unsplash.com/photo-1634141510639-d691d86f47be?auto=format&fit=crop&q=80&w=400&h=300', isFast: true },
];

export const DAILY_MISSIONS: Mission[] = [
  { id: 'm1', title: 'Check-in Diário', reward: 50, progress: 0, total: 1, completed: false },
  { id: 'm2', title: 'Use o QR Pay', reward: 100, progress: 0, total: 1, completed: false },
  { id: 'm3', title: 'Complete 5 travessias na semana', reward: 200, progress: 3, total: 5, completed: false },
];

export const TERMINAL_OFFERS: Offer[] = [
  { id: 'o1', title: 'Café do Terminal', description: 'Café + Pão de Queijo', discount: '20% OFF', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400&h=300', terminalId: 'rio-das-pedras' },
  { id: 'o2', title: 'Lanches Express', description: 'Combo Hambúrguer', discount: 'R$ 5,00 OFF', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=400&h=300', terminalId: 'niteroi' },
  { id: 'o3', title: 'Rei do Pão de Queijo', description: 'Combo 10 unidades', discount: '15% OFF', image: 'https://images.unsplash.com/photo-1634141510639-d691d86f47be?auto=format&fit=crop&q=80&w=400&h=300', terminalId: 'rio-das-pedras' },
  { id: 'o4', title: 'Guaravita Express', description: 'Guaravita Gelado 290ml', discount: 'R$ 1,00 OFF', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400&h=300', terminalId: 'rio-das-pedras' },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  { id: 'cat1', name: 'Doméstica', icon: '🏠' },
  { id: 'cat2', name: 'Faxina', icon: '🧹' },
  { id: 'cat3', name: 'Pedreiro', icon: '🧱' },
  { id: 'cat4', name: 'Eletricista', icon: '⚡' },
  { id: 'cat5', name: 'Encanador', icon: '🚰' },
  { id: 'cat6', name: 'Pintor', icon: '🎨' },
  { id: 'cat7', name: 'Fretes', icon: '🚚' },
  { id: 'cat8', name: 'Marceneiro', icon: '🪚' },
  { id: 'cat9', name: 'Eventos', icon: '🎉' },
  { id: 'cat10', name: 'Montador', icon: '🔧' },
  { id: 'cat11', name: 'Jardineiro', icon: '🌿' },
  { id: 'cat12', name: 'Diarista', icon: '🧺' },
  { id: 'cat13', name: 'Cozinheira', icon: '🍳' },
  { id: 'cat14', name: 'Babá', icon: '👶' },
  { id: 'cat15', name: 'Pet Sitter', icon: '🐕' },
];

export const PROFESSIONALS: Professional[] = [
  { 
    id: 'p1', 
    name: 'Ricardo Santos', 
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150&h=150', 
    category: 'Pedreiro', 
    description: 'Especialista em reformas e acabamentos finos. 15 anos de experiência.', 
    rating: 4.9, 
    reviewsCount: 124, 
    location: 'Rio das Pedras', 
    skills: ['Alvenaria', 'Piso', 'Revestimento'],
    isHighlighted: true
  },
  { 
    id: 'p2', 
    name: 'Maria Oliveira', 
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150', 
    category: 'Faxina', 
    description: 'Limpeza residencial e comercial. Detalhista e confiável.', 
    rating: 4.8, 
    reviewsCount: 89, 
    location: 'Niterói', 
    skills: ['Limpeza Pesada', 'Organização', 'Passadoria']
  },
  { 
    id: 'p3', 
    name: 'Carlos Lima', 
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150', 
    category: 'Eletricista', 
    description: 'Instalações elétricas, manutenção e reparos em geral.', 
    rating: 4.7, 
    reviewsCount: 56, 
    location: 'Rio das Pedras', 
    skills: ['Fiação', 'Quadros', 'Iluminação']
  },
];

export const MOCK_REQUESTS: ServiceRequest[] = [
  { 
    id: 'req1', 
    userId: 'user-99', 
    userName: 'Ana Costa',
    category: 'Encanador', 
    description: 'Vazamento na pia da cozinha. Preciso de urgência.', 
    location: 'Rio das Pedras', 
    status: 'open', 
    timestamp: 'Hoje, 10:30' 
  },
  { 
    id: 'req2', 
    userId: 'user-88', 
    userName: 'João Pedro',
    category: 'Pintor', 
    description: 'Pintura de um quarto de 12m2. Já tenho a tinta.', 
    location: 'Niterói', 
    status: 'open', 
    timestamp: 'Ontem, 15:45' 
  },
];

export const PROTECTION_PLANS: ProtectionPlan[] = [
  {
    id: 'plan-basic',
    name: 'Plano Básico',
    price: 9.90,
    benefits: [
      'Desconto em película',
      'Desconto em capinha',
      '1 limpeza simples por mês'
    ],
    color: 'bg-blue-500'
  },
  {
    id: 'plan-protection',
    name: 'Plano Proteção',
    price: 19.90,
    benefits: [
      'Troca de película a cada 3 meses',
      'Desconto maior em capinhas',
      'Desconto em pequenos reparos',
      'Atendimento prioritário'
    ],
    color: 'bg-indigo-600'
  },
  {
    id: 'plan-complete',
    name: 'Plano Completo',
    price: 29.90,
    benefits: [
      'Película incluída (sem custo)',
      'Desconto maior em acessórios',
      'Desconto em reparos',
      'Caixa Bônus mensal no app'
    ],
    color: 'bg-purple-700'
  }
];

export const PARTNER_STORES: PartnerStore[] = [
  { id: 'ps1', name: 'Cell Express Rio', location: 'Próximo ao Terminal Rio das Pedras', terminalId: 'rio-das-pedras', rating: 4.8 },
  { id: 'ps2', name: 'Niterói Tech Care', location: 'Shopping ao lado do Terminal Niterói', terminalId: 'niteroi', rating: 4.7 },
  { id: 'ps3', name: 'Ilha Mobile Repair', location: 'Rua principal do Terminal Cocota', terminalId: 'cocota', rating: 4.5 },
];

export const ACCESSORY_CATEGORIES: AccessoryCategory[] = [
  { id: 'peliculas', name: 'Películas', icon: '📱' },
  { id: 'capinhas', name: 'Capinhas', icon: '🛡️' },
  { id: 'carregadores', name: 'Carregadores', icon: '⚡' },
  { id: 'fones', name: 'Fones', icon: '🎧' },
  { id: 'cabos', name: 'Cabos', icon: '🔌' },
  { id: 'suportes', name: 'Suportes', icon: '🚗' },
];

export const ACCESSORY_PROMOTIONS: AccessoryPromotion[] = [
  { id: 'p1', title: 'Película 3D', originalPrice: 35, promoPrice: 19, image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=400&h=300' },
  { id: 'p2', title: 'Capinha Anti Impacto', originalPrice: 40, promoPrice: 24, image: 'https://images.unsplash.com/photo-1603313011101-31c72ee7a9f8?auto=format&fit=crop&q=80&w=400&h=300' },
  { id: 'p3', title: 'Carregador Turbo', originalPrice: 59, promoPrice: 39, image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=400&h=300' },
  { id: 'p4', title: 'Fone Bluetooth', originalPrice: 89, promoPrice: 49, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400&h=300' },
];

export const ACCESSORY_PRODUCTS: AccessoryProduct[] = [
  { id: 'pr1', name: 'Película 3D Anti Impacto', category: 'peliculas', compatibility: 'iPhone e Samsung', price: 19, points: 20, image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=400&h=300', label: 'MAIS VENDIDO' },
  { id: 'pr2', name: 'Capinha Anti Impacto Premium', category: 'capinhas', compatibility: 'Todos os modelos', price: 24, points: 25, image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=400&h=300', label: 'OFERTA' },
  { id: 'pr3', name: 'Carregador Turbo USB-C', category: 'carregadores', compatibility: 'Universal', price: 39, points: 40, image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=400&h=300', label: 'PROMOÇÃO DO TERMINAL' },
  { id: 'pr4', name: 'Fone Bluetooth Sport', category: 'fones', compatibility: 'Bluetooth 5.0', price: 49, points: 50, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400&h=300', label: 'ÚLTIMAS UNIDADES' },
  { id: 'pr5', name: 'Cabo Lightning MFI 1m', category: 'cabos', compatibility: 'iPhone/iPad', price: 29, points: 30, image: 'https://images.unsplash.com/photo-1586810165616-94c631fc2f79?auto=format&fit=crop&q=80&w=400&h=300' },
  { id: 'pr6', name: 'Suporte Veicular Magnético', category: 'suportes', compatibility: 'Universal', price: 15, points: 15, image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=400&h=300' },
];

export const TOURISM_OFFERS: TourismOffer[] = [
  {
    id: 't1',
    title: 'Roteiro Barra Express',
    description: 'Passeio rápido pela Barra e lagoas',
    price: 15,
    duration: '2h',
    image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=800&h=600',
    isHero: true,
    heroText: 'Passeio rápido pela Barra e lagoas',
    category: 'Passeios',
    points: 20,
    details: {
      includes: ['Guia digital', 'Mapa de pontos históricos', 'Cupom de desconto em quiosques'],
      howItWorks: 'Siga o roteiro pelo app e aproveite os pontos turísticos a pé.',
      howToGetThere: 'Início na saída principal do terminal.',
      returnTip: 'Volte pelo mesmo terminal com facilidade.'
    }
  },
  {
    id: 't2',
    title: 'Lagoa Experience',
    description: 'SUP, caiaque, pedalinho e pôr do sol',
    price: 25,
    duration: '1h',
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800&h=600',
    isHero: true,
    heroText: 'SUP, caiaque, pedalinho e pôr do sol',
    category: 'Lagoa',
    points: 35,
    details: {
      includes: ['Equipamento de segurança', 'Instrução básica', 'Armário para pertences'],
      howItWorks: 'Escolha sua modalidade e curta a Lagoa Rodrigo de Freitas.',
      howToGetThere: '10 min de caminhada do terminal.',
      returnTip: 'Aproveite o pôr do sol antes de voltar.'
    }
  },
  {
    id: 't3',
    title: 'O que fazer hoje',
    description: 'Eventos, música, bares e passeios',
    price: 'GRÁTIS',
    duration: 'Varia',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800&h=600',
    isHero: true,
    heroText: 'Eventos, música, bares e passeios',
    category: 'Eventos',
    points: 10,
    details: {
      includes: ['Acesso à área comum', 'Programação completa'],
      howItWorks: 'Confira a agenda e escolha seu evento favorito.',
      howToGetThere: 'Diversos locais próximos ao terminal.',
      returnTip: 'Use o mototáxi para voltar rápido.'
    }
  },
  {
    id: 't4',
    title: 'Pedalinho na Lagoa (30min)',
    description: 'Passeio clássico em família.',
    price: 25,
    duration: '30min',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=400&h=300',
    label: 'OFERTA',
    category: 'Lagoa',
    points: 25,
    details: {
      includes: ['Pedalinho para até 4 pessoas', 'Coletes salva-vidas'],
      howItWorks: 'Apresente o QR Code no deck de embarque.',
      howToGetThere: 'Deck principal da Lagoa.',
      returnTip: 'Ideal para o final da tarde.'
    }
  },
  {
    id: 't5',
    title: 'Caiaque / SUP (1h)',
    description: 'Esporte e lazer na água.',
    price: 35,
    duration: '1h',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=400&h=300',
    label: 'HOJE',
    category: 'Lagoa',
    points: 35,
    details: {
      includes: ['Prancha ou Caiaque', 'Remo', 'Colete'],
      howItWorks: 'Agende seu horário e retire o equipamento.',
      howToGetThere: 'Posto de aluguel na orla.',
      returnTip: 'Hidrate-se bem após o exercício.'
    }
  },
  {
    id: 't6',
    title: 'Combo Quiosque',
    description: 'Lanche + bebida gelada.',
    price: 19,
    duration: 'Livre',
    image: 'https://images.unsplash.com/photo-1501339819358-ee5f8a17f390?auto=format&fit=crop&q=80&w=400&h=300',
    label: 'PATROCINADO',
    category: 'Comida',
    points: 15,
    details: {
      includes: ['Água de coco', 'Petisco', 'Desconto no passeio'],
      howItWorks: 'Válido em quiosques parceiros sinalizados.',
      howToGetThere: 'Calçadão em frente ao terminal.',
      returnTip: 'Ótima opção para o pós-praia.'
    }
  },
  {
    id: 't7',
    title: 'Mirante + Foto',
    description: 'A melhor vista da região.',
    price: 'GRÁTIS',
    duration: '30min',
    image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=400&h=300',
    category: 'Grátis',
    points: 5,
    details: {
      includes: ['Ponto instagramável', 'Guia local'],
      howItWorks: 'Acesso livre, siga a trilha sinalizada.',
      howToGetThere: 'Subida ao lado do terminal.',
      returnTip: 'Leve água e protetor solar.'
    }
  },
  {
    id: 't8',
    title: 'Passeio Ilha da Gigóia',
    description: 'Descubra o pantanal carioca.',
    price: 30,
    duration: '1h',
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=400&h=300',
    category: 'Experiências da Barra',
    points: 30,
    details: {
      includes: ['Passeio de barco', 'Guia local'],
      howItWorks: 'Embarque no deck da Barra.',
      howToGetThere: 'Próximo ao metrô Jardim Oceânico.',
      returnTip: 'Almoce na ilha.'
    }
  },
  {
    id: 't9',
    title: 'Pôr do Sol nas Lagoas',
    description: 'O visual mais bonito da Barra.',
    price: 45,
    duration: '1.5h',
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=400&h=300',
    category: 'Experiências da Barra',
    points: 45,
    details: {
      includes: ['Passeio de barco', 'Bebida de boas-vindas'],
      howItWorks: 'Saída ao entardecer.',
      howToGetThere: 'Deck da Barra.',
      returnTip: 'Leve sua câmera.'
    }
  },
  {
    id: 't10',
    title: 'Experiência Completa Barra',
    description: 'O melhor da Barra em um só pacote.',
    price: 149,
    duration: 'Dia inteiro',
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800&h=600',
    category: 'Pacote Especial',
    points: 150,
    details: {
      includes: ['Passeio de barco', 'Almoço parceiro', 'Stand up paddle', 'Fotos'],
      howItWorks: 'Roteiro guiado por diversos pontos da Barra.',
      howToGetThere: 'Ponto de encontro no terminal.',
      returnTip: 'Vá com roupas leves.'
    }
  },
  {
    id: 't11',
    title: 'Cristo Redentor',
    description: 'Visite uma das 7 maravilhas.',
    price: 80,
    duration: '3h',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=400&h=300',
    category: 'Rio Clássico',
    points: 80,
    details: {
      includes: ['Ingresso', 'Transporte ida e volta'],
      howItWorks: 'Saída de pontos centrais.',
      howToGetThere: 'Van oficial do Paineiras.',
      returnTip: 'Vá cedo para evitar filas.'
    }
  },
  {
    id: 't12',
    title: 'Pão de Açúcar',
    description: 'Vista panorâmica do Rio.',
    price: 120,
    duration: '2h',
    image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=400&h=300',
    category: 'Rio Clássico',
    points: 100,
    details: {
      includes: ['Ingresso bondinho'],
      howItWorks: 'Acesso pelo Morro da Urca.',
      howToGetThere: 'Praia Vermelha, Urca.',
      returnTip: 'Assista ao pôr do sol lá de cima.'
    }
  },
  {
    id: 't13',
    title: 'Parapente Pedra Bonita',
    description: 'Voe sobre a cidade maravilhosa.',
    price: 450,
    duration: '1h',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=400&h=300',
    category: 'Aventura',
    difficulty: 'Difícil',
    points: 450,
    details: {
      includes: ['Voo duplo', 'Equipamento', 'Seguro'],
      howItWorks: 'Salto da rampa da Pedra Bonita.',
      howToGetThere: 'Estrada das Canoas, São Conrado.',
      returnTip: 'Pouso na Praia do Pepino.'
    }
  },
  {
    id: 't14',
    title: 'Trilha Pedra da Gávea',
    description: 'A trilha mais desafiadora do Rio.',
    price: 150,
    duration: '6h',
    image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=400&h=300',
    category: 'Aventura',
    difficulty: 'Difícil',
    points: 150,
    details: {
      includes: ['Guia especializado', 'Equipamento de segurança'],
      howItWorks: 'Caminhada pesada com trechos de escalada.',
      howToGetThere: 'Barrinha, Barra da Tijuca.',
      returnTip: 'Leve pelo menos 3L de água.'
    }
  }
];
