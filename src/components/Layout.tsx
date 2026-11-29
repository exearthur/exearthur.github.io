import type { ReactNode } from 'react';
import { features } from '../config/site';
import { useSpotlight } from '../hooks/useSpotlight';
import { Footer } from './Footer';
import { Nav, type PageId } from './Nav';
interface LayoutProps {
  page: PageId;
  showAvatar: boolean;
  /** The nav pill is over a dark area (the dark hero): use its dark style. */
  navOnDark?: boolean;
  children: ReactNode;
}

/** The frame every page shares: skip link, sticky nav, main area, footer. */
export function Layout({ page, showAvatar, navOnDark = false, children }: LayoutProps) {
  useSpotlight(features.spotlight);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav page={page} showAvatar={showAvatar} onDark={navOnDark} />
      <main id="main">{children}</main>
      <Footer page={page} />
    </>
  );
}
