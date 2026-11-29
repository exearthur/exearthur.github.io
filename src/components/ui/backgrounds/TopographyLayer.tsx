import type { BackgroundLayerProps } from '../PageBackground';
import Topography from './Topography';

/**
 * Contour-line landscape behind the page. Scrolling down tips the camera
 * from a low view across the hills to looking straight down at the map,
 * and flattens the terrain a little on the way.
 */
export default function TopographyLayer({ progress, dark }: BackgroundLayerProps) {
  return (
    <Topography
      color={dark ? '#2997ff' : '#0071e3'}
      lightMode={!dark}
      opacity={dark ? 0.55 : 0.32}
      glow={dark ? 0.45 : 0.2}
      tilt={26 + progress * 50}
      elevation={1.15 - progress * 0.45}
      lineCount={20}
      speed={0.16}
      morph={0.15}
      fog={0.4}
      mouseInteraction
      hoverEffect="lift"
      clickEffect="pulse"
      dpr={1.25}
    />
  );
}
