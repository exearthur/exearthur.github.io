import { useMemo } from 'react';
import { useMediaQuery } from '../../../hooks/useMediaQuery';
import type { HeroBackdropLayerProps } from '../HeroBackdrop';
import SingularityHorizon, { type SingularityState } from './SingularityHorizon';

/**
 * Singularity Horizon behind a dark header. Scrolling it away dives the
 * camera in toward the disk plane while the disk tightens and brightens.
 * On the home hero drag-to-orbit is off (the copy covers most of it, and on
 * phones it would swallow the scroll); behind the contact page's short
 * header a mouse or trackpad can drag it round, while touch still scrolls.
 */
export default function SingularityLayer({ progress, compact, placement }: HeroBackdropLayerProps) {
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const contact = placement === 'contact';
  const states = useMemo<SingularityState[]>(
    () => [
      {
        morph: 0.1 + progress * 0.8,
        compression: 1 - progress * 0.35,
        intensity: 0.8 + progress * 1.6,
        orbit: 1 + progress * 1.5,
        spin: 0.08,
        camDistance: (contact ? 78 : 85) - progress * 32,
        camHeight: (contact ? 30 : 25) - progress * 16,
      },
    ],
    [progress, contact],
  );
  return (
    <SingularityHorizon
      height="100%"
      states={states}
      interval={0}
      particles={compact ? 3000 : 5000}
      interactive={contact && finePointer}
      className={contact ? 'singularity-horizon-contact' : 'singularity-horizon-hero'}
    />
  );
}
