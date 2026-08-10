import { limparSaldoCoins } from "./fidelidade";

export type Usuario = {
  nome: string;
  email: string;
  senha: string;
  dataNascimento: string;
  lgpdConsentDate: string;
  memberSince: string;
};

const USUARIOS_KEY = "raizes-usuarios";
const SESSAO_KEY = "raizes-sessao";

const formatarData = (data: Date) =>
  data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

const obterUsuarios = (): Usuario[] => {
  const raw = localStorage.getItem(USUARIOS_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as Usuario[];
  } catch {
    return [];
  }
};

const salvarUsuarios = (usuarios: Usuario[]) => {
  localStorage.setItem(USUARIOS_KEY, JSON.stringify(usuarios));
};

export const cadastrarUsuario = (
  dados: Omit<Usuario, "lgpdConsentDate" | "memberSince">,
): { ok: true } | { ok: false; erro: string } => {
  const usuarios = obterUsuarios();
  const emailNormalizado = dados.email.trim().toLowerCase();

  if (usuarios.some((u) => u.email.toLowerCase() === emailNormalizado)) {
    return { ok: false, erro: "Este e-mail já está cadastrado." };
  }

  const agora = new Date();
  const novo: Usuario = {
    ...dados,
    email: emailNormalizado,
    lgpdConsentDate: formatarData(agora),
    memberSince: formatarData(agora),
  };

  salvarUsuarios([...usuarios, novo]);
  localStorage.setItem(SESSAO_KEY, emailNormalizado);
  return { ok: true };
};

export const fazerLogin = (
  email: string,
  senha: string,
): { ok: true; usuario: Usuario } | { ok: false; erro: string } => {
  const emailNormalizado = email.trim().toLowerCase();
  const usuario = obterUsuarios().find(
    (u) => u.email.toLowerCase() === emailNormalizado && u.senha === senha,
  );

  if (!usuario) {
    return { ok: false, erro: "E-mail ou senha incorretos." };
  }

  localStorage.setItem(SESSAO_KEY, emailNormalizado);
  return { ok: true, usuario };
};

export const obterUsuarioLogado = (): Usuario | null => {
  const email = localStorage.getItem(SESSAO_KEY);
  if (!email) return null;

  return (
    obterUsuarios().find((u) => u.email.toLowerCase() === email) ?? null
  );
};

export const estaLogado = () => obterUsuarioLogado() !== null;

export const sair = () => {
  localStorage.removeItem(SESSAO_KEY);
};

export const excluirUsuario = (email: string) => {
  const emailNormalizado = email.trim().toLowerCase();
  const usuarios = obterUsuarios().filter(
    (u) => u.email.toLowerCase() !== emailNormalizado,
  );
  salvarUsuarios(usuarios);
  limparSaldoCoins(emailNormalizado);
  sair();
};

export type AtualizarUsuarioDados = {
  emailAtual: string;
  nome: string;
  email: string;
  dataNascimento: string;
  senha?: string;
};

export const atualizarUsuario = (
  dados: AtualizarUsuarioDados,
): { ok: true; usuario: Usuario } | { ok: false; erro: string } => {
  const usuarios = obterUsuarios();
  const emailAtualNormalizado = dados.emailAtual.trim().toLowerCase();
  const novoEmailNormalizado = dados.email.trim().toLowerCase();

  const index = usuarios.findIndex(
    (u) => u.email.toLowerCase() === emailAtualNormalizado,
  );

  if (index === -1) {
    return { ok: false, erro: "Usuário não encontrado." };
  }

  if (
    novoEmailNormalizado !== emailAtualNormalizado &&
    usuarios.some((u) => u.email.toLowerCase() === novoEmailNormalizado)
  ) {
    return { ok: false, erro: "Este e-mail já está cadastrado." };
  }

  const usuarioAtual = usuarios[index];
  const atualizado: Usuario = {
    ...usuarioAtual,
    nome: dados.nome.trim(),
    email: novoEmailNormalizado,
    dataNascimento: dados.dataNascimento,
    ...(dados.senha ? { senha: dados.senha } : {}),
  };

  usuarios[index] = atualizado;
  salvarUsuarios(usuarios);
  localStorage.setItem(SESSAO_KEY, novoEmailNormalizado);

  return { ok: true, usuario: atualizado };
};
