import type { Ref } from 'react';
import { Picture } from '../components/Picture';
import CountUp from '../components/ui/CountUp';
import DecryptedText from '../components/ui/DecryptedText';
import { HeroBackdrop } from '../components/ui/HeroBackdrop';
import Magnet from '../components/ui/Magnet';
import RotatingText from '../components/ui/RotatingText';
import TiltedCard from '../components/ui/TiltedCard';
import { features, site } from '../config/site';
import { images } from '../data/images';
import { profile } from '../data/profile';
import { useIntroDone } from '../hooks/useIntroDone';
import { cx, external } from '../lib/cx';

interface HeroProps {
  /** Attached to the portrait so the nav knows when it has scrolled away. */
  portraitRef: Ref<HTMLElement>;
  /** Attached to the hero so the nav knows when it is over the dark hero. */
  heroRef?: Ref<HTMLElement>;
}

/** With a black hole behind it, the hero is dark in both themes. */
export const heroIsDark = features.heroBackdrop !== 'none';

/** Glyphs the name scrambles through: the terminal intro's character set. */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]#$%&*+=';

export function Hero({ portraitRef, heroRef }: HeroProps) {
  const fx = features.hero;
  // Hold every effect until the welcome intro lifts, so none play unseen.
  const ready = useIntroDone();

  const portrait = (
    <Picture
      image={images.headshot}
      alt={`Portrait of ${site.name}`}
      imgClassName="hero-photo"
      fetchPriority="high"
    />
  );

  const resume = (
    <a className="btn" href={site.resume} {...external}>
      View résumé
    </a>
  );

  return (
    <header className={cx('hero', heroIsDark && 'hero-dark')} ref={heroRef}>
      {heroIsDark && <HeroBackdrop />}
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">
            {fx.rotatingKicker ? (
              <RotatingText
                texts={profile.kickers}
                auto={ready}
                rotationInterval={2600}
                staggerDuration={0.018}
                mainClassName="hero-kicker-rotate"
              />
            ) : (
              profile.kicker
            )}
          </p>
          <h1 className="hero-title">
            <span className="mask">
              <span className="mask-in">
                {fx.decryptName ? (
                  <DecryptedText
                    text={site.name}
                    play={ready}
                    sequential
                    speed={42}
                    characters={GLYPHS}
                    scrambleColor="var(--link)"
                  />
                ) : (
                  site.name
                )}
              </span>
            </span>
          </h1>
          <p className="hero-lead">{profile.lead}</p>
          <div className="actions">
            {fx.magnetResume ? (
              <Magnet padding={48} magnetStrength={4} maxOffset={8}>
                {resume}
              </Magnet>
            ) : (
              resume
            )}
            <a className="link-arrow" href={site.github.url} {...external}>
              GitHub
            </a>
          </div>
          {fx.stats && (
            <dl className="hero-stats">
              {profile.stats.map(({ value, suffix, label }) => (
                <div className="hero-stat" key={label}>
                  <dt>{label}</dt>
                  <dd>
                    <CountUp to={value} suffix={suffix} separator="," duration={1.6} startWhen={ready} />
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {/* The portrait is the top card of a small deck; the two cards behind
            it are the project screenshots shown further down, so they are
            decorative here and hidden from assistive tech. */}
        <div className="hero-deck">
          {features.heroDeck && (
            <>
              <Picture image={images.flightwatch} alt="" className="deck-card deck-card-a" hidden />
              <Picture image={images.cinemabook} alt="" className="deck-card deck-card-b" hidden />
            </>
          )}
          <figure className={cx('hero-figure', fx.tiltPortrait && 'hero-figure-tilt')} ref={portraitRef}>
            {fx.tiltPortrait ? (
              <TiltedCard
                containerWidth="100%"
                containerHeight="100%"
                imageWidth="100%"
                imageHeight="100%"
                radius="var(--radius-lg)"
                rotateAmplitude={10}
                scaleOnHover={1.04}
                glare={0.4}
                shadow={0.3}
                parallax={0}
                showTooltip={false}
                intro={false}
                gyroscope={false}
              >
                {portrait}
              </TiltedCard>
            ) : (
              portrait
            )}
          </figure>
        </div>
      </div>

      <div className="container">
        <dl className="facts">
          {profile.facts.map(({ label, value }) => (
            <div className="fact" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
