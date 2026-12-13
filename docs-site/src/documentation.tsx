import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { docsGroups, docsSections, docsTopics } from './docs-index';
import { DateExamples, StylingExamples, TimeExamples } from './picker-examples';
import { propGroups } from './props-reference';
import { Code, installCommand } from './ui';
import type { Locale } from './ui';

function setupExample(locale: Locale) {
  return `import { WheelDatePicker, WheelTimePicker } from 'persian-wheel-datepicker';
import 'persian-wheel-datepicker/dist/index.css';

export function App() {
  return (
    <>
      <WheelDatePicker defaultValue="1405/01/25" maxYear={1406} />
      <WheelTimePicker defaultValue="14:30" locale="${locale}" />
    </>
  );
}`;
}

function PropsReference({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const languageIndex = fa ? 1 : 0;
  return (
    <>
      <p>{fa ? 'برای هر پراپ، نوع، مقدار پیش‌فرض و یک نمونهٔ استفاده را ببینید. پیوند نمونهٔ زنده شما را به انتخاب‌گر مربوط می‌برد.' : 'Look up the type, default, and usage of each public prop. Every row links to a live example.'}</p>
      {propGroups.map((group) => (
        <div className="prop-group" key={group.id}>
          <h3 id={group.id}>{group.label[languageIndex]}</h3>
          <div className="props-scroll" role="region" aria-labelledby={group.id} tabIndex={0}>
            <table className="props-table">
              <thead>
                <tr>
                  <th scope="col">{fa ? 'پراپ و نوع' : 'Prop and type'}</th>
                  <th scope="col">{fa ? 'پیش‌فرض' : 'Default'}</th>
                  <th scope="col">{fa ? 'توضیح' : 'Description'}</th>
                  <th scope="col">{fa ? 'نمونه' : 'Example'}</th>
                </tr>
              </thead>
              <tbody>
                {group.entries.map(([name, [type, defaultValue, example, en, persian, anchor]]) => {
                  const prop = group.prefix + name;
                  return (
                    <tr key={prop}>
                      <th scope="row">
                        <code dir="ltr">{prop}</code>
                        <small className="prop-type" dir="ltr">{type}</small>
                      </th>
                      <td>{typeof defaultValue === 'string' ? <code dir="ltr">{defaultValue}</code> : defaultValue[languageIndex]}</td>
                      <td>{fa ? persian : en}</td>
                      <td>
                        <code className="prop-example" dir="ltr">{example}</code>
                        <a className="docs-link" href={`#${anchor}`} aria-label={fa ? `نمونهٔ زندهٔ ${prop}` : `Live example for ${prop}`}>
                          {fa ? 'نمونهٔ زنده' : 'Live example'}
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </>
  );
}

function useActiveTopic(articleRef: RefObject<HTMLElement>) {
  const [currentTopic, setCurrentTopic] = useState(() => window.location.hash.slice(1) || 'setup');

  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;

    const header = document.querySelector('.site-header');
    const headings = docsTopics.flatMap(({ id }) => {
      const heading = article.querySelector<HTMLElement>(`#${id}`);
      return heading ? [heading] : [];
    });
    let frame = 0;

    function updateTopic() {
      frame = 0;
      const readingLine = (header?.getBoundingClientRect().bottom ?? 0) + 40;
      const pageBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      let active = headings[0];

      for (const heading of headings) {
        if (!pageBottom && heading.getBoundingClientRect().top > readingLine) break;
        active = heading;
      }

      if (active) setCurrentTopic(active.id);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateTopic);
    }

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(article);
    if (header) observer.observe(header);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    headings.find(({ id }) => id === window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    scheduleUpdate();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, [articleRef]);

  return currentTopic;
}

export function Documentation({ locale }: { locale: Locale }) {
  const article = useRef<HTMLElement>(null);
  const outline = useRef<HTMLElement>(null);
  const fa = locale === 'fa';
  const languageIndex = fa ? 1 : 0;
  const label = (section: keyof typeof docsSections) => docsSections[section][languageIndex];
  const currentTopic = useActiveTopic(article);
  const currentSection = docsTopics.find(({ id }) => id === currentTopic)?.section;

  useEffect(() => {
    const nav = outline.current;
    const link = nav?.querySelector('[aria-current="location"]');
    if (!nav?.clientHeight || !link) return;

    const viewport = nav.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.bottom > viewport.bottom) nav.scrollTop += item.bottom - viewport.bottom;
    else if (item.top < viewport.top) nav.scrollTop -= viewport.top - item.top;
  }, [currentTopic]);

  return (
    <main id="main" className="docs-page">
      <nav className="docs-sidebar" aria-label={fa ? 'بخش‌های مستندات' : 'Documentation sections'}>
        {docsGroups.map((group) => (
          <div className="docs-nav-group" key={group.label[0]}>
            <h2>{group.label[languageIndex]}</h2>
            {group.sections.map((section) => (
              <a key={section} href={`#${section}`} aria-current={currentSection === section ? 'location' : undefined}>
                {label(section)}
              </a>
            ))}
          </div>
        ))}
      </nav>
      <article className="docs-article" ref={article}>
        <header className="docs-header">
          <h1>{fa ? 'مستندات' : 'Documentation'}</h1>
          <p className="docs-lead">{fa ? 'بستهٔ React را نصب کنید، انتخاب‌گرهای تاریخ و زمان را امتحان کنید و نمونهٔ همهٔ پراپ‌ها را ببینید.' : 'Install the React package, try the date and time pickers, and find an example for every prop.'}</p>
        </header>

        <section id="setup">
          <h2>{label('setup')}</h2>
          <p>{fa ? 'بسته را نصب کنید، سپس فایل CSS را همراه با کامپوننت‌ها وارد کنید. نمونه‌های این صفحه به همین فایل CSS نیاز دارند.' : 'Install the package and import its stylesheet alongside the components. The examples on this page use that stylesheet.'}</p>
          <Code value={installCommand} locale={locale} label={fa ? 'ترمینال' : 'Terminal'} />
          <h3 id="react-example">{fa ? 'نمونهٔ React' : 'React example'}</h3>
          <Code value={setupExample(locale)} locale={locale} />
        </section>

        <section id="date">
          <h2>{label('date')}</h2>
          <p>{fa ? 'تقویم پیش‌فرض شمسی است. برای تقویم میلادی از مقدار miladi استفاده کنید. ورودی تاریخ جداکننده‌های /، -، نقطه و فاصله را می‌پذیرد.' : 'The default calendar is Jalali. Pass miladi for Gregorian dates. Date inputs accept slashes, hyphens, dots, and spaces as separators.'}</p>
          <h3 id="date-format">{fa ? 'تاریخ کنترل‌شده' : 'Controlled dates'}</h3>
          <p>{fa ? 'با value و onChange مقدار را کنترل کنید. مقدار در تقویم فعال تفسیر می‌شود. در حالت کنترل‌نشده، تغییر تقویم همان روز را نگه می‌دارد، اگر آن روز در بازهٔ سال مجاز باشد.' : 'Control the selection with value and onChange. The value is interpreted in the active calendar. An uncontrolled picker preserves the same day when the calendar changes, provided it falls within the new year range.'}</p>
          <DateExamples locale={locale} />
        </section>

        <section id="time">
          <h2>{label('time')}</h2>
          <p>{fa ? 'زمان به شکل HH:mm از 00:00 تا 23:59 دریافت و برگردانده می‌شود. زبان پیش‌فرض فارسی است. بستن انتخاب‌گر تغییرات تأییدنشده را کنار می‌گذارد.' : 'Times use zero-padded HH:mm from 00:00 through 23:59. Persian is the default locale. Closing the picker discards unconfirmed changes.'}</p>
          <TimeExamples locale={locale} />
        </section>

        <section id="styling">
          <h2>{label('styling')}</h2>
          <p>{fa ? 'کامپوننت‌های تاریخ و زمان گزینه‌های مشترکی برای چرخ‌ها، فیلد ورودی، پنجره و دکمه دارند.' : 'Both pickers share the same options for the wheels, input field, dialog, and confirmation button.'}</p>
          <StylingExamples locale={locale} />
        </section>

        <section id="api">
          <h2>{label('api')}</h2>
          <PropsReference locale={locale} />
        </section>
      </article>
      <nav className="docs-outline" aria-labelledby="docs-outline-label" ref={outline}>
        <h2 id="docs-outline-label">{fa ? 'در این صفحه' : 'On this page'}</h2>
        <ul>
          {docsTopics.map((topic) => (
            <li key={topic.id}>
              <a href={`#${topic.id}`} aria-current={currentTopic === topic.id ? 'location' : undefined}>
                {topic.label[languageIndex]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
