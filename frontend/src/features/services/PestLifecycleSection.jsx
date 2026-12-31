import { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Bug,
  CheckCircle2,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import './pestLifecycle.css';

const pestGuides = [
  {
    id: 'cockroach',
    tab: 'Cockroach Cycle',
    tag: '30–45 Days · Kitchens & Drains',
    title: 'Cockroach Life Cycle: From Ootheca to Colony',
    image: '/images/life%20cycle/WhatsApp%20Image%202026-12-29%20at%203.02.21%20PM.jpeg',
    alt: 'Cockroach life cycle diagram showing adult, oothecae egg case, nymph, and molting stages',
    frameClass: 'plc-frame-cockroach',
    multiplier: '1 Egg Case = 10–50 New Cockroaches',
    overview:
      'Females glue tough capsule egg cases (oothecae) behind cabinet hinges, appliance motors, and drain traps—protecting embryos even when surface liquid sprays are used.',
    steps: [
      ['01 · Adult Mating', 'Adults reproduce invisibly inside warm wall voids, kitchen ducts, and grease traps.'],
      ['02 · Ootheca Egg Case', 'Lays 10–50 eggs inside a sealed casing that household aerosol sprays cannot penetrate.'],
      ['03 · Emerging Nymphs', 'Hatches in ~3–7 weeks; young nymphs undergo 5–13 molts deep inside appliance joints.'],
      ['04 · Surface Contamination', 'Spreads bacteria, odors, and allergens across food counters, utensils, and pantries.'],
    ],
    diyMiss: 'Contact sprays scatter live insects deeper into wall cracks while leaving hidden egg capsules intact.',
    iconicFix: 'Herbal crevice gel baiting + drain line flushing reaches nested nymphs & stops repeat hatching.',
  },
  {
    id: 'mosquito',
    tab: 'Mosquito Cycle',
    tag: '7–10 Days · Standing Water',
    title: 'Mosquito Life Cycle: Water Pocket to Biting Vector',
    image: '/images/life%20cycle/mosquito-life-cycle.jpg',
    alt: 'Mosquito life cycle diagram showing adult, floating egg raft, aquatic larva wriggler, and comma pupa',
    frameClass: 'plc-frame-diagram',
    multiplier: '100–300 Eggs Per Batch',
    overview:
      'Mosquitoes lay egg rafts across small stagnant pockets—AC drip trays, planter saucers, overhead tanks, and clogged drains—developing into biting vectors within 7 to 10 days.',
    steps: [
      ['01 · Adult Egg Laying', 'Female lays 100–300 eggs directly on still water surfaces around the premise.'],
      ['02 · Floating Egg Raft', 'Eggs hatch within 24–48 hours—completely untouched by ordinary indoor sprays.'],
      ['03 · Aquatic Larva (2–5 Days)', 'Wriggler larvae feed below the water surface where aerosol fogs never reach.'],
      ['04 · Pupa Emergence (1–2 Days)', 'Transforms rapidly into biting adults spreading dengue, malaria, and chikungunya.'],
    ],
    diyMiss: 'Room aerosols only kill visible flying mosquitoes while hundreds of larvae hatch 48 hours later.',
    iconicFix: 'Source-breeding survey + govt.-certified larvicide dosing, ULV cold misting & residual wall barriers.',
  },
  {
    id: 'house-fly',
    tab: 'House Fly Cycle',
    tag: '7–10 Days · Waste & Food Areas',
    title: 'House Fly Life Cycle: Egg to Flying Carrier in Days',
    image: '/images/life%20cycle/house-fly-life-cycle.jpg',
    alt: 'House fly life cycle diagram showing adult, egg cluster, larva maggot, and barrel pupa case',
    frameClass: 'plc-frame-diagram',
    multiplier: 'Up to 500 Eggs Per Female',
    overview:
      'Flies complete their transition from egg clusters in damp organic corners to flying bacteria carriers in days—making source sanitization and barrier treatment vital for kitchens, hotels, and societies.',
    steps: [
      ['01 · Adult Reproduction', 'Females lay up to 500 tiny eggs across damp organic debris, bins, and floor drains.'],
      ['02 · Egg Cluster (8–24 Hrs)', 'White rice-like egg batches hatch rapidly inside warm waste corners and grease traps.'],
      ['03 · Larva / Maggot (4–7 Days)', 'Feeds inside concealed moist crevices before migrating toward dry edges to pupate.'],
      ['04 · Pupa Case (3–5 Days)', 'Dark barrel-shaped pupa emerges into adult flies moving from waste directly to food counters.'],
    ],
    diyMiss: 'Swatting or single-room sprays only catch a fraction of adults while new larvae develop in damp traps.',
    iconicFix: 'Breeding-site sanitization, targeted residual misting & entry-point treatment stop flies at every stage.',
  },
  {
    id: 'rodent',
    tab: 'Rodent Entry & Breeding',
    tag: 'Rapid Reproduction · Structural Risk',
    title: 'Rodent Breeding Cycle & Property Entry Points',
    image: '/images/life%20cycle/life%20cycle%204.jpeg',
    alt: 'Rodent life cycle from newborn to juvenile and adult with house entry points at vent, door, window, and roof',
    frameClass: 'plc-frame-rodent',
    multiplier: 'Squeezes Through Gaps Under 1.5 cm',
    overview:
      'Rodents enter homes, warehouses, and offices through uncapped vents, door sweeps, utility pipes, and roof eaves—gnawing electrical cables, packaging, and stored goods while breeding fast indoors.',
    steps: [
      ['01 · Hidden Entry Points', 'Enters silently via open vents, door gaps, ground utility pipes, and roof eaves.'],
      ['02 · Newborn Nesting', 'Builds concealed nests inside false ceilings, server rooms, and warehouse racks.'],
      ['03 · Juvenile Growth', 'Maturing rodents chew wiring insulation, stored grain bags, and drywall barriers.'],
      ['04 · Breeding Adult', 'Establishes multi-nest territory causing severe fire, hygiene, and stock-loss risks.'],
    ],
    diyMiss: 'Single traps only catch cautious scouts while open vent/door pathways keep feeding new arrivals.',
    iconicFix: 'Perimeter entry-point auditing, tamper-safe bait stations & sealing recommendations.',
  },
  {
    id: 'species',
    tab: 'Cockroach Lifespan',
    tag: '140–400 Days · Multi-Species Risk',
    title: 'Why Different Cockroach Species Require Targeted Control',
    image: '/images/life%20cycle/WhatsApp%20Image%202026-12-29%20at%203.02.22%20PM.jpeg',
    alt: 'Comparison chart of American, German, Brown Banded, and Oriental cockroaches and their lifespans',
    frameClass: 'plc-frame-species',
    multiplier: 'Adults Live Up to 400 Days',
    overview:
      'American, German, Brown-Banded, and Oriental cockroaches inhabit completely different temperature and moisture zones—requiring tailored gel formulations, drain treatments, and follow-up schedules.',
    steps: [
      ['01 · German Cockroach', 'Small, fast-multiplying kitchen species living 140–210 days behind appliances.'],
      ['02 · American Cockroach', 'Large drain and basement invader surviving 360–400 days across pipelines.'],
      ['03 · Brown-Banded', 'Prefers warm, elevated furniture, switchboards, and upper shelves (91–315 days).'],
      ['04 · Oriental Species', 'Thrives in cool damp basements, floor drains, and ground storage (35–180 days).'],
    ],
    diyMiss: 'One generic spray cannot eliminate drain-dwelling American roaches and appliance-nested German roaches.',
    iconicFix: 'Species-specific treatment matrix + scheduled AMC maintenance backed by a 6-month warranty.',
  },
];

export function PestLifecycleSection({ enquiry }) {
  const [activeId, setActiveId] = useState(pestGuides[0].id);
  const current = pestGuides.find((item) => item.id === activeId) || pestGuides[0];

  return (
    <section className="plc-band" aria-labelledby="plc-title">
      <div className="shell">
        <div className="plc-header">
          <div>
            <p className="plc-eyebrow">
              <Bug size={14} aria-hidden="true" /> How Pests Multiply &amp; Why Control Matters
            </p>
            <h2 id="plc-title">See how infestations grow—and why early control stops them</h2>
            <p className="plc-sub">
              Most pests breed out of sight in drains, wall voids, wood joints, and stagnant pockets. Select a pest below to inspect its life cycle and learn why professional treatment is essential.
            </p>
          </div>

          <div className="plc-tabs" role="tablist" aria-label="Pest life cycle guide">
            {pestGuides.map((item) => {
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={selected ? 'plc-tab is-active' : 'plc-tab'}
                  onClick={() => setActiveId(item.id)}
                >
                  <strong>{item.tab}</strong>
                  <span>{item.tag}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="plc-grid" key={current.id}>
          {/* LEFT: CLEAN VISUAL DIAGRAM CARD */}
          <figure className="plc-visual-card">
            <div className="plc-visual-head">
              <span className="plc-multiplier-tag">
                <AlertTriangle size={14} aria-hidden="true" /> {current.multiplier}
              </span>
              <span className="plc-division-mark">Iconic Pest Control</span>
            </div>

            <div className={`plc-image-box ${current.frameClass}`}>
              <img src={current.image} alt={current.alt} loading="lazy" decoding="async" />
            </div>

            <figcaption className="plc-visual-caption">
              <strong>{current.title}</strong>
              <p>{current.overview}</p>
            </figcaption>
          </figure>

          {/* RIGHT: 4-STAGE BREAKDOWN & WHY CONTROL MATTERS */}
          <div className="plc-info-col">
            <div className="plc-steps-card">
              <h3>Cycle stages &amp; hidden spread</h3>
              <ol className="plc-steps-list">
                {current.steps.map(([label, detail]) => (
                  <li key={label}>
                    <strong>{label}</strong>
                    <p>{detail}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="plc-why-card">
              <h3>Why professional pest control is necessary</h3>
              <div className="plc-compare-grid">
                <div className="plc-compare-box plc-compare-miss">
                  <span><AlertTriangle size={15} aria-hidden="true" /> Why DIY Sprays Fall Short</span>
                  <p>{current.diyMiss}</p>
                </div>
                <div className="plc-compare-box plc-compare-fix">
                  <span><ShieldCheck size={15} aria-hidden="true" /> Iconic Certified Protocol</span>
                  <p>{current.iconicFix}</p>
                </div>
              </div>

              <div className="plc-cta-row">
                <Link className="button button-gold" to={enquiry}>
                  Book Site Inspection <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                <a className="button plc-btn-phone" href="tel:+918180903634">
                  <Phone size={15} aria-hidden="true" /> Call 8180903634
                </a>
                <span className="plc-warranty-note">
                  <CheckCircle2 size={15} aria-hidden="true" /> 6-Month Written Warranty
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
