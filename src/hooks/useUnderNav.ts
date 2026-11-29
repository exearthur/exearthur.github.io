import { useInView } from './useInView';
import { useMediaQuery } from './useMediaQuery';

/**
 * Whether an element (a dark hero) is under the floating nav pill, so the
 * pill can switch to its dark style. The pill sits at the top on wider
 * screens and at the bottom on phones, so this watches the strip of the
 * viewport where it actually is. Attach the returned ref to the element.
 */
export function useUnderNav<T extends Element>() {
  const navAtBottom = useMediaQuery('(max-width: 734px)');
  return useInView<T>({
    rootMargin: navAtBottom ? '-92% 0px 0px 0px' : '0px 0px -92% 0px',
    initial: true,
  });
}
