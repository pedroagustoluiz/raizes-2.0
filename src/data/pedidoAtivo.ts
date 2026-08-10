export type PedidoItem = {
  title: string;
  unitPrice: number;
  quantity: number;
  image?: string;
};

export type PedidoStatus = {
  numeroPedido: string;
  transacao: string;
  formaPagamento: string;
  subtotal: number;
  totalPago: number;
  unidadeRetirada: string;
  previsaoPreparo: string;
  dataPedido: string;
  itens: PedidoItem[];
};

const STORAGE_KEY = "raizes-pedido-ativo";

export const salvarPedidoAtivo = (pedido: PedidoStatus) => {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(pedido));
};

export const obterPedidoAtivo = (): PedidoStatus | null => {
  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as PedidoStatus;
  } catch {
    return null;
  }
};

export const limparPedidoAtivo = () => {
  sessionStorage.removeItem(STORAGE_KEY);
};
