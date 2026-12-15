import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Flame, Landmark, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../app/navigation';
import {
  additionalServices,
  bankingSupport,
  companyContact,
  facilityBouquet,
  firefightingPackage,
  securitySpecialties,
  transportLogistics,
} from './clientCopy';

export function Page({ title, heading = title, eyebrow, children }) {
  useEffect(() => {
    document.title = title === 'Iconic Security' ? title : title + ' | Iconic Security';
  }, [title]);

  return (
    <section className="shell page">
      {eyebrow && <p className="page-eyebrow">{eyebrow}</p>}
      <h1>{heading}</h1>
      {children}
    </section>
  );
}

export function ServicesOverview() {
  return (
    <Page
      title="Our Services"
      eyebrow="Integrated Security & Facility Solutions"
    >
      <p>
        {companyContact.legalName} provides end-to-end manpower, Quick Reaction Teams, facility management,
        banking logistics, firefighting, pest control, and electronic surveillance across India.
      </p>

      <ul className="service-list">
        {services.map(({ path, title, description }) => (
          <li key={path}>
            <h2><Link to={path}>{title} <ArrowUpRight size={18} aria-hidden="true" /></Link></h2>
            <p>{description}</p>
          </li>
        ))}
      </ul>

      <section className="company-section" aria-labelledby="additional-services-title">
        <h2 id="additional-services-title">Specialized Divisions</h2>
        <div className="company-grid">
          {additionalServices.map(([title, description]) => (
            <article className="company-card" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="company-split-panel" aria-labelledby="banking-logistics-title">
        <div className="company-dark-card">
          <p className="panel-eyebrow"><Landmark size={15} aria-hidden="true" /> Banking &amp; Cash Logistics</p>
          <h2 id="banking-logistics-title">{bankingSupport.title}</h2>
          <p>{bankingSupport.summary}</p>
          <ul className="checklist-grid">
            {bankingSupport.items.map((item) => (
              <li key={item}><CheckCircle2 size={15} aria-hidden="true" /><span>{item}</span></li>
            ))}
          </ul>
        </div>

        <div className="company-stack">
          <div className="company-card">
            <p className="panel-eyebrow-dark"><Truck size={15} aria-hidden="true" /> Fleet &amp; Cargo</p>
            <h3>{transportLogistics.title}</h3>
            <p>{transportLogistics.summary}</p>
            <ul className="checklist-list">
              {transportLogistics.items.map((item) => (
                <li key={item}><CheckCircle2 size={15} aria-hidden="true" /><span>{item}</span></li>
              ))}
            </ul>
          </div>

          <div className="company-card">
            <p className="panel-eyebrow-dark"><Flame size={15} aria-hidden="true" /> Fire Safety &amp; Drills</p>
            <h3>{firefightingPackage.title}</h3>
            <p>{firefightingPackage.summary}</p>
            <Link className="card-link" to="/services/facility-management">
              View Fire Fighting &amp; Training details <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="company-section" aria-labelledby="full-scope-title">
        <h2 id="full-scope-title">Complete Service Directory</h2>
        <div className="company-grid">
          <article className="company-card">
            <h3>14 Security Categories</h3>
            <ul className="pill-cloud">
              {securitySpecialties.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <Link className="card-link" to="/services/security">Explore Security Services <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </article>
          <article className="company-card">
            <h3>17 Facility Management Services</h3>
            <ul className="pill-cloud">
              {facilityBouquet.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <Link className="card-link" to="/services/facility-management">Explore Facility Management <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </article>
        </div>
      </section>
    </Page>
  );
}
