import { useLayoutEffect, useRef, type ComponentProps } from 'react';
import { CreatorDialog } from '../creator/CreatorShell';

type AppDialogProps = ComponentProps<typeof CreatorDialog> & {
  /** Haelt die aktuelle Scrollposition, z. B. fuer ein gezieltes Glossarziel. */
  preserveScroll?: boolean;
};

/**
 * App-lokaler Adapter fuer den synchronisierten CreatorDialog.
 * Der Fokus bleibt auf "Schliessen"; der Dialog beginnt trotzdem oben.
 */
export function AppDialog({
  open,
  preserveScroll = false,
  children,
  ...props
}: AppDialogProps) {
  const markerRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (!open || preserveScroll) return;
    const dialog = markerRef.current?.closest('dialog');
    if (!dialog) return;
    dialog.scrollTop = 0;
    // WebKit scrollt erst nach dem Layout zum fokussierten Schließen-Button.
    const frame = requestAnimationFrame(() => { dialog.scrollTop = 0; });
    return () => cancelAnimationFrame(frame);
  }, [open, preserveScroll]);

  return (
    <CreatorDialog open={open} {...props}>
      <span ref={markerRef} hidden aria-hidden="true" data-app-dialog-marker="" />
      {children}
    </CreatorDialog>
  );
}
