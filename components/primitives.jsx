// Reusable primitives
const { useState, useEffect, useRef, useMemo, useCallback } = React;

// Smart image with labeled fallback placeholder
function SmartImg({ src, alt, label, className = "", aspect }) {
  const [status, setStatus] = useState(src ? "loading" : "failed");
  const [resolvedSrc, setResolvedSrc] = useState(null);
  const displayLabel = label || src || "image";

  useEffect(() => {
    if (!src) { setStatus("failed"); return; }
    setStatus("loading");
    // Try .jpg first, fall back to .png
    const candidates = [`zion-photos/${src}.jpg`, `zion-photos/${src}.png`];
    let cancelled = false;
    (async () => {
      for (const url of candidates) {
        const ok = await new Promise((resolve) => {
          const img = new Image();
          img.onload = () => resolve(true);
          img.onerror = () => resolve(false);
          img.src = url;
        });
        if (cancelled) return;
        if (ok) { setResolvedSrc(url); setStatus("ok"); return; }
      }
      if (!cancelled) setStatus("failed");
    })();
    return () => { cancelled = true; };
  }, [src]);

  if (status === "ok") {
    return <img src={resolvedSrc} alt={alt || displayLabel} className={className} />;
  }
  return (
    <div className={`ph ${className}`} style={aspect ? { aspectRatio: aspect } : undefined}>
      <span>{displayLabel}</span>
    </div>
  );
}

function Figure({ src, label, caption, variant, credit }) {
  return (
    <figure className={variant || ""}>
      <SmartImg src={src} label={label || caption} alt={caption} />
      {caption && (
        <figcaption>
          {credit && <b>{credit}</b>}
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function Fact({ label = "Field note", children }) {
  return (
    <div className="fact">
      <div className="fact__label">✦ {label}</div>
      <div className="fact__body">{children}</div>
    </div>
  );
}

function Stats({ items }) {
  return (
    <div className="stats">
      {items.map((s, i) => (
        <div className="stat" key={i}>
          <div className="stat__val">
            {s.val}
            {s.unit && <span style={{ fontSize: '0.55em', marginLeft: 4, color: 'var(--ink-faint)' }}>{s.unit}</span>}
          </div>
          <div className="stat__label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

function Pullquote({ children, cite }) {
  return (
    <blockquote className="pullquote">
      {children}
      {cite && <cite>— {cite}</cite>}
    </blockquote>
  );
}

function Divider({ children = "✦" }) {
  return (
    <div className="divider">
      <span className="divider__ornament">{children}</span>
    </div>
  );
}

function Fullbleed({ src, label, caption }) {
  return (
    <div className="fullbleed">
      <SmartImg src={src} label={label} />
      {caption && <div className="fullbleed__caption">{caption}</div>}
    </div>
  );
}

Object.assign(window, { SmartImg, Figure, Fact, Stats, Pullquote, Divider, Fullbleed });
