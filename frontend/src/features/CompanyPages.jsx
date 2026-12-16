import { useState } from 'react';
import { ArrowUpRight, Award, CheckCircle2, MapPin, Phone, Quote, ShieldCheck } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { consultation, services } from '../app/navigation';
import { Page } from './Pages';
import { RecruitmentForm } from './careers/RecruitmentForm';
import { IndiaPresenceMap } from '../components/IndiaPresenceMap';
import {
  additionalServices,
  companyContact,
  companyCredentials,
  companyIntroduction,
  companyStats,
  companyValues,
  founderThoughts,
  homeDifferentiators,
  industriesServed,
  whyUsPillars,
} from './clientCopy';
import './companyPages.css';

const serviceNames = services.map(({ title }) => title);

const articles = [
  {
    title: 'Planning security coverage & QRT deployment for a new site',
    body: 'Map staff and visitor gates, material loading bays, and after-hours zones. Identify where static guards, mobile patrols, or a 3-shift Quick Reaction Team should be stationed and define escalation protocols.',
    service: services[0],
  },
  {
    title: 'Preparing for a pest control inspection & preventive plan',
    body: 'Note signs of cockroach, termite, rodent, bed-bug, or wood-borer activity across residences, warehouses, hotels, or commercial complexes so technicians can inspect entry points and schedule targeted treatment.',
    service: services[2],
  },
  {
    title: 'What to include in a CCTV & control-room brief',
    body: 'List entrances, construction perimeters, parking zones, and cash-handling areas that need live monitoring, wireless cameras, or playback retention aligned with on-site guards.',
    service: services[3],
  },
];

function Action({ to, children }) {
  return <Link className="button button-gold" to={to}>{children}<ArrowUpRight size={16} aria-hidden="true" /></Link>;
}

function ServiceCards() {
  return (
    <div className="company-grid">
      {services.map(({ path, title, description }) => (
        <article className="company-card" key={path}>
          <h3>{title}</h3>
          <p>{description}</p>
          <Link className="card-link" to={path}>Explore {title} <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </article>
      ))}
    </div>
  );
}

function About() {
  return (
    <Page
      title="About Us"
      heading={companyContact.legalName}
      eyebrow="Established 2007 · Pune, Maharashtra"
    >
      <div className="about-hero-split">
        <div className="about-hero-copy">
          <p className="about-lead">{companyIntroduction}</p>
          <div className="about-hero-actions">
            <Action to={consultation.path}>{consultation.title}</Action>
            <Link className="card-link about-profile-link" to="/company-profile">
              View printable company profile <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <figure className="about-visual-frame">
          <img
            src="/images/about/about-hero.jpg"
            alt="Uniformed Iconic Security corporate officers in a modern lobby"
            width="1376"
            height="768"
          />
          <figcaption>
            <ShieldCheck size={17} aria-hidden="true" />
            <span>10,000+ Trained Security &amp; Facility Personnel Across India</span>
          </figcaption>
        </figure>
      </div>

      <div className="company-stats-row">
        {companyStats.map(({ value, label, detail }) => (
          <div className="company-stat" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
            <p>{detail}</p>
          </div>
        ))}
      </div>

      <section className="founder-spotlight founder-spotlight-visual" aria-labelledby="founder-heading">
        <div className="founder-portrait">
          <img
            src="/images/about/about-founder.jpg"
            alt="Executive security leadership portrait representing Indian Army discipline"
            width="1200"
            height="896"
            loading="lazy"
          />
        </div>
        <div className="founder-meta">
          <p className="panel-eyebrow"><Award size={15} aria-hidden="true" /> Thoughts of Founder</p>
          <h2 id="founder-heading">{companyContact.founder.name}</h2>
          <p className="founder-role">{companyContact.founder.title}</p>
          <p className="founder-exp">{companyContact.founder.experience}</p>
          <p className="founder-motto"><Quote size={16} aria-hidden="true" /> {companyContact.motto}</p>
          <div className="founder-body">
            {founderThoughts.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <section className="company-section" aria-labelledby="values-heading">
        <div className="about-ops-split">
          <div>
            <h2 id="values-heading" className="about-section-heading">Mission, Vision &amp; Operational Standards</h2>
            <p className="about-section-sub">
              Every guard, supervisor, and facility team operates under strict multi-level background verification,
              structured induction training, and 24&times;7 control-room oversight.
            </p>
            <figure className="about-visual-frame about-ops-photo">
              <img
                src="/images/about/about-operations.jpg"
                alt="24x7 security operations control room and personnel shift briefing"
                width="1376"
                height="768"
                loading="lazy"
              />
              <figcaption>
                <Award size={17} aria-hidden="true" />
                <span>24&times;7 Control Room Monitoring &amp; Night Surprise Audits</span>
              </figcaption>
            </figure>
          </div>
          <div className="about-values-stack">
            {companyValues.map(([title, description]) => (
              <article className="company-card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="company-section" aria-labelledby="credentials-heading">
        <h2 id="credentials-heading">Statutory Licensing &amp; Credentials</h2>
        <div className="company-grid">
          {companyCredentials.map(({ title, detail }) => (
            <article className="company-card company-card-accent" key={title}>
              <ShieldCheck size={22} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="company-section" aria-labelledby="why-us-heading">
        <h2 id="why-us-heading">Why Us</h2>
        <div className="company-grid">
          {whyUsPillars.map(([title, description]) => (
            <article className="company-card" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </Page>
  );
}

function Clientele() {
  return (
    <Page
      title="Clientele"
      heading="250+ clients across India"
      eyebrow="Pan-India Sector Coverage"
    >
      <p>
        Serving leading corporate houses, manufacturing plants, multinationals, banks, and government institutions
        across {companyContact.regions.join(', ')}.
      </p>

      <ul className="pill-cloud company-sector-pills">
        {industriesServed.map((industry) => <li key={industry}>{industry}</li>)}
      </ul>

      <IndiaPresenceMap />

      <div className="company-grid">
        <article className="company-card">
          <h3>Corporate Offices, IT &amp; Commercial Complexes</h3>
          <p>Static guarding, reception &amp; help-desk staffing, executive protection, centralized parking, housekeeping, and 24&times;7 CCTV monitoring.</p>
        </article>
        <article className="company-card">
          <h3>Industrial Plants, Warehouses &amp; Construction</h3>
          <p>Vehicle &amp; material gate checks, contractual staff frisking, mobile patrols, wireless CCTV, fire fighting drills, and mechanized sweeping.</p>
        </article>
        <article className="company-card">
          <h3>Banking, Retail, Hospitality &amp; Residential</h3>
          <p>Cash &amp; gold-in-transit, ATM caretaking, female security personnel, dog squads, guest-house pantry, property management, and pest control.</p>
        </article>
      </div>
      <Action to={consultation.path}>Discuss your site</Action>
    </Page>
  );
}

function Media() {
  return (
    <Page
      title="News & Media"
      heading="Operational guides & media centre"
      eyebrow="Site Planning Resources"
    >
      <p>Practical checklists to prepare your site brief for security deployment, facility management, pest control, or surveillance.</p>
      <div className="company-grid">
        {articles.map(({ title, body, service }) => (
          <article className="company-card" key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
            <Link className="card-link" to={service.path}>Explore {service.title} <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </article>
        ))}
      </div>
    </Page>
  );
}

function Careers() {
  return (
    <Page
      title="Careers"
      heading="Join our 10,000+ strong workforce"
      eyebrow="Respect, Training & Discipline"
    >
      <p>
        At {companyContact.legalName}, our staff are treated with respect and supported through structured induction,
        post-wise training, and statutory compliance including EPF &amp; ESI coverage.
      </p>
      <div className="company-grid">
        <article className="company-card">
          <h3>Security Operations &amp; QRT</h3>
          <p>Static guards, armed gunmen, female security staff, bouncers, mobile patrol drivers, shift supervisors, and QRT units.</p>
        </article>
        <article className="company-card">
          <h3>Facility &amp; Engineering Services</h3>
          <p>Housekeeping teams, pantry &amp; guest-house caretakers, electricians, plumbers, carpenters, landscapers, and pest technicians.</p>
        </article>
        <article className="company-card">
          <h3>Fire Safety, Banking &amp; Technical</h3>
          <p>Trained fire fighters, cash-van crew, note-processing operators, CCTV technicians, and back-office/help-desk coordinators.</p>
        </article>
      </div>
      <RecruitmentForm />
    </Page>
  );
}

function CompanyProfile() {
  return (
    <Page
      title="Company Profile"
      heading={companyContact.legalName}
      eyebrow="ISO 9001 · PSARA Licensed · Est. 2007"
    >
      <p>{companyIntroduction}</p>

      <div className="company-stats-row">
        {companyStats.map(({ value, label, detail }) => (
          <div className="company-stat" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
            <p>{detail}</p>
          </div>
        ))}
      </div>

      <section className="company-section">
        <h2>Core Services</h2>
        <ServiceCards />
      </section>

      <section className="company-section">
        <h2>Specialized Divisions</h2>
        <div className="company-grid">
          {additionalServices.map(([title, description]) => (
            <article className="company-card" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="company-section">
        <h2>Key Operational Highlights</h2>
        <div className="company-grid">
          {homeDifferentiators.map(({ title, description }) => (
            <article className="company-card" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <button type="button" className="button button-gold company-print" onClick={() => window.print()}>
        Print or save profile as PDF
      </button>
    </Page>
  );
}

const requests = {
  contact: { title: 'Contact Us', intro: 'Reach our operations desk or prepare a message about your site, security coverage, or facility requirement.', label: 'Download & prepare message' },
  enquiry: { title: consultation.title, intro: 'Share your priorities and site details to schedule a risk survey and service consultation.', label: 'Download enquiry brief' },
  quotation: { title: 'Request a Quotation', intro: 'Prepare your service scope for a tailored quotation based on shifts, posts, and site requirements.', label: 'Download quotation request' },
};

function RequestPage({ kind }) {
  const [search] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const { title, intro, label } = requests[kind];
  const selected = services.find(({ path }) => path === '/services/' + search.get('service'));
  const quotation = kind === 'quotation';

  function downloadRequest(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const content = [title, '', ...Array.from(fields, ([field, value]) => value.trim() ? field + ': ' + value.trim() : '').filter(Boolean)].join('\n');
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'iconic-security-' + kind + '.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setSubmitted(true);
  }

  return (
    <Page title={title} eyebrow="24×7 Operations & Client Support">
      <p>{intro}</p>

      <div className="contact-split">
        <aside className="contact-aside" aria-label="Direct contact information">
          <div className="contact-aside-card">
            <p className="panel-eyebrow"><ShieldCheck size={15} aria-hidden="true" /> Direct Operations Desk</p>
            <h2>{companyContact.legalName}</h2>
            <p className="contact-motto">{companyContact.motto}</p>

            <ul className="contact-details-list">
              <li>
                <Phone size={18} aria-hidden="true" />
                <div>
                  <span>24&times;7 Helpline &amp; Construction / Site Enquiries</span>
                  <a href={companyContact.phoneHref}><strong>{companyContact.phone}</strong></a>
                </div>
              </li>
              <li>
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <span>Corporate Headquarters</span>
                  <strong>{companyContact.headquarters}</strong>
                </div>
              </li>
              <li>
                <Award size={18} aria-hidden="true" />
                <div>
                  <span>Regional Presence</span>
                  <strong>{companyContact.regions.join(', ')}</strong>
                </div>
              </li>
            </ul>

            <div className="contact-aside-note">
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>PSARA Licensed &middot; Maharashtra Shop Act 1948 &middot; ISO 9001 Standards</span>
            </div>
          </div>
        </aside>

        <div className="contact-form-card">
          <p id="request-instructions" className="contact-instructions">
            Complete the brief below to download a structured summary for our operations team, or call <strong>{companyContact.phone}</strong> directly for urgent deployment.
          </p>
          {submitted && (
            <div className="contact-confirmation" role="status">
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Your {title.toLowerCase()} brief has been prepared and downloaded to your device.</span>
            </div>
          )}
          <form className="company-form" onSubmit={downloadRequest} aria-describedby="request-instructions">
            <label>Full name<input name="Name" autoComplete="name" required maxLength={120} /></label>
            <label>Email<input name="Email" type="email" autoComplete="email" required maxLength={254} /></label>
            <label>Company / Organization<input name="Company" autoComplete="organization" maxLength={120} /></label>
            <label>Phone<input name="Phone" type="tel" autoComplete="tel" maxLength={40} /></label>
            <label>Site location (City / State)<input name="Location" maxLength={160} required={quotation} /></label>
            <label>Service<select key={selected?.path} name="Service" defaultValue={selected?.title ?? ''} required={quotation}>
              <option value="">Select a service</option>
              {serviceNames.map((name) => <option key={name}>{name}</option>)}
              <option value="Banking Support & Cash-in-Transit">Banking Support &amp; Cash-in-Transit</option>
              <option value="Fire Fighting & Safety">Fire Fighting &amp; Safety</option>
              <option value="Transport & Logistics">Transport &amp; Logistics</option>
            </select></label>
            {quotation && (
              <label className="company-form-wide">
                Coverage or staffing needed
                <input name="Coverage" placeholder="e.g., 3-shift QRT unit, 10 static guards, or housekeeping team" maxLength={240} />
              </label>
            )}
            <label className="company-form-wide">
              {kind === 'contact' ? 'Message' : 'Site requirements'}
              <textarea name="Details" rows={5} maxLength={3000} required />
            </label>
            <button type="submit" className="button button-gold">{label}</button>
          </form>
        </div>
      </div>
    </Page>
  );
}

export const companyPages = {
  '/about': <About />,
  '/clientele': <Clientele />,
  '/media': <Media />,
  '/careers': <Careers />,
  '/company-profile': <CompanyProfile />,
  '/contact': <RequestPage key="contact" kind="contact" />,
  [consultation.path]: <RequestPage key="enquiry" kind="enquiry" />,
  '/quotation': <RequestPage key="quotation" kind="quotation" />,
};
