export type CarrinhoItem = {
  id: string;
  image: string;
  title: string;
  category: string;
  unitPrice: number;
  quantity: number;
};

const STORAGE_KEY = "raizes-carrinho";

export const salvarCarrinho = (itens: CarrinhoItem[]) => {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(itens));
};

export const obterCarrinho = (): CarrinhoItem[] | null => {
  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as CarrinhoItem[];
  } catch {
    return null;
  }
};

export const limparCarrinho = () => {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify([]));
};

export const parsePreco = (price: string): number => {
  const normalized = price.replace(/[^\d,]/g, "").replace(",", ".");
  return Number(normalized) || 0;
};

export const adicionarAoCarrinho = (
  item: Omit<CarrinhoItem, "quantity"> & { quantity?: number },
): CarrinhoItem[] => {
  const atual = obterCarrinho() ?? [];
  const quantidade = item.quantity ?? 1;
  const existente = atual.find((i) => i.id === item.id);

  const novo = existente
    ? atual.map((i) =>
        i.id === item.id
          ? { ...i, quantity: i.quantity + quantidade }
          : i,
      )
    : [...atual, { ...item, quantity: quantidade }];

  salvarCarrinho(novo);
  return novo;
};
