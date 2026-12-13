import { useEffect } from 'react';
import type { RefObject } from 'react';

const offscreen = { transform: 'translateY(100%)', color: 'transparent' };
const onscreen = { transform: 'translateY(0)', color: 'rgba(0, 0, 0, 0.5)' };
const overlaySelector = '.wd-modal-overlay:not(.sheet-exit)';
const wheelSelector = '.wd-wheel-picker-scroll';

function readFrame(overlay: HTMLElement) {
  const sheet = overlay.querySelector('.wd-modal-bottom')!;
  return {
    transform: getComputedStyle(sheet).transform,
    color: getComputedStyle(overlay).backgroundColor,
    scroll: Array.from(overlay.querySelectorAll(wheelSelector), (wheel) => wheel.scrollTop),
  };
}

function moveSheet(overlay: HTMLElement, from: typeof offscreen, to: typeof offscreen, options: KeyframeAnimationOptions) {
  const sheet = overlay.querySelector('.wd-modal-bottom')!;
  return [
    sheet.animate([{ transform: from.transform }, { transform: to.transform }], options),
    overlay.animate([{ backgroundColor: from.color }, { backgroundColor: to.color }], options),
  ];
}

export function useSheetMotion(screenRef: RefObject<HTMLDivElement>) {
  useEffect(() => {
    const screen = screenRef.current;
    if (!screen || typeof screen.animate !== 'function') return;

    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const beforeClose = new WeakMap<HTMLElement, ReturnType<typeof readFrame>>();
    let leaving: HTMLElement | undefined;
    let animations: Animation[] = [];

    function clearExit() {
      leaving?.remove();
      leaving = undefined;
    }

    function cancelMotion() {
      animations.forEach((animation) => animation.cancel());
      animations = [];
      clearExit();
    }

    function rememberFrame(event: Event) {
      if (preference.matches || !(event.target instanceof Element)) return;
      const overlay = event.target.closest<HTMLElement>(overlaySelector);
      if (overlay) beforeClose.set(overlay, readFrame(overlay));
    }

    const observer = new MutationObserver((records) => {
      if (preference.matches) return;

      for (const record of records) {
        for (const node of record.removedNodes) {
          if (!(node instanceof HTMLElement) || !node.matches(overlaySelector)) continue;
          const frame = beforeClose.get(node);
          cancelMotion();

          const snapshot = node.cloneNode(true) as HTMLElement;
          snapshot.classList.add('sheet-exit');
          snapshot.inert = true;
          snapshot.setAttribute('aria-hidden', 'true');
          screen.append(snapshot);
          snapshot.querySelectorAll(wheelSelector).forEach((wheel, index) => {
            wheel.scrollTop = frame?.scroll[index] ?? 0;
          });

          leaving = snapshot;
          animations = moveSheet(snapshot, frame ?? onscreen, offscreen, {
            duration: 240,
            easing: 'cubic-bezier(.45, 0, .7, .35)',
            fill: 'forwards',
          });
          void Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
            if (leaving === snapshot) clearExit();
          });
        }

        for (const node of record.addedNodes) {
          if (!(node instanceof HTMLElement) || !node.matches(overlaySelector)) continue;
          const start = leaving ? readFrame(leaving) : offscreen;
          cancelMotion();
          animations = moveSheet(node, start, onscreen, {
            duration: 380,
            easing: 'cubic-bezier(.16, 1, .3, 1)',
          });
        }
      }
    });

    observer.observe(screen, { childList: true, subtree: true });
    screen.addEventListener('click', rememberFrame, true);
    screen.addEventListener('keydown', rememberFrame, true);
    preference.addEventListener('change', cancelMotion);

    return () => {
      observer.disconnect();
      screen.removeEventListener('click', rememberFrame, true);
      screen.removeEventListener('keydown', rememberFrame, true);
      preference.removeEventListener('change', cancelMotion);
      cancelMotion();
    };
  }, [screenRef]);
}
