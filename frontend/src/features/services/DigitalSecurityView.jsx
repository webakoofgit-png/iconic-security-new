import { useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowUpRight, Pause, Phone, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { consultation, services } from '../../app/navigation';
import { companyContact } from '../clientCopy';
import './digitalSecurity.css';

const environments = [
  {
    id: 'command',
    label: 'Command Center Monitoring',
    image: '/images/digital/digital-command.jpg',
    alt: '24x7 electronic security command center multi-screen video wall',
    hardware: 'Multi-screen NVR wall & alarm console',
    protocol: 'Continuous operator monitoring across entrances, corridors, and parking zones',
    response: 'Immediate radio dispatch to on-site supervisors and Quick Reaction Teams',
  },
  {
    id: 'perimeter',
    label: 'Construction & Industrial Perimeter',
    image: '/images/digital/digital-perimeter.jpg',
    alt: 'Weatherproof wireless IP bullet and PTZ cameras overlooking an industrial perimeter at dusk',
    hardware: 'Weatherproof IP bullet & PTZ mast cameras',
    protocol: 'Wireless night surveillance covering unattended machinery, tools, and loading bays',
    response: 'Coordinated with static gate guards and irregular mobile patrol visits',
  },
  {
    id: 'access',
    label: 'Corporate Gate & Parking Control',
    image: '/images/digital/digital-access.jpg',
    alt: 'Corporate park gate with dome CCTV camera, access reader, and parking barrier',
    hardware: 'Dome CCTV, boom barriers & access terminals',
    protocol: 'Centralized control-room networking across offices, malls, and multi-site parking',
    response: 'Logged vehicle entry checks backed by lobby and gatehouse officers',
  },
  {
    id: 'facade',
    label: 'Building & Commercial Coverage',
    image: '/images/digital.webp',
    alt: 'High-definition building security camera mounted on modern glass facade',
    hardware: 'Fixed high-definition IP facade cameras',
    protocol: 'Playback retention, blind-spot coverage, and routine preventive maintenance',
    response: 'Integrated into site risk audits, key holding, and alarm escalation',
  },
];

const groundLinks = [
  'Static Guards & Gatehouse Verification',
  'Quick Reaction Teams (2-Minute Campus SLA)',
  'Two-Way Radio Mobile Patrol Dispatch',
  'Wireless Night Security for Construction Sites',
  'Centralized Multi-Facility Parking Monitoring',
  'GPRS & Live Camera Escort on Cash-in-Transit Vans',
];

export function DigitalSecurityView({ service, detail, enquiry }) {
  const { image, heroVideo, introduction, focus, offerings, capabilities } = detail;
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [activeEnvId, setActiveEnvId] = useState(environments[0].id);
  const activeEnv = environments.find((env) => env.id === activeEnvId) || environments[0];

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPaused(false)).catch(() => {});
    } else {
      video.pause();
      setPaused(true);
    }
  }

  return (
    <article className="ds-page">
      {/* 1. Asymmetric Editorial Hero with Uncluttered Video Stage */}
      <section className="ds-hero" aria-labelledby="ds-title">
        <div className="shell ds-hero-grid">
          <div className="ds-hero-copy">
            <Link className="ds-back" to="/services">
              <ArrowLeft size={15} aria-hidden="true" /> All services
            </Link>
            <h1 id="ds-title">{service.title}</h1>
            <p className="ds-lead">{introduction}</p>

            <div className="ds-hero-actions">
              <Link className="button button-gold" to={enquiry}>
                {consultation.title} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <a className="button ds-btn-outline" href={companyContact.phoneHref}>
                <Phone size={16} aria-hidden="true" /> {companyContact.phone}
              </a>
              <a className="ds-anchor-link" href="#ds-solutions">
                Specifications <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>

            <dl className="ds-spec-strip">
              <div>
                <dt>Surveillance</dt>
                <dd>IP, HD &amp; Wireless CCTV</dd>
              </div>
              <div>
                <dt>Control</dt>
                <dd>24&times;7 Central Monitoring</dd>
              </div>
              <div>
                <dt>Transit</dt>
                <dd>GPRS &amp; Cash-Van Feeds</dd>
              </div>
            </dl>
          </div>

          <div className="ds-hero-stage">
            {heroVideo ? (
              <>
                <video
                  ref={videoRef}
                  src={heroVideo}
                  poster={image}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Digital security surveillance video"
                />
                <button
                  type="button"
                  className="ds-video-toggle"
                  onClick={togglePlayback}
                  aria-label={paused ? 'Play surveillance video' : 'Pause surveillance video'}
                >
                  {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
                  <span>{paused ? 'Play' : 'Pause'}</span>
                </button>
              </>
            ) : (
              <img src={image} alt="24x7 electronic security command center video wall" width="1376" height="768" fetchPriority="high" />
            )}
          </div>
        </div>
      </section>

      {/* 2. High-Contrast Light Editorial Ledger */}
      <section className="ds-ledger" id="ds-solutions" aria-labelledby="ds-solutions-title">
        <div className="shell">
          <div className="ds-ledger-head">
            <h2 id="ds-solutions-title">{focus}</h2>
            <p>
              Designed around site blind spots, lighting conditions, recording retention, and direct escalation to field guards.
            </p>
          </div>

          <ul className="ds-ledger-grid">
            {offerings.map(([title, description]) => (
              <li key={title} className="ds-ledger-row">
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Interactive Environment & Hardware Showcase */}
      <section className="ds-showcase" aria-labelledby="ds-showcase-title">
        <div className="shell">
          <div className="ds-showcase-head">
            <h2 id="ds-showcase-title">Environments we monitor</h2>
            <p>Select an operating environment to inspect the camera setup, monitoring workflow, and response link.</p>
          </div>

          <div className="ds-showcase-grid">
            <div className="ds-env-tabs" role="tablist" aria-label="Surveillance environments">
              {environments.map((env) => (
                <button
                  key={env.id}
                  type="button"
                  role="tab"
                  aria-selected={activeEnvId === env.id}
                  className={activeEnvId === env.id ? 'ds-env-tab is-active' : 'ds-env-tab'}
                  onClick={() => setActiveEnvId(env.id)}
                >
                  <span>{env.label}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="ds-env-viewer" role="tabpanel">
              <div className="ds-env-frame">
                <img key={activeEnv.image} src={activeEnv.image} alt={activeEnv.alt} />
              </div>
              <dl className="ds-env-specs">
                <div>
                  <dt>Hardware</dt>
                  <dd>{activeEnv.hardware}</dd>
                </div>
                <div>
                  <dt>Monitoring</dt>
                  <dd>{activeEnv.protocol}</dd>
                </div>
                <div>
                  <dt>Ground link</dt>
                  <dd>{activeEnv.response}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Sequential Deployment & Ground Integration */}
      <section className="ds-operations" aria-labelledby="ds-deploy-title">
        <div className="shell ds-operations-grid">
          <div>
            <h2 id="ds-deploy-title">Deployment sequence</h2>
            <ol className="ds-sequence-list">
              {capabilities.map(([title, description], index) => (
                <li key={title}>
                  <span className="ds-seq-num">{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="ds-ground-panel">
            <h2>Linked with ground operations</h2>
            <p>
              Electronic feeds tie directly into Iconic Security&apos;s uniformed posts, patrol vans, and banking transit crews.
            </p>
            <ul className="ds-ground-list">
              {groundLinks.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Related Services & Consultation */}
      <section className="ds-related" aria-labelledby="ds-related-title">
        <div className="shell">
          <h2 id="ds-related-title">Related services</h2>
          <ul>
            {services.filter(({ path }) => path !== service.path).map(({ path, title }) => (
              <li key={path}>
                <Link to={path}>{title}<ArrowUpRight size={17} aria-hidden="true" /></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ds-cta" aria-labelledby="ds-cta-title">
        <div className="shell ds-cta-inner">
          <div>
            <h2 id="ds-cta-title">Plan your surveillance coverage</h2>
            <p>{service.description} Call <strong>{companyContact.phone}</strong> or share your site layout for an audit.</p>
          </div>
          <Link className="button button-gold" to={enquiry}>
            {consultation.title} <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}
