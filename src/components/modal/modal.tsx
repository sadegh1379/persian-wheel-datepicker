import React, { useEffect, useRef } from 'react';
import type { ModalProps } from '../types';
import './modal.css';

const openDialogs: HTMLElement[] = [];
let previousOverflow = '';

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  ariaLabel,
  closeLabel,
  placement = 'bottom',
  children,
  className = '',
  rtl = false,
  closeIcon
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    const trigger = document.activeElement;
    if (openDialogs.length === 0) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    openDialogs.push(dialog);
    dialog.querySelector<HTMLElement>('[role="spinbutton"], button')?.focus();
    if (!dialog.contains(document.activeElement)) dialog.focus();

    return () => {
      const index = openDialogs.indexOf(dialog);
      const wasTop = index === openDialogs.length - 1;
      openDialogs.splice(index, 1);
      if (openDialogs.length === 0) document.body.style.overflow = previousOverflow;
      if (wasTop && trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="wd-modal-overlay" onClick={onClose}>
      <div
        ref={dialogRef}
        className={`wd-modal wd-modal-${placement} ${rtl ? 'wd-modal-rtl' : ''} ${className}`}
        role="dialog"
        aria-modal="true"
        aria-label={title || ariaLabel}
        tabIndex={-1}
        onClick={event => event.stopPropagation()}
        dir={rtl ? 'rtl' : 'ltr'}
        onKeyDown={event => {
          if (openDialogs[openDialogs.length - 1] !== event.currentTarget) return;
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            onClose();
          }
          if (event.key === 'Tab') {
            const controls = event.currentTarget.querySelectorAll<HTMLElement>(
              'button:not(:disabled), [tabindex="0"]'
            );
            const first = controls[0];
            const last = controls[controls.length - 1];
            const focused = document.activeElement;
            if (!first || focused === event.currentTarget ||
                (event.shiftKey ? focused === first : focused === last)) {
              event.preventDefault();
              (event.shiftKey ? last : first)?.focus();
            }
          }
        }}
      >
        <div className="wd-modal-header">
          {title && <h3 className="wd-modal-title">{title}</h3>}
          <button type="button" className="wd-modal-close" aria-label={closeLabel} onClick={onClose}>
            {closeIcon || '×'}
          </button>
        </div>
        <div className="wd-modal-content">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
