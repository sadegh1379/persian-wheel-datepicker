import { createRoot } from 'react-dom/client';
import '@fontsource-variable/outfit';
import '@fontsource-variable/vazirmatn';
import { Demo } from './demo';
import { Documentation } from './documentation';
import { DocsSearch } from './docs-search';
import { GitHubIcon, repository, useLocationHash } from './ui';
import type { Locale } from './ui';
import './site.css';

const docs = document.documentElement.dataset.page === 'docs';
const locale: Locale = docs && document.documentElement.lang === 'fa' ? 'fa' : 'en';
const persian = locale === 'fa';
const docsUrl = persian ? '/fa/docs/' : '/docs/';
const languages = [
  { code: 'en', label: 'English', path: '/docs/' },
  { code: 'fa', label: 'فارسی', path: '/fa/docs/' },
] as const;

function LanguageSwitch() {
  const hash = useLocationHash();

  return (
    <div className="language-switch" role="group" aria-label={persian ? 'زبان مستندات' : 'Documentation language'} dir="ltr">
      {languages.map(({ code, label, path }) => (
        <a
          key={code}
          href={`${path}${hash}`}
          lang={code}
          hrefLang={code}
          aria-current={locale === code ? 'true' : undefined}
        >
          {label}
        </a>
      ))}
    </div>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">{persian ? 'پرش به محتوای اصلی' : 'Skip to content'}</a>
      <header className="site-header">
        <a className="site-brand" href="/" hrefLang="en" aria-label={persian ? 'صفحهٔ اصلی Persian Wheel' : 'Persian Wheel home'}>
          <img src="/buildix.svg" width="44" height="44" alt="" />
          <span lang="en" dir="ltr">Persian Wheel</span>
        </a>
        <nav className="site-nav" aria-label={persian ? 'پیوندهای اصلی' : 'Main navigation'}>
          <a href="/" hrefLang="en" aria-current={docs ? undefined : 'page'}>{persian ? 'دمو' : 'Demo'}</a>
          <a href={docsUrl} aria-current={docs ? 'page' : undefined}>{persian ? 'مستندات' : 'Docs'}</a>
          <DocsSearch locale={locale} docsUrl={docsUrl} />
          <a className="github-link" href={repository} aria-label={persian ? 'مخزن پروژه در گیت‌هاب' : 'Project on GitHub'} title="GitHub"><GitHubIcon /></a>
          {docs && <LanguageSwitch />}
        </nav>
      </header>
      {docs ? <Documentation locale={locale} /> : <Demo />}
      <footer className="site-footer">
        <span dir="ltr">Persian Wheel Datepicker</span>
        <a href="https://www.npmjs.com/package/persian-wheel-datepicker">npm</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById('app')!).render(<App />);
