// Timeline component - horizontal scrubbable, logarithmic deep time
function TimelineDeep() {
  const events = window.ZION_TIMELINE;
  const [selected, setSelected] = useState(5); // Navajo erg default
  
  // Log scale: t from 2 yrs to 3e8 yrs
  const MIN = 2, MAX = 3e8;
  const scale = (t) => {
    const logT = Math.log10(Math.max(t, MIN));
    const logMin = Math.log10(MIN);
    const logMax = Math.log10(MAX);
    // Invert: oldest at left, present at right
    return 1 - (logT - logMin) / (logMax - logMin);
  };
  
  const width = 1200, height = 200;
  const margin = 60;
  
  // Era bands
  const eras = [
    { from: 300e6, to: 252e6, name: "Permian", color: "#a87c5a" },
    { from: 252e6, to: 201e6, name: "Triassic", color: "#7a3e2c" },
    { from: 201e6, to: 145e6, name: "Jurassic", color: "#c2754a" },
    { from: 145e6, to: 66e6,  name: "Cretaceous", color: "#8a5e3c" },
    { from: 66e6,  to: 2.6e6, name: "Cenozoic", color: "#b8a998" },
    { from: 2.6e6, to: 11700, name: "Pleistocene", color: "#6a7a8a" },
    { from: 11700, to: 2,     name: "Holocene", color: "#8a9a6a" },
  ];
  
  const ticks = [3e8, 1e8, 3e7, 1e7, 3e6, 1e6, 3e5, 1e5, 3e4, 1e4, 3e3, 1e3, 3e2, 1e2, 10];
  const tickLabel = (t) => {
    if (t >= 1e6) return `${t/1e6}M`;
    if (t >= 1e3) return `${t/1e3}k`;
    return `${t}`;
  };
  
  const selEvent = events[selected];
  
  return (
    <div className="timeline">
      <svg className="timeline__svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
        {/* Era bands */}
        {eras.map((era, i) => {
          const x1 = margin + scale(era.from) * (width - 2*margin);
          const x2 = margin + scale(era.to) * (width - 2*margin);
          return (
            <g key={i}>
              <rect x={Math.min(x1,x2)} y={70} width={Math.abs(x2-x1)} height={26}
                fill={era.color} opacity={0.35} />
              {Math.abs(x2-x1) > 50 && (
                <text x={(x1+x2)/2} y={87} textAnchor="middle"
                  className="timeline__era-label" fontSize="9">
                  {era.name.toUpperCase()}
                </text>
              )}
            </g>
          );
        })}
        
        {/* Main axis */}
        <line x1={margin} x2={width-margin} y1={110} y2={110}
          stroke="var(--ink)" strokeWidth="1" />
        
        {/* Ticks */}
        {ticks.map((t,i) => {
          const x = margin + scale(t) * (width - 2*margin);
          return (
            <g key={i}>
              <line x1={x} x2={x} y1={110} y2={116} stroke="var(--ink-faint)" strokeWidth="0.5" />
              <text x={x} y={128} textAnchor="middle" fontSize="9"
                fontFamily="var(--mono)" fill="var(--ink-faint)">
                {tickLabel(t)}
              </text>
            </g>
          );
        })}
        <text x={margin} y={148} fontSize="10" fontFamily="var(--mono)" fill="var(--ink-soft)" letterSpacing="2">
          ◀ YEARS BEFORE PRESENT (log scale)
        </text>
        <text x={width-margin} y={148} textAnchor="end" fontSize="10" fontFamily="var(--mono)" fill="var(--accent)" letterSpacing="2">
          NOW ▶
        </text>
        
        {/* Events */}
        {events.map((ev, i) => {
          const x = margin + scale(ev.t) * (width - 2*margin);
          const active = i === selected;
          // Stagger labels above/below to prevent overlap
          const above = i % 2 === 0;
          const y = active ? 110 : 110;
          return (
            <g key={i} className="timeline__event"
               onClick={() => setSelected(i)}
               transform={`translate(${x}, ${y})`}>
              <line x1={0} x2={0} y1={above ? -40 : 0} y2={above ? 0 : 40}
                stroke={active ? "var(--accent)" : "var(--rule)"}
                strokeWidth={active ? 1.5 : 0.5} />
              <circle cx={0} cy={0} r={active ? 7 : 4}
                fill={active ? "var(--accent)" : "var(--paper)"}
                stroke={active ? "var(--accent-deep)" : "var(--ink)"}
                strokeWidth={active ? 2 : 1} />
              <text x={0} y={above ? -46 : 54}
                textAnchor={above ? "middle" : "middle"}
                fontSize={active ? 11 : 10}
                fontWeight={active ? 600 : 400}
                fill={active ? "var(--accent-deep)" : "var(--ink-soft)"}>
                {ev.label}
              </text>
            </g>
          );
        })}
      </svg>
      
      <div className="timeline__detail">
        <div className="timeline__detail__age">
          {selEvent.t >= 1e6 ? `${(selEvent.t/1e6).toFixed(1)} MYA` :
           selEvent.t >= 1000 ? `~${Math.round(selEvent.t)} years ago` :
           selEvent.t === 2 ? "Present day" : `~${selEvent.t} years ago`}
          <span style={{ color: 'var(--ink-faint)', marginLeft: 14 }}>{selEvent.era}</span>
        </div>
        <h4>{selEvent.title}</h4>
        <p>{selEvent.body}</p>
        <div style={{ marginTop: 16, fontFamily: 'var(--sans)', fontSize: 11, color: 'var(--ink-faint)', letterSpacing: '0.08em' }}>
          EVENT {selected + 1} OF {events.length}
          {'  ·  '}
          <button className="btn btn--small"
            style={{ marginLeft: 8, padding: '3px 8px', borderWidth: 1 }}
            onClick={() => setSelected(Math.max(0, selected-1))}
            disabled={selected === 0}>← prev</button>
          <button className="btn btn--small"
            style={{ marginLeft: 6, padding: '3px 8px', borderWidth: 1 }}
            onClick={() => setSelected(Math.min(events.length-1, selected+1))}
            disabled={selected === events.length-1}>next →</button>
        </div>
      </div>
    </div>
  );
}

// Stratigraphic column interactive
function StratColumn() {
  const strata = window.ZION_STRATA;
  const [active, setActive] = useState(2); // Navajo
  const sel = strata[active];
  
  const patterns = {
    crossbed: `repeating-linear-gradient(60deg, rgba(255,255,255,0.25) 0 2px, transparent 2px 12px)`,
    ledge: `repeating-linear-gradient(0deg, rgba(0,0,0,0.2) 0 1px, transparent 1px 8px)`,
    slope: `repeating-linear-gradient(0deg, rgba(255,255,255,0.15) 0 1px, transparent 1px 16px)`,
    variegated: `repeating-linear-gradient(0deg, rgba(255,255,255,0.15) 0 3px, rgba(0,0,0,0.2) 3px 6px, transparent 6px 14px)`,
    thin: `repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0 1px, transparent 1px 4px)`,
    limestone: `radial-gradient(circle at 20% 40%, rgba(255,255,255,0.35) 0 2px, transparent 2px),
                radial-gradient(circle at 60% 80%, rgba(0,0,0,0.15) 0 2px, transparent 2px)`,
    striated: `repeating-linear-gradient(0deg, rgba(255,255,255,0.2) 0 2px, transparent 2px 10px)`,
  };
  
  // Heights proportional to actual thickness
  const thicknesses = strata.map(s => {
    const n = parseInt(s.thickness.replace(/[^0-9]/g,'')) || 300;
    return Math.max(40, Math.min(180, n * 0.07));
  });
  
  return (
    <div className="strat">
      <div className="strat__column">
        {strata.map((s, i) => (
          <div
            key={i}
            className={`strat__layer ${i === active ? 'strat__layer--active' : ''}`}
            onClick={() => setActive(i)}
            style={{
              background: s.color,
              height: thicknesses[i],
              '--pattern': patterns[s.pattern],
            }}
          >
            <div className="strat__name">{s.name}</div>
            <div className="strat__age">{s.era}</div>
            <div className="strat__thickness">{s.thickness}</div>
          </div>
        ))}
      </div>
      
      <div className="strat__detail">
        <h4>{sel.name}</h4>
        <div className="strat__detail__meta">{sel.era} · {sel.thickness}</div>
        <div className="strat__detail__grid">
          <div><div className="k">Rock type</div><div className="v">{sel.type}</div></div>
          <div><div className="k">Environment</div><div className="v">{sel.formation}</div></div>
          <div><div className="k">Where to see it</div><div className="v">{sel.location}</div></div>
          <div><div className="k">Fossils</div><div className="v">{sel.fossils}</div></div>
        </div>
        <p>{sel.body}</p>
      </div>
    </div>
  );
}

// Peak cards + expandable detail
function PeakGrid() {
  const peaks = window.ZION_PEAKS;
  const [open, setOpen] = useState(null);
  
  return (
    <div>
      <div className="peaks-grid">
        {peaks.map((p, i) => (
          <React.Fragment key={i}>
            <div className="peak" onClick={() => setOpen(open === i ? null : i)}>
              <SmartImg src={p.img} label={p.name} className="peak__img" />
              <div className="peak__body">
                <div className="peak__num">№{String(i+1).padStart(2,'0')}</div>
                <div className="peak__name">{p.name}</div>
                <div className="peak__stats">
                  <span><b>{p.elev}</b> elev</span>
                  {p.prom !== "—" && <span><b>{p.prom}</b> prom</span>}
                </div>
                <div className="peak__desc">{p.body.slice(0, 120)}…</div>
              </div>
            </div>
            {open === i && (
              <div className="peak-detail" style={{ position: 'relative' }}>
                <button className="peak-detail__close" onClick={() => setOpen(null)}>✕ CLOSE</button>
                <figure className="tight" style={{ background: 'transparent' }}>
                  <SmartImg src={p.img} label={p.name} />
                </figure>
                <div>
                  <h4>{p.name}</h4>
                  <div className="peak-detail__meta">
                    ELEV {p.elev} {p.prom !== "—" && `· PROM ${p.prom}`}
                  </div>
                  <div className="peak-detail__grid">
                    <div>
                      <div className="k">Formations</div>
                      <div className="v">{p.formations.join(" · ")}</div>
                    </div>
                    <div>
                      <div className="k">Etymology</div>
                      <div className="v">{p.etymology}</div>
                    </div>
                    <div>
                      <div className="k">First ascent</div>
                      <div className="v">{p.firstAscent}</div>
                    </div>
                    <div>
                      <div className="k">Cultural note</div>
                      <div className="v">{p.culture}</div>
                    </div>
                  </div>
                  <div className="peak-detail__body">
                    <p>{p.body}</p>
                  </div>
                </div>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

// Fauna/fossil card grid
function CardGrid({ items }) {
  return (
    <div className="cards">
      {items.map((c, i) => (
        <div className="card" key={i}>
          <SmartImg src={c.img} label={c.name} className="card__img" />
          <div className="card__body">
            <div className="card__era">{c.era || c.tags?.[0]}</div>
            <div className="card__name">{c.name}</div>
            <div className="card__common">{c.common}</div>
            <div className="card__desc">{c.desc}</div>
            <div>
              {c.tags?.map((t,j) => <span key={j} className="card__tag">{t}</span>)}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Flash-flood interactive timeline
function FloodScenario() {
  const stages = [
    { time: "T-0", label: "00:00", h: 2, title: "Still morning",
      body: "A dry slot canyon 15 miles north. Thunderheads building over the East Rim — 4,000 feet higher and 20 miles upstream of where you're hiking." },
    { time: "T+20m", label: "00:20", h: 6, title: "First rain drops upslope",
      body: "An inch of rain falls in 10 minutes on the Navajo plateau. The sandstone can't absorb it fast — water sheets off and enters a dozen tributaries at once." },
    { time: "T+45m", label: "00:45", h: 18, title: "Pulse organizes",
      body: "The tributary pulses merge into a single slug of water moving 15 mph down-canyon. It's already carrying logs, refrigerator-sized boulders, and a 10-ft advancing mud front." },
    { time: "T+1h", label: "01:00", h: 42, title: "Wall of water",
      body: "At the narrows, the flow is compressed into a 20-foot-wide slot. Water rises 10 feet in 60 seconds. This is when hikers die — not from drowning, but from impact with debris." },
    { time: "T+3h", label: "03:00", h: 28, title: "Peak passes",
      body: "The pulse has moved through. Water levels drop quickly — faster than they rose — but the canyon floor is now reshaped. Boulders are in new places. Logs are wedged 20 feet up the walls." },
    { time: "T+24h", label: "+1 day", h: 8, title: "Reset",
      body: "Dry again. Clear signs of the flood: fresh debris lines, polished walls, new pools. No rangers saw it; no rain fell where you were." },
  ];
  const [stage, setStage] = useState(3);
  const current = stages[stage];
  
  return (
    <div className="flood-scenario">
      <div className="flood-scenario__label">Scenario ✦ Flash Flood, Left Fork of North Creek</div>
      <h4>{current.title}</h4>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--accent-soft)', marginTop: 4 }}>
        {current.time} · Water height: <b>{current.h} ft</b>
      </div>
      <div className="flood-bar">
        <div className="flood-bar__fill" style={{ width: `${(current.h/42)*100}%` }} />
      </div>
      <p style={{ color: 'rgba(237, 224, 200, 0.85)', lineHeight: 1.6, marginTop: 20, fontSize: 15 }}>
        {current.body}
      </p>
      <div className="flood-stages">
        {stages.map((s, i) => (
          <div key={i} className={`flood-stage ${i === stage ? 'active' : ''}`} onClick={() => setStage(i)}>
            <div className="flood-stage__time">{s.time}</div>
            <h5>{s.title}</h5>
            <p>{s.body.slice(0, 70)}…</p>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { TimelineDeep, StratColumn, PeakGrid, CardGrid, FloodScenario });
