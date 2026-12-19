import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../config/site';
import { Brand } from './Brand';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#top');
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setMobileOpen(false);

  useEffect(() => {
    const sections = [...siteConfig.navLinks.map((link) => link.href), '#contact']
      .map((href) => document.querySelector(href));
    function update() {
      setScrolled(window.scrollY > 15);
      const current = sections.findLast((section) => section && section.getBoundingClientRect().top <= 110);
      setActive(current ? '#' + current.id : '#top');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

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
      className={`site-header${scrolled || mobileOpen ? ' solid' : ''}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className="container-main header-inner">
        <Brand onClick={close} />
        <a className="button button-dark header-contact" href="#contact" onClick={close}>
          Let’s talk <ArrowUpRight size={18} />
        </a>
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
            <a key={href} href={href} aria-current={active === href ? 'location' : undefined} onClick={close}>
              {label}
            </a>
          ))}
        </nav>
      </div>
      {mobileOpen && <button className="menu-shade" aria-label="Dismiss menu" onClick={close} tabIndex={-1} />}
    </header>
  );
}
