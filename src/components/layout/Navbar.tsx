import { StudioAudio } from './StudioAudio';
import { observeStory, visitCollection } from '../../animations/story';
import { useEffect, useState } from 'react';

import { BRAND, NAV_ITEMS, type NavItem } from '../../config/brand';
import { BrandMark } from './BrandMark';

export type ExperienceMode = 'hero' | 'reveal' | 'engineering' | 'configurator';

interface NavbarProps {
  experienceMode: ExperienceMode | 'collection';
  onConfigure: () => void;
  onEnterHero: () => void;
  onStartReveal: () => void;
  onStartEngineering: () => void;
  onBook: () => void;
}

export function Navbar({
  experienceMode,
  onConfigure,
  onEnterHero,
  onStartReveal,
  onStartEngineering,
  onBook,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNavId, setActiveNavId] = useState<string>('hero');

  useEffect(() => {
    return observeStory((journey) => {
      const next =
        journey < 0.05 || journey >= 0.99
          ? 'hero'
          : journey < 0.635
            ? 'reveal'
            : journey < 0.90
              ? 'engineering'
              : 'configurator';
      setActiveNavId((prev) => (prev === next ? prev : next));
    });
  }, []);


  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [mobileOpen]);

  const isNavItemActive = (item: NavItem) => activeNavId === item.id;

  const handleNavClick = (item: NavItem) => {
    setMobileOpen(false);
    if (item.id === 'hero') {
      onEnterHero();
      return;
    }
    if (item.id === 'reveal') {
      onStartReveal();
      return;
    }
    if (item.id === 'engineering') {
      onStartEngineering();
      return;
    }
    if (item.id === 'collection') return visitCollection();
    if (item.id === 'configurator') return onConfigure();
  };

  const handleBookViewing = () => {
    setMobileOpen(false);
    onBook();
  };

  return (
    <>
      <header className="site-header" data-mode={experienceMode}>
        <div className="site-header__inner">
          <a
            href="#hero"
            className="brand-link"
            aria-label={`${BRAND.name} — Home`}
            onClick={(event) => {
              event.preventDefault();
              setMobileOpen(false);
              onEnterHero();
            }}
          >
            <BrandMark />
            <span className="brand-wordmark">
              <span className="brand-wordmark__primary">APEX</span>
              <span className="brand-wordmark__sub">{BRAND.tagline}</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary Navigation">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => {
                const active = isNavItemActive(item);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`nav-item__btn${active ? ' nav-item__btn--active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => handleNavClick(item)}
                    >
                      <span className="nav-item__index">{item.index}</span>
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <StudioAudio />
            <button type="button" className="header-cta" onClick={handleBookViewing}>
              <span>Book a viewing</span>
              <span className="header-cta__arrow" aria-hidden="true">{"\u2197"}</span>
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              <span className="menu-toggle__bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Site navigation">
          <ul className="mobile-drawer__list">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`mobile-drawer__btn${active ? ' mobile-drawer__btn--active' : ''}`}
                    onClick={() => handleNavClick(item)}
                  >
                    <span className="mobile-drawer__index">{item.index}</span>
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mobile-drawer__footer">
            <button type="button" className="btn-primary" onClick={handleBookViewing}>
              <span>BOOK A VIEWING</span>
            </button>
            <span className="t-eyebrow">{BRAND.location}</span>
          </div>
        </div>
      )}
    </>
  );
}
