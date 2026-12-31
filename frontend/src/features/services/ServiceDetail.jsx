import { useEffect } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Building2,
  Cctv,
  CheckCircle2,
  Flame,
  Landmark,
  Leaf,
  Phone,
  Radio,
  ScanEye,
  SearchCheck,
  Shield,
  ShieldCheck,
  SprayCan,
  Truck,
  Wifi,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { consultation, services } from '../../app/navigation';
import {
  bankingSupport,
  companyContact,
  facilityBouquet,
  firefightingPackage,
  pestControlServices,
  qrtProfile,
  securitySpecialties,
  serviceConsultationData,
  serviceCopy,
  transportLogistics,
} from '../clientCopy';
import { serviceDetails } from './serviceDetails';
import { ServiceStory } from './ServiceStory';
import { DigitalSecurityView } from './DigitalSecurityView';
import { SecurityServicesView } from './SecurityServicesView';
import { PestLifecycleSection } from './PestLifecycleSection';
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
  const { theme, image, video, heroVideo, videoMode, photos, eventPhotos, introduction, focus, offerings, capabilities } = serviceDetails[service.path];
  const slug = service.path.slice(service.path.lastIndexOf('/') + 1);
  const enquiry = consultation.path + '?' + new URLSearchParams({ service: slug });
  const extra = serviceCopy[service.path];

  useEffect(() => {
    document.title = service.title + ' | Iconic Security';
  }, [service.title]);

  if (theme === 'digital') {
    return <DigitalSecurityView service={service} detail={serviceDetails[service.path]} enquiry={enquiry} />;
  }
  if (theme === 'security') {
    return <SecurityServicesView service={service} detail={serviceDetails[service.path]} extra={extra} enquiry={enquiry} />;
  }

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

          <div className="pest-proof-strip">
            <div className="shell pest-proof-grid">
              <div>
                <strong>Govt. Certified</strong>
                <span>Pest Control &amp; Fumigation (ALP &amp; MBR)</span>
              </div>
              <div>
                <strong>6-Month Warranty</strong>
                <span>Free re-treatment if pests return</span>
              </div>
              <div>
                <strong>Herbal &amp; Low-Odor</strong>
                <span>Safe for families, kids, elders &amp; pets</span>
              </div>
              <div>
                <strong>250+ Client Sites</strong>
                <span>Homes, hotels, hospitals &amp; societies</span>
              </div>
            </div>
          </div>
        </section>
      ) : theme === 'digital' ? (
        <section className="digital-hero-band" aria-labelledby="digital-page-title">
          <div className="shell digital-hero-grid">
            <div className="digital-hero-copy">
              <Link className="detail-back" to="/services">All services</Link>
              <p className="digital-badge">
                <Cctv size={15} aria-hidden="true" /> 24&times;7 Electronic Surveillance &amp; Control
              </p>
              <h1 id="digital-page-title">{service.title}</h1>
              <p>{introduction}</p>
              <ul className="digital-highlights">
                <li><Cctv size={17} aria-hidden="true" /><span>HD &amp; IP Camera Networks</span></li>
                <li><Wifi size={17} aria-hidden="true" /><span>Wireless Construction CCTV</span></li>
                <li><Radio size={17} aria-hidden="true" /><span>Alarm &amp; Patrol Dispatch</span></li>
                <li><ScanEye size={17} aria-hidden="true" /><span>Central Control Room</span></li>
              </ul>
              <div className="digital-hero-actions">
                <Link className="button button-gold" to={enquiry}>
                  {consultation.title} <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                <a className="button button-glass" href={companyContact.phoneHref}>
                  <Phone size={16} aria-hidden="true" /> Call {companyContact.phone}
                </a>
                <a className="detail-jump" href="#offerings">Explore systems <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="digital-hero-media">
              {heroVideo ? (
                <video
                  src={heroVideo}
                  poster={image}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Digital security surveillance video"
                />
              ) : (
                <img src={image} alt="24x7 electronic security command center video wall" width="1376" height="768" fetchPriority="high" />
              )}
              <div className="digital-floating-card">
                <ScanEye size={20} aria-hidden="true" />
                <div>
                  <strong>Live Command-Room Oversight</strong>
                  <span>Integrated with static guards, QRTs &amp; mobile patrols</span>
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
              <div className="detail-hero-actions">
                {theme === 'facility' && <Link className="button button-gold" to={enquiry}>{consultation.title}<ArrowUpRight size={17} aria-hidden="true" /></Link>}
                <a className="detail-jump" href="#offerings">View offerings <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </div>
      )}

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

              <div className="pest-visit-phases">
                <div>
                  <span className="pest-phase-label">Before the visit</span>
                  <p>We ask about the pest, property size, and whether infants, elders, pets, or allergies are present so we pick the safest herbal or low-odor plan.</p>
                </div>
                <div>
                  <span className="pest-phase-label">During the visit</span>
                  <p>A technician inspects entry cracks, drains, and damp corners first, explains the method, and completes most home treatments cleanly in 30–90 minutes.</p>
                </div>
                <div>
                  <span className="pest-phase-label">After the visit</span>
                  <p>You receive clear hygiene &amp; prevention do&apos;s and don&apos;ts—plus free warranty support if any pest returns during the 6-month written coverage.</p>
                </div>
              </div>
            </div>
          </section>

          <PestLifecycleSection enquiry={enquiry} />

          <section className="detail-offerings shell" id="offerings" aria-labelledby="detail-offerings-title">
            <div className="pest-section-head">
              <p className="pest-eyebrow pest-eyebrow-dark">Targeted Pest Control</p>
              <h2 id="detail-offerings-title">{focus}</h2>
              <p className="pest-offerings-sub">Select any of our 10 certified treatments below to book an inspection, or review detailed service scopes.</p>
            </div>

            <div className="pest-choose-grid" aria-label="Choose a pest control service">
              {pestControlServices.map((treatment) => (
                <Link
                  key={treatment}
                  className="pest-choose-pill"
                  to={`${enquiry}&${new URLSearchParams({ treatment })}`}
                >
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{treatment}</span>
                  <ArrowUpRight size={14} aria-hidden="true" className="pest-choose-arrow" />
                </Link>
              ))}
            </div>

            <Entries items={offerings} className="detail-offering-list pest-offering-grid" />
          </section>

          <section className="pest-sectors-band" aria-labelledby="pest-sectors-title">
            <div className="shell">
              <div className="pest-sectors-grid">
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

              <div className="pest-audience-grid">
                <article className="pest-audience-card">
                  <h3>For Homes &amp; Apartments</h3>
                  <ul>
                    <li><CheckCircle2 size={16} aria-hidden="true" /><span>One-time targeted treatment for specific pest issues</span></li>
                    <li><CheckCircle2 size={16} aria-hidden="true" /><span>General pest prevention every 3–4 months</span></li>
                    <li><CheckCircle2 size={16} aria-hidden="true" /><span>Pre- &amp; post-construction termite protection for flats &amp; villas</span></li>
                    <li><CheckCircle2 size={16} aria-hidden="true" /><span>Herbal &amp; low-odor options safe for kitchens, children, and pets</span></li>
                  </ul>
                </article>
                <article className="pest-audience-card pest-audience-card-dark">
                  <h3>For Offices, Restaurants &amp; Societies (AMC)</h3>
                  <ul>
                    <li><CheckCircle2 size={16} aria-hidden="true" /><span>Fixed monthly or quarterly visits tailored to operating hours</span></li>
                    <li><CheckCircle2 size={16} aria-hidden="true" /><span>Documented service reports after each visit for FSSAI &amp; client audits</span></li>
                    <li><CheckCircle2 size={16} aria-hidden="true" /><span>Tamper-safe rodent bait station plans for kitchens &amp; warehouses</span></li>
                    <li><CheckCircle2 size={16} aria-hidden="true" /><span>Society-wide mosquito control, ALP/MBR fumigation &amp; weed management</span></li>
                  </ul>
                </article>
              </div>
            </div>
          </section>
        </>
      ) : theme === 'digital' ? (
        <>
          <section className="digital-process-band" aria-labelledby="detail-capabilities-title">
            <div className="shell">
              <div className="digital-section-head">
                <p className="digital-eyebrow">3-Phase Surveillance Deployment</p>
                <h2 id="detail-capabilities-title">How we plan and monitor your site</h2>
              </div>
              <ol className="digital-step-grid">
                {capabilities.map(([title, description], index) => {
                  const StepIcon = [ScanEye, Cctv, Radio][index] || Cctv;
                  return (
                    <li key={title} className="digital-step-card">
                      <div className="digital-step-top">
                        <span className="digital-step-num">0{index + 1}</span>
                        <span className="digital-step-icon"><StepIcon size={20} aria-hidden="true" /></span>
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
            <div className="digital-section-head">
              <p className="digital-eyebrow">Integrated Electronic Systems</p>
              <h2 id="detail-offerings-title">{focus}</h2>
            </div>
            <Entries items={offerings} className="detail-offering-list digital-offering-grid" />
          </section>

          <section className="digital-ecosystem-band" aria-labelledby="digital-ecosystem-title">
            <div className="shell digital-ecosystem-grid">
              <div className="digital-ecosystem-card">
                <p className="digital-eyebrow">Connected Ground Response</p>
                <h2 id="digital-ecosystem-title">Surveillance linked with live manpower</h2>
                <p>
                  Cameras deliver far stronger protection when backed by trained teams on the ground. Our control room connects video alerts directly to field units.
                </p>
                <ul className="digital-ecosystem-list">
                  {[
                    'Static Guards & Gatehouse Verification',
                    'Quick Reaction Teams (2-Minute Campus SLA)',
                    'Two-Way Radio Mobile Patrol Dispatch',
                    'Wireless Night Security for Construction Sites',
                    'Centralized Multi-Facility Parking Monitoring',
                    'GPRS & Live Camera Escort on Cash-in-Transit Vans',
                  ].map((item) => (
                    <li key={item}><CheckCircle2 size={16} aria-hidden="true" /><span>{item}</span></li>
                  ))}
                </ul>
              </div>
              <div className="digital-ecosystem-visual">
                <img src="/images/digital/digital-perimeter.jpg" alt="Wireless bullet and PTZ dome CCTV cameras guarding an industrial perimeter" loading="lazy" decoding="async" />
              </div>
            </div>
          </section>
        </>
      ) : (
        <>{offeringsSection}{capabilitiesSection}</>
      )}

      {extra && theme !== 'pest' && theme !== 'digital' && (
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

      {theme === 'pest' && (
        <section className="pest-logo-band" aria-label="Iconic Pest Control Services division emblem">
          <div className="shell pest-logo-card">
            <img
              src="/images/pest%20control/pest%205.jpeg"
              alt="Iconic Pest Control Services — Iconic Security Services Pvt. Ltd. (Pest Control Division)"
              width="1600"
              height="467"
              loading="lazy"
              decoding="async"
            />
          </div>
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
            <h2 id="detail-contact-title">
              {theme === 'pest' ? 'Pests bothering your home or premises?' : 'Discuss your site requirements'}
            </h2>
            {theme === 'pest' ? (
              <p>
                Call <strong>+91 8180903634</strong> or email <strong>{serviceConsultationData['Pest Control'].email}</strong> — Shivam Apartment Office No. 103, 1st Floor, Opp. Manipal Hospital, Kharadi, Pune 411014.
              </p>
            ) : (
              <p>{service.description} Call <strong>{companyContact.phone}</strong> or submit your site brief online.</p>
            )}
          </div>
          <div className="detail-contact-actions">
            {theme === 'pest' && (
              <a className="button" href="tel:+918180903634">
                <Phone size={16} aria-hidden="true" /> Call 8180903634
              </a>
            )}
            <Link className="button button-gold" to={enquiry}>{consultation.title}<ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </article>
  );
}
