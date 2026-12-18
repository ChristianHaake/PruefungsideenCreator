import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

interface CardOverflowMenuProps {
  /** Programmatischer Name der Schaltflaeche. */
  label: string;
  /** Sichtbare Kurzform (Standard: nur Symbol). */
  trigger: ReactNode;
  children: ReactNode;
}

/**
 * Ueberlaufmenue einer Ergebniskarte. Die Schaltflaeche ist ein Icon-Button,
 * das Menue schliesst per Escape oder Klick ausserhalb und gibt den Fokus
 * zurueck.
 */
export function CardOverflowMenu({ label, trigger, children }: CardOverflowMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="card-overflow" data-card-overflow="">
      <button
        ref={triggerRef}
        type="button"
        className="secondary-btn"
        aria-label={label}
        title={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((current) => !current)}
      >
        {trigger}
      </button>
      {open && (
        <div
          id={panelId}
          role="menu"
          aria-label={label}
          className="card-overflow__panel"
          onClick={(event) => {
            if ((event.target as Element).closest('button, a')) {
              setOpen(false);
              triggerRef.current?.focus({ preventScroll: true });
            }
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
