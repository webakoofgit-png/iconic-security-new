import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, Phone, ShieldCheck, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { consultation, pages, services } from '../app/navigation';
import { companyContact } from '../features/clientCopy';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const menuButton = useRef(null);
  const servicesButton = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  function closeOnEscape(event) {
    if (event.key !== 'Escape') return;
    if (servicesOpen) {
      setServicesOpen(false);
      servicesButton.current.focus();
    } else if (menuOpen) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  const isHeaderVisible = !isHome || scrolled || menuOpen || servicesOpen || focusWithin;
  const activeService = services.find(({ path }) => path === location.pathname);
  const consultationPath = activeService
    ? `${consultation.path}?${new URLSearchParams({ service: activeService.path.slice(activeService.path.lastIndexOf('/') + 1) })}`
    : consultation.path;

  return (
    <header
      className={`site-header${isHome ? ' site-header--scroll-reveal' : ''}${isHome && isHeaderVisible ? ' is-visible' : ''}`}
      onKeyDown={closeOnEscape}
      onFocus={() => setFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setFocusWithin(false);
        }
      }}
    >
      <div className="header-topbar">
        <div className="shell header-topbar-inner">
          <span className="header-credential">
            <ShieldCheck size={14} aria-hidden="true" />
            PSARA Licensed &amp; ISO 9001 Certified &middot; Pune HQ &middot; Pan-India Operations
          </span>
          <a className="header-phone" href={companyContact.phoneHref}>
            <Phone size={13} aria-hidden="true" />
            24&times;7 Operations Desk: {companyContact.phone}
          </a>
        </div>
      </div>

      <div className="shell header-inner">
        <Link to="/" className="wordmark" aria-label="Iconic Security home">
          <img src="/images/iconic-logo-white.png" alt="Iconic Security Services Pvt. Ltd." width="773" height="227" />
        </Link>
        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-controls="site-navigation"
          aria-expanded={menuOpen}
          onClick={() => {
            setMenuOpen(!menuOpen);
            setServicesOpen(false);
          }}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
          <ul>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li
              className="service-menu"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
              }}
            >
              <button
                ref={servicesButton}
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="service-navigation"
                onClick={() => setServicesOpen(!servicesOpen)}
              >
                Services <ChevronDown size={15} aria-hidden="true" />
              </button>
              <ul id="service-navigation" hidden={!servicesOpen}>
                <li><NavLink to="/services" end>All Services &amp; Divisions</NavLink></li>
                {services.map(({ path, title }) => (
                  <li key={path}><NavLink to={path}>{title}</NavLink></li>
                ))}
              </ul>
            </li>
            {pages.slice(1, 4).map(({ path, title }) => (
              <li key={path}><NavLink to={path}>{title}</NavLink></li>
            ))}
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
          <Link className="button button-gold" to={consultationPath}>
            {consultation.title}<ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
