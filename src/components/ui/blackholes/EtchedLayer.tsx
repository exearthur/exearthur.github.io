import { useMemo } from 'react';
import type { HeroBackdropLayerProps } from '../HeroBackdrop';
import EtchedAccretion, { type AccretionParams } from './EtchedAccretion';

/**
 * Etched Accretion behind the hero, in the blue "glacier" palette. As the
 * hero scrolls away the horizon swells, the disk tips toward edge-on and the
 * crown flares: the view falls in.
 */
export default function EtchedLayer({ progress, compact }: HeroBackdropLayerProps) {
  const params = useMemo<Partial<AccretionParams>>(
    () => ({
      // Desktop: above the portrait deck, clear of the name. Phones: above the
      // portrait, which sits at the top.
      center: compact ? [0.5, 0.11] : [0.6, 0.2],
      holeSize: (compact ? 0.04 : 0.058) * (1 + progress * 0.8),
      inclination: 0.26 - progress * 0.1,
      flare: 1 + progress * 0.8,
      exposure: 1.2 - progress * 0.3,
      vignette: 0.4,
      grain: 0.7,
    }),
    [progress, compact],
  );
  // Reactivity 2.4: the disk leans and shifts well over twice as far with the
  // pointer, and holding it down swells, flares and spins it much harder.
  return (
    <EtchedAccretion
      height="100%"
      preset="glacier"
      params={params}
      reactivity={2.4}
      renderScale={0.9}
    />
  );
}
