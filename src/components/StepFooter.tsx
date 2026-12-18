import { ArrowRight } from 'lucide-react';

interface StepFooterProps {
  nextLabel: string;
  nextStatus?: string;
  onNext: () => void;
}

/**
 * Sichtbare Weiter-Fuehrung am Ende eines Schritts.
 * Die Schaltflaeche ist bewusst kein Tab, damit die Schrittliste vier Tabs behaelt.
 */
export function StepFooter({ nextLabel, nextStatus, onNext }: StepFooterProps) {
  return (
    <div className="step-footer">
      <button
        type="button"
        className="primary-btn step-footer__button"
        onClick={onNext}
      >
        <span>{nextLabel}</span>
        <ArrowRight size={17} aria-hidden="true" />
      </button>
      {nextStatus && <p className="step-footer__status">{nextStatus}</p>}
    </div>
  );
}
