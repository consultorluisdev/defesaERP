import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { APP_NAME, APP_TAGLINE } from '@/config/app';
import { DEMO_EMAIL, DEMO_PASSWORD, isValidEmail, loginDemo, type User } from '@/store/auth';
import { Brand } from '@/components/Brand';
import { ThemeSelector } from '@/components/ThemeSelector';
import { cn } from '@/lib/cn';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const FEATURES = [
  'Design system compartilhado entre mobile e web',
  'Tema claro, escuro e sistema com persistência',
  'Cliente HTTP com token seguro pronto para a API',
];

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  function fillDemo() {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setError(null);
    setNotice(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    if (!isValidEmail(email)) {
      setError('Informe um e-mail válido para continuar.');
      return;
    }
    if (password.length < 4) {
      setError('A senha precisa ter pelo menos 4 caracteres.');
      return;
    }

    setError(null);
    setNotice(null);
    setLoading(true);

    // DEMO: simula autenticação. Na integração real:
    // const res = await api.post<{ token: string; user: User }>('/auth/login', { email, password }, { auth: false });
    // tokenStorage.set(res.token); onLogin(res.user);
    window.setTimeout(() => {
      setLoading(false);
      onLogin(loginDemo(email));
    }, 550);
  }

  return (
    <div className="min-h-screen bg-canvas text-ink lg:grid lg:grid-cols-[1.05fr_1fr]">
      {/* Painel de marca */}
      <aside className="relative hidden overflow-hidden bg-[#07172D] px-12 py-10 text-white lg:flex lg:flex-col xl:px-16">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
        <div className="pointer-events-none absolute -left-28 top-1/4 size-[26rem] rounded-full bg-brand/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 size-[24rem] rounded-full bg-info/20 blur-3xl" />

        <div className="relative flex items-center justify-between">
          <Brand tone="light" size="md" />
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white/65">
            Template · v1.0
          </span>
        </div>

        <div className="relative my-auto max-w-xl py-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-orange-200">
            <Sparkles size={14} />
            Expo + React 19 + Vite + Tailwind 4
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight xl:text-6xl">
            Um código,
            <br />
            <span className="bg-gradient-to-r from-[#FFB05C] to-brand bg-clip-text text-transparent">
              todas as plataformas.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300">
            Base pronta para o seu próximo app: mobile com Expo, web com Vite e um design
            system compartilhado de verdade.
          </p>

          <ul className="mt-8 space-y-3.5 text-sm text-slate-200">
            {FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand/20 text-orange-300">
                  <Check size={14} strokeWidth={3} />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative space-y-5">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-[#FF5F57]" />
              <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="size-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-2 text-[11px] font-medium text-white/45">terminal</span>
            </div>
            <pre className="mt-3 overflow-x-auto text-xs leading-6 text-slate-300">
              <code>
                <span className="text-orange-300">$</span> npm install{'\n'}
                <span className="text-orange-300">$</span> npm run dev:web{'    '}
                <span className="text-white/35"># React + Vite</span>
                {'\n'}
                <span className="text-orange-300">$</span> npm run dev:mobile{' '}
                <span className="text-white/35"># Expo</span>
              </code>
            </pre>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-bold uppercase tracking-widest text-white/40">
            <span>Expo SDK 58</span>
            <span>React Native 0.88</span>
            <span>TypeScript 6</span>
            <span>Tailwind 4</span>
          </div>
        </div>
      </aside>

      {/* Formulário */}
      <main className="relative flex min-h-screen flex-col px-5 py-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between lg:justify-end">
          <Brand size="sm" className="lg:hidden" />
          <ThemeSelector />
        </div>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md animate-fade-up">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/12 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">
              <Zap size={13} />
              Acesso demo
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Entrar no painel
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Use as credenciais de demonstração ou qualquer e-mail válido para explorar o
              template.
            </p>
            <p className="mt-1 text-xs font-medium text-ink-muted">{APP_TAGLINE}</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-bold text-ink">
                  E-mail
                </label>
                <div className="relative">
                  <Mail
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
                  />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="voce@empresa.com"
                    className="h-12 w-full rounded-xl border border-line bg-surface pl-11 pr-4 text-sm text-ink outline-none transition placeholder:text-ink-muted focus:border-brand focus:ring-4 focus:ring-brand/15"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label htmlFor="password" className="block text-sm font-bold text-ink">
                    Senha
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setNotice(
                        'Recuperação de senha é uma ação de demonstração — conecte ao endpoint da sua API.',
                      );
                    }}
                    className="text-xs font-bold text-brand transition hover:text-brand-dark"
                  >
                    Esqueci minha senha
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
                  />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Sua senha"
                    className="h-12 w-full rounded-xl border border-line bg-surface pl-11 pr-12 text-sm text-ink outline-none transition placeholder:text-ink-muted focus:border-brand focus:ring-4 focus:ring-brand/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-ink-muted transition hover:bg-muted hover:text-ink"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="size-4 rounded border-line accent-[var(--app-primary)]"
                  />
                  Lembrar-me
                </label>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                  <ShieldCheck size={14} className="text-success" />
                  Conexão segura
                </span>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-danger/20 bg-danger/10 px-3.5 py-2.5 text-sm font-medium text-danger"
                >
                  {error}
                </p>
              )}

              {notice && (
                <p
                  role="status"
                  className="rounded-xl border border-info/20 bg-info/10 px-3.5 py-2.5 text-sm font-medium text-ink"
                >
                  {notice}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className={cn(
                  'flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-white shadow-[0_12px_24px_-12px_var(--app-primary)] transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/25',
                  loading && 'cursor-wait opacity-80',
                )}
              >
                {loading ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Entrando...
                  </>
                ) : (
                  <>
                    Entrar
                    <ArrowRight size={17} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 rounded-2xl border border-dashed border-line bg-muted/60 p-4">
              <div className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand/12 text-brand">
                  <Sparkles size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-ink">Credenciais de demonstração</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    E-mail{' '}
                    <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px] text-ink">
                      {DEMO_EMAIL}
                    </code>{' '}
                    · Senha{' '}
                    <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px] text-ink">
                      {DEMO_PASSWORD}
                    </code>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={fillDemo}
                  className="shrink-0 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-bold text-ink transition hover:border-brand hover:text-brand"
                >
                  Usar
                </button>
              </div>
            </div>

            <p className="mt-8 text-center text-xs text-ink-muted">
              © 2026 {APP_NAME} · Feito com o template RN + Web
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
