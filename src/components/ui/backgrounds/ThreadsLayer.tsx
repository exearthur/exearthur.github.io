import type { BackgroundLayerProps } from '../PageBackground';
import Threads from './Threads';

/**
 * Flowing threads behind the page. Scrolling down swings them from a rising
 * diagonal to a falling one and calms their waves; the pointer parts them.
 */
export default function ThreadsLayer({ progress, dark }: BackgroundLayerProps) {
  return (
    <Threads
      color={dark ? '#2997ff' : '#0071e3'}
      accentColor={dark ? '#64d2ff' : '#5e5ce6'}
      opacity={dark ? 0.6 : 0.28}
      angle={22 - progress * 44}
      amplitude={1.6 - progress * 0.7}
      distance={0.45}
      lineCount={70}
      speed={0.5}
      parting={0.5}
      enableMouseInteraction
      fade={0.1}
    />
  );
}
