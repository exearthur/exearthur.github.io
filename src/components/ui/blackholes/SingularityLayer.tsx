import { useMemo } from 'react';
import type { HeroBackdropLayerProps } from '../HeroBackdrop';
import SingularityHorizon, { type SingularityState } from './SingularityHorizon';

/**
 * Singularity Horizon behind the hero. Scrolling the hero away dives the
 * camera in toward the disk plane while the disk tightens and brightens.
 * Drag-to-orbit is off: on phones it would swallow the scroll.
 */
export default function SingularityLayer({ progress, compact }: HeroBackdropLayerProps) {
  const states = useMemo<SingularityState[]>(
    () => [
      {
        morph: 0.1 + progress * 0.8,
        compression: 1 - progress * 0.35,
        intensity: 0.8 + progress * 1.6,
        orbit: 1 + progress * 1.5,
        spin: 0.08,
        camDistance: 85 - progress * 32,
        camHeight: 25 - progress * 16,
      },
    ],
    [progress],
  );
  return (
    <SingularityHorizon
      height="100%"
      states={states}
      interval={0}
      particles={compact ? 3000 : 5000}
      interactive={false}
      className="singularity-horizon-hero"
    />
  );
}
