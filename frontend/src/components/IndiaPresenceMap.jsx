import { useRef, useState } from 'react';
import indiaMap from '@svg-maps/india';
import { Award, MapPin, ShieldCheck } from 'lucide-react';
import { companyContact } from '../features/clientCopy';
import './indiaPresenceMap.css';

const servedStates = [
  {
    id: 'mh',
    name: 'Maharashtra (Headquarters)',
    shortLabel: 'Maharashtra',
    badge: 'Headquarters · Pune',
    summary:
      'Corporate headquarters in Pune (Kharadi) with PSARA-licensed operations across corporate parks, manufacturing plants, banks, residential complexes, and QRT deployments.',
    pin: { x: 126, y: 448 },
  },
  {
    id: 'dl',
    name: 'Delhi & NCR',
    shortLabel: 'Delhi & NCR',
    badge: 'Northern Hub',
    summary:
      'Executive protection, corporate office guarding, commercial complex security, CCTV monitoring, and facility management across Delhi & NCR.',
    pin: { x: 186.3, y: 210.4 },
  },
  {
    id: 'up',
    name: 'Uttar Pradesh (U.P.)',
    shortLabel: 'Uttar Pradesh',
    badge: 'Active Region',
    summary:
      'Industrial security, static guarding, mobile patrols, institutional campus protection, and housekeeping operations across key U.P. centres.',
    pin: { x: 265.3, y: 244.9 },
  },
  {
    id: 'br',
    name: 'Bihar',
    shortLabel: 'Bihar',
    badge: 'Active Region',
    summary:
      'Bank & ATM security, cash logistics support, commercial guarding, and vetted security personnel deployments across Bihar.',
    pin: { x: 368.8, y: 274.9 },
  },
  {
    id: 'ga',
    name: 'Goa',
    shortLabel: 'Goa',
    badge: 'Active Region',
    summary:
      'Hospitality, resort, commercial, and residential security paired with event guarding and specialized pest control services.',
    pin: { x: 121.9, y: 512.1 },
  },
];

const servedById = Object.fromEntries(servedStates.map((state) => [state.id, state]));
const locationById = Object.fromEntries(indiaMap.locations.map((loc) => [loc.id, loc]));

export function IndiaPresenceMap({ compact = false }) {
  const stageRef = useRef(null);
  const [activeId, setActiveId] = useState('mh');
  const [hoveredServedId, setHoveredServedId] = useState(null);
  const [hoverInfo, setHoverInfo] = useState(null);
  const activeState = servedById[activeId] || servedStates[0];
  const elevatedState = hoveredServedId ? servedById[hoveredServedId] : null;
  const elevatedLocation = hoveredServedId ? locationById[hoveredServedId] : null;

  function updateHoverPosition(event, location, served) {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    setHoverInfo({
      name: served ? served.name : location.name,
      badge: served ? served.badge : null,
      isServed: Boolean(served),
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  }

  return (
    <div className={compact ? 'india-presence india-presence-compact' : 'india-presence'}>
      <div className="india-map-stage">
        <div className="india-map-legend" aria-label="Map legend">
          <span><i className="legend-swatch legend-served" aria-hidden="true" /> States Actively Served</span>
          <span><i className="legend-swatch legend-hq" aria-hidden="true" /> Pune Headquarters</span>
          <span><i className="legend-swatch legend-other" aria-hidden="true" /> Other Indian States</span>
        </div>

        <div
          ref={stageRef}
          className="india-map-canvas"
          onMouseLeave={() => {
            setHoverInfo(null);
            setHoveredServedId(null);
          }}
        >
          <svg
            className="india-map-svg"
            viewBox={indiaMap.viewBox}
            role="img"
            aria-label="Map of India highlighting states served by Iconic Security: Maharashtra, Goa, Uttar Pradesh, Bihar, and Delhi & NCR"
          >
            <g className="india-states-layer">
              {indiaMap.locations.map((location) => {
                const served = servedById[location.id];
                const isActive = activeId === location.id;
                const isLifted = hoveredServedId === location.id;
                return (
                  <path
                    key={location.id}
                    d={location.path}
                    className={[
                      'india-state',
                      served ? 'is-served' : 'is-other',
                      isActive ? 'is-active' : '',
                      isLifted ? 'is-lifted-base' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    tabIndex={served ? 0 : undefined}
                    role={served ? 'button' : undefined}
                    aria-label={served ? `${served.name} — click for coverage details` : location.name}
                    aria-pressed={served ? isActive : undefined}
                    onMouseEnter={(event) => {
                      if (served) {
                        setActiveId(location.id);
                        setHoveredServedId(location.id);
                      } else {
                        setHoveredServedId(null);
                      }
                      updateHoverPosition(event, location, served);
                    }}
                    onMouseMove={(event) => updateHoverPosition(event, location, served)}
                    onFocus={
                      served
                        ? () => {
                            setActiveId(location.id);
                            setHoveredServedId(location.id);
                          }
                        : undefined
                    }
                    onBlur={served ? () => setHoveredServedId(null) : undefined}
                    onClick={served ? () => setActiveId(location.id) : undefined}
                    onKeyDown={
                      served
                        ? (event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                              event.preventDefault();
                              setActiveId(location.id);
                            }
                          }
                        : undefined
                    }
                  />
                );
              })}
            </g>

            <g className="india-pins-layer" aria-hidden="true">
              {servedStates.map((state) => {
                if (hoveredServedId === state.id) return null;
                const isHq = state.id === 'mh';
                const isActive = activeId === state.id;
                return (
                  <g
                    key={state.id}
                    className={isActive ? 'india-pin is-active' : 'india-pin'}
                  >
                    {isHq && <circle cx={state.pin.x} cy={state.pin.y} r="11" className="india-pin-pulse" />}
                    {state.id === 'dl' && <circle cx={state.pin.x} cy={state.pin.y} r="9" className="india-delhi-ring" />}
                    <circle
                      cx={state.pin.x}
                      cy={state.pin.y}
                      r={isHq ? 5.2 : 4}
                      className={isHq ? 'india-pin-dot is-hq' : 'india-pin-dot'}
                    />
                  </g>
                );
              })}
            </g>

            {elevatedState && elevatedLocation && (
              <g
                className={
                  elevatedState.id === 'dl' || elevatedState.id === 'ga'
                    ? 'india-elevated-layer is-compact-state'
                    : 'india-elevated-layer'
                }
                aria-hidden="true"
              >
                <path d={elevatedLocation.path} className="india-state-elevated" />
                <g className="india-pin-elevated">
                  {elevatedState.id === 'mh' && (
                    <circle cx={elevatedState.pin.x} cy={elevatedState.pin.y} r="11" className="india-pin-pulse" />
                  )}
                  {elevatedState.id === 'dl' && (
                    <circle cx={elevatedState.pin.x} cy={elevatedState.pin.y} r="9" className="india-delhi-ring" />
                  )}
                  <circle
                    cx={elevatedState.pin.x}
                    cy={elevatedState.pin.y}
                    r={elevatedState.id === 'mh' ? 5.2 : 4}
                    className={elevatedState.id === 'mh' ? 'india-pin-dot is-hq' : 'india-pin-dot'}
                  />
                </g>
              </g>
            )}
          </svg>

          {hoverInfo && (
            <div
              className={hoverInfo.isServed ? 'india-hover-tooltip is-served' : 'india-hover-tooltip'}
              style={{ left: hoverInfo.x, top: hoverInfo.y }}
              role="status"
            >
              <strong>{hoverInfo.name}</strong>
              {hoverInfo.badge && <span>{hoverInfo.badge}</span>}
            </div>
          )}
        </div>
      </div>

      <div className="india-presence-panel">
        <div className="india-state-pills" role="tablist" aria-label="Select served state">
          {servedStates.map((state) => (
            <button
              key={state.id}
              type="button"
              role="tab"
              aria-selected={activeId === state.id}
              className={activeId === state.id ? 'india-state-pill is-active' : 'india-state-pill'}
              onMouseEnter={() => {
                setActiveId(state.id);
                setHoveredServedId(state.id);
              }}
              onMouseLeave={() => setHoveredServedId(null)}
              onClick={() => setActiveId(state.id)}
            >
              <MapPin size={14} aria-hidden="true" />
              <span>{state.shortLabel}</span>
            </button>
          ))}
        </div>

        <article className="india-active-card" aria-live="polite">
          <p className="india-active-badge">
            <Award size={14} aria-hidden="true" /> {activeState.badge}
          </p>
          <h3>{activeState.name}</h3>
          <p>{activeState.summary}</p>
          <div className="india-active-footer">
            <span><ShieldCheck size={15} aria-hidden="true" /> {companyContact.legalName} &middot; 10,000+ Pan-India Workforce</span>
          </div>
        </article>

        <p className="india-pan-india-note">
          In addition to our core hubs in <strong>Maharashtra, Goa, Uttar Pradesh, Bihar, and Delhi &amp; NCR</strong>,
          we support multi-city enterprise and government deployments across India.
        </p>
      </div>
    </div>
  );
}
