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
  firefightingPackage,
  homeDifferentiators,
  industriesServed,
  qrtProfile,
  transportLogistics,
} from '../clientCopy';
import { chapters } from './chapters';
import { useHomeMotion } from './useHomeMotion';
import './home.css';

const heroSlides = [
  {
    id: 'security',
    title: 'Security Services',
    tag: 'Static Guards · QRT · Escorts',
    image: '/images/about/about-hero.jpg',
    path: '/services/security',
  },
  {
    id: 'facility',
    title: 'Facility Management',
    tag: 'Housekeeping · MEP · Property',
    image: '/images/housekeeping/housekeeping4.jpeg',
    path: '/services/facility-management',
  },
  {
    id: 'pest',
    title: 'Pest Control',
    tag: 'Certified Herbal & Termite Care',
    image: '/images/pest%20control/pest%207.jpeg',
    path: '/services/pest-control',
  },
  {
    id: 'digital',
    title: 'Digital Security',
    tag: '24×7 CCTV & Control Rooms',
    image: '/images/digital/digital-command.jpg',
    path: '/services/digital-security',
  },
];

const galleryImages = {
  security: '/images/about/about-hero.jpg',
  facility: '/images/housekeeping/housekeeping5.jpeg',
  pest: '/images/pest%20control/pest%207.jpeg',
  digital: '/images/digital/digital-command.jpg',
};

const animatedStats = [
  { countTo: 2007, prefix: '', suffix: '', comma: false, label: 'Operating Legacy', detail: 'Rooted in Indian Army discipline' },
  { countTo: 10000, prefix: '', suffix: '+', comma: true, label: 'Trained Personnel', detail: 'Vetted officers & guards across India' },
  { countTo: 250, prefix: '', suffix: '+', comma: false, label: 'Enterprise Clients', detail: 'Corporate, industrial & govt. sites' },
  { countTo: 2, prefix: '', suffix: ' Min', comma: false, label: 'QRT Campus SLA', detail: '3-shift armed rapid reaction readiness' },
];

const marqueeItems = [
  'PSARA LICENSED — GOVT. OF MAHARASHTRA',
  'EX-INDIAN ARMY LEADERSHIP',
  '10,000+ PAN-INDIA WORKFORCE',
  '24×7 QUICK REACTION TEAM (QRT)',
  'BANKING & CASH-IN-TRANSIT',
  'FIRE FIGHTING & SAFETY AUDITS',
  'FACILITY & PROPERTY MANAGEMENT',
  'ISO 9001 QUALITY STANDARDS',
];

const divisionTabs = [
  {
    id: 'qrt',
    label: 'Quick Reaction & Guarding',
    Icon: Shield,
    title: qrtProfile.title,
    subtitle: qrtProfile.subtitle,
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
    title: bankingSupport.title,
    subtitle: 'Financial & ATM Logistics',
    summary: bankingSupport.summary,
    points: bankingSupport.items.slice(0, 8),
    ctaLabel: 'Request Banking Proposal',
    ctaTo: '/enquiry?service=security',
  },
  {
    id: 'logistics',
    label: 'Transport & Fleet Logistics',
    Icon: Truck,
    title: transportLogistics.title,
    subtitle: 'GPS & Camera Equipped Vans',
    summary: transportLogistics.summary,
    points: transportLogistics.items,
    ctaLabel: 'View All Divisions',
    ctaTo: '/services',
  },
  {
    id: 'firefighting',
    label: 'Fire Fighting & Prevention',
    Icon: Flame,
    title: firefightingPackage.title,
    subtitle: 'Audited Safety & Drills',
    summary: firefightingPackage.summary,
    points: [
      ...firefightingPackage.packageItems.slice(0, 4),
      ...firefightingPackage.trainingItems.slice(0, 4),
    ],
    ctaLabel: 'Explore Facility & Fire Safety',
    ctaTo: '/services/facility-management',
  },
];

const principles = [
  { title: 'Trust', text: 'Indian Army ethics—integrity, discipline, and clear accountability at every post.', Icon: ShieldCheck },
  { title: 'Protection', text: 'Static guards, QRTs, mobile patrols, and CCTV matched to site risk.', Icon: Building2 },
  { title: 'Precision', text: 'Multi-level background checks, post-wise training, and documented handovers.', Icon: Crosshair },
  { title: 'Excellence', text: '24×7 control support, unannounced night checks, and prompt feedback action.', Icon: SlidersHorizontal },
];

export function Home() {
  const root = useRef(null);
  const [slide, setSlide] = useState(0);
  const [activeGallery, setActiveGallery] = useState(chapters[0].id);
  const [activeDivision, setActiveDivision] = useState(divisionTabs[0].id);
  const currentSlide = heroSlides[slide];
  const currentDivision = divisionTabs.find((tab) => tab.id === activeDivision) || divisionTabs[0];

  useHomeMotion(root);

  useEffect(() => {
    document.title = 'Iconic Security Services Pvt. Ltd.';
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) setSlide((index) => (index + 1) % heroSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="hp" ref={root}>
      <div className="home-scroll-progress" aria-hidden="true" />

      {/* 1. CINEMATIC HERO WITH LIVE SERVICE CHAPTER RAIL */}
      <section className="hp-hero" aria-labelledby="home-title">
        <div className="hp-hero-media" aria-hidden="true">
          {heroSlides.map((item, index) => (
            <img
              key={item.id}
              className={index === slide ? 'is-current' : undefined}
              src={item.image}
              alt=""
              fetchPriority={index === 0 ? 'high' : 'low'}
              decoding="async"
            />
          ))}
        </div>

        <div className="shell hp-hero-shell">
          <div className="hp-hero-content">
            <p className="hp-hero-kicker">
              <Award size={15} aria-hidden="true" />
              Pune HQ &mdash; Established 2007 &mdash; Ex-Indian Army Led
            </p>
            <h1 id="home-title" className="hp-hero-title">
              <span><span>Your safety is</span></span>
              <span><span>our business.</span></span>
            </h1>
            <p className="hp-hero-sub">
              {companyContact.legalName} delivers PSARA-licensed guarding, 2-minute Quick Reaction Teams,
              facility engineering, banking cash logistics, pest control, and 24&times;7 surveillance across India.
            </p>
            <div className="hp-hero-actions">
              <Link className="button button-gold" to={consultation.path}>
                {consultation.title} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button hp-btn-ghost" to="/quotation">
                Request a quotation <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <a className="hp-scroll-cue" href="#core-services">
                Explore services <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hp-hero-rail" aria-label="Featured service chapters">
            {heroSlides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={index === slide ? 'hp-rail-item is-active' : 'hp-rail-item'}
                onClick={() => setSlide(index)}
                onMouseEnter={() => setSlide(index)}
              >
                <span className="hp-rail-num">0{index + 1}</span>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.tag}</span>
                </div>
                <Link
                  to={item.path}
                  className="hp-rail-go"
                  aria-label={'Open ' + item.title}
                  onClick={(e) => e.stopPropagation()}
                >
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. KINETIC CREDENTIALS MARQUEE */}
      <div className="hp-marquee" aria-label="Company highlights">
        <div className="hp-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="hp-marquee-item">
              <i aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 3. ANIMATED SCALE & READINESS COUNTERS */}
      <section className="hp-metrics" aria-label="Company scale and readiness">
        <div className="shell hp-metrics-grid">
          {animatedStats.map(({ countTo, prefix, suffix, comma, label, detail }) => (
            <div className="hp-metric" key={label} data-reveal>
              <strong
                data-count-to={countTo}
                data-count-prefix={prefix}
                data-count-suffix={suffix}
                data-count-comma={comma ? 'true' : 'false'}
              >
                {prefix}{comma ? countTo.toLocaleString('en-US') : countTo}{suffix}
              </strong>
              <span>{label}</span>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. EXPANDING HORIZONTAL GALLERY FOR CORE SERVICES */}
      <section className="hp-services" id="core-services" aria-labelledby="core-title">
        <div className="shell">
          <div className="hp-section-head">
            <div>
              <h2>Integrated site services</h2>
              <p>Hover or select a division to expand its coverage scope, or open the full directory.</p>
            </div>
            <Link className="home-link" to="/services">View all services <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>

          <div className="hp-gallery" role="list">
            {chapters.map((chapter, index) => {
              const isExpanded = activeGallery === chapter.id;
              return (
                <article
                  key={chapter.id}
                  role="listitem"
                  className={isExpanded ? 'hp-gallery-panel is-expanded' : 'hp-gallery-panel'}
                  onMouseEnter={() => setActiveGallery(chapter.id)}
                  onFocus={() => setActiveGallery(chapter.id)}
                  onClick={() => setActiveGallery(chapter.id)}
                >
                  <div className="hp-gallery-media">
                    <img
                      src={galleryImages[chapter.id] || chapter.image}
                      alt=""
                      decoding="async"
                      style={{ objectPosition: chapter.imagePosition }}
                    />
                  </div>
                  <div className="hp-gallery-overlay">
                    <div className="hp-gallery-top">
                      <span className="hp-gallery-index">0{index + 1}</span>
                      <span className="hp-gallery-label">{chapter.label}</span>
                    </div>
                    <div className="hp-gallery-body">
                      <h3>{chapter.title}</h3>
                      <p>{chapter.description}</p>
                      <ul className="hp-gallery-offerings">
                        {chapter.offerings.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                      <Link className="hp-gallery-link" to={chapter.path}>
                        Explore {chapter.title} <ArrowUpRight size={17} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. ASYMMETRIC FOUNDER & LEGACY SPREAD (WARM STONE) */}
      <section className="hp-legacy" id="company-introduction" aria-labelledby="intro-title">
        <div className="shell hp-legacy-grid">
          <div className="hp-founder-stage">
            <div className="hp-founder-photo">
              <img
                src="/images/about/about-founder.jpg"
                alt="Executive leadership portrait representing Indian Army discipline"
                width="1200"
                height="896"
              />
            </div>
            <blockquote className="hp-founder-quote">
              <p>&ldquo;More than protecting lives, properties, assets, or cash&mdash;our job is making people feel safe. Always.&rdquo;</p>
              <footer>
                <strong>{companyContact.founder.name}</strong>
                <span>{companyContact.founder.title} &middot; {companyContact.founder.experience}</span>
              </footer>
            </blockquote>
          </div>

          <div className="hp-legacy-copy">
            <h2 id="intro-title">Built on Indian Army ethics. Trusted across India.</h2>
            <p className="hp-legacy-lead">{companyIntroduction}</p>

            <div className="hp-credentials-list">
              {companyCredentials.map(({ title, detail }) => (
                <div key={title} className="hp-cred-row">
                  <ShieldCheck size={18} aria-hidden="true" />
                  <div>
                    <strong>{title}</strong>
                    <span>{detail}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="hp-legacy-footer">
              <div className="hp-region-tag">
                <MapPin size={16} aria-hidden="true" />
                <span>{companyContact.regions.join(' · ')}</span>
              </div>
              <Link className="home-link" to="/about">Read founder&apos;s message &amp; profile <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SPECIALIZED DIVISIONS COMMAND SWITCHER */}
      <section className="hp-divisions" aria-labelledby="divisions-title">
        <div className="shell">
          <div className="hp-section-head hp-section-head-dark">
            <div>
              <h2 id="divisions-title">Specialized divisions</h2>
              <p>Dedicated operational wings for tactical QRT response, banking cash management, fleet logistics, and fire safety.</p>
            </div>
          </div>

          <div className="hp-div-split">
            <div className="hp-div-nav" role="tablist" aria-label="Specialized service divisions">
              {divisionTabs.map(({ id, label, subtitle, Icon }) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={activeDivision === id}
                  className={activeDivision === id ? 'hp-div-btn is-active' : 'hp-div-btn'}
                  onClick={() => setActiveDivision(id)}
                >
                  <span className="hp-div-icon"><Icon size={18} aria-hidden="true" /></span>
                  <div>
                    <strong>{label}</strong>
                    <span>{subtitle}</span>
                  </div>
                  <ArrowUpRight size={16} aria-hidden="true" className="hp-div-arrow" />
                </button>
              ))}
            </div>

            <div className="hp-div-stage" role="tabpanel" key={currentDivision.id}>
              <h3>{currentDivision.title}</h3>
              <p>{currentDivision.summary}</p>
              <ul className="hp-div-points">
                {currentDivision.points.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link className="button button-gold" to={currentDivision.ctaTo}>
                {currentDivision.ctaLabel} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE INDIA PRESENCE MAP */}
      <section className="hp-footprint" aria-labelledby="footprint-title">
        <div className="shell">
          <div className="hp-section-head">
            <div>
              <h2 id="footprint-title">Our footprint across India</h2>
              <p>Headquartered in Pune, Maharashtra with active hubs across Goa, Uttar Pradesh, Bihar, and Delhi &amp; NCR.</p>
            </div>
            <Link className="home-link" to="/clientele">View clientele &amp; sectors <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <div>
            <IndiaPresenceMap />
          </div>
        </div>
      </section>

      {/* 8. STICKY-SPLIT OPERATIONAL DISCIPLINE LEDGER */}
      <section className="hp-discipline" aria-labelledby="differentiators-title">
        <div className="shell hp-discipline-grid">
          <div className="hp-discipline-sticky">
            <h2 id="differentiators-title">Operational discipline at every post</h2>
            <p>
              Strict HR screening, post-specific training, 24&times;7 control-room oversight, and unannounced night checks keep every deployment accountable.
            </p>
            <div className="hp-discipline-photo">
              <img
                src="/images/about/about-operations.jpg"
                alt="24x7 security operations control room and personnel shift briefing"
                width="1376"
                height="768"
                loading="lazy"
              />
            </div>
            <div className="hp-principles-mini">
              {principles.map(({ title, text, Icon }) => (
                <div key={title} className="hp-mini-pillar">
                  <Icon size={18} aria-hidden="true" />
                  <div>
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ul className="hp-ledger-list">
            {homeDifferentiators.map(({ title, description }, index) => (
              <li key={title} className="hp-ledger-row">
                <span className="hp-ledger-num">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. SECTORS & RESOURCES */}
      <section className="hp-sectors" aria-labelledby="industries-title">
        <div className="shell">
          <div className="hp-section-head" data-reveal>
            <div>
              <h2 id="industries-title">Industries we protect</h2>
              <p>Serving 250+ corporate houses, plants, banks, institutions, and residential communities nationwide.</p>
            </div>
            <Link className="home-link" to="/careers">Careers &amp; recruitment <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <ul className="hp-sector-grid" data-reveal>
            {industriesServed.map((industry) => <li key={industry}>{industry}</li>)}
          </ul>

          <nav className="hp-resource-bar" aria-label="Company resources" data-reveal>
            <Link to="/company-profile"><span>Company profile</span><ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link to="/clientele"><span>Our clientele</span><ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link to="/media"><span>News &amp; media guides</span><ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link to="/careers"><span>Recruitment form</span><ArrowUpRight size={17} aria-hidden="true" /></Link>
          </nav>
        </div>
      </section>

      {/* 10. CLOSING CONSULTATION STAGE */}
      <section className="hp-enquiry" aria-labelledby="enquiry-title">
        <div className="shell hp-enquiry-shell" data-reveal>
          <div>
            <h2 id="enquiry-title">Ready to secure and manage your premises?</h2>
            <p>
              Speak directly with our 24&times;7 operations desk in Pune or prepare a consultation and quotation brief for your site.
            </p>
          </div>
          <div className="hp-enquiry-actions">
            <a className="button hp-btn-ghost" href={companyContact.phoneHref}>
              <Phone size={16} aria-hidden="true" /> Call {companyContact.phone}
            </a>
            <Link className="button button-gold" to={consultation.path}>
              {consultation.title} <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className="home-link" to="/quotation">Get a quote <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
