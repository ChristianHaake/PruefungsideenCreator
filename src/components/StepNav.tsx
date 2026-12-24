import { useRef, type KeyboardEvent } from 'react';

export type StepId = 'rahmen' | 'formate' | 'remix' | 'merkliste';

interface StepDefinition {
  id: StepId;
  label: string;
  status: string;
  /** Optionale Schrittnummer fuer den linearen Hauptpfad (1..3). */
  stepNumber?: number;
  /** Unterscheidet Hauptschritte vom eigenstaendigen Werkzeug-Tab (Remix). */
  kind?: 'step' | 'tool';
  /** Kurzes Kennzeichen fuer Werkzeug-Tabs (z. B. "Werkzeug"). */
  badge?: string;
}

/** Quelle des Schrittwechsels: Tastatur bleibt im Tablist, Zeiger wechselt den Fokus. */
type StepChangeSource = 'keyboard' | 'pointer';

interface StepNavProps {
  steps: readonly StepDefinition[];
  activeId: StepId;
  onSelect: (id: StepId, source: StepChangeSource) => void;
  /** Programmatischer Name der Schrittliste (aria-label am tablist). */
  label: string;
}

/**
 * Schritt-Navigation der Arbeitsflaeche (role="tablist").
 * Pfeiltasten, Home und End wechseln den Schritt; der Fokus bleibt auf der
 * Schaltflaeche, damit die Navigation per Tastatur bedienbar bleibt.
 */
export function StepNav({ steps, activeId, onSelect, label }: StepNavProps) {
  const buttonRefs = useRef(new Map<StepId, HTMLButtonElement>());

  const focusStep = (id: StepId) => {
    onSelect(id, 'keyboard');
    requestAnimationFrame(() => {
      buttonRefs.current.get(id)?.focus();
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = steps.findIndex((step) => step.id === activeId);
    if (index < 0) return;

    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % steps.length;
    else if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + steps.length) % steps.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = steps.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    focusStep(steps[nextIndex]!.id);
  };

  return (
    <div
      className="step-nav"
      role="tablist"
      aria-label={label}
      onKeyDown={handleKeyDown}
    >
      {steps.map((step) => {
        const selected = step.id === activeId;
        const isTool = step.kind === 'tool';
        return (
          <button
            key={step.id}
            type="button"
            role="tab"
            id={`tab-${step.id}`}
            aria-selected={selected}
            aria-current={selected && !isTool ? 'step' : undefined}
            aria-controls={`panel-${step.id}`}
            tabIndex={selected ? 0 : -1}
            className={`step-nav__tab${selected ? ' step-nav__tab--active' : ''}${isTool ? ' step-nav__tab--tool' : ''}`}
            ref={(node) => {
              if (node) buttonRefs.current.set(step.id, node);
              else buttonRefs.current.delete(step.id);
            }}
            onClick={() => onSelect(step.id, 'pointer')}
          >
            <span className="step-nav__head">
              {step.stepNumber !== undefined && (
                <span className="step-nav__num" aria-hidden="true">
                  {step.stepNumber}
                </span>
              )}
              <span className="step-nav__label">{step.label}</span>
              {step.badge && (
                <span className="step-nav__badge">{step.badge}</span>
              )}
            </span>
            <span className="step-nav__status">{step.status}</span>
          </button>
        );
      })}
    </div>
  );
}
