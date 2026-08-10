export type OrderItem = {
  title: string;
  unitPrice: number;
  quantity: number;
  image?: string;
};

export type OrderStatus = {
  orderNumber: string;
  transaction: string;
  paymentMethod: string;
  subtotal: number;
  totalPaid: number;
  pickupUnit: string;
  prepTimeEstimate: string;
  orderDate: string;
  items: OrderItem[];
};

const STORAGE_KEY = "raizes-pedido-ativo";

type LegacyOrderStatus = Partial<OrderStatus> & {
  numeroPedido?: string;
  transacao?: string;
  formaPagamento?: string;
  totalPago?: number;
  unidadeRetirada?: string;
  previsaoPreparo?: string;
  dataPedido?: string;
  itens?: OrderItem[];
};

const migrateOrder = (raw: LegacyOrderStatus): OrderStatus => ({
  orderNumber: raw.orderNumber ?? raw.numeroPedido ?? "",
  transaction: raw.transaction ?? raw.transacao ?? "",
  paymentMethod: raw.paymentMethod ?? raw.formaPagamento ?? "",
  subtotal: raw.subtotal ?? 0,
  totalPaid: raw.totalPaid ?? raw.totalPago ?? 0,
  pickupUnit: raw.pickupUnit ?? raw.unidadeRetirada ?? "",
  prepTimeEstimate: raw.prepTimeEstimate ?? raw.previsaoPreparo ?? "",
  orderDate: raw.orderDate ?? raw.dataPedido ?? "",
  items: raw.items ?? raw.itens ?? [],
});

export const saveActiveOrder = (order: OrderStatus) => {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(order));
};

export const getActiveOrder = (): OrderStatus | null => {
  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  try {
    return migrateOrder(JSON.parse(raw) as LegacyOrderStatus);
  } catch {
    return null;
  }
};

export const clearActiveOrder = () => {
  sessionStorage.removeItem(STORAGE_KEY);
};
