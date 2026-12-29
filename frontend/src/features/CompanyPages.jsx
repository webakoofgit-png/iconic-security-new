import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { consultation, services } from '../app/navigation';
import { Page } from './Pages';
import { AboutPage } from './about/AboutPage';
import { RecruitmentForm } from './careers/RecruitmentForm';
import { IndiaPresenceMap } from '../components/IndiaPresenceMap';
import {
  additionalServices,
  companyContact,
  companyCredentials,
  companyIntroduction,
  companyStats,
  homeDifferentiators,
  industriesServed,
  serviceConsultationData,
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
  const serviceParam = search.get('service');
  const treatmentParam = search.get('treatment');
  const selectedFromUrl =
    services.find(({ path }) => path === '/services/' + serviceParam)?.title ||
    Object.entries(serviceConsultationData).find(([, data]) => data.slug === serviceParam)?.[0] ||
    '';

  const initialSubServices = (() => {
    const profile = serviceConsultationData[selectedFromUrl];
    if (profile && treatmentParam && profile.subServices.includes(treatmentParam)) {
      return [treatmentParam];
    }
    return [];
  })();

  const [selectedService, setSelectedService] = useState(selectedFromUrl);
  const [selectedSubServices, setSelectedSubServices] = useState(initialSubServices);
  const quotation = kind === 'quotation';

  useEffect(() => {
    setSelectedService(selectedFromUrl);
    const profile = serviceConsultationData[selectedFromUrl];
    if (profile && treatmentParam && profile.subServices.includes(treatmentParam)) {
      setSelectedSubServices([treatmentParam]);
    } else {
      setSelectedSubServices([]);
    }
    setSubmitted(false);
  }, [selectedFromUrl, treatmentParam, kind]);

  const activeProfile = serviceConsultationData[selectedService] || null;
  const subServicesList = activeProfile?.subServices || [];

  function handleServiceChange(event) {
    setSelectedService(event.target.value);
    setSelectedSubServices([]);
  }

  function toggleSubService(item) {
    setSelectedSubServices((prev) =>
      prev.includes(item) ? prev.filter((entry) => entry !== item) : [...prev, item]
    );
  }

  function downloadRequest(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const lines = [
      title,
      '',
      ...Array.from(fields, ([field, value]) => {
        if (field === 'SubServices') return '';
        return typeof value === 'string' && value.trim() ? field + ': ' + value.trim() : '';
      }).filter(Boolean),
    ];
    if (selectedSubServices.length > 0) {
      lines.push(`Related ${selectedService} Services: ${selectedSubServices.join(', ')}`);
    }
    const content = lines.join('\n');
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'iconic-security-' + kind + '.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setSubmitted(true);
  }

  const pageTitle = activeProfile && kind === 'enquiry' ? `${selectedService} Consultation` : title;
  const pageIntro = activeProfile ? activeProfile.summary : intro;
  const displayPhone = activeProfile?.phone || companyContact.phone;
  const displayPhoneHref = activeProfile?.phoneHref || companyContact.phoneHref;
  const displayAddress = activeProfile?.address || companyContact.headquarters;

  return (
    <Page title={pageTitle} eyebrow={activeProfile ? activeProfile.divisionLabel : '24×7 Operations & Client Support'}>
      <p>{pageIntro}</p>

      <div className="contact-split">
        <aside className="contact-aside" aria-label="Direct contact information">
          <div className={`contact-aside-card${activeProfile?.slug === 'pest-control' ? ' contact-aside-pest' : ''}`}>
            <p className="panel-eyebrow">
              <ShieldCheck size={15} aria-hidden="true" />{' '}
              {activeProfile ? activeProfile.divisionLabel : 'Direct Operations Desk'}
            </p>
            <h2>{activeProfile ? selectedService : companyContact.legalName}</h2>
            <p className="contact-motto">{activeProfile ? activeProfile.tagline : companyContact.motto}</p>

            {activeProfile && (
              <ul className="contact-highlights-list">
                {activeProfile.highlights.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            <ul className="contact-details-list">
              <li>
                <Phone size={18} aria-hidden="true" />
                <div>
                  <span>{activeProfile?.slug === 'pest-control' ? 'Pest Control Booking & Inspection Helpline' : '24×7 Helpline & Construction / Site Enquiries'}</span>
                  <a href={displayPhoneHref}><strong>{displayPhone}</strong></a>
                </div>
              </li>
              {activeProfile?.email && (
                <li>
                  <Mail size={18} aria-hidden="true" />
                  <div>
                    <span>Division Email</span>
                    <a href={`mailto:${activeProfile.email}`}><strong>{activeProfile.email}</strong></a>
                  </div>
                </li>
              )}
              <li>
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <span>{activeProfile?.slug === 'pest-control' ? 'Pest Control Division Office' : 'Corporate Headquarters'}</span>
                  <strong>{displayAddress}</strong>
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
              <span>{activeProfile ? activeProfile.credentialNote : 'PSARA Licensed · Maharashtra Shop Act 1948 · ISO 9001 Standards'}</span>
            </div>
          </div>
        </aside>

        <div className="contact-form-card">
          <p id="request-instructions" className="contact-instructions">
            Complete the brief below to download a structured summary for our {activeProfile ? `${selectedService} team` : 'operations team'}, or call <strong>{displayPhone}</strong> directly.
          </p>
          {submitted && (
            <div className="contact-confirmation" role="status">
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Your {pageTitle.toLowerCase()} brief has been prepared and downloaded to your device.</span>
            </div>
          )}
          <form className="company-form" onSubmit={downloadRequest} aria-describedby="request-instructions">
            <label>Full name<input name="Name" autoComplete="name" required maxLength={120} /></label>
            <label>Email<input name="Email" type="email" autoComplete="email" required maxLength={254} /></label>
            <label>Company / Organization<input name="Company" autoComplete="organization" maxLength={120} /></label>
            <label>Phone<input name="Phone" type="tel" autoComplete="tel" maxLength={40} /></label>
            <label>Site location (City / State)<input name="Location" maxLength={160} required={quotation} /></label>
            <label>
              Service
              <select
                name="Service"
                value={selectedService}
                onChange={handleServiceChange}
                required={quotation}
              >
                <option value="">Select a service</option>
                {serviceNames.map((name) => <option key={name} value={name}>{name}</option>)}
                <option value="Banking Support & Cash-in-Transit">Banking Support &amp; Cash-in-Transit</option>
                <option value="Fire Fighting & Safety">Fire Fighting &amp; Safety</option>
                <option value="Transport & Logistics">Transport &amp; Logistics</option>
              </select>
            </label>

            {subServicesList.length > 0 && (
              <fieldset className="company-form-wide subservice-picker">
                <legend>
                  Services under {selectedService}
                  {selectedSubServices.length > 0 && <span> ({selectedSubServices.length} selected)</span>}
                </legend>
                <div className="subservice-actions">
                  <button
                    type="button"
                    className="subservice-action-btn"
                    onClick={() => setSelectedSubServices(subServicesList)}
                  >
                    Select all
                  </button>
                  {selectedSubServices.length > 0 && (
                    <button
                      type="button"
                      className="subservice-action-btn"
                      onClick={() => setSelectedSubServices([])}
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="subservice-grid">
                  {subServicesList.map((item) => {
                    const checked = selectedSubServices.includes(item);
                    return (
                      <label key={item} className={checked ? 'subservice-option is-selected' : 'subservice-option'}>
                        <input
                          type="checkbox"
                          name="SubServices"
                          value={item}
                          checked={checked}
                          onChange={() => toggleSubService(item)}
                        />
                        <span>{item}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}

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
  '/about': <AboutPage />,
  '/clientele': <Clientele />,
  '/media': <Media />,
  '/careers': <Careers />,
  '/company-profile': <CompanyProfile />,
  '/contact': <RequestPage key="contact" kind="contact" />,
  [consultation.path]: <RequestPage key="enquiry" kind="enquiry" />,
  '/quotation': <RequestPage key="quotation" kind="quotation" />,
};
