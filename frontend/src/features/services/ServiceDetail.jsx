import { useEffect } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Building2,
  Cctv,
  CheckCircle2,
  Clock,
  Flame,
  Landmark,
  Leaf,
  Phone,
  SearchCheck,
  Shield,
  ShieldCheck,
  SprayCan,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { consultation, services } from '../../app/navigation';
import {
  bankingSupport,
  companyContact,
  facilityBouquet,
  firefightingPackage,
  qrtProfile,
  securitySpecialties,
  serviceCopy,
  transportLogistics,
} from '../clientCopy';
import { serviceDetails } from './serviceDetails';
import { ServiceStory } from './ServiceStory';
import './serviceDetail.css';

function Entries({ items, ordered = false, className }) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className={className}>
      {items.map(([title, description]) => (
        <li key={title}><h3>{title}</h3><p>{description}</p></li>
      ))}
    </List>
  );
}

export function ServiceDetail({ service }) {
  const { theme, image, video, videoMode, photos, eventPhotos, introduction, focus, offerings, capabilities } = serviceDetails[service.path];
  const slug = service.path.slice(service.path.lastIndexOf('/') + 1);
  const enquiry = consultation.path + '?' + new URLSearchParams({ service: slug });
  const extra = serviceCopy[service.path];

  useEffect(() => {
    document.title = service.title + ' | Iconic Security';
  }, [service.title]);

  const offeringsSection = (
    <section className="detail-offerings shell" id="offerings" aria-labelledby="detail-offerings-title">
      <h2 id="detail-offerings-title">{focus}</h2>
      <Entries items={offerings} className="detail-offering-list" />
    </section>
  );

  const capabilitiesSection = (
    <section className="detail-capabilities" aria-labelledby="detail-capabilities-title">
      <div className="shell">
        <h2 id="detail-capabilities-title">{theme === 'pest' ? 'How a site visit works' : 'Operational assurance & standards'}</h2>
        <Entries items={capabilities} ordered={theme === 'pest' || theme === 'digital' || theme === 'facility'} className="detail-capability-list" />
      </div>
    </section>
  );

  return (
    <article className={'service-detail detail-' + theme}>
      {video && <ServiceStory key={video} theme={theme} video={video} videoMode={videoMode} title={service.title} />}
      {theme === 'pest' ? (
        <section className="pest-intro-band" aria-labelledby="pest-page-title">
          <div className="shell pest-intro-grid">
            <div className="pest-intro-copy">
              <Link className="detail-back" to="/services">All services</Link>
              <p className="pest-badge">
                <Award size={15} aria-hidden="true" /> Govt. Certified Pest Control &amp; Fumigation Agency
              </p>
              <h1 id="pest-page-title">{service.title}</h1>
              <p>{introduction}</p>
              <ul className="pest-highlights">
                <li><ShieldCheck size={17} aria-hidden="true" /><span>6-Month Written Warranty</span></li>
                <li><Leaf size={17} aria-hidden="true" /><span>Herbal &amp; Eco-Friendly Options</span></li>
                <li><Clock size={17} aria-hidden="true" /><span>24&times;7 Inspection &amp; Support</span></li>
                <li><Building2 size={17} aria-hidden="true" /><span>Residential &amp; Commercial AMC</span></li>
              </ul>
              <div className="pest-hero-actions">
                <Link className="button button-gold" to={enquiry}>
                  {consultation.title} <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                <a className="button" href="tel:+918180903634">
                  <Phone size={16} aria-hidden="true" /> Call 8180903634
                </a>
                <a className="detail-jump" href="#offerings">View treatments <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="pest-intro-media">
              <img src={image} alt="Iconic pest control technician spraying residential perimeter" width="1200" height="896" />
              <div className="pest-floating-card">
                <ShieldCheck size={20} aria-hidden="true" />
                <div>
                  <strong>100% Certified Protocols</strong>
                  <span>Safe for homes, kitchens, offices &amp; warehouses</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <div className="detail-hero">
          <div className="detail-hero-media"><img src={image} alt="" width="765" height="509" fetchPriority="high" /></div>
          <div className="shell detail-hero-shell">
            <div className="detail-hero-copy">
              <Link className="detail-back" to="/services">All services</Link>
              <h1>{theme === 'facility' ? 'Facility Management' : service.title}</h1>
              <p>{introduction}</p>
              {theme === 'digital' && <p className="detail-camera-label"><Cctv size={19} aria-hidden="true" /> CCTV, IP &amp; Control-Room Surveillance</p>}
              <div className="detail-hero-actions">
                {theme === 'facility' && <Link className="button button-gold" to={enquiry}>{consultation.title}<ArrowUpRight size={17} aria-hidden="true" /></Link>}
                <a className="detail-jump" href="#offerings">View offerings <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </div>
      )}

      {theme === 'digital' && <ServiceStory key={theme} theme={theme} image={image} />}

      {theme === 'pest' ? (
        <>
          <section className="pest-process-band" aria-labelledby="detail-capabilities-title">
            <div className="shell">
              <div className="pest-section-head">
                <p className="pest-eyebrow">3-Step Protection Workflow</p>
                <h2 id="detail-capabilities-title">How a site visit works</h2>
              </div>
              <ol className="pest-step-grid">
                {capabilities.map(([title, description], index) => {
                  const StepIcon = [SearchCheck, SprayCan, ShieldCheck][index] || ShieldCheck;
                  return (
                    <li key={title} className="pest-step-card">
                      <div className="pest-step-top">
                        <span className="pest-step-num">0{index + 1}</span>
                        <span className="pest-step-icon"><StepIcon size={20} aria-hidden="true" /></span>
                      </div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>

          <section className="detail-offerings shell" id="offerings" aria-labelledby="detail-offerings-title">
            <div className="pest-section-head">
              <p className="pest-eyebrow pest-eyebrow-dark">Targeted Pest Control</p>
              <h2 id="detail-offerings-title">{focus}</h2>
            </div>
            <Entries items={offerings} className="detail-offering-list pest-offering-grid" />
          </section>

          <section className="pest-sectors-band" aria-labelledby="pest-sectors-title">
            <div className="shell pest-sectors-grid">
              <div className="pest-sectors-card">
                <p className="pest-eyebrow">Where We Operate</p>
                <h2 id="pest-sectors-title">Properties &amp; annual contracts</h2>
                <p>
                  Customized one-time treatments and Annual Maintenance Contracts (AMC) scheduled around your operating hours and occupancy.
                </p>
                <ul className="pest-property-list">
                  {[
                    'Residences, Apartments & Housing Societies',
                    'Warehouses & Stored Grain Facilities',
                    'Commercial Complexes & IT Offices',
                    'Hotels, Resorts & Restaurants',
                    'Hospitals, Hostels & Industrial Sites',
                    'Pre- & Post-Construction Anti-Termite Sites',
                  ].map((sector) => (
                    <li key={sector}><CheckCircle2 size={16} aria-hidden="true" /><span>{sector}</span></li>
                  ))}
                </ul>
              </div>
              <div className="pest-sectors-visual">
                <img src="/images/pest-inspection.webp" alt="Technician inspecting kitchen plumbing lines for pest entry points" loading="lazy" decoding="async" />
              </div>
            </div>
          </section>
        </>
      ) : (
        <>{offeringsSection}{capabilitiesSection}</>
      )}

      {extra && theme !== 'pest' && (
        <section className="detail-offerings shell" aria-labelledby="service-coverage-title">
          <h2 id="service-coverage-title">{extra.heading}</h2>
          <Entries items={extra.entries} className="detail-offering-list" />
        </section>
      )}

      {theme === 'security' && (
        <>
          <section className="detail-spec-band" aria-labelledby="security-specialties-title">
            <div className="shell">
              <h2 id="security-specialties-title">14 Specialized Security Categories</h2>
              <ul className="detail-pill-grid">
                {securitySpecialties.map((item) => (
                  <li key={item}><Shield size={16} aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>

              <div className="detail-qrt-card">
                <div className="detail-qrt-header">
                  <div>
                    <p className="detail-eyebrow">{qrtProfile.subtitle}</p>
                    <h3>{qrtProfile.title}</h3>
                    <p>{qrtProfile.summary}</p>
                  </div>
                  <div className="detail-qrt-cta">
                    <p>Need Construction or Rapid Site Security?</p>
                    <a className="button button-gold" href={companyContact.phoneHref}>
                      <Phone size={16} aria-hidden="true" /> Call {companyContact.phone}
                    </a>
                  </div>
                </div>
                <div className="detail-qrt-cols">
                  <div>
                    <h4>3-Shift Unit Composition</h4>
                    <ul className="detail-check-list">
                      {qrtProfile.composition.map((item) => (
                        <li key={item}><CheckCircle2 size={16} aria-hidden="true" /><span>{item}</span></li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>Standby Tactical &amp; Emergency Equipment</h4>
                    <ul className="detail-check-list">
                      {qrtProfile.equipment.map((item) => (
                        <li key={item}><CheckCircle2 size={16} aria-hidden="true" /><span>{item}</span></li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="detail-offerings shell" aria-labelledby="banking-transport-title">
            <h2 id="banking-transport-title">Banking Support &amp; Transport Logistics</h2>
            <div className="detail-two-col">
              <div className="detail-spec-box">
                <p className="detail-box-label"><Landmark size={17} aria-hidden="true" /> {bankingSupport.title}</p>
                <p>{bankingSupport.summary}</p>
                <ul className="detail-check-list detail-check-list-dark">
                  {bankingSupport.items.map((item) => (
                    <li key={item}><CheckCircle2 size={15} aria-hidden="true" /><span>{item}</span></li>
                  ))}
                </ul>
              </div>
              <div className="detail-spec-box">
                <p className="detail-box-label"><Truck size={17} aria-hidden="true" /> {transportLogistics.title}</p>
                <p>{transportLogistics.summary}</p>
                <ul className="detail-check-list detail-check-list-dark">
                  {transportLogistics.items.map((item) => (
                    <li key={item}><CheckCircle2 size={15} aria-hidden="true" /><span>{item}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </>
      )}

      {theme === 'facility' && (
        <section className="detail-spec-band detail-spec-band-light" aria-labelledby="facility-bouquet-title">
          <div className="shell">
            <h2 id="facility-bouquet-title">Complete Bouquet of 17 Facility Services</h2>
            <ul className="detail-pill-grid detail-pill-grid-light">
              {facilityBouquet.map((item) => (
                <li key={item}><CheckCircle2 size={16} aria-hidden="true" /><span>{item}</span></li>
              ))}
            </ul>

            <div className="detail-qrt-card detail-fire-card">
              <div className="detail-qrt-header">
                <div>
                  <p className="detail-eyebrow"><Flame size={15} aria-hidden="true" /> Fire Safety &amp; Prevention</p>
                  <h3>{firefightingPackage.title}</h3>
                  <p>{firefightingPackage.summary}</p>
                </div>
              </div>
              <div className="detail-qrt-cols">
                <div>
                  <h4>Comprehensive Fire Fighting Package</h4>
                  <ul className="detail-check-list">
                    {firefightingPackage.packageItems.map((item) => (
                      <li key={item}><CheckCircle2 size={16} aria-hidden="true" /><span>{item}</span></li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Instructor-Led Fire Safety Training</h4>
                  <ul className="detail-check-list">
                    {firefightingPackage.trainingItems.map((item) => (
                      <li key={item}><CheckCircle2 size={16} aria-hidden="true" /><span>{item}</span></li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {photos && (
        <section className="shell detail-photos" aria-labelledby="detail-photos-title">
          <h2 id="detail-photos-title">Our team in the field</h2>
          <ul>{photos.map(({ src, alt }) => (
            <li key={src}><img src={src} alt={alt} loading="lazy" decoding="async" /></li>
          ))}</ul>
        </section>
      )}

      {eventPhotos && (
        <section className="detail-event-photos" aria-labelledby="detail-event-photos-title">
          <div className="shell">
            <h2 id="detail-event-photos-title">Event Security &amp; Bouncers</h2>
            <p>Meet the teams providing on-site security at events and venues.</p>
            <ul>{eventPhotos.map(([number, alt]) => (
              <li key={number}>
                <img src={`/images/iconic%20security%20service/bouncer${number}.jpeg`} alt={alt} loading="lazy" decoding="async" />
              </li>
            ))}</ul>
          </div>
        </section>
      )}

      <section className="shell detail-related" aria-labelledby="detail-related-title">
        <h2 id="detail-related-title">Related services</h2>
        <ul>{services.filter(({ path }) => path !== service.path).map(({ path, title }) => (
          <li key={path}><Link to={path}>{title}<ArrowUpRight size={17} aria-hidden="true" /></Link></li>
        ))}</ul>
      </section>

      <section className="detail-contact" aria-labelledby="detail-contact-title">
        <div className="shell">
          <div>
            <h2 id="detail-contact-title">Discuss your site requirements</h2>
            <p>{service.description} Call <strong>{companyContact.phone}</strong> or submit your site brief online.</p>
          </div>
          <Link className="button button-gold" to={enquiry}>{consultation.title}<ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </article>
  );
}
