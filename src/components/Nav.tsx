'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/data/site';

const leftLinks = [
  { id: 'home-section', label: 'Home' },
  { id: 'portfolio-section', label: 'Portfolio' },
  { id: 'about-section', label: 'About' },
  { id: 'services-section', label: 'Services' },
] as const;

const rightLinks = [
  { id: 'skills-section', label: 'Skills' },
  { id: 'achievements-section', label: 'Achievements' },
  { id: 'contact-section', label: 'Contact' },
] as const;

const allLinks = [...leftLinks, ...rightLinks];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home-section');
  const isHome = pathname === '/';
  const active = isHome ? activeSection : 'portfolio-section';

  useEffect(() => {
    document.body.classList.toggle('offcanvas', open);
    return () => document.body.classList.remove('offcanvas');
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const sections = allLinks
      .map((link) => document.getElementById(link.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const renderAnchor = (id: string, label: string) => {
    const href = isHome ? `#${id}` : `/#${id}`;

    return (
      <a
        href={href}
        className={`nav-link${active === id ? ' active' : ''}`}
        aria-current={active === id ? 'true' : undefined}
        onClick={(event) => {
          if (isHome) {
            const target = document.getElementById(id);
            if (target) {
              event.preventDefault();
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
              window.history.replaceState(null, '', `#${id}`);
            }
          }
          setOpen(false);
        }}
      >
        {label}
      </a>
    );
  };

  return (
    <>
      <nav className={`unslate_co--site-mobile-menu${open ? ' is-open' : ''}`}>
        <div className="close-wrap d-flex">
          <a
            href="#"
            className="d-flex ml-auto js-menu-toggle"
            onClick={(event) => {
              event.preventDefault();
              setOpen(false);
            }}
            aria-label="Close menu"
          >
            <span className="close-label">Close</span>
            <div className="close-times">
              <span className="bar1" />
              <span className="bar2" />
            </div>
          </a>
        </div>
        <div className="site-mobile-inner">
          <ul className="site-nav-ul">
            {allLinks.map((link) => (
              <li key={link.id}>{renderAnchor(link.id, link.label)}</li>
            ))}
          </ul>
        </div>
      </nav>

      <nav className={`unslate_co--site-nav site-nav-target${scrolled ? ' scrolled' : ''}`}>
        <div className="container">
          <div className="row align-items-center justify-content-between text-left">
            <div className="col-md-5 text-right">
              <ul className="site-nav-ul js-clone-nav text-left d-none d-lg-inline-block">
                {leftLinks.map((link) => (
                  <li key={link.id}>{renderAnchor(link.id, link.label)}</li>
                ))}
              </ul>
            </div>

            <div className="site-logo pos-absolute">
              <Link href="/" className="unslate_co--site-logo">
                {site.shortName}
                <span>.</span>
              </Link>
            </div>

            <div className="col-md-5 text-right text-lg-left">
              <ul className="site-nav-ul js-clone-nav text-left d-none d-lg-inline-block">
                {rightLinks.map((link) => (
                  <li key={link.id}>{renderAnchor(link.id, link.label)}</li>
                ))}
              </ul>

              <ul className="site-nav-ul-none-onepage text-right d-inline-block d-lg-none">
                <li>
                  <a
                    href="#"
                    className="js-menu-toggle"
                    onClick={(event) => {
                      event.preventDefault();
                      setOpen(true);
                    }}
                  >
                    Menu
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
