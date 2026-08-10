const STORAGE_KEY = "raizes-coins-saldos";

export const CASHBACK_POR_COMPRA = 1;
export const validadeSaldo = "31 de dezembro de 2026";

type SaldosPorUsuario = Record<string, number>;

const normalizarEmail = (email: string) => email.trim().toLowerCase();

const obterSaldos = (): SaldosPorUsuario => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return {};

  try {
    return JSON.parse(raw) as SaldosPorUsuario;
  } catch {
    return {};
  }
};

const salvarSaldos = (saldos: SaldosPorUsuario) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saldos));
};

export const obterSaldoCoins = (email: string): number => {
  if (!email.trim()) return 0;
  const saldos = obterSaldos();
  return saldos[normalizarEmail(email)] ?? 0;
};

export const creditarCoins = (email: string, valor: number) => {
  if (!email.trim() || valor <= 0) return;

  const chave = normalizarEmail(email);
  const saldos = obterSaldos();
  saldos[chave] = (saldos[chave] ?? 0) + valor;
  salvarSaldos(saldos);
};

export const debitarCoins = (email: string, valor: number) => {
  if (!email.trim() || valor <= 0) return;

  const chave = normalizarEmail(email);
  const saldos = obterSaldos();
  saldos[chave] = Math.max(0, (saldos[chave] ?? 0) - valor);
  salvarSaldos(saldos);
};

export const limparSaldoCoins = (email: string) => {
  if (!email.trim()) return;

  const chave = normalizarEmail(email);
  const saldos = obterSaldos();
  delete saldos[chave];
  salvarSaldos(saldos);
};
