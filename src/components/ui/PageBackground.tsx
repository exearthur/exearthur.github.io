import { useEffect, useState, type ComponentType } from 'react';
import { features, type BackgroundStyle } from '../../config/site';
import { useIntroDone } from '../../hooks/useIntroDone';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { useDarkScheme } from './sectionItems';

/** Set on <html> while a background is showing; the grey bands go see-through. */
export const PAGE_BG_CLASS = 'has-page-bg';

/** What each background layer receives. */
export interface BackgroundLayerProps {
  /** 0 at the top of the page, 1 at the bottom. */
  progress: number;
  dark: boolean;
}

const loaders: Record<Exclude<BackgroundStyle, 'none'>, () => Promise<{ default: ComponentType<BackgroundLayerProps> }>> = {
  topography: () => import('./backgrounds/TopographyLayer'),
  threads: () => import('./backgrounds/ThreadsLayer'),
};

/** `features.background`, unless the URL asks for another (?bg=threads). */
function chosenStyle(): BackgroundStyle {
  const asked = new URLSearchParams(window.location.search).get('bg');
  return asked === 'topography' || asked === 'threads' || asked === 'none' ? asked : features.background;
}

/**
 * The animated layer fixed behind the whole page (`features.background`).
 * Browser-only: nothing is prerendered, and the layer's code is fetched as
 * its own chunk once the welcome intro has lifted, so it never delays the
 * first paint. Each layer pauses itself off screen and in hidden tabs, and
 * holds still for reduced motion.
 */
export function PageBackground() {
  const ready = useIntroDone();
  const progress = useScrollProgress();
  const dark = useDarkScheme();
  const [Layer, setLayer] = useState<ComponentType<BackgroundLayerProps> | null>(null);

  useEffect(() => {
    if (!ready) return;
    const style = chosenStyle();
    if (style === 'none') return;
    let cancelled = false;
    loaders[style]()
      .then((module) => {
        if (cancelled) return;
        document.documentElement.classList.add(PAGE_BG_CLASS);
        setLayer(() => module.default);
      })
      .catch(() => {
        // Chunk failed to load: the page simply stays plain.
      });
    return () => {
      cancelled = true;
      document.documentElement.classList.remove(PAGE_BG_CLASS);
    };
  }, [ready]);

  if (!Layer) return null;
  return (
    <div className="page-bg" aria-hidden="true">
      <Layer progress={progress} dark={dark} />
    </div>
  );
}
