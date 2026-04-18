// Nav + Tweaks + App shell

const CHAPTERS = [
  { id: "top",          num: "00", label: "Intro" },
  { id: "overview",     num: "01", label: "Overview" },
  { id: "staircase",    num: "02", label: "Grand Staircase" },
  { id: "geology",      num: "03", label: "Deep Time" },
  { id: "paleo",        num: "04", label: "Paleontology" },
  { id: "archaic",      num: "05", label: "First People" },
  { id: "paiute",       num: "06", label: "The Paiute" },
  { id: "settlement",   num: "07", label: "Mormon Era" },
  { id: "powell",       num: "08", label: "Powell & Dutton" },
  { id: "ccc",          num: "09", label: "Becoming a Park" },
  { id: "peaks",        num: "10", label: "The Peaks" },
  { id: "hydrology",    num: "11", label: "Water & Floods" },
  { id: "flora",        num: "12", label: "Flora & Fauna" },
  { id: "conservation", num: "13", label: "Today" },
];

function Nav() {
  const [active, setActive] = useState("top");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(Math.min(100, (scrollTop / docHeight) * 100));
      
      // Find the chapter most in view
      let closest = CHAPTERS[0].id;
      let closestDist = Infinity;
      for (const c of CHAPTERS) {
        const el = document.getElementById(c.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top - 80);
        if (rect.top <= 200 && dist < closestDist) {
          closestDist = dist;
          closest = c.id;
        }
      }
      setActive(closest);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="nav">
      <div className="nav__brand">
        <em>ZION</em>Field Guide
      </div>
      <div className="nav__chapters">
        {CHAPTERS.map(c => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className={`nav__link ${active === c.id ? "nav__link--active" : ""}`}
          >
            <span className="num">{c.num}</span>{c.label}
          </a>
        ))}
      </div>
      <div className="nav__progress" style={{ width: `${progress}%` }} />
    </nav>
  );
}

// Load tweak defaults
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "fontScale": 1,
  "dark": false,
  "readingWidth": 66,
  "palette": "canyon"
}/*EDITMODE-END*/;

function Tweaks() {
  const [open, setOpen] = useState(false);
  const [tweakMode, setTweakMode] = useState(false);
  const [cfg, setCfg] = useState(TWEAK_DEFAULTS);

  useEffect(() => {
    const onMsg = (e) => {
      if (e.data?.type === "__activate_edit_mode") { setTweakMode(true); setOpen(true); }
      if (e.data?.type === "__deactivate_edit_mode") { setTweakMode(false); setOpen(false); }
    };
    window.addEventListener("message", onMsg);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", onMsg);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty('--font-scale', cfg.fontScale);
    document.documentElement.style.setProperty('--reading-width', `${cfg.readingWidth}ch`);
    document.body.classList.toggle('dark', cfg.dark);
    // Palette swap
    const palettes = {
      canyon:  { accent: "#b84a1f", deep: "#8a3414", soft: "#d6825a" },
      dusk:    { accent: "#6a4a8a", deep: "#3f2a5a", soft: "#b88ac0" },
      neutral: { accent: "#3a3a3a", deep: "#000000", soft: "#888" },
      moss:    { accent: "#6b7a3a", deep: "#3a4a20", soft: "#a9b878" },
    };
    const p = palettes[cfg.palette] || palettes.canyon;
    document.documentElement.style.setProperty('--accent', p.accent);
    document.documentElement.style.setProperty('--accent-deep', p.deep);
    document.documentElement.style.setProperty('--accent-soft', p.soft);
  }, [cfg]);

  const update = (patch) => {
    const next = { ...cfg, ...patch };
    setCfg(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: patch }, '*');
  };

  if (!tweakMode) return null;
  return (
    <div className={`tweaks ${open ? 'tweaks--open' : ''}`}>
      <h5>Tweaks</h5>
      <div className="tweaks__row">
        <label>Font size — {Math.round(cfg.fontScale * 100)}%</label>
        <input type="range" min="0.85" max="1.2" step="0.05" value={cfg.fontScale}
          onChange={e => update({ fontScale: parseFloat(e.target.value) })} />
      </div>
      <div className="tweaks__row">
        <label>Reading width — {cfg.readingWidth}ch</label>
        <input type="range" min="50" max="80" step="2" value={cfg.readingWidth}
          onChange={e => update({ readingWidth: parseInt(e.target.value) })} />
      </div>
      <div className="tweaks__row">
        <label>Mode</label>
        <div className="tweaks__row__btns">
          <button className={!cfg.dark ? 'on' : ''} onClick={() => update({ dark: false })}>Day</button>
          <button className={cfg.dark ? 'on' : ''} onClick={() => update({ dark: true })}>Night</button>
        </div>
      </div>
      <div className="tweaks__row">
        <label>Palette</label>
        <div className="tweaks__row__btns">
          {['canyon','dusk','moss','neutral'].map(p => (
            <button key={p} className={cfg.palette === p ? 'on' : ''}
              onClick={() => update({ palette: p })}>{p}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__cols">
          <div>
            <h5>The Canyon &amp; You</h5>
            <p>
              This field guide was built as an interactive learning companion for
              the general advanced reader — a long read, at leisure, intended to
              replace ten shorter articles with one thorough one. Sources include
              NPS interpretive literature, the 1880 Dutton monograph, USGS
              stratigraphic reports, and published ethnographic work by the Paiute
              Indian Tribe of Utah.
            </p>
          </div>
          <div>
            <h5 style={{ fontSize: 16 }}>Jump to</h5>
            {CHAPTERS.slice(0, 7).map(c => (
              <div key={c.id}><a href={`#${c.id}`}>{c.num} — {c.label}</a></div>
            ))}
          </div>
          <div>
            <h5 style={{ fontSize: 16 }}>Further</h5>
            {CHAPTERS.slice(7).map(c => (
              <div key={c.id}><a href={`#${c.id}`}>{c.num} — {c.label}</a></div>
            ))}
          </div>
        </div>
        <div className="footer__meta">
          <span>ZION · 229 sq mi · 270 MYA → now</span>
          <span>A field guide in HTML</span>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <React.Fragment>
      <Nav />
      <main>
        <ChapterHero />
        <ChapterOverview />
        <Divider>The Layer Cake</Divider>
        <ChapterGrandStaircase />
        <Divider>Deep Time</Divider>
        <ChapterGeology />
        <ChapterPaleo />
        <Divider>The Human Record</Divider>
        <ChapterArchaic />
        <ChapterPaiute />
        <ChapterSettlement />
        <ChapterPowell />
        <ChapterCCC />
        <Divider>The Canyon Today</Divider>
        <ChapterPeaks />
        <ChapterHydrology />
        <ChapterFlora />
        <ChapterConservation />
      </main>
      <Footer />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
