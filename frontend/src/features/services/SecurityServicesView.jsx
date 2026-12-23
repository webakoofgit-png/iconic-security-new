import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Compass,
  Landmark,
  Pause,
  Phone,
  Play,
  Radio,
  Shield,
  ShieldCheck,
  Siren,
  Truck,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { consultation, services } from '../../app/navigation';
import {
  bankingSupport,
  companyContact,
  qrtProfile,
  securitySpecialties,
  transportLogistics,
} from '../clientCopy';
import { useSecurityMotion } from './useSecurityMotion';
import './securityServices.css';

const coreIcons = [ShieldCheck, Siren, Radio, Building2, Users, Compass];

export function SecurityServicesView({ service, detail, extra, enquiry }) {
  const root = useRef(null);
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [activeEventIdx, setActiveEventIdx] = useState(0);

  const { video, image, introduction, focus, offerings, capabilities, photos, eventPhotos } = detail;
  const activeEvent = eventPhotos?.[activeEventIdx] || eventPhotos?.[0];

  useSecurityMotion(root);

  function togglePlayback() {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setPaused(false)).catch(() => {});
    } else {
      el.pause();
      setPaused(true);
    }
  }

  return (
    <article className="ss-page" ref={root}>
      <div className="ss-scroll-progress" aria-hidden="true" />

      {/* 1. ARCHITECTURAL COMMAND HERO */}
      <section className="ss-hero" aria-labelledby="ss-title">
        <div className="shell ss-hero-grid">
          <div className="ss-hero-copy">
            <Link className="ss-back" to="/services">
              <ArrowLeft size={15} aria-hidden="true" /> All services
            </Link>
            <h1 id="ss-title">{service.title}</h1>
            <p className="ss-lead">{introduction}</p>

            <div className="ss-hero-actions">
              <Link className="button button-gold" to={enquiry}>
                {consultation.title} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <a className="button ss-btn-outline" href={companyContact.phoneHref}>
                <Phone size={16} aria-hidden="true" /> Call {companyContact.phone}
              </a>
              <a className="ss-anchor-link" href="#ss-offerings">
                Explore coverage <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>

            <dl className="ss-spec-strip">
              <div>
                <dt>Compliance</dt>
                <dd>Govt. PSARA Licensed</dd>
              </div>
              <div>
                <dt>QRT Turnout</dt>
                <dd>2-Min Campus SLA</dd>
              </div>
              <div>
                <dt>Command</dt>
                <dd>24&times;7 Control &amp; Night Audits</dd>
              </div>
              <div>
                <dt>Divisions</dt>
                <dd>14 Specialized Wings</dd>
              </div>
            </dl>
          </div>

          <div className="ss-hero-stage">
            {video ? (
              <>
                <video
                  ref={videoRef}
                  src={video}
                  poster="/images/about/about-hero.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Iconic Security Services field protection showcase"
                />
                <button
                  type="button"
                  className="ss-video-toggle"
                  onClick={togglePlayback}
                  aria-label={paused ? 'Play security showcase video' : 'Pause security showcase video'}
                >
                  {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
                  <span>{paused ? 'Play' : 'Pause'}</span>
                </button>
              </>
            ) : (
              <img src={image} alt="Iconic Security field officer and QRT patrol unit" width="1600" height="1200" fetchPriority="high" />
            )}
            <div className="ss-stage-badge">
              <ShieldCheck size={19} aria-hidden="true" />
              <div>
                <strong>PSARA-Licensed On-Site Protection</strong>
                <span>Vetted static guards, executive escorts, mobile patrols &amp; QRT units</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 14 SPECIALIZED SECURITY CATEGORIES */}
      <section className="ss-categories" aria-labelledby="security-specialties-title">
        <div className="shell">
          <div className="ss-head ss-head-dark">
            <div>
              <h2 id="security-specialties-title">14 Specialized Security Categories</h2>
              <p>Trained, site-briefed personnel tailored to corporate, industrial, institutional, healthcare, hospitality, and transit environments.</p>
            </div>
          </div>

          <ul className="ss-cat-grid">
            {securitySpecialties.map((item, idx) => (
              <li key={item} className="ss-cat-item">
                <span className="ss-cat-num">{String(idx + 1).padStart(2, '0')}</span>
                <Shield size={16} aria-hidden="true" className="ss-cat-icon" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. CORE SECURITY CAPABILITIES & OPERATIONS */}
      <section className="ss-offerings" id="ss-offerings" aria-labelledby="detail-offerings-title">
        <div className="shell">
          <div className="ss-head">
            <div>
              <h2 id="detail-offerings-title">{focus}</h2>
              <p>Integrated physical guarding backed by background screening, risk surveys, alarm response, and round-the-clock supervision.</p>
            </div>
            <Link className="ss-inline-link" to={enquiry}>
              Request deployment plan <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="ss-offering-grid">
            {offerings.map(([title, description], index) => {
              const Icon = coreIcons[index] || ShieldCheck;
              return (
                <article className="ss-offering-card" key={title}>
                  <div className="ss-offering-top">
                    <span className="ss-offering-num">0{index + 1}</span>
                    <span className="ss-offering-icon"><Icon size={18} aria-hidden="true" /></span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              );
            })}
          </div>

          {extra && (
            <div className="ss-specialized-band">
              <div className="ss-specialized-head">
                <h3>{extra.heading}</h3>
                <p>Field protocols designed around active facilities, construction projects, and off-hours deterrence.</p>
              </div>
              <div className="ss-specialized-grid">
                {extra.entries.map(([title, description]) => (
                  <article className="ss-specialized-card" key={title}>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. OPERATIONAL ASSURANCE STANDARDS */}
      <section className="ss-assurance" aria-labelledby="detail-capabilities-title">
        <div className="shell">
          <div className="ss-head">
            <div>
              <h2 id="detail-capabilities-title">Operational assurance &amp; standards</h2>
              <p>Every assignment is audited from pre-deployment screening through active night rounds.</p>
            </div>
          </div>

          <ol className="ss-assurance-grid">
            {capabilities.map(([title, description], index) => (
              <li key={title} className="ss-assurance-item">
                <span className="ss-assurance-num">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. QUICK REACTION TEAM (QRT) COMMAND BLUEPRINT */}
      <section className="ss-qrt" aria-labelledby="ss-qrt-title">
        <div className="shell ss-qrt-grid">
          <div className="ss-qrt-media">
            <figure className="ss-qrt-frame">
              <img
                src="/images/iconic%20security%20service/security10.jpeg"
                alt="Iconic Security Quick Reaction Team officer beside patrol vehicle"
                width="1600"
                height="1200"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>{qrtProfile.subtitle}</span>
                <strong>Gate Standby · All 3 Shifts</strong>
              </figcaption>
            </figure>
          </div>

          <div className="ss-qrt-body">
            <p className="ss-qrt-kicker">{qrtProfile.subtitle}</p>
            <h2 id="ss-qrt-title">{qrtProfile.title}</h2>
            <p className="ss-qrt-summary">{qrtProfile.summary}</p>

            <div className="ss-qrt-specs">
              <div>
                <h3>3-Shift Unit Composition</h3>
                <ul className="ss-check-list">
                  {qrtProfile.composition.map((item) => (
                    <li key={item}><CheckCircle2 size={16} aria-hidden="true" /><span>{item}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Standby Tactical &amp; Emergency Gear</h3>
                <ul className="ss-check-list">
                  {qrtProfile.equipment.map((item) => (
                    <li key={item}><CheckCircle2 size={16} aria-hidden="true" /><span>{item}</span></li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="ss-qrt-actions">
              <a className="button button-gold" href={companyContact.phoneHref}>
                <Phone size={16} aria-hidden="true" /> Call 24&times;7 Desk: {companyContact.phone}
              </a>
              <Link className="ss-inline-link ss-inline-link-light" to={enquiry}>
                Schedule site risk survey <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BANKING SUPPORT & TRANSPORT LOGISTICS */}
      <section className="ss-logistics" aria-labelledby="banking-transport-title">
        <div className="shell">
          <div className="ss-head">
            <div>
              <h2 id="banking-transport-title">Banking support &amp; cash-in-transit logistics</h2>
              <p>GPRS-tracked, camera-monitored fleet operations and end-to-end banking cash logistics across India.</p>
            </div>
          </div>

          <div className="ss-logistics-grid">
            <div className="ss-logistics-card">
              <div className="ss-logistics-title">
                <Landmark size={20} aria-hidden="true" />
                <h3>{bankingSupport.title}</h3>
              </div>
              <p>{bankingSupport.summary}</p>
              <ul className="ss-check-list ss-check-list-dark ss-check-cols">
                {bankingSupport.items.map((item) => (
                  <li key={item}><CheckCircle2 size={15} aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
            </div>

            <div className="ss-logistics-card ss-logistics-card-navy">
              <div className="ss-logistics-title">
                <Truck size={20} aria-hidden="true" />
                <h3>{transportLogistics.title}</h3>
              </div>
              <p>{transportLogistics.summary}</p>
              <ul className="ss-check-list">
                {transportLogistics.items.map((item) => (
                  <li key={item}><CheckCircle2 size={15} aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FIELD DEPLOYMENT GALLERY & INTERACTIVE EVENT SHOWCASE */}
      {(photos || eventPhotos) && (
        <section className="ss-gallery-band" aria-labelledby="ss-field-title">
          <div className="shell">
            {photos && (
              <>
                <div className="ss-head ss-head-dark">
                  <div>
                    <h2 id="ss-field-title">Uniformed officers on duty</h2>
                    <p>Verified personnel in crisp Iconic uniforms stationed across static posts and mobile QRT units.</p>
                  </div>
                </div>
                <ul className="ss-portrait-grid">
                  {photos.map(({ src, alt }) => (
                    <li key={src} className="ss-portrait-card">
                      <img src={src} alt={alt} loading="lazy" decoding="async" />
                    </li>
                  ))}
                </ul>
              </>
            )}

            {eventPhotos && activeEvent && (
              <div className="ss-events-block">
                <div className="ss-head ss-head-dark">
                  <div>
                    <h2 id="detail-event-photos-title">Event security &amp; bouncers</h2>
                    <p>Select any team formation below to inspect our event, VIP escort, and venue crowd-control deployments.</p>
                  </div>
                </div>

                <div className="ss-event-showcase">
                  <figure className="ss-event-stage" key={activeEvent[0]}>
                    <img
                      src={`/images/iconic%20security%20service/bouncer${activeEvent[0]}.jpeg`}
                      alt={activeEvent[1]}
                    />
                    <figcaption>
                      <span>Deployment {String(activeEventIdx + 1).padStart(2, '0')} / {eventPhotos.length}</span>
                      <p>{activeEvent[1]}</p>
                    </figcaption>
                  </figure>

                  <div className="ss-event-thumbs" role="listbox" aria-label="Event security team gallery">
                    {eventPhotos.map(([number, alt], idx) => {
                      const isActive = idx === activeEventIdx;
                      return (
                        <button
                          key={number}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          className={isActive ? 'ss-event-thumb is-active' : 'ss-event-thumb'}
                          onClick={() => setActiveEventIdx(idx)}
                        >
                          <img
                            src={`/images/iconic%20security%20service/bouncer${number}.jpeg`}
                            alt={alt}
                            loading="lazy"
                            decoding="async"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 8. RELATED SERVICES & CONSULTATION */}
      <section className="ss-related" aria-labelledby="detail-related-title">
        <div className="shell">
          <h2 id="detail-related-title">Other operational divisions</h2>
          <ul className="ss-related-grid">
            {services
              .filter(({ path }) => path !== service.path)
              .map(({ path, title, description }) => (
                <li key={path}>
                  <Link to={path} className="ss-related-card">
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <section className="ss-cta" aria-labelledby="detail-contact-title">
        <div className="shell ss-cta-shell">
          <div>
            <h2 id="detail-contact-title">Deploy trained PSARA-licensed personnel at your site</h2>
            <p>
              Call our 24&times;7 operations desk at <strong>{companyContact.phone}</strong> or prepare a site-specific consultation brief online.
            </p>
          </div>
          <div className="ss-cta-actions">
            <a className="button ss-btn-outline" href={companyContact.phoneHref}>
              <Phone size={16} aria-hidden="true" /> {companyContact.phone}
            </a>
            <Link className="button button-gold" to={enquiry}>
              {consultation.title} <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
