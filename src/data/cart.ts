export type CartItem = {
  id: string;
  image: string;
  title: string;
  category: string;
  unitPrice: number;
  quantity: number;
};

const STORAGE_KEY = "raizes-carrinho";

export const saveCart = (items: CartItem[]) => {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

export const getCart = (): CartItem[] | null => {
  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as CartItem[];
  } catch {
    return null;
  }
};

export const clearCart = () => {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify([]));
};

export const parsePrice = (price: string): number => {
  const normalized = price.replace(/[^\d,]/g, "").replace(",", ".");
  return Number(normalized) || 0;
};

export const addToCart = (
  item: Omit<CartItem, "quantity"> & { quantity?: number },
): CartItem[] => {
  const current = getCart() ?? [];
  const quantity = item.quantity ?? 1;
  const existing = current.find((i) => i.id === item.id);

  const updated = existing
    ? current.map((i) =>
        i.id === item.id
          ? { ...i, quantity: i.quantity + quantity }
          : i,
      )
    : [...current, { ...item, quantity }];

  saveCart(updated);
  return updated;
};
