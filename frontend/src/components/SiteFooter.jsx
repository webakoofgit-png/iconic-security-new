import { MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { consultation, pages, services } from '../app/navigation';
import { companyContact } from '../features/clientCopy';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Link to="/" className="wordmark" aria-label="Iconic Security home">
            <img src="/images/iconic-logo-white.png" alt="Iconic Security Services Pvt. Ltd." width="773" height="227" loading="lazy" />
          </Link>
          <p className="footer-motto">{companyContact.motto}</p>
          <p>
            {companyContact.legalName} — integrated security guarding, Quick Reaction Teams, facility management,
            banking support, pest control, and electronic surveillance across India.
          </p>
          <ul className="footer-meta">
            <li><MapPin size={15} aria-hidden="true" /><span>Headquarters: {companyContact.headquarters}</span></li>
            <li><Phone size={15} aria-hidden="true" /><a href={companyContact.phoneHref}>24&times;7 Helpline: {companyContact.phone}</a></li>
            <li><ShieldCheck size={15} aria-hidden="true" /><span>PSARA Licensed &middot; Maharashtra Shop Act 1948</span></li>
          </ul>
        </div>

        <nav aria-label="Service links">
          <h2>Services</h2>
          <ul>
            <li><Link to="/services">All Services &amp; Divisions</Link></li>
            {services.map(({ path, title }) => <li key={path}><Link to={path}>{title}</Link></li>)}
          </ul>
        </nav>

        <nav aria-label="Company links">
          <h2>Company</h2>
          <ul>{[...pages, consultation].map(({ path, title }) => <li key={path}><Link to={path}>{title}</Link></li>)}</ul>
        </nav>
      </div>

      <div className="footer-bottom">
        <div className="shell footer-bottom-inner">
          <span>&copy; {new Date().getFullYear()} {companyContact.legalName}. All rights reserved.</span>
          <span>Serving Maharashtra, U.P., Bihar, Goa, NCR &amp; Delhi, and Pan-India Sites</span>
        </div>
      </div>
    </footer>
  );
}
