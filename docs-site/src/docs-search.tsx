import { useCallback, useEffect, useRef, useState } from 'react';
import { docsSections, docsTopics } from './docs-index';
import type { Locale } from './ui';

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.1" />
      <path d="m15.4 15.4 4.2 4.2" strokeLinecap="round" />
    </svg>
  );
}

export function DocsSearch({ locale, docsUrl }: { locale: Locale; docsUrl: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const firstResult = useRef<HTMLAnchorElement>(null);
  const [query, setQuery] = useState('');
  const fa = locale === 'fa';
  const languageIndex = fa ? 1 : 0;
  const title = fa ? 'جستجوی مستندات' : 'Search docs';
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = docsTopics.filter((topic) => {
    const text = `${topic.label.join(' ')} ${docsSections[topic.section].join(' ')} ${topic.terms}`.toLowerCase();
    return terms.every((term) => text.includes(term));
  });

  const showSearch = useCallback(() => {
    if (!dialog.current || dialog.current.open) return;
    setQuery('');
    dialog.current.showModal();
    input.current?.focus();
  }, []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (event.defaultPrevented || !(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
      event.preventDefault();
      showSearch();
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [showSearch]);

  return (
    <>
      <button className="docs-search-trigger" type="button" aria-label={title} aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K" onClick={showSearch}>
        <SearchIcon />
        <span>{title}</span>
        <kbd dir="ltr" aria-hidden="true">Ctrl K</kbd>
      </button>
      <dialog
        className="docs-search"
        ref={dialog}
        aria-labelledby="docs-search-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          event.currentTarget.close();
        }}
      >
        <div className="docs-search-content">
          <div className="docs-search-heading">
            <h2 id="docs-search-title">{title}</h2>
            <button type="button" onClick={() => dialog.current?.close()} aria-label={fa ? 'بستن جستجو' : 'Close search'}>×</button>
          </div>
          <form onSubmit={(event) => {
            event.preventDefault();
            firstResult.current?.click();
          }}>
            <SearchIcon />
            <input
              ref={input}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== 'ArrowDown' || !firstResult.current) return;
                event.preventDefault();
                firstResult.current.focus();
              }}
              aria-label={title}
              placeholder={fa ? 'مثلاً تاریخ یا CSS' : 'Try “calendar” or “CSS”'}
              autoComplete="off"
            />
          </form>
          {results.length ? (
            <ul className="docs-search-results">
              {results.map((topic, index) => (
                <li key={topic.id}>
                  <a ref={index === 0 ? firstResult : undefined} href={`${docsUrl}#${topic.id}`} onClick={() => dialog.current?.close()}>
                    <span>{topic.label[languageIndex]}</span>
                    <small>{docsSections[topic.section][languageIndex]}</small>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="docs-search-empty" role="status">{fa ? 'نتیجه‌ای پیدا نشد.' : 'No matching sections.'}</p>
          )}
        </div>
      </dialog>
    </>
  );
}
