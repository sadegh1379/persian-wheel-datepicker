import { useEffect, useRef } from 'react';
import { WheelDatePicker, WheelTimePicker } from '../../src';
import { HomeSpiral } from './home-spiral';
import { useSheetMotion } from './sheet-motion';
import { CopyButton, installCommand } from './ui';
import type { Locale } from './ui';

const demos = [
  { kind: 'jalali', title: 'Jalali date', fa: 'تاریخ شمسی' },
  { kind: 'miladi', title: 'Gregorian date', fa: 'تاریخ میلادی' },
  { kind: 'time', title: '24-hour time', fa: 'زمان ۲۴ ساعته' },
] as const;

function Phone({ demo, locale }: { demo: typeof demos[number]; locale: Locale }) {
  const screen = useRef<HTMLDivElement>(null);
  const rtl = demo.kind === 'jalali' || locale === 'fa';
  const caption = locale === 'fa' ? demo.fa : demo.title;
  const time = demo.kind === 'time';
  const input = { label: rtl ? (time ? 'زمان' : 'تاریخ') : (time ? 'Time (24-hour)' : 'Date') };
  const modal = { placement: 'bottom' } as const;
  useSheetMotion(screen);

  return (
    <figure className="phone-demo">
      <div className="phone-frame">
        <div className="phone-screen" ref={screen}>
          <div className="phone-status" dir="ltr" aria-hidden="true">
            <span>9:41</span>
            <span className="phone-notch" />
            <span className="phone-indicators">
              <span className="phone-signal"><span /><span /><span /><span /></span>
              <span className="phone-battery" />
            </span>
          </div>
          <div className="phone-form" dir={rtl ? 'rtl' : 'ltr'}>
            <div className="phone-form-title" aria-hidden="true">{rtl ? 'فرم نمونه' : 'Sample form'}</div>
            <div className="form-placeholder" aria-hidden="true">{rtl ? 'نام' : 'Name'}</div>
            <div className="form-placeholder" aria-hidden="true">{rtl ? 'ایمیل' : 'Email'}</div>
            {demo.kind === 'time'
              ? <WheelTimePicker locale={locale} defaultValue="14:30" input={input} modal={modal} />
              : <WheelDatePicker calendarType={demo.kind} defaultValue={demo.kind === 'jalali' ? '1405/01/25' : '2026/04/14'} maxYear={demo.kind === 'jalali' ? 1406 : 2027} input={input} modal={modal} />}
          </div>
        </div>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function Demo({ locale, docsUrl }: { locale: Locale; docsUrl: string }) {
  const phoneGrid = useRef<HTMLElement>(null);
  const fa = locale === 'fa';

  useEffect(() => {
    const grid = phoneGrid.current;
    if (!grid) return;

    const dismissOutsidePhone = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0 || !(event.target instanceof Node)) return;

      const overlays = grid.querySelectorAll<HTMLElement>('.wd-modal-overlay:not(.sheet-exit)');
      for (const overlay of overlays) {
        if (!overlay.closest('.phone-frame')?.contains(event.target)) overlay.click();
      }
    };

    document.addEventListener('pointerdown', dismissOutsidePhone, true);
    return () => document.removeEventListener('pointerdown', dismissOutsidePhone, true);
  }, []);

  return (
    <main id="main" className="demo-page">
      <HomeSpiral />
      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">{fa ? 'انتخاب‌گر چرخشی تاریخ و زمان' : 'Persian Wheel Datepicker'}</h1>
        <p className="hero-subtitle">{fa ? 'انتخاب تاریخ شمسی و میلادی در React' : 'Jalali and Gregorian date pickers for React'}</p>
        <p className="hero-features">{fa ? 'زمان ۲۴ ساعته · TypeScript · پشتیبانی از راست‌به‌چپ' : '24-hour time · TypeScript · RTL support'}</p>
        <div className="hero-actions">
          <a className="get-started" href={docsUrl}>{fa ? 'شروع کنید' : 'Get started'}</a>
          <CopyButton value={installCommand} locale={locale}>
            <code dir="ltr"><span>npm install</span> persian-wheel-datepicker</code>
          </CopyButton>
        </div>
      </section>
      <section className="phone-grid" ref={phoneGrid} aria-label={fa ? 'دموهای تعاملی' : 'Interactive picker demos'}>
        {demos.map((demo) => <Phone key={demo.kind} demo={demo} locale={locale} />)}
      </section>
      <p className="demo-hint">{fa ? 'برای باز کردن انتخاب‌گر، روی فیلد آن بزنید.' : 'Tap a field to open its picker.'}</p>
    </main>
  );
}
