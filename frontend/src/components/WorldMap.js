import React from 'react';
import { Link } from 'react-router-dom';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { geoEqualEarth, geoPath } from 'd3-geo';
import { useI18n } from '../i18n/I18nContext';
import { CASE_STUDIES } from '../data/cases';
import { localized } from '../data/services';

// Topojson served as a static asset from /public so it can be cached by the CDN.
const TOPO_URL = '/world-110m.json';

// world-atlas uses numeric ISO 3166-1 codes as feature id strings.
const HIGHLIGHT_BY_ISO_NUM = {
  '380': 'IT', // Italy
  '724': 'ES', // Spain
  '840': 'US', // United States
  '032': 'AR', // Argentina
  '604': 'PE', // Peru
  '276': 'DE', // Germany
  '268': 'GE', // Georgia
};

// Display labels per locale. We rely on translations.js for shared chrome text;
// country names are inlined here because they only appear inside this component
// and span 9 locales for 7 short strings each.
const COUNTRY_LABELS = {
  IT: { it: 'Italia', en: 'Italy', es: 'Italia', fr: 'Italie', de: 'Italien', pt: 'Itália', ru: 'Италия', zh: '意大利', ar: 'إيطاليا' },
  ES: { it: 'Spagna', en: 'Spain', es: 'España', fr: 'Espagne', de: 'Spanien', pt: 'Espanha', ru: 'Испания', zh: '西班牙', ar: 'إسبانيا' },
  US: { it: 'Stati Uniti', en: 'United States', es: 'Estados Unidos', fr: 'États-Unis', de: 'USA', pt: 'Estados Unidos', ru: 'США', zh: '美国', ar: 'الولايات المتحدة' },
  AR: { it: 'Argentina', en: 'Argentina', es: 'Argentina', fr: 'Argentine', de: 'Argentinien', pt: 'Argentina', ru: 'Аргентина', zh: '阿根廷', ar: 'الأرجنتين' },
  PE: { it: 'Perù', en: 'Peru', es: 'Perú', fr: 'Pérou', de: 'Peru', pt: 'Peru', ru: 'Перу', zh: '秘鲁', ar: 'بيرو' },
  DE: { it: 'Germania', en: 'Germany', es: 'Alemania', fr: 'Allemagne', de: 'Deutschland', pt: 'Alemanha', ru: 'Германия', zh: '德国', ar: 'ألمانيا' },
  GE: { it: 'Georgia', en: 'Georgia', es: 'Georgia', fr: 'Géorgie', de: 'Georgien', pt: 'Geórgia', ru: 'Грузия', zh: '格鲁吉亚', ar: 'جورجيا' },
};

const MARKER_LABELS = {
  it: 'Mercati coperti', en: 'Markets covered', es: 'Mercados cubiertos',
  fr: 'Marchés couverts', de: 'Abgedeckte Märkte', pt: 'Mercados cobertos',
  ru: 'Охваченные рынки', zh: '覆盖市场', ar: 'الأسواق المغطاة',
};
const CASES_LABEL = {
  it: 'casi studio', en: 'case studies', es: 'casos', fr: 'études', de: 'Fallstudien',
  pt: 'casos', ru: 'кейсов', zh: '个案例', ar: 'دراسات حالة',
};
const CASE_ONE = {
  it: 'caso studio', en: 'case study', es: 'caso', fr: 'étude', de: 'Fallstudie',
  pt: 'caso', ru: 'кейс', zh: '个案例', ar: 'دراسة حالة',
};
const caseLabel = (n, locale) => (n === 1 ? CASE_ONE[locale] || CASE_ONE.en : CASES_LABEL[locale] || CASES_LABEL.en);
const HEADLINE = {
  it: ['Sette mercati,', 'una squadra'],
  en: ['Seven markets,', 'one team'],
  es: ['Siete mercados,', 'un equipo'],
  fr: ['Sept marchés,', 'une équipe'],
  de: ['Sieben Märkte,', 'ein Team'],
  pt: ['Sete mercados,', 'uma equipa'],
  ru: ['Семь рынков,', 'одна команда'],
  zh: ['七个市场,', '一个团队'],
  ar: ['سبعة أسواق،', 'فريق واحد'],
};
const KICKER = {
  it: 'Operatività distribuita',
  en: 'Distributed operations',
  es: 'Operación distribuida',
  fr: 'Opérations distribuées',
  de: 'Verteilte Aktivitäten',
  pt: 'Operação distribuída',
  ru: 'Распределённая деятельность',
  zh: '分布式运营',
  ar: 'عمليات موزعة',
};

// City coordinates (lng, lat) used as marker anchors.
const MARKERS = {
  IT: [12.5, 41.9],
  ES: [-3.7, 40.4],
  US: [-74.0, 40.7],
  AR: [-58.4, -34.6],
  PE: [-77.0, -12.0],
  DE: [13.4, 52.5],
  GE: [41.6, 41.6], // Batumi
};

// Map ISO 3166-1 alpha-2 (used by world-atlas IDs) to alpha-3 (used in cases.js)
const ISO3_BY_ISO2 = { IT: 'ITA', ES: 'ESP', US: 'USA', AR: 'ARG', PE: 'PER', DE: 'DEU', GE: 'GEO' };

function casesByCountry(iso2) {
  const iso3 = ISO3_BY_ISO2[iso2];
  return CASE_STUDIES.filter((c) => c.country === iso3);
}

export default function WorldMap() {
  const { t, locale } = useI18n();
  const [activeIso, setActiveIso] = React.useState(null);

  const headline = HEADLINE[locale] || HEADLINE.en;

  // Pre-compute geodesic SVG paths for the 6 routes radiating from the Italian
  // HQ. We mirror ComposableMap's projection config (geoEqualEarth, scale 165,
  // center [10, 25], default 800x600 viewBox, translate [400, 300]) so paths
  // align pixel-perfect with the underlying map.
  const ROUTES = React.useMemo(() => {
    const projection = geoEqualEarth()
      .scale(165)
      .center([10, 25])
      .translate([400, 300]);
    const pathGen = geoPath(projection);
    return Object.entries(MARKERS)
      .filter(([iso]) => iso !== 'IT')
      .map(([iso, coords]) => ({
        iso,
        d: pathGen({ type: 'LineString', coordinates: [MARKERS.IT, coords] }),
      }))
      .filter((r) => r.d); // some lines clip out at extreme projections
  }, []);

  return (
    <section className="container-prose" data-testid="world-map">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-4">
          <span className="eyebrow">{KICKER[locale] || KICKER.en}</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-[1.05] mt-7 tracking-tight">
            {headline[0]}<br />
            <span className="text-chrome-shimmer italic">{headline[1]}</span>
          </h2>
          <p className="text-chrome-100 text-base leading-relaxed mt-8">
            {MARKER_LABELS[locale] || MARKER_LABELS.en}: <span className="text-white">
              {Object.keys(MARKERS).map((iso) => localized(COUNTRY_LABELS[iso], locale)).join(' · ')}
            </span>
          </p>

          {/* Legend / quick stats */}
          <div className="mt-10 space-y-3 text-sm">
            {Object.keys(MARKERS).map((iso) => {
              const cases = casesByCountry(iso);
              const isActive = activeIso === iso;
              return (
                <button
                  key={iso}
                  type="button"
                  onMouseEnter={() => setActiveIso(iso)}
                  onMouseLeave={() => setActiveIso(null)}
                  onFocus={() => setActiveIso(iso)}
                  onBlur={() => setActiveIso(null)}
                  className={`w-full flex items-center justify-between gap-4 py-2 border-b border-white/10 text-left transition-colors ${isActive ? 'text-white' : 'text-chrome-200 hover:text-white'}`}
                  data-testid={`world-map-row-${iso}`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`w-1.5 h-1.5 rounded-full transition-all ${isActive ? 'bg-chrome scale-150' : 'bg-chrome/60'}`} />
                    <span className="font-medium">{localized(COUNTRY_LABELS[iso], locale)}</span>
                  </span>
                  <span className="text-xs tracking-[0.2em] uppercase text-chrome-200">
                    {cases.length} {caseLabel(cases.length, locale)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-8 relative">
          <div className="aspect-[16/10] bg-navy-800/40 border border-white/10 rounded-2xl overflow-hidden">
            <ComposableMap
              projection="geoEqualEarth"
              projectionConfig={{ scale: 165, center: [10, 25] }}
              style={{ width: '100%', height: '100%' }}
            >
              <Geographies geography={TOPO_URL}>
                {({ geographies }) =>
                  geographies.map((geo) => {
                    const iso = HIGHLIGHT_BY_ISO_NUM[geo.id];
                    const isHighlight = Boolean(iso);
                    const isActive = activeIso && iso === activeIso;
                    return (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        fill={isHighlight ? (isActive ? '#C0C5CC' : '#5b6573') : '#0f1620'}
                        stroke="#1a2433"
                        strokeWidth={0.4}
                        onMouseEnter={() => iso && setActiveIso(iso)}
                        onMouseLeave={() => iso && setActiveIso(null)}
                        style={{
                          default: { outline: 'none', transition: 'fill 320ms cubic-bezier(.2,.7,.3,1)' },
                          hover: { outline: 'none', cursor: isHighlight ? 'pointer' : 'default' },
                          pressed: { outline: 'none' },
                        }}
                      />
                    );
                  })
                }
              </Geographies>
              {/* Flight routes: custom geodesic SVG paths + a luminous dot that
                  travels each path via <animateMotion>. Paths are pre-computed
                  with the same d3-geo projection ComposableMap uses, so they
                  align perfectly with the underlying countries. */}
              {ROUTES.map(({ iso, d }, idx) => {
                const pathId = `marxen-route-${iso}`;
                const delay = idx * 0.6; // staggered choreography
                return (
                  <g key={`route-${iso}`}>
                    <path
                      id={pathId}
                      d={d}
                      fill="none"
                      stroke={activeIso === iso ? '#E8ECF1' : '#C0C5CC'}
                      strokeWidth={activeIso === iso ? 1.6 : 1}
                      strokeLinecap="round"
                      strokeDasharray="3 6"
                      style={{
                        opacity: activeIso && activeIso !== iso ? 0.18 : 0.55,
                        animation: `marxen-route-flow 6s linear infinite ${delay}s`,
                        transition: 'opacity 320ms ease, stroke 320ms ease',
                      }}
                    />
                    {/* Travelling luminous dot — premium airline-style cue. */}
                    <circle
                      r={2.6}
                      fill="#ffffff"
                      style={{
                        filter: 'drop-shadow(0 0 4px rgba(232,236,241,0.9))',
                        opacity: activeIso && activeIso !== iso ? 0.25 : 1,
                        transition: 'opacity 320ms ease',
                      }}
                    >
                      <animateMotion
                        dur="5.6s"
                        repeatCount="indefinite"
                        begin={`${delay}s`}
                        rotate="auto"
                      >
                        <mpath href={`#${pathId}`} />
                      </animateMotion>
                    </circle>
                  </g>
                );
              })}
              {Object.entries(MARKERS).map(([iso, coords], idx) => {
                const isActive = activeIso === iso;
                return (
                  <Marker key={iso} coordinates={coords}>
                    {/* Always-on subtle pulse ring (cinematic) */}
                    <circle
                      r={6}
                      fill="rgba(192,197,204,0.7)"
                      style={{
                        transformOrigin: 'center',
                        animation: `marxen-marker-pulse 2.8s ease-out ${idx * 0.32}s infinite`,
                      }}
                    />
                    {/* Larger emphasis ring when active */}
                    {isActive && (
                      <circle r={14} fill="rgba(232,236,241,0.22)" />
                    )}
                    <circle
                      r={isActive ? 5 : 3.5}
                      fill="#E8ECF1"
                      stroke="#0a0f17"
                      strokeWidth={1}
                      style={{ transition: 'r 280ms ease' }}
                    />
                  </Marker>
                );
              })}
            </ComposableMap>

            {/* Floating tooltip card */}
            {activeIso && (
              <div
                className="absolute top-6 right-6 max-w-xs rounded-xl bg-navy-900/95 border border-white/15 px-5 py-4 backdrop-blur-md pointer-events-none"
                data-testid="world-map-tooltip"
              >
                <p className="text-chrome-200 text-[0.65rem] uppercase tracking-[0.32em] font-semibold mb-1">
                  {KICKER[locale] || KICKER.en}
                </p>
                <p className="font-display text-2xl text-white leading-tight">
                  {localized(COUNTRY_LABELS[activeIso], locale)}
                </p>
                <p className="text-xs text-chrome-100 mt-2">
                  {casesByCountry(activeIso).length} {caseLabel(casesByCountry(activeIso).length, locale)}
                </p>
              </div>
            )}
          </div>

          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 mt-6 text-sm uppercase tracking-[0.28em] text-chrome-200 hover:text-white transition-colors"
            data-testid="world-map-cta"
          >
            <span className="w-8 h-px bg-chrome/60" />
            <span>{t.cta.cases}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
