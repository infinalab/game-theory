import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'zh';
/** Every piece of copy is a pair; components never hold display text of their own. */
export interface L {
  en: string;
  zh: string;
}
export type Vars = Record<string, string | number>;

const KEY = 'ym.lang';
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} });

function initial(): Lang {
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'en' || v === 'zh') return v;
  } catch {
    /* storage unavailable */
  }
  return 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState<Lang>(initial);
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = lang === 'zh' ? '轮到你了｜玩懂博弈论' : 'Your Move — Game Theory, Played';
  }, [lang]);
  const setLang = useCallback((l: Lang) => {
    set(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* ignore */
    }
  }, []);
  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);

export function fill(s: string, vars?: Vars): string {
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

export function useT() {
  const { lang } = useLang();
  return useCallback((s: L, vars?: Vars) => fill(s[lang], vars), [lang]);
}

/** Number formatting shared by every view: at most two decimals, a real minus sign. */
export function num(x: number, digits = 2): string {
  if (!Number.isFinite(x)) return '–';
  const r = Math.round(x * 10 ** digits) / 10 ** digits;
  const s = (Object.is(r, -0) ? 0 : r).toString();
  return s.replace('-', '−');
}
