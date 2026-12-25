export interface User {
  name: string;
  email: string;
  role: string;
}

const AUTH_STORAGE_KEY = 'app-auth';

export const DEMO_EMAIL = 'demo@meuapp.com';
export const DEMO_PASSWORD = '123456';

export const DEMO_USER: User = {
  name: 'Ana Martins',
  email: DEMO_EMAIL,
  role: 'Administradora',
};

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function getStoredUser(): User | null {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<User>;
    if (!parsed.name || !parsed.email) return null;
    return {
      name: parsed.name,
      email: parsed.email,
      role: parsed.role ?? 'Usuário',
    };
  } catch {
    return null;
  }
}

/** Login demonstrativo: aceita qualquer e-mail válido + senha com 4+ caracteres. */
export function loginDemo(email: string): User {
  const normalizedEmail = email.trim().toLowerCase();
  const user: User =
    normalizedEmail === DEMO_EMAIL
      ? DEMO_USER
      : { name: 'Usuário Demo', email: normalizedEmail, role: 'Visitante' };

  try {
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // Sem persistência local: a sessão continua apenas em memória.
  }

  return user;
}

export function logoutDemo(): void {
  try {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // ignora
  }
}
