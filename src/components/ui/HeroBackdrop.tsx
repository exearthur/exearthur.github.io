import { useEffect, useRef, useState, type ComponentType } from 'react';
import { features, type HeroBackdropStyle } from '../../config/site';
import { useIntroDone } from '../../hooks/useIntroDone';
import { useMediaQuery } from '../../hooks/useMediaQuery';

/** What each black-hole layer receives. */
export interface HeroBackdropLayerProps {
  /** 0 with the hero at the top of the page, 1 once it has scrolled away. */
  progress: number;
  /** Phone layout: the portrait sits above the copy instead of beside it. */
  compact: boolean;
}

const loaders: Record<
  Exclude<HeroBackdropStyle, 'none'>,
  () => Promise<{ default: ComponentType<HeroBackdropLayerProps> }>
> = {
  etched: () => import('./blackholes/EtchedLayer'),
  singularity: () => import('./blackholes/SingularityLayer'),
};

/** `features.heroBackdrop`, unless the URL asks for another (?hole=singularity). */
function chosenStyle(): HeroBackdropStyle {
  const asked = new URLSearchParams(window.location.search).get('hole');
  return asked === 'etched' || asked === 'singularity' || asked === 'none'
    ? asked
    : features.heroBackdrop;
}

/**
 * The black hole behind the hero (`features.heroBackdrop`). Browser-only and
 * fetched as its own chunk once the welcome intro lifts; until then, and
 * without JavaScript, the hero is simply dark. Scrolling the hero away feeds
 * `progress` to the layer, which pulls the view in toward the horizon.
 */
export function HeroBackdrop() {
  const ready = useIntroDone();
  const compact = useMediaQuery('(max-width: 734px)');
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [Layer, setLayer] = useState<ComponentType<HeroBackdropLayerProps> | null>(null);

  useEffect(() => {
    if (!ready) return;
    const style = chosenStyle();
    if (style === 'none') return;
    let cancelled = false;
    loaders[style]()
      .then((module) => {
        if (!cancelled) setLayer(() => module.default);
      })
      .catch(() => {
        // Chunk failed to load: the hero simply stays dark.
      });
    return () => {
      cancelled = true;
    };
  }, [ready]);

  // How far the hero has scrolled out of view, at most once per frame.
  useEffect(() => {
    if (!Layer) return;
    const hero = ref.current?.parentElement;
    if (!hero) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      setProgress(Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1))));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [Layer]);

  return (
    <div className="hero-backdrop" ref={ref} aria-hidden="true">
      {Layer && <Layer progress={progress} compact={compact} />}
    </div>
  );
}
