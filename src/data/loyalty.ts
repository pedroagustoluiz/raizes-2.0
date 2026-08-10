const STORAGE_KEY = "raizes-coins-saldos";

export const CASHBACK_PER_ORDER = 1;
export const balanceValidUntil = "31 de dezembro de 2026";

type BalancesByUser = Record<string, number>;

const normalizeEmail = (email: string) => email.trim().toLowerCase();

const getBalances = (): BalancesByUser => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return {};

  try {
    return JSON.parse(raw) as BalancesByUser;
  } catch {
    return {};
  }
};

const saveBalances = (balances: BalancesByUser) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(balances));
};

export const getCoinsBalance = (email: string): number => {
  if (!email.trim()) return 0;
  const balances = getBalances();
  return balances[normalizeEmail(email)] ?? 0;
};

export const creditCoins = (email: string, amount: number) => {
  if (!email.trim() || amount <= 0) return;

  const key = normalizeEmail(email);
  const balances = getBalances();
  balances[key] = (balances[key] ?? 0) + amount;
  saveBalances(balances);
};

export const debitCoins = (email: string, amount: number) => {
  if (!email.trim() || amount <= 0) return;

  const key = normalizeEmail(email);
  const balances = getBalances();
  balances[key] = Math.max(0, (balances[key] ?? 0) - amount);
  saveBalances(balances);
};

export const clearCoinsBalance = (email: string) => {
  if (!email.trim()) return;

  const key = normalizeEmail(email);
  const balances = getBalances();
  delete balances[key];
  saveBalances(balances);
};
