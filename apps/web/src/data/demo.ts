export type OrderStatus = 'pago' | 'pendente' | 'enviado' | 'cancelado';
export type ItemStatus = 'ativo' | 'baixo' | 'esgotado';

export interface StatCardData {
  id: string;
  label: string;
  value: string;
  change: number;
  hint: string;
}

export interface MonthlyRevenue {
  month: string;
  value: number;
}

export interface RecentOrder {
  id: string;
  customer: string;
  item: string;
  amount: number;
  status: OrderStatus;
  date: string;
}

export interface CatalogItem {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: ItemStatus;
  sales: number;
}

export interface ChannelShare {
  label: string;
  value: number;
  color: string;
}

export interface ChecklistStep {
  title: string;
  description: string;
  done: boolean;
}

export const stats: StatCardData[] = [
  { id: 'revenue', label: 'Receita total', value: 'R$ 48.250', change: 12.4, hint: 'vs. mês anterior' },
  { id: 'orders', label: 'Pedidos', value: '1.284', change: 8.1, hint: 'vs. mês anterior' },
  { id: 'customers', label: 'Clientes ativos', value: '892', change: 4.7, hint: 'vs. mês anterior' },
  { id: 'conversion', label: 'Taxa de conversão', value: '3,8%', change: -0.4, hint: 'vs. mês anterior' },
];

export const revenueByMonth: MonthlyRevenue[] = [
  { month: 'Jan', value: 21400 },
  { month: 'Fev', value: 24800 },
  { month: 'Mar', value: 23600 },
  { month: 'Abr', value: 28900 },
  { month: 'Mai', value: 31200 },
  { month: 'Jun', value: 29800 },
  { month: 'Jul', value: 34600 },
  { month: 'Ago', value: 37100 },
  { month: 'Set', value: 39400 },
  { month: 'Out', value: 42100 },
  { month: 'Nov', value: 45200 },
  { month: 'Dez', value: 48250 },
];

export const monthlyGoal = {
  label: 'Meta de dezembro',
  current: 48250,
  target: 60000,
};

export const recentOrders: RecentOrder[] = [
  { id: '#1042', customer: 'Mariana Costa', item: 'Plano Pro anual', amount: 1190, status: 'pago', date: '2026-12-24' },
  { id: '#1041', customer: 'Rafael Souza', item: 'Assinatura mensal', amount: 129, status: 'enviado', date: '2026-12-24' },
  { id: '#1040', customer: 'Camila Ribeiro', item: 'Plano Starter', amount: 490, status: 'pendente', date: '2026-12-23' },
  { id: '#1039', customer: 'Bruno Almeida', item: 'Add-on de relatórios', amount: 89, status: 'pago', date: '2026-12-23' },
  { id: '#1038', customer: 'Julia Nogueira', item: 'Plano Pro anual', amount: 1190, status: 'cancelado', date: '2026-12-22' },
];

export const catalogItems: CatalogItem[] = [
  { id: 'ITEM-001', name: 'Plano Starter', category: 'Assinaturas', price: 49, stock: 120, status: 'ativo', sales: 342 },
  { id: 'ITEM-002', name: 'Plano Pro anual', category: 'Assinaturas', price: 1190, stock: 64, status: 'ativo', sales: 198 },
  { id: 'ITEM-003', name: 'Add-on de relatórios', category: 'Extras', price: 89, stock: 38, status: 'ativo', sales: 156 },
  { id: 'ITEM-004', name: 'Consultoria de onboarding', category: 'Serviços', price: 350, stock: 8, status: 'baixo', sales: 72 },
  { id: 'ITEM-005', name: 'Integração personalizada', category: 'Serviços', price: 790, stock: 3, status: 'baixo', sales: 41 },
  { id: 'ITEM-006', name: 'Kit de boas-vindas', category: 'Extras', price: 129, stock: 0, status: 'esgotado', sales: 95 },
];

export const channelShare: ChannelShare[] = [
  { label: 'Mobile (Expo)', value: 52, color: 'var(--app-primary)' },
  { label: 'Web (Vite)', value: 33, color: 'var(--app-info)' },
  { label: 'Outros canais', value: 15, color: 'var(--app-success)' },
];

export const checklist: ChecklistStep[] = [
  { title: 'Criar o app a partir do template', description: 'Estrutura copiada e rodando localmente.', done: true },
  { title: 'Personalizar a identidade', description: 'Nome, marca, ícone e cores em tokens e config.', done: false },
  { title: 'Conectar a API', description: 'Definir VITE_API_URL e EXPO_PUBLIC_API_URL no .env.', done: false },
  { title: 'Publicar', description: 'Deploy do web (Vercel/Docker) e build do app (EAS).', done: false },
];

export const apiBaseUrl = (import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api').replace(/\/$/, '');
