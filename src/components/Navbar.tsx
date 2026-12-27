import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { Brand } from './Brand';

export function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setMobileOpen(false);
  const isHome = pathname === '/';

  useEffect(() => {
    function update() {
      setScrolled(window.scrollY > 15);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
    };
  }, []);

  useEffect(() => {
    close();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        close();
        toggle.current?.focus();
      }
    }
    window.addEventListener('keydown', escape);
    window.addEventListener('resize', close);
    return () => {
      window.removeEventListener('keydown', escape);
      window.removeEventListener('resize', close);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`site-header${!isHome || scrolled || mobileOpen ? ' solid' : ''}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className="container-main header-inner">
        <Brand onClick={close} />

        <div className="header-actions">
          <Link className="header-ghost-link" to="/contact" onClick={close}>
            Contact
          </Link>
          <Link className="button button-primary header-contact" to="/contact" onClick={close}>
            Start a project <ArrowRight size={16} />
          </Link>
        </div>

        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls="site-nav"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>

        <nav id="site-nav" className={mobileOpen ? 'open' : ''} aria-label="Main">
          {siteConfig.navLinks.map(({ label, href }) => (
            <NavLink key={href} to={href} end={href === '/'} onClick={close}>
              {label}
            </NavLink>
          ))}
          <Link className="nav-mobile-cta" to="/contact" onClick={close}>
            Start a project <ArrowRight size={16} />
          </Link>
        </nav>
      </div>
      {mobileOpen && <button className="menu-shade" aria-label="Dismiss menu" onClick={close} tabIndex={-1} />}
    </header>
  );
}
