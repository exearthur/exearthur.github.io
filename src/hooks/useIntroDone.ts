import { useEffect, useState } from 'react';
import { INTRO_CLASS } from '../components/ui/Intro';

/**
 * False while the welcome intro covers the page, true from the moment it
 * starts to lift (or straight away when it isn't playing). Lets hero effects
 * wait until they can actually be seen.
 *
 * Starts false on the server and the first client render, so hydration
 * matches the prerendered HTML.
 */
export function useIntroDone(): boolean {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains(INTRO_CLASS)) {
      setDone(true);
      return;
    }
    const observer = new MutationObserver(() => {
      if (!root.classList.contains(INTRO_CLASS)) {
        setDone(true);
        observer.disconnect();
      }
    });
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return done;
}
