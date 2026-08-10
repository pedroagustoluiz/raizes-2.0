import { clearCoinsBalance } from "./loyalty";

export type User = {
  name: string;
  email: string;
  password: string;
  birthDate: string;
  lgpdConsentDate: string;
  memberSince: string;
};

const USERS_KEY = "raizes-usuarios";
const SESSION_KEY = "raizes-sessao";

type LegacyUser = Partial<User> & {
  nome?: string;
  senha?: string;
  dataNascimento?: string;
  email: string;
  lgpdConsentDate: string;
  memberSince: string;
};

const formatDate = (date: Date) =>
  date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

const migrateUser = (raw: LegacyUser): User => ({
  name: raw.name ?? raw.nome ?? "",
  email: raw.email,
  password: raw.password ?? raw.senha ?? "",
  birthDate: raw.birthDate ?? raw.dataNascimento ?? "",
  lgpdConsentDate: raw.lgpdConsentDate,
  memberSince: raw.memberSince,
});

const getUsers = (): User[] => {
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as LegacyUser[];
    return parsed.map(migrateUser);
  } catch {
    return [];
  }
};

const saveUsers = (users: User[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const registerUser = (
  data: Omit<User, "lgpdConsentDate" | "memberSince">,
): { ok: true } | { ok: false; error: string } => {
  const users = getUsers();
  const normalizedEmail = data.email.trim().toLowerCase();

  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    return { ok: false, error: "Este e-mail já está cadastrado." };
  }

  const now = new Date();
  const newUser: User = {
    ...data,
    email: normalizedEmail,
    lgpdConsentDate: formatDate(now),
    memberSince: formatDate(now),
  };

  saveUsers([...users, newUser]);
  localStorage.setItem(SESSION_KEY, normalizedEmail);
  return { ok: true };
};

export const loginUser = (
  email: string,
  password: string,
): { ok: true; user: User } | { ok: false; error: string } => {
  const normalizedEmail = email.trim().toLowerCase();
  const user = getUsers().find(
    (u) => u.email.toLowerCase() === normalizedEmail && u.password === password,
  );

  if (!user) {
    return { ok: false, error: "E-mail ou senha incorretos." };
  }

  localStorage.setItem(SESSION_KEY, normalizedEmail);
  return { ok: true, user };
};

export const getLoggedInUser = (): User | null => {
  const email = localStorage.getItem(SESSION_KEY);
  if (!email) return null;

  return getUsers().find((u) => u.email.toLowerCase() === email) ?? null;
};

export const isLoggedIn = () => getLoggedInUser() !== null;

export const logout = () => {
  localStorage.removeItem(SESSION_KEY);
};

export const deleteUser = (email: string) => {
  const normalizedEmail = email.trim().toLowerCase();
  const users = getUsers().filter(
    (u) => u.email.toLowerCase() !== normalizedEmail,
  );
  saveUsers(users);
  clearCoinsBalance(normalizedEmail);
  logout();
};

export type UpdateUserData = {
  currentEmail: string;
  name: string;
  email: string;
  birthDate: string;
  password?: string;
};

export const updateUser = (
  data: UpdateUserData,
): { ok: true; user: User } | { ok: false; error: string } => {
  const users = getUsers();
  const currentEmailNormalized = data.currentEmail.trim().toLowerCase();
  const newEmailNormalized = data.email.trim().toLowerCase();

  const index = users.findIndex(
    (u) => u.email.toLowerCase() === currentEmailNormalized,
  );

  if (index === -1) {
    return { ok: false, error: "Usuário não encontrado." };
  }

  if (
    newEmailNormalized !== currentEmailNormalized &&
    users.some((u) => u.email.toLowerCase() === newEmailNormalized)
  ) {
    return { ok: false, error: "Este e-mail já está cadastrado." };
  }

  const currentUser = users[index];
  const updated: User = {
    ...currentUser,
    name: data.name.trim(),
    email: newEmailNormalized,
    birthDate: data.birthDate,
    ...(data.password ? { password: data.password } : {}),
  };

  users[index] = updated;
  saveUsers(users);
  localStorage.setItem(SESSION_KEY, newEmailNormalized);

  return { ok: true, user: updated };
};
