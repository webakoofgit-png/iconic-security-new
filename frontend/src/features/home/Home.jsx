import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Crosshair,
  Flame,
  Landmark,
  MapPin,
  Phone,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { consultation } from '../../app/navigation';
import { IndiaPresenceMap } from '../../components/IndiaPresenceMap';
import {
  bankingSupport,
  companyContact,
  companyCredentials,
  companyIntroduction,
  companyStats,
  firefightingPackage,
  homeDifferentiators,
  industriesServed,
  qrtProfile,
  transportLogistics,
} from '../clientCopy';
import { chapters } from './chapters';
import { useHomeMotion } from './useHomeMotion';
import './home.css';

const principles = [
  { title: 'Trust', text: 'Built on Indian Army ethics—integrity, discipline, and accountability at every post.', Icon: ShieldCheck },
  { title: 'Protection', text: 'Static guards, QRTs, mobile patrols, and CCTV tailored to your premises and risk profile.', Icon: Building2 },
  { title: 'Precision', text: 'Multi-level background checks, post-wise training, and documented handover routines.', Icon: Crosshair },
  { title: 'Excellence', text: '24×7 operational control, night surprise checks, and responsive action on client feedback.', Icon: SlidersHorizontal },
];

const divisionTabs = [
  {
    id: 'qrt',
    label: 'Quick Reaction & Security',
    Icon: Shield,
    eyebrow: qrtProfile.subtitle,
    title: qrtProfile.title,
    summary: qrtProfile.summary,
    points: [
      ...qrtProfile.composition.map((item) => `Shift Unit: ${item}`),
      ...qrtProfile.equipment.slice(0, 4),
    ],
    ctaLabel: 'Explore Security Services',
    ctaTo: '/services/security',
  },
  {
    id: 'banking',
    label: 'Banking & Cash Support',
    Icon: Landmark,
    eyebrow: 'Financial & ATM Logistics',
    title: bankingSupport.title,
    summary: bankingSupport.summary,
    points: bankingSupport.items.slice(0, 8),
    ctaLabel: 'Request Banking Proposal',
    ctaTo: '/enquiry?service=security',
  },
  {
    id: 'logistics',
    label: 'Transport & Logistics',
    Icon: Truck,
    eyebrow: 'GPS & Camera Fleet',
    title: transportLogistics.title,
    summary: transportLogistics.summary,
    points: transportLogistics.items,
    ctaLabel: 'View Logistics & Security',
    ctaTo: '/services',
  },
  {
    id: 'firefighting',
    label: 'Fire Fighting & Safety',
    Icon: Flame,
    eyebrow: 'Audited Fire Protection',
    title: firefightingPackage.title,
    summary: firefightingPackage.summary,
    points: [
      ...firefightingPackage.packageItems.slice(0, 4),
      ...firefightingPackage.trainingItems.slice(0, 4),
    ],
    ctaLabel: 'Explore Facility & Fire Safety',
    ctaTo: '/services/facility-management',
  },
];

const bannerImages = [
  ['/images/security.webp', '/images/iconic%20security%20service/bouncer7.jpeg'],
  ['/images/housekeeping/housekeeping4.jpeg', '/images/housekeeping/housekeeping5.jpeg'],
  ['/images/pest.webp', '/images/pest%20control/pest%207.jpeg'],
  ['/images/digital.webp', '/images/iconic%20security%20service/security10.jpeg'],
];

const banners = chapters.flatMap((chapter, index) =>
  bannerImages[index].map((src) => ({ src, chapter }))
);

function ServiceChapter({ chapter }) {
  return (
    <section id={chapter.id} className={'service-chapter chapter-' + chapter.id} aria-labelledby={chapter.id + '-title'}>
      <div className="chapter-image">
        <img src={chapter.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: chapter.imagePosition }} />
        <span className="chapter-tag">{chapter.label}</span>
      </div>
      <div className="shell chapter-layout">
        <div className="chapter-copy" data-reveal>
          <h2 id={chapter.id + '-title'}>{chapter.title}</h2>
          <p>{chapter.description}</p>
          <ul className="chapter-pills">
            {chapter.offerings.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <Link className="home-link" to={chapter.path} aria-label={'Explore ' + chapter.title}>
            Explore service <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  const root = useRef(null);
  const [slide, setSlide] = useState(0);
  const [activeDivision, setActiveDivision] = useState(divisionTabs[0].id);
  const current = banners[slide];
  const currentDivision = divisionTabs.find((tab) => tab.id === activeDivision) || divisionTabs[0];
  useHomeMotion(root);

  useEffect(() => {
    document.title = 'Iconic Security Services Pvt. Ltd.';
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) setSlide((index) => (index + 1) % banners.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="home" ref={root}>
      <div className="home-scroll-progress" aria-hidden="true" />

      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-image" aria-hidden="true">
          {banners.map(({ src }, index) => (
            <img
              key={src}
              className={index === slide ? 'is-current' : undefined}
              src={src}
              alt=""
              fetchPriority={index === 0 ? 'high' : 'low'}
              decoding="async"
            />
          ))}
        </div>
        <div className="shell hero-layout">
          <div className="hero-copy">
            <p className="hero-badge">
              <Award size={15} aria-hidden="true" />
              PSARA Licensed &middot; Ex-Indian Army Led &middot; Established 2007
            </p>
            <h1 id="home-title">
              <span><span>Your safety is</span></span>
              <span><span>our business.</span></span>
            </h1>
            <p className="hero-description">
              {companyContact.legalName} delivers integrated guarding, Quick Reaction Teams, facility management,
              banking cash logistics, pest control, and CCTV surveillance across India.
            </p>
            <div className="enquiry-actions">
              <Link className="button button-gold" to={consultation.path}>
                {consultation.title}<ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button button-glass" to="/quotation">
                Request a quotation <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="hero-banner-bar">
            <a className="hero-scroll" href="#core-services">
              Explore our services <ArrowDown size={16} aria-hidden="true" />
            </a>
            <div className="hero-slide-meta">
              <Link to={current.chapter.path} className="hero-banner-service">{current.chapter.title}</Link>
              <span className="hero-slide-dots" aria-hidden="true">
                {banners.map((_, index) => (
                  <i key={index} className={index === slide ? 'is-active' : undefined} />
                ))}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="home-metrics" aria-label="Company scale and readiness">
        <div className="shell home-metrics-grid">
          {companyStats.map(({ value, label, detail }) => (
            <div className="metric-card" key={label} data-reveal>
              <strong>{value}</strong>
              <span>{label}</span>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell home-core" id="core-services" aria-labelledby="core-title">
        <div className="home-section-heading" data-reveal>
          <div>
            <p className="eyebrow">Integrated Solutions</p>
            <h2 id="core-title">Our core services</h2>
            <p>Tailored security, facility management, pest control, and electronic surveillance for every premise.</p>
          </div>
          <Link className="home-link" to="/services">View all services <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="home-service-grid">
          {chapters.map((chapter) => <ServiceChapter key={chapter.id} chapter={chapter} />)}
        </div>
      </section>

      <section className="home-divisions" aria-labelledby="divisions-title">
        <div className="shell">
          <div className="home-section-heading" data-reveal>
            <div>
              <p className="eyebrow">Specialized Capabilities</p>
              <h2 id="divisions-title">Beyond standard guarding</h2>
              <p>Explore our dedicated divisions for Quick Reaction Teams, Banking &amp; ATM Cash Logistics, Transport, and Fire Fighting.</p>
            </div>
          </div>

          <div className="division-tabs" role="tablist" aria-label="Specialized service divisions" data-reveal>
            {divisionTabs.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeDivision === id}
                className={activeDivision === id ? 'division-tab is-active' : 'division-tab'}
                onClick={() => setActiveDivision(id)}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="division-panel" role="tabpanel" data-reveal>
            <div className="division-panel-intro">
              <p className="eyebrow">{currentDivision.eyebrow}</p>
              <h3>{currentDivision.title}</h3>
              <p>{currentDivision.summary}</p>
              <Link className="button button-gold" to={currentDivision.ctaTo}>
                {currentDivision.ctaLabel} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <ul className="division-points">
              {currentDivision.points.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="home-proof" id="company-introduction" aria-labelledby="intro-title">
        <div className="shell home-intro">
          <div data-reveal>
            <p className="eyebrow">About Iconic Security Services Pvt. Ltd.</p>
            <h2 id="intro-title">Built on Indian Army ethics. Trusted across India.</h2>
            <p className="home-founder-line">
              <strong>{companyContact.founder.name}</strong> &middot; {companyContact.founder.title} ({companyContact.founder.experience})
            </p>
            <div className="home-regions" aria-label="Regions served">
              <MapPin size={16} aria-hidden="true" />
              <span>{companyContact.regions.join(' · ')}</span>
            </div>
          </div>
          <div data-reveal>
            <p>{companyIntroduction}</p>
            <div className="home-credential-pills">
              {companyCredentials.map(({ title }) => (
                <span key={title}><ShieldCheck size={14} aria-hidden="true" /> {title}</span>
              ))}
            </div>
            <Link className="home-link" to="/about">Read founder’s message &amp; profile <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="shell home-core" aria-labelledby="footprint-title">
        <div className="home-section-heading" data-reveal>
          <div>
            <p className="eyebrow">Where We Operate</p>
            <h2 id="footprint-title">Our footprint across India</h2>
            <p>Headquartered in Pune, Maharashtra with active operations across Goa, Uttar Pradesh, Bihar, and Delhi &amp; NCR.</p>
          </div>
          <Link className="home-link" to="/clientele">View clientele &amp; sectors <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div data-reveal>
          <IndiaPresenceMap />
        </div>
      </section>

      <section className="shell home-core" aria-labelledby="differentiators-title">
        <div className="home-section-heading" data-reveal>
          <div>
            <p className="eyebrow">Why Organizations Choose Us</p>
            <h2 id="differentiators-title">Operational discipline at every post</h2>
          </div>
          <Link className="home-link" to="/company-profile">Company profile <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <ul className="home-differentiators">
          {homeDifferentiators.map(({ title, description }) => (
            <li key={title} className="diff-card" data-reveal>
              <CheckCircle2 size={20} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-principles home-proof" aria-labelledby="principles-title">
        <div className="shell">
          <p className="eyebrow" data-reveal>Our Methodology</p>
          <h2 id="principles-title" data-reveal>How we plan your service</h2>
          <ul>
            {principles.map(({ title, text, Icon }) => (
              <li key={title} data-reveal>
                <span className="principle-icon"><Icon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell home-core" aria-labelledby="industries-title">
        <div className="home-section-heading" data-reveal>
          <div>
            <p className="eyebrow">Sectors We Serve</p>
            <h2 id="industries-title">Industries we support</h2>
          </div>
          <Link className="home-link" to="/clientele">Explore clientele <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <ul className="home-industries" data-reveal>
          {industriesServed.map((industry) => <li key={industry}>{industry}</li>)}
        </ul>
      </section>

      <section className="home-proof" aria-label="Careers and company information">
        <div className="shell proof-layout">
          <div data-reveal>
            <p className="eyebrow">Resources &amp; Recruitment</p>
            <h2>Careers and company resources</h2>
            <p>Learn about recruitment standards, explore site planning briefs, or download our company profile.</p>
            <Link className="home-link" to="/careers">Explore careers <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <nav className="home-featured home-resource-links" aria-label="Company resources" data-reveal>
            <Link to="/company-profile">Company profile <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link to="/clientele">Our clientele <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link to="/media">News &amp; media guides <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link to="/services">Complete services directory <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </nav>
        </div>
      </section>

      <section className="home-enquiry" aria-labelledby="enquiry-title">
        <div className="shell enquiry-layout" data-reveal>
          <div>
            <p className="eyebrow">24&times;7 Operations Desk</p>
            <h2 id="enquiry-title">Let’s secure and manage your site.</h2>
            <p>Speak directly with our operations team or prepare a site consultation and quotation brief.</p>
          </div>
          <div className="enquiry-actions">
            <a className="button button-glass" href={companyContact.phoneHref}>
              <Phone size={16} aria-hidden="true" /> Call {companyContact.phone}
            </a>
            <Link className="button button-gold" to={consultation.path}>
              {consultation.title}<ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className="home-link" to="/quotation">Get a quote <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
