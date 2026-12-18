import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';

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
    // Menue-Pattern (D3): beim Oeffnen steht der Fokus auf dem ersten Eintrag.
    const frame = requestAnimationFrame(() => {
      rootRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
    });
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
      cancelAnimationFrame(frame);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  const onMenuKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key === 'Tab') {
      // Menues schliessen bei Tab; der Fokus wandert natuerlich weiter.
      setOpen(false);
      return;
    }
    const items = Array.from(
      rootRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [],
    );
    if (items.length === 0) return;
    const currentIndex = items.indexOf(document.activeElement as HTMLElement);
    let nextIndex: number;
    switch (event.key) {
      case 'ArrowDown':
        nextIndex =
          currentIndex < 0 || currentIndex === items.length - 1
            ? 0
            : currentIndex + 1;
        break;
      case 'ArrowUp':
        nextIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = items.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    items[nextIndex]?.focus();
  };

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
          onKeyDown={onMenuKeyDown}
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
