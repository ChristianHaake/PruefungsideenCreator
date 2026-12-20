import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { APP_CONFIG } from '../config/appConfig';
import { CONTENT_PAGE_LABEL_KEYS, resolveRoute } from '../content/pages';
import type { StepId } from '../components/StepNav';
import { useLocaleContext } from '../i18n/context';

const STEP_PARAM = 'schritt';
const STEP_IDS: readonly StepId[] = ['rahmen', 'formate', 'remix', 'merkliste'];

function readStepFromUrl(): StepId {
  const value = new URLSearchParams(window.location.search).get(STEP_PARAM);
  return value && (STEP_IDS as readonly string[]).includes(value)
    ? (value as StepId)
    : 'rahmen';
}

export function useWorkspaceNavigation() {
  const { locale, t } = useLocaleContext();
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [step, setStep] = useState<StepId>(() => readStepFromUrl());
  const workspaceHeadingRef = useRef<HTMLHeadingElement>(null);
  const contentHeadingRef = useRef<HTMLHeadingElement>(null);
  const stepHeadingRefs = useRef(new Map<StepId, HTMLHeadingElement>());

  const activeContentPage = resolveRoute(pathname, locale);
  const isUnknownRoute =
    (pathname.replace(/\/+$/, '') || '/') !== '/' && !activeContentPage;

  useEffect(() => {
    const titleSuffix = APP_CONFIG.appName;
    if (activeContentPage) {
      document.title = `${t(CONTENT_PAGE_LABEL_KEYS[activeContentPage.slug])} | ${titleSuffix}`;
    } else if (isUnknownRoute) {
      document.title = `${t('notFoundTitle')} | ${titleSuffix}`;
    } else {
      document.title = `${titleSuffix} — ${t('homeTitleSuffix')}`;
    }
  }, [activeContentPage, isUnknownRoute, t]);

  // Der aktive Schritt steht in der URL und reagiert auf Vor und Zurueck.
  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
      if (window.location.pathname === '/') setStep(readStepFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (nextPath: string) => {
      if (window.location.pathname !== nextPath) {
        const destination = nextPath === '/' && step !== 'rahmen'
          ? `/?${STEP_PARAM}=${step}`
          : nextPath;
        window.history.pushState(null, '', destination);
      }
      setPathname(nextPath);
      // `/` und die unbekannte Route rendern synchron; ein Fokusversuch im
      // naechsten Frame genuegt. Inhaltsseiten fokussiert `ContentPageView`
      // selbst nach dem Mount ihres Lazy-Chunks; ein Timer waere ein
      // Wettlauf gegen das Nachladen.
      const isContentRoute =
        nextPath !== '/' && Boolean(resolveRoute(nextPath, locale));
      if (isContentRoute) return;
      requestAnimationFrame(() => {
        if (window.location.pathname !== nextPath) return;
        // Ohne Intro fehlt die h1; dann traegt die Ueberschrift des
        // sichtbaren Schritts den Fokus.
        (nextPath === '/'
          ? (workspaceHeadingRef.current ??
            document.querySelector<HTMLElement>(
              '.step-panel:not([hidden]) .step-heading',
            ))
          : contentHeadingRef.current
        )?.focus();
      });
    },
    [locale, step],
  );

  const handleInternalLink = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, targetPath: string) => {
      if (
        event.button === 0 &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey
      ) {
        event.preventDefault();
        navigate(targetPath);
      }
    },
    [navigate],
  );

  const focusStep = useCallback((id: StepId, options?: FocusOptions) => {
    requestAnimationFrame(() => stepHeadingRefs.current.get(id)?.focus(options));
  }, []);

  const handleStepSelect = useCallback(
    (next: StepId, source: 'keyboard' | 'pointer') => {
      if (next === step) return;
      setStep(next);
      const url = new URL(window.location.href);
      url.searchParams.set(STEP_PARAM, next);
      window.history.pushState(null, '', url.toString());
      if (source === 'pointer') focusStep(next);
    },
    [step, focusStep],
  );

  return {
    step, activeContentPage, isUnknownRoute, navigate, handleInternalLink,
    focusStep, handleStepSelect, workspaceHeadingRef, contentHeadingRef, stepHeadingRefs,
  };
}
