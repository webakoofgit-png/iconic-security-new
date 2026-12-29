import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  FileCheck2,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { consultation } from '../../app/navigation';
import {
  companyContact,
  companyCredentials,
  companyIntroduction,
  companyValues,
  founderThoughts,
  whyUsPillars,
} from '../clientCopy';
import { useAboutMotion } from './useAboutMotion';
import './about.css';

const aboutStats = [
  { countTo: 2007, prefix: '', suffix: '', comma: false, label: 'Established', detail: 'Rooted in Indian Army ethics & discipline' },
  { countTo: 10000, prefix: '', suffix: '+', comma: true, label: 'Active Workforce', detail: 'Vetted personnel deployed across India' },
  { countTo: 250, prefix: '', suffix: '+', comma: false, label: 'Client Sites', detail: 'Corporate, industrial & govt. institutions' },
  { countTo: 2, prefix: '', suffix: ' Min', comma: false, label: 'QRT Campus SLA', detail: 'Round-the-clock rapid emergency turnout' },
];

const heroMilestones = [
  { marker: '2007', title: 'Founded in Pune', detail: 'Established by Indian Army veteran Mr. Kailash Prasad' },
  { marker: '32+ Yrs', title: 'Leadership Pedigree', detail: 'Hands-on public safety & operational command' },
  { marker: 'PSARA', title: 'Statutory Compliance', detail: 'Licensed by Controlling Authority, Govt. of Maharashtra' },
  { marker: 'Pan-India', title: 'Multi-State Hubs', detail: 'Maharashtra, UP, Bihar, Goa & Delhi NCR coverage' },
];

const doctrineVisuals = [
  {
    src: '/images/about/about-operations.jpg',
    alt: 'Iconic Security 24x7 control room monitoring and shift supervisor briefing',
    badge: '24×7 Operations & Oversight',
    caption: 'Central command oversight paired with post-wise client SLA reporting.',
  },
  {
    src: '/images/digital/digital-command.jpg',
    alt: 'Integrated surveillance wall and response coordination centre',
    badge: 'Continuity & Rapid Response',
    caption: 'Aligning manpower vigilance with real-time surveillance and emergency dispatch.',
  },
  {
    src: '/images/digital/digital-access.jpg',
    alt: 'Corporate facility access gate control with automated barrier and CCTV security',
    badge: 'Vetted Induction Training',
    caption: 'Multi-level HR background checks, licensing verification & post-specific drills.',
  },
  {
    src: '/images/digital/digital-perimeter.jpg',
    alt: 'Dual perimeter surveillance cameras monitoring industrial facility after dusk',
    badge: 'Night Surprise Audits',
    caption: 'Unannounced supervisory rounds verifying alertness and incident readiness.',
  },
];

const credentialCodes = ['LIC-PSARA · 2005', 'ACT-M.S.&E. · 1948', 'QMS-ISO · 9001'];

export function AboutPage() {
  const root = useRef(null);
  const [activeDoctrine, setActiveDoctrine] = useState(0);
  const currentVisual = doctrineVisuals[activeDoctrine] || doctrineVisuals[0];

  useAboutMotion(root);

  useEffect(() => {
    document.title = 'About Us · Iconic Security Services Pvt. Ltd.';
  }, []);

  return (
    <div className="ab" ref={root}>
      <div className="ab-scroll-progress" aria-hidden="true" />

      {/* 1. ARCHITECTURAL COMMAND HERO */}
      <section className="ab-hero" aria-labelledby="about-title">
        <div className="ab-hero-backdrop" aria-hidden="true">
          <img
            src="/images/about/about-hero.jpg"
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="shell ab-hero-shell">
          <div className="ab-hero-copy">
            <p className="ab-hero-kicker">
              <Award size={15} aria-hidden="true" />
              Established 2007 · Pune, Maharashtra · Ex-Indian Army Led
            </p>
            <h1 id="about-title" className="ab-hero-title">
              <span><span>Discipline built for</span></span>
              <span><span>every premise.</span></span>
            </h1>
            <p className="ab-hero-lead">{companyIntroduction}</p>
            <div className="ab-hero-actions">
              <Link className="button button-gold" to={consultation.path}>
                {consultation.title} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button ab-btn-ghost" to="/company-profile">
                Printable company profile <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="ab-milestone-panel" aria-label="Organization milestones">
            <div className="ab-milestone-head">
              <ShieldCheck size={16} aria-hidden="true" />
              <span>{companyContact.legalName}</span>
            </div>
            <ul className="ab-milestone-list">
              {heroMilestones.map(({ marker, title, detail }) => (
                <li key={title}>
                  <span className="ab-milestone-marker">{marker}</span>
                  <div>
                    <strong>{title}</strong>
                    <p>{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* 2. SCALE & READINESS COUNTERS */}
      <section className="ab-metrics" aria-label="Organization scale">
        <div className="shell ab-metrics-grid">
          {aboutStats.map(({ countTo, prefix, suffix, comma, label, detail }) => (
            <div className="ab-metric" key={label}>
              <strong
                data-about-count={countTo}
                data-about-prefix={prefix}
                data-about-suffix={suffix}
                data-about-comma={comma ? 'true' : 'false'}
              >
                {prefix}{comma ? countTo.toLocaleString('en-US') : countTo}{suffix}
              </strong>
              <span>{label}</span>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FOUNDER DOSSIER & ARMY ETHICS */}
      <section className="ab-founder" aria-labelledby="founder-heading">
        <div className="shell ab-founder-grid">
          <div className="ab-founder-stage">
            <div className="ab-founder-portrait">
              <img
                src="/images/about/about-founder.jpg"
                alt="Mr. Kailash Prasad, Founder and CEO representing Indian Army discipline"
                width="1200"
                height="896"
              />
            </div>
            <blockquote className="ab-founder-quote">
              <Quote size={18} aria-hidden="true" className="ab-quote-icon" />
              <p>&ldquo;{companyContact.motto}&mdash;our commitment is to improve year-on-year and deliver dependable, disciplined protection.&rdquo;</p>
              <footer>
                <strong>{companyContact.founder.name}</strong>
                <span>{companyContact.founder.title}</span>
              </footer>
            </blockquote>
          </div>

          <div className="ab-founder-copy">
            <p className="ab-section-kicker">
              <Award size={14} aria-hidden="true" /> Thoughts of the Founder
            </p>
            <h2 id="founder-heading">Led by Indian Army values of integrity and vigilance.</h2>
            <p className="ab-founder-cred">
              {companyContact.founder.name} · {companyContact.founder.experience}
            </p>
            <div className="ab-founder-prose">
              {founderThoughts.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="ab-region-banner">
              <MapPin size={16} aria-hidden="true" />
              <span>Active Footprint: {companyContact.regions.join(' · ')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE MISSION, VISION & OPERATIONS SWITCHER */}
      <section className="ab-doctrine" aria-labelledby="values-heading">
        <div className="shell">
          <div className="ab-section-head ab-section-head-dark">
            <div>
              <h2 id="values-heading">Mission, vision &amp; operational standards</h2>
              <p>
                Explore how multi-level recruitment, rigorous post training, and round-the-clock control audits hold every site to standard.
              </p>
            </div>
          </div>

          <div className="ab-doctrine-split">
            <div className="ab-doctrine-visual">
              <figure className="ab-doctrine-frame" key={currentVisual.src}>
                <img
                  src={currentVisual.src}
                  alt={currentVisual.alt}
                  width="1376"
                  height="768"
                />
                <figcaption>
                  <span>{currentVisual.badge}</span>
                  <p>{currentVisual.caption}</p>
                </figcaption>
              </figure>
            </div>

            <div className="ab-doctrine-list" role="tablist" aria-label="Mission, vision and standards">
              {companyValues.map(([title, description], index) => {
                const isSelected = activeDoctrine === index;
                return (
                  <button
                    key={title}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={isSelected ? 'ab-doctrine-item is-active' : 'ab-doctrine-item'}
                    onClick={() => setActiveDoctrine(index)}
                    onMouseEnter={() => setActiveDoctrine(index)}
                  >
                    <div className="ab-doctrine-top">
                      <span className="ab-doctrine-index">0{index + 1}</span>
                      <h3>{title}</h3>
                      <CheckCircle2 size={17} aria-hidden="true" className="ab-doctrine-check" />
                    </div>
                    <p>{description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. STATUTORY LICENSING & COMPLIANCE VAULT */}
      <section className="ab-vault" aria-labelledby="credentials-heading">
        <div className="shell">
          <div className="ab-section-head">
            <div>
              <h2 id="credentials-heading">Statutory licensing &amp; credentials</h2>
              <p>Full regulatory compliance, audited quality controls, and verified government authorization.</p>
            </div>
            <Link className="ab-inline-link" to="/services">
              Explore deployed divisions <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="ab-vault-grid">
            {companyCredentials.map(({ title, detail }, index) => (
              <article className="ab-vault-plate" key={title}>
                <div className="ab-vault-meta">
                  <span>{credentialCodes[index] || `STD-0${index + 1}`}</span>
                  <FileCheck2 size={18} aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CLIENTS CHOOSE ICONIC — FIELD GALLERY & LEDGER */}
      <section className="ab-why" aria-labelledby="why-us-heading">
        <div className="shell ab-why-grid">
          <div className="ab-why-sticky">
            <h2 id="why-us-heading">Why enterprise clients trust Iconic</h2>
            <p>
              Customized site risk surveys, trained static guards and armed escorts, female officers, and disciplined supervision under one accountable command.
            </p>
            <div className="ab-why-collage">
              <div className="ab-collage-primary">
                <img
                  src="/images/iconic%20security%20service/bouncer7.jpeg"
                  alt="Uniformed Iconic Security team standing formation outside corporate tower"
                  width="1280"
                  height="960"
                />
              </div>
              <div className="ab-collage-secondary">
                <img
                  src="/images/iconic%20security%20service/security8.jpeg"
                  alt="Iconic Security guard in uniform beside Quick Reaction Team patrol van"
                  width="1200"
                  height="1600"
                />
              </div>
            </div>
          </div>

          <ul className="ab-ledger-list">
            {whyUsPillars.map(([title, description], index) => (
              <li key={title} className="ab-ledger-row">
                <span className="ab-ledger-num">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. CLOSING CONSULTATION BAND */}
      <section className="ab-enquiry" aria-labelledby="about-cta-title">
        <div className="shell ab-enquiry-shell">
          <div>
            <h2 id="about-cta-title">Partner with a PSARA-licensed team built on accountability.</h2>
            <p>
              Speak directly with our 24&times;7 operations desk in Pune or request a tailored site security and facility proposal.
            </p>
          </div>
          <div className="ab-enquiry-actions">
            <a className="button ab-btn-ghost" href={companyContact.phoneHref}>
              <Phone size={16} aria-hidden="true" /> Call {companyContact.phone}
            </a>
            <Link className="button button-gold" to={consultation.path}>
              {consultation.title} <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className="ab-inline-link ab-inline-link-light" to="/careers">
              Careers &amp; recruitment <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
