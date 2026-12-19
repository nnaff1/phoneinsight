'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  Check,
  ExternalLink,
  Eye,
  EyeOff,
  Layers,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { Phone, SpecCategory } from '../../types/phone';
import { formatPrice } from '../../lib/specs';
import {
  PHONE_BRANDS,
  PHONE_CONDITIONS,
  PHONE_STATUS_TAGS,
  slugifyPhoneId,
} from '../../lib/phone-validation';

type Status = 'loading' | 'login' | 'ready';

const INPUT_CLASS =
  'w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-[13px] text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/10 disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-500';
const INPUT_ERROR_CLASS =
  'w-full rounded-lg border border-red-300 bg-red-50/40 px-3 py-2 text-[13px] text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-red-700 focus:outline-none focus:ring-2 focus:ring-red-700/10 disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-500';
const LABEL_CLASS = 'block font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500';
const SECTION_CLASS = 'border-t border-neutral-100 p-5 sm:p-6 space-y-4';

function clonePhone(phone: Phone): Phone {
  return JSON.parse(JSON.stringify(phone)) as Phone;
}

function emptyPhone(): Phone {
  return {
    id: '',
    name: '',
    brand: 'Samsung',
    tagline: '',
    releaseDate: '',
    releaseYear: new Date().getFullYear(),
    price: 0,
    statusTag: 'FLAGSHIP',
    condition: 'Pristine (New)',
    chipset: '',
    chipsetArch: '',
    chipsetDescription: '',
    displaySummary: '',
    displayType: '',
    displaySize: '',
    displayResolution: '',
    displayRefresh: '',
    displayBrightness: '',
    cameraSummary: '',
    cameraMainSensor: '',
    cameraMegapixels: 0,
    cameraOpticalZoom: '',
    batteryCapacity: 0,
    batterySummary: '',
    chargingSpeed: '',
    chargingSpeedShort: '',
    dimensions: '',
    dimensionDepthMm: 0,
    weightGrams: 0,
    materials: '',
    baseRam: '',
    ramGbs: 0,
    baseStorage: '',
    software: '',
    osUpdates: '',
    specialFeature: '',
    finishes: [{ name: '', hex: '#1a1a1a' }],
    technicalData: [{ title: '', items: [{ label: '', value: '' }] }],
  };
}

function Field({
  label,
  error,
  hint,
  className,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={className}>
      <span className={LABEL_CLASS}>{label}</span>
      <span className="mt-1.5 block">{children}</span>
      {hint && !error && <span className="mt-1 block text-[11px] text-neutral-400">{hint}</span>}
      {error && <span className="mt-1 block text-[11px] text-red-700">{error}</span>}
    </label>
  );
}

function inputClass(error?: string): string {
  return error ? INPUT_ERROR_CLASS : INPUT_CLASS;
}

function SectionTitle({ title, description }: { title: string; description?: string }) {
  return (
    <div>
      <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-700">
        {title}
      </h3>
      {description && <p className="mt-1 text-xs text-neutral-500">{description}</p>}
    </div>
  );
}

const FORM_SECTIONS = [
  { id: 'section-identity', label: 'Identity' },
  { id: 'section-performance', label: 'Performance' },
  { id: 'section-display', label: 'Display' },
  { id: 'section-camera', label: 'Camera' },
  { id: 'section-battery', label: 'Battery & build' },
  { id: 'section-finishes', label: 'Finishes' },
  { id: 'section-technical', label: 'Technical data' },
] as const;

function AdminBrand() {
  return (
    <Link href="/admin" className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 rounded-lg">
      <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-neutral-950 text-[13px] font-semibold tracking-tight text-white">
        T<span className="text-emerald-400">.</span>
      </span>
      <span className="text-[15px] font-semibold tracking-[-0.02em] text-neutral-950">TechDB</span>
    </Link>
  );
}

function StatCell({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="px-5 py-4">
      <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-400">{label}</div>
      <div className="mt-1 flex items-baseline gap-1.5">
        <span className="text-[22px] font-semibold tabular-nums tracking-[-0.03em] text-neutral-950">
          {value}
        </span>
        {hint && <span className="text-[11px] text-neutral-400">{hint}</span>}
      </div>
    </div>
  );
}

export function AdminPanel() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>('loading');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [phones, setPhones] = useState<Phone[]>([]);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState<Phone | null>(null);
  const [originalId, setOriginalId] = useState<string | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [autoId, setAutoId] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);
  const lastSelectedIdRef = useRef<string | null>(null);

  const loadPhones = useCallback(async () => {
    const response = await fetch('/api/admin/phones', { cache: 'no-store' });
    if (response.status === 401) {
      setStatus('login');
      return;
    }
    if (!response.ok) {
      setStatus('login');
      setLoginError('Could not load the catalog. Check the server logs.');
      return;
    }
    const data = (await response.json()) as { phones: Phone[] };
    setPhones(data.phones);
    setStatus('ready');
    if (data.phones.length > 0) {
      lastSelectedIdRef.current = lastSelectedIdRef.current ?? data.phones[0].id;
      setDraft((current) => current ?? clonePhone(data.phones[0]));
      setOriginalId((current) => current ?? data.phones[0].id);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadPhones();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadPhones]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const filteredPhones = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return phones;
    return phones.filter((phone) =>
      `${phone.name} ${phone.brand} ${phone.id}`.toLowerCase().includes(needle)
    );
  }, [phones, query]);

  const clearErrors = (...keys: string[]) => {
    setErrors((current) => {
      if (!keys.some((key) => key in current)) return current;
      const next = { ...current };
      for (const key of keys) delete next[key];
      return next;
    });
  };

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setLoginError('');
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setLoginError(data.error ?? 'Sign in failed.');
        return;
      }
      setPassword('');
      await loadPhones();
    } catch {
      setLoginError('Network error. Is the server running?');
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' }).catch(() => undefined);
    setStatus('login');
    setPhones([]);
    setDraft(null);
    setOriginalId(null);
    setIsNew(false);
    setErrors({});
    setFormError('');
    setNotice('');
  };

  const selectPhone = (phone: Phone) => {
    lastSelectedIdRef.current = phone.id;
    setDraft(clonePhone(phone));
    setOriginalId(phone.id);
    setIsNew(false);
    setAutoId(false);
    setErrors({});
    setFormError('');
    setNotice('');
  };

  const handleNewDevice = () => {
    setDraft(emptyPhone());
    setOriginalId(null);
    setIsNew(true);
    setAutoId(true);
    setErrors({});
    setFormError('');
    setNotice('');
    window.requestAnimationFrame(() => {
      editorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleReset = () => {
    if (isNew) {
      const first = phones.find((phone) => phone.id === lastSelectedIdRef.current) ?? phones[0];
      if (first) selectPhone(first);
      else {
        setDraft(null);
        setOriginalId(null);
      }
      setIsNew(false);
      return;
    }
    const current = phones.find((phone) => phone.id === originalId);
    if (current) selectPhone(current);
  };

  const updateField = <K extends keyof Phone>(key: K, value: Phone[K]) => {
    setDraft((current) => (current ? { ...current, [key]: value } : current));
    clearErrors(key as string);
  };

  const updateIdentity = (key: 'name' | 'brand', value: string) => {
    setDraft((current) => {
      if (!current) return current;
      const next = { ...current, [key]: value };
      if (isNew && autoId) {
        next.id = slugifyPhoneId(`${next.brand} ${next.name}`);
      }
      return next;
    });
    clearErrors(key, 'id');
  };

  const updateFinish = (index: number, field: 'name' | 'hex', value: string) => {
    setDraft((current) => {
      if (!current) return current;
      const finishes = current.finishes.map((finish, i) =>
        i === index ? { ...finish, [field]: value } : finish
      );
      return { ...current, finishes };
    });
    clearErrors('finishes');
  };

  const addFinish = () => {
    setDraft((current) =>
      current ? { ...current, finishes: [...current.finishes, { name: '', hex: '#1a1a1a' }] } : current
    );
  };

  const removeFinish = (index: number) => {
    setDraft((current) => {
      if (!current || current.finishes.length <= 1) return current;
      return { ...current, finishes: current.finishes.filter((_, i) => i !== index) };
    });
  };

  const updateTechnicalData = (
    updater: (categories: SpecCategory[]) => SpecCategory[]
  ) => {
    setDraft((current) =>
      current ? { ...current, technicalData: updater(current.technicalData) } : current
    );
    clearErrors('technicalData');
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft) return;

    setBusy(true);
    setErrors({});
    setFormError('');
    setNotice('');
    const creating = isNew;
    const url = creating
      ? '/api/admin/phones'
      : `/api/admin/phones/${encodeURIComponent(originalId ?? draft.id)}`;

    try {
      const response = await fetch(url, {
        method: creating ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        errors?: Record<string, string>;
        phone?: Phone;
        phones?: Phone[];
      };

      if (response.status === 401) {
        setStatus('login');
        setLoginError('Session expired. Please sign in again.');
        return;
      }
      if (!response.ok || !data.phone) {
        setErrors(data.errors ?? {});
        setFormError(data.error ?? 'Could not save the device.');
        return;
      }

      const saved = data.phone;
      setPhones(data.phones ?? (creating ? [...phones, saved] : phones.map((p) => (p.id === saved.id ? saved : p))));
      setDraft(clonePhone(saved));
      setOriginalId(saved.id);
      setIsNew(false);
      setAutoId(false);
      setNotice(creating ? `${saved.name} added to the catalog.` : 'Changes saved.');
      router.refresh();
    } catch {
      setFormError('Network error. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (phone: Phone) => {
    if (!window.confirm(`Delete ${phone.name}? This removes it from data/phones.json.`)) return;
    setBusy(true);
    setFormError('');
    try {
      const response = await fetch(`/api/admin/phones/${encodeURIComponent(phone.id)}`, {
        method: 'DELETE',
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string; phones?: Phone[] };
      if (!response.ok || !data.phones) {
        setFormError(data.error ?? 'Could not delete the device.');
        return;
      }
      setPhones(data.phones);
      setNotice(`${phone.name} deleted.`);
      if (draft?.id === phone.id && !isNew) {
        const next = data.phones[0];
        if (next) selectPhone(next);
        else {
          setDraft(null);
          setOriginalId(null);
        }
      }
      router.refresh();
    } catch {
      setFormError('Network error. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f6f5f2] px-4">
        <div className="flex flex-col items-center gap-3 text-neutral-500">
          <RefreshCw className="h-5 w-5 animate-spin text-neutral-400" aria-hidden="true" />
          <p className="font-mono text-[10px] uppercase tracking-[0.16em]">
            Checking admin session…
          </p>
        </div>
      </div>
    );
  }

  if (status === 'login') {
    return (
      <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#f6f5f2]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(20,19,16,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,19,16,0.055) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent 100%)',
          }}
        />

        <header className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <AdminBrand />
            <span className="rounded-md border border-neutral-200 bg-white px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-500">
              Admin
            </span>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px] font-medium text-neutral-500 transition-colors hover:bg-white hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
          >
            Back to site
          </Link>
        </header>

        <div className="relative z-10 flex flex-1 items-center justify-center px-4 pb-20 pt-4">
          <div className="w-full max-w-[420px]">
            <div className="overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-[0_30px_70px_-36px_rgba(20,19,16,0.45)]">
              <div className="border-b border-neutral-100 px-6 pb-6 pt-7 sm:px-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-950 text-emerald-400 shadow-[0_10px_24px_-12px_rgba(20,19,16,0.7)]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                  TechDB · Internal
                </div>
                <h1 className="mt-1 text-[26px] font-semibold leading-tight tracking-[-0.03em] text-neutral-950">
                  Admin sign in
                </h1>
                <p className="mt-2 text-[13px] leading-6 text-neutral-500">
                  Private console for adding, editing, and retiring devices in the catalog.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4 px-6 py-6 sm:px-8">
                <Field label="Admin password" error={loginError}>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(event) => {
                        setPassword(event.target.value);
                        setLoginError('');
                      }}
                      autoFocus
                      autoComplete="current-password"
                      placeholder="Enter your admin password"
                      aria-invalid={Boolean(loginError)}
                      className={`${inputClass(loginError)} py-2.5 pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((visible) => !visible)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-neutral-400 transition-colors hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </Field>

                <button
                  type="submit"
                  disabled={busy || password.length === 0}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-950 px-4 py-2.5 text-[13px] font-medium text-white shadow-[0_10px_24px_-14px_rgba(20,19,16,0.8)] transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                >
                  {busy ? 'Signing in…' : 'Sign in'}
                </button>

                <p className="pt-1 text-center text-[11px] text-neutral-400">
                  Uses <code className="font-mono text-neutral-500">ADMIN_PASSWORD</code> from{' '}
                  <code className="font-mono text-neutral-500">.env.local</code>.
                </p>
              </form>
            </div>

            <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-neutral-400">
              Restricted workspace · TechDB Admin
            </p>
          </div>
        </div>
      </div>
    );
  }

  const errorMessages = Array.from(new Set([formError, ...Object.values(errors)].filter(Boolean)));
  const brandCount = new Set(phones.map((phone) => phone.brand)).size;
  const avgPrice =
    phones.length > 0
      ? Math.round(phones.reduce((sum, phone) => sum + phone.price, 0) / phones.length)
      : 0;
  const newestYear = phones.reduce((latest, phone) => Math.max(latest, phone.releaseYear), 0);

  return (
    <div className="min-h-screen bg-[#f6f5f2] pb-20">
      <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/85 backdrop-blur-md supports-[backdrop-filter]:bg-white/75">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <AdminBrand />
            <span className="hidden h-5 w-px bg-neutral-200 sm:block" aria-hidden="true" />
            <span className="hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Catalog console
            </span>
            <span className="ml-1 inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-emerald-800">
              <ShieldCheck className="h-2.5 w-2.5" aria-hidden="true" />
              Admin
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[12px] font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">View site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-[12px] font-medium text-neutral-700 shadow-[0_1px_2px_rgba(20,19,16,0.04)] transition-colors hover:border-neutral-400 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1440px] px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
              TechDB · Administration
            </div>
            <h1 className="mt-1.5 text-[28px] font-semibold leading-tight tracking-[-0.03em] text-neutral-950">
              Catalog manager
            </h1>
            <p className="mt-1.5 max-w-xl text-[13px] leading-6 text-neutral-500">
              Manage every device in the catalog. Changes are written to{' '}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-neutral-600 ring-1 ring-neutral-200">
                data/phones.json
              </code>{' '}
              and reflected on the next render.
            </p>
          </div>

          <div className="grid grid-cols-2 divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(20,19,16,0.04)] sm:grid-cols-4 sm:divide-x">
            <StatCell label="Devices" value={String(phones.length)} />
            <StatCell label="Brands" value={String(brandCount)} />
            <StatCell label="Avg price" value={formatPrice(avgPrice)} />
            <StatCell label="Newest" value={newestYear ? String(newestYear) : '—'} />
          </div>
        </div>

        {notice && (
          <div
            role="status"
            className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13px] text-emerald-900"
          >
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            {notice}
          </div>
        )}

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
          {/* Catalog sidebar */}
          <aside className="self-start overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(20,19,16,0.04)] lg:sticky lg:top-24">
          <div className="border-b border-neutral-100 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                Devices
              </span>
              <span className="rounded-full bg-neutral-100 px-2 py-0.5 font-mono text-[10px] tabular-nums text-neutral-500">
                {filteredPhones.length === phones.length
                  ? phones.length
                  : `${filteredPhones.length}/${phones.length}`}
              </span>
            </div>

            <button
              type="button"
              onClick={handleNewDevice}
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-neutral-950 px-3 py-2.5 text-[12px] font-medium text-white shadow-[0_8px_18px_-12px_rgba(20,19,16,0.8)] transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              New device
            </button>

            <div className="relative mt-3">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Filter devices…"
                aria-label="Filter devices"
                className="w-full rounded-lg border border-neutral-200 bg-neutral-50 py-2 pl-8 pr-3 text-[12px] text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
              />
            </div>
          </div>

          <div className="max-h-[calc(100vh-21rem)] min-h-[16rem] overflow-y-auto divide-y divide-neutral-100">
            {filteredPhones.length === 0 ? (
              <p className="px-4 py-6 text-center text-xs text-neutral-500">No devices match.</p>
            ) : (
              filteredPhones.map((phone) => {
                const isSelected = !isNew && originalId === phone.id;
                return (
                  <div
                    key={phone.id}
                    className={`relative flex items-stretch transition-colors ${
                      isSelected ? 'bg-emerald-50/70' : 'hover:bg-neutral-50'
                    }`}
                  >
                    {isSelected && (
                      <span
                        className="absolute inset-y-2 left-0 w-[2px] rounded-full bg-emerald-600"
                        aria-hidden="true"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => selectPhone(phone)}
                      aria-current={isSelected ? 'true' : undefined}
                      className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-900"
                    >
                      <span
                        className="h-8 w-8 shrink-0 rounded-lg border border-neutral-200 bg-neutral-50"
                        style={{ backgroundColor: phone.finishes[0]?.hex ?? '#e5e5e5' }}
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span
                          className={`block truncate text-[13px] font-medium ${
                            isSelected ? 'text-emerald-900' : 'text-neutral-900'
                          }`}
                        >
                          {phone.name}
                        </span>
                        <span className="mt-0.5 block truncate font-mono text-[10px] text-neutral-500">
                          {phone.brand} · {phone.releaseYear} · {formatPrice(phone.price)}
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(phone)}
                      disabled={busy}
                      aria-label={`Delete ${phone.name}`}
                      title="Delete device"
                      className="mr-2 flex w-8 shrink-0 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-700 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </aside>

        {/* Editor */}
        <div
          ref={editorRef}
          className="min-w-0 scroll-mt-24 overflow-clip rounded-2xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(20,19,16,0.04)]"
        >
          {!draft ? (
            <div className="p-12 text-center">
              <Layers className="mx-auto h-6 w-6 text-neutral-300" aria-hidden="true" />
              <p className="mt-3 text-sm text-neutral-500">Select a device or create a new one.</p>
            </div>
          ) : (
            <form onSubmit={handleSave} noValidate>
              <div className="sticky top-16 z-20 border-b border-neutral-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                        {isNew ? 'New device' : 'Editing'}
                      </span>
                      {isNew ? (
                        <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-amber-800">
                          Draft
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-emerald-800">
                          <Check className="h-2.5 w-2.5" aria-hidden="true" />
                          Live
                        </span>
                      )}
                    </div>
                    <h2 className="mt-1 truncate text-xl font-semibold tracking-[-0.02em] text-neutral-950">
                      {draft.name || 'Untitled device'}
                    </h2>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-neutral-400">
                      {draft.id || 'id-generated-on-save'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {!isNew && (
                      <Link
                        href={`/phones/${draft.id}`}
                        target="_blank"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-[12px] font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        View page
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={handleReset}
                      disabled={busy}
                      className="rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-[12px] font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                    >
                      {isNew ? 'Cancel' : 'Reset'}
                    </button>
                    <button
                      type="submit"
                      disabled={busy}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-950 px-4 py-2 text-[12px] font-medium text-white shadow-[0_8px_18px_-12px_rgba(20,19,16,0.8)] transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                    >
                      <Save className="h-3.5 w-3.5" aria-hidden="true" />
                      {busy ? 'Saving…' : isNew ? 'Create device' : 'Save changes'}
                    </button>
                  </div>
                </div>

                <nav
                  aria-label="Jump to form section"
                  className="flex flex-wrap gap-1 border-t border-neutral-100 bg-neutral-50/70 px-4 py-2 sm:px-5"
                >
                  {FORM_SECTIONS.map((section) => (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => {
                        document
                          .getElementById(section.id)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-500 transition-colors hover:bg-white hover:text-neutral-900 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                    >
                      {section.label}
                    </button>
                  ))}
                </nav>
              </div>

              {errorMessages.length > 0 && (
                <div
                  role="alert"
                  className="mx-5 mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[12px] text-red-900 sm:mx-6"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-medium">{formError || 'Please fix the highlighted fields.'}</p>
                      {errorMessages.length > 1 && (
                        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-red-800">
                          {errorMessages.slice(0, 8).map((message) => (
                            <li key={message}>{message}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <section id="section-identity" className={`${SECTION_CLASS} scroll-mt-56`}>
                <SectionTitle title="Identity" description="How the device appears across the catalog and share cards." />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="ID / slug" error={errors.id} hint={isNew ? 'Auto-generated from brand + name; edit if needed.' : 'IDs are permanent once created.'}>
                    <input
                      value={draft.id}
                      disabled={!isNew}
                      onChange={(event) => {
                        setAutoId(false);
                        updateField('id', event.target.value);
                      }}
                      placeholder="pixel-9-pro"
                      spellCheck={false}
                      className={`${inputClass(errors.id)} font-mono text-[12px]`}
                    />
                  </Field>

                  <Field label="Device name" error={errors.name}>
                    <input
                      value={draft.name}
                      onChange={(event) =>
                        isNew
                          ? updateIdentity('name', event.target.value)
                          : updateField('name', event.target.value)
                      }
                      placeholder="Pixel 9 Pro"
                      className={inputClass(errors.name)}
                    />
                  </Field>

                  <Field label="Brand" error={errors.brand}>
                    <select
                      value={draft.brand}
                      onChange={(event) =>
                        isNew
                          ? updateIdentity('brand', event.target.value)
                          : updateField('brand', event.target.value as Phone['brand'])
                      }
                      className={inputClass(errors.brand)}
                    >
                      {PHONE_BRANDS.map((brand) => (
                        <option key={brand} value={brand}>
                          {brand}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Release date" error={errors.releaseDate}>
                    <input
                      value={draft.releaseDate}
                      onChange={(event) => updateField('releaseDate', event.target.value)}
                      placeholder="Oct 2024"
                      className={inputClass(errors.releaseDate)}
                    />
                  </Field>

                  <Field label="Tagline" error={errors.tagline} className="sm:col-span-2">
                    <textarea
                      value={draft.tagline}
                      onChange={(event) => updateField('tagline', event.target.value)}
                      rows={2}
                      placeholder="One sharp sentence about what makes this device worth covering."
                      className={inputClass(errors.tagline)}
                    />
                  </Field>

                  <Field label="Release year" error={errors.releaseYear}>
                    <input
                      type="number"
                      value={draft.releaseYear || ''}
                      onChange={(event) => updateField('releaseYear', Number(event.target.value))}
                      placeholder="2024"
                      className={inputClass(errors.releaseYear)}
                    />
                  </Field>

                  <Field label="Price (USD)" error={errors.price}>
                    <input
                      type="number"
                      min={1}
                      value={draft.price || ''}
                      onChange={(event) => updateField('price', Number(event.target.value))}
                      placeholder="999"
                      className={inputClass(errors.price)}
                    />
                  </Field>

                  <Field label="Status tag" error={errors.statusTag}>
                    <select
                      value={draft.statusTag ?? ''}
                      onChange={(event) =>
                        updateField(
                          'statusTag',
                          (event.target.value || undefined) as Phone['statusTag']
                        )
                      }
                      className={inputClass(errors.statusTag)}
                    >
                      <option value="">None</option>
                      {PHONE_STATUS_TAGS.map((tag) => (
                        <option key={tag} value={tag}>
                          {tag}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Condition" error={errors.condition}>
                    <select
                      value={draft.condition ?? ''}
                      onChange={(event) =>
                        updateField(
                          'condition',
                          (event.target.value || undefined) as Phone['condition']
                        )
                      }
                      className={inputClass(errors.condition)}
                    >
                      <option value="">None</option>
                      {PHONE_CONDITIONS.map((condition) => (
                        <option key={condition} value={condition}>
                          {condition}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
              </section>

              <section id="section-performance" className={`${SECTION_CLASS} scroll-mt-56`}>
                <SectionTitle title="Performance & software" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Chipset" error={errors.chipset}>
                    <input
                      value={draft.chipset}
                      onChange={(event) => updateField('chipset', event.target.value)}
                      placeholder="Snapdragon 8 Gen 4"
                      className={inputClass(errors.chipset)}
                    />
                  </Field>
                  <Field label="Process node" error={errors.chipsetArch}>
                    <input
                      value={draft.chipsetArch}
                      onChange={(event) => updateField('chipsetArch', event.target.value)}
                      placeholder="3 nm"
                      className={inputClass(errors.chipsetArch)}
                    />
                  </Field>
                  <Field label="Chipset description" error={errors.chipsetDescription} className="sm:col-span-2">
                    <textarea
                      value={draft.chipsetDescription}
                      onChange={(event) => updateField('chipsetDescription', event.target.value)}
                      rows={2}
                      className={inputClass(errors.chipsetDescription)}
                    />
                  </Field>
                  <Field label="Base RAM label" error={errors.baseRam}>
                    <input
                      value={draft.baseRam}
                      onChange={(event) => updateField('baseRam', event.target.value)}
                      placeholder="12 GB"
                      className={inputClass(errors.baseRam)}
                    />
                  </Field>
                  <Field label="RAM (GB)" error={errors.ramGbs}>
                    <input
                      type="number"
                      min={1}
                      value={draft.ramGbs || ''}
                      onChange={(event) => updateField('ramGbs', Number(event.target.value))}
                      placeholder="12"
                      className={inputClass(errors.ramGbs)}
                    />
                  </Field>
                  <Field label="Base storage" error={errors.baseStorage}>
                    <input
                      value={draft.baseStorage}
                      onChange={(event) => updateField('baseStorage', event.target.value)}
                      placeholder="256 GB UFS 4.0"
                      className={inputClass(errors.baseStorage)}
                    />
                  </Field>
                  <Field label="Software" error={errors.software}>
                    <input
                      value={draft.software}
                      onChange={(event) => updateField('software', event.target.value)}
                      placeholder="One UI 7 (Android 15)"
                      className={inputClass(errors.software)}
                    />
                  </Field>
                  <Field label="Software support" error={errors.osUpdates}>
                    <input
                      value={draft.osUpdates}
                      onChange={(event) => updateField('osUpdates', event.target.value)}
                      placeholder="7 Years OS & Security Upgrades"
                      className={inputClass(errors.osUpdates)}
                    />
                  </Field>
                  <Field label="Special feature" error={errors.specialFeature}>
                    <input
                      value={draft.specialFeature}
                      onChange={(event) => updateField('specialFeature', event.target.value)}
                      placeholder="Built-in S-Pen, Galaxy AI"
                      className={inputClass(errors.specialFeature)}
                    />
                  </Field>
                </div>
              </section>

              <section id="section-display" className={`${SECTION_CLASS} scroll-mt-56`}>
                <SectionTitle title="Display" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Summary" error={errors.displaySummary} className="sm:col-span-2">
                    <input
                      value={draft.displaySummary}
                      onChange={(event) => updateField('displaySummary', event.target.value)}
                      placeholder='6.8" QHD+ Dynamic LTPO AMOLED 2X 120Hz'
                      className={inputClass(errors.displaySummary)}
                    />
                  </Field>
                  <Field label="Panel type" error={errors.displayType}>
                    <input
                      value={draft.displayType}
                      onChange={(event) => updateField('displayType', event.target.value)}
                      className={inputClass(errors.displayType)}
                    />
                  </Field>
                  <Field label="Size" error={errors.displaySize}>
                    <input
                      value={draft.displaySize}
                      onChange={(event) => updateField('displaySize', event.target.value)}
                      placeholder='6.8"'
                      className={inputClass(errors.displaySize)}
                    />
                  </Field>
                  <Field label="Resolution" error={errors.displayResolution}>
                    <input
                      value={draft.displayResolution}
                      onChange={(event) => updateField('displayResolution', event.target.value)}
                      placeholder="1440 x 3120 pixels"
                      className={inputClass(errors.displayResolution)}
                    />
                  </Field>
                  <Field label="Refresh rate" error={errors.displayRefresh}>
                    <input
                      value={draft.displayRefresh}
                      onChange={(event) => updateField('displayRefresh', event.target.value)}
                      placeholder="120Hz LTPO (1-120Hz)"
                      className={inputClass(errors.displayRefresh)}
                    />
                  </Field>
                  <Field label="Peak brightness" error={errors.displayBrightness}>
                    <input
                      value={draft.displayBrightness}
                      onChange={(event) => updateField('displayBrightness', event.target.value)}
                      placeholder="2600 nits (peak)"
                      className={inputClass(errors.displayBrightness)}
                    />
                  </Field>
                </div>
              </section>

              <section id="section-camera" className={`${SECTION_CLASS} scroll-mt-56`}>
                <SectionTitle title="Camera" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Summary" error={errors.cameraSummary} className="sm:col-span-2">
                    <input
                      value={draft.cameraSummary}
                      onChange={(event) => updateField('cameraSummary', event.target.value)}
                      className={inputClass(errors.cameraSummary)}
                    />
                  </Field>
                  <Field label="Main sensor" error={errors.cameraMainSensor}>
                    <input
                      value={draft.cameraMainSensor}
                      onChange={(event) => updateField('cameraMainSensor', event.target.value)}
                      placeholder='200MP ISOCELL HP2 (1/1.3")'
                      className={inputClass(errors.cameraMainSensor)}
                    />
                  </Field>
                  <Field label="Main camera MP" error={errors.cameraMegapixels}>
                    <input
                      type="number"
                      min={1}
                      value={draft.cameraMegapixels || ''}
                      onChange={(event) => updateField('cameraMegapixels', Number(event.target.value))}
                      placeholder="200"
                      className={inputClass(errors.cameraMegapixels)}
                    />
                  </Field>
                  <Field label="Optical zoom" error={errors.cameraOpticalZoom} className="sm:col-span-2">
                    <input
                      value={draft.cameraOpticalZoom}
                      onChange={(event) => updateField('cameraOpticalZoom', event.target.value)}
                      placeholder="5x Optical / 10x Optical Quality"
                      className={inputClass(errors.cameraOpticalZoom)}
                    />
                  </Field>
                </div>
              </section>

              <section id="section-battery" className={`${SECTION_CLASS} scroll-mt-56`}>
                <SectionTitle title="Battery & build" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Battery capacity (mAh)" error={errors.batteryCapacity}>
                    <input
                      type="number"
                      min={1}
                      value={draft.batteryCapacity || ''}
                      onChange={(event) => updateField('batteryCapacity', Number(event.target.value))}
                      placeholder="5000"
                      className={inputClass(errors.batteryCapacity)}
                    />
                  </Field>
                  <Field label="Battery summary" error={errors.batterySummary}>
                    <input
                      value={draft.batterySummary}
                      onChange={(event) => updateField('batterySummary', event.target.value)}
                      className={inputClass(errors.batterySummary)}
                    />
                  </Field>
                  <Field label="Charging speed" error={errors.chargingSpeed}>
                    <input
                      value={draft.chargingSpeed}
                      onChange={(event) => updateField('chargingSpeed', event.target.value)}
                      placeholder="45W Wired / 15W Wireless"
                      className={inputClass(errors.chargingSpeed)}
                    />
                  </Field>
                  <Field label="Charging short label" error={errors.chargingSpeedShort}>
                    <input
                      value={draft.chargingSpeedShort}
                      onChange={(event) => updateField('chargingSpeedShort', event.target.value)}
                      placeholder="45W Fast Charge"
                      className={inputClass(errors.chargingSpeedShort)}
                    />
                  </Field>
                  <Field label="Dimensions" error={errors.dimensions}>
                    <input
                      value={draft.dimensions}
                      onChange={(event) => updateField('dimensions', event.target.value)}
                      placeholder="162.3 x 79.0 x 8.6 mm"
                      className={inputClass(errors.dimensions)}
                    />
                  </Field>
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Depth (mm)" error={errors.dimensionDepthMm}>
                      <input
                        type="number"
                        step="0.01"
                        min={0.1}
                        value={draft.dimensionDepthMm || ''}
                        onChange={(event) =>
                          updateField('dimensionDepthMm', Number(event.target.value))
                        }
                        placeholder="8.6"
                        className={inputClass(errors.dimensionDepthMm)}
                      />
                    </Field>
                    <Field label="Weight (g)" error={errors.weightGrams}>
                      <input
                        type="number"
                        min={1}
                        value={draft.weightGrams || ''}
                        onChange={(event) => updateField('weightGrams', Number(event.target.value))}
                        placeholder="232"
                        className={inputClass(errors.weightGrams)}
                      />
                    </Field>
                  </div>
                  <Field label="Materials" error={errors.materials} className="sm:col-span-2">
                    <textarea
                      value={draft.materials}
                      onChange={(event) => updateField('materials', event.target.value)}
                      rows={2}
                      placeholder="Grade 2 Titanium Frame, Gorilla Armor front, glass back"
                      className={inputClass(errors.materials)}
                    />
                  </Field>
                </div>
              </section>

              <section id="section-finishes" className={`${SECTION_CLASS} scroll-mt-56`}>
                <div className="flex items-start justify-between gap-3">
                  <SectionTitle title="Finishes" description="At least one finish is required. Used for swatches and phone renders." />
                  <button
                    type="button"
                    onClick={addFinish}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-neutral-200 px-2.5 py-1.5 text-[11px] font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    Add
                  </button>
                </div>

                {errors.finishes && <p className="text-[11px] text-red-700">{errors.finishes}</p>}

                <div className="space-y-2">
                  {draft.finishes.map((finish, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-[minmax(0,1fr)_96px_32px] items-center gap-2"
                    >
                      <input
                        value={finish.name}
                        onChange={(event) => updateFinish(index, 'name', event.target.value)}
                        aria-label={`Finish ${index + 1} name`}
                        placeholder="Titanium Gray"
                        className={INPUT_CLASS}
                      />
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={finish.hex}
                          onChange={(event) => updateFinish(index, 'hex', event.target.value)}
                          aria-label={`Finish ${index + 1} colour`}
                          className="h-9 w-9 shrink-0 cursor-pointer rounded-lg border border-neutral-200 bg-white p-1"
                        />
                        <span className="truncate font-mono text-[10px] uppercase text-neutral-500">
                          {finish.hex}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFinish(index)}
                        disabled={draft.finishes.length <= 1}
                        aria-label={`Remove finish ${index + 1}`}
                        className="flex h-9 w-8 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              <section id="section-technical" className={`${SECTION_CLASS} scroll-mt-56`}>
                <div className="flex items-start justify-between gap-3">
                  <SectionTitle
                    title="Technical data"
                    description="Detailed spec groups rendered on the device page."
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateTechnicalData((categories) => [
                        ...categories,
                        { title: '', items: [{ label: '', value: '' }] },
                      ])
                    }
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-neutral-200 px-2.5 py-1.5 text-[11px] font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    Category
                  </button>
                </div>

                {errors.technicalData && (
                  <p className="text-[11px] text-red-700">{errors.technicalData}</p>
                )}

                <div className="space-y-3">
                  {draft.technicalData.map((category, categoryIndex) => (
                    <div
                      key={categoryIndex}
                      className="rounded-xl border border-neutral-200 bg-neutral-50/60 p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          value={category.title}
                          onChange={(event) =>
                            updateTechnicalData((categories) =>
                              categories.map((entry, i) =>
                                i === categoryIndex ? { ...entry, title: event.target.value } : entry
                              )
                            )
                          }
                          aria-label={`Category ${categoryIndex + 1} title`}
                          placeholder="Display"
                          className={`${INPUT_CLASS} font-medium`}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateTechnicalData((categories) =>
                              categories.filter((_, i) => i !== categoryIndex)
                            )
                          }
                          disabled={draft.technicalData.length <= 1}
                          aria-label={`Remove category ${categoryIndex + 1}`}
                          className="flex h-9 w-8 shrink-0 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-3 space-y-2">
                        {category.items.map((item, itemIndex) => (
                          <div
                            key={itemIndex}
                            className="rounded-lg border border-neutral-200 bg-white p-2.5"
                          >
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[150px_minmax(0,1fr)_32px]">
                              <input
                                value={item.label}
                                onChange={(event) =>
                                  updateTechnicalData((categories) =>
                                    categories.map((entry, i) =>
                                      i === categoryIndex
                                        ? {
                                            ...entry,
                                            items: entry.items.map((row, j) =>
                                              j === itemIndex
                                                ? { ...row, label: event.target.value }
                                                : row
                                            ),
                                          }
                                        : entry
                                    )
                                  )
                                }
                                aria-label={`Category ${categoryIndex + 1} item ${itemIndex + 1} label`}
                                placeholder="LABEL"
                                className={`${INPUT_CLASS} font-mono text-[11px] uppercase`}
                              />
                              <input
                                value={item.value}
                                onChange={(event) =>
                                  updateTechnicalData((categories) =>
                                    categories.map((entry, i) =>
                                      i === categoryIndex
                                        ? {
                                            ...entry,
                                            items: entry.items.map((row, j) =>
                                              j === itemIndex
                                                ? { ...row, value: event.target.value }
                                                : row
                                            ),
                                          }
                                        : entry
                                    )
                                  )
                                }
                                aria-label={`Category ${categoryIndex + 1} item ${itemIndex + 1} value`}
                                placeholder="Spec value"
                                className={INPUT_CLASS}
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  updateTechnicalData((categories) =>
                                    categories.map((entry, i) =>
                                      i === categoryIndex
                                        ? { ...entry, items: entry.items.filter((_, j) => j !== itemIndex) }
                                        : entry
                                    )
                                  )
                                }
                                disabled={category.items.length <= 1}
                                aria-label={`Remove item ${itemIndex + 1} from ${category.title || `category ${categoryIndex + 1}`}`}
                                className="flex h-9 w-8 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                              >
                                <X className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="mt-2 flex flex-wrap items-center gap-3">
                              <input
                                value={item.subtext ?? ''}
                                onChange={(event) => {
                                  const nextSubtext = event.target.value;
                                  updateTechnicalData((categories) =>
                                    categories.map((entry, i) =>
                                      i === categoryIndex
                                        ? {
                                            ...entry,
                                            items: entry.items.map((row, j) =>
                                              j === itemIndex
                                                ? { ...row, subtext: nextSubtext || undefined }
                                                : row
                                            ),
                                          }
                                        : entry
                                    )
                                  );
                                }}
                                aria-label={`Category ${categoryIndex + 1} item ${itemIndex + 1} subtext`}
                                placeholder="Optional subtext"
                                className={`${INPUT_CLASS} flex-1 text-[12px]`}
                              />
                              <label className="inline-flex shrink-0 items-center gap-1.5 text-[11px] text-neutral-600">
                                <input
                                  type="checkbox"
                                  checked={Boolean(item.highlight)}
                                  onChange={(event) => {
                                    const checked = event.target.checked;
                                    updateTechnicalData((categories) =>
                                      categories.map((entry, i) =>
                                        i === categoryIndex
                                          ? {
                                              ...entry,
                                              items: entry.items.map((row, j) =>
                                                j === itemIndex
                                                  ? { ...row, highlight: checked || undefined }
                                                  : row
                                              ),
                                            }
                                          : entry
                                      )
                                    );
                                  }}
                                  className="h-3.5 w-3.5 rounded border-neutral-300 accent-neutral-950"
                                />
                                Highlight
                              </label>
                            </div>
                          </div>
                        ))}

                        <button
                          type="button"
                          onClick={() =>
                            updateTechnicalData((categories) =>
                              categories.map((entry, i) =>
                                i === categoryIndex
                                  ? { ...entry, items: [...entry.items, { label: '', value: '' }] }
                                  : entry
                              )
                            )
                          }
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-600 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                          Add item
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50/60 p-4 sm:px-6">
                <div>
                  {!isNew && (
                    <button
                      type="button"
                      onClick={() => handleDelete(draft)}
                      disabled={busy}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-[12px] font-medium text-red-700 transition-colors hover:border-red-400 hover:bg-red-50 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Delete device
                    </button>
                  )}
                </div>

                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
                  {isNew ? 'Not saved yet' : 'Changes save to data/phones.json'}
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}
