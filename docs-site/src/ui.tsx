import { useState, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';

export type Locale = 'en' | 'fa';
export const repository = 'https://github.com/sadegh1379/persian-wheel-datepicker';
export const installCommand = 'npm install persian-wheel-datepicker';

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function getHash() {
  return window.location.hash;
}

export function useLocationHash() {
  return useSyncExternalStore(subscribeToHash, getHash);
}

export function GitHubIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.09c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.15-3.02-.12-.29-.5-1.43.11-2.98 0 0 .94-.3 3.09 1.15a10.77 10.77 0 0 1 5.63 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.69.11 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
    </svg>
  );
}

export function CopyButton({ value, locale, children }: { value: string; locale: Locale; children?: ReactNode }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const copy = locale === 'fa' ? 'کپی' : 'Copy';
  const message = {
    idle: '',
    copied: locale === 'fa' ? 'کپی شد' : 'Copied',
    error: locale === 'fa' ? 'کپی انجام نشد' : 'Could not copy',
  }[status];

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
  }

  return (
    <button
      className={children ? 'install-command' : 'copy-button'}
      type="button"
      onClick={copyValue}
      onBlur={() => setStatus('idle')}
      aria-label={children ? `${copy}: ${value}` : copy}
    >
      {children}
      <span className="copy-label" aria-hidden="true">{message || copy}</span>
      <span className="sr-only" role="status">{message}</span>
    </button>
  );
}

export function Code({ value, locale, label = 'TSX' }: { value: string; locale: Locale; label?: string }) {
  return (
    <div className="code-block">
      <div className="code-toolbar">
        <span>{label}</span>
        <CopyButton value={value} locale={locale} />
      </div>
      <pre dir="ltr" tabIndex={0}><code>{value}</code></pre>
    </div>
  );
}
