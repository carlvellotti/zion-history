// Reusable primitives
const { useState, useEffect, useRef, useMemo, useCallback } = React;

// Smart image with labeled fallback placeholder — BUNDLED VERSION
// Uses window.__resources map (keys are slug with hyphens->underscores)
function SmartImg({ src, alt, label, className = "", aspect }) {
  const displayLabel = label || src || "image";
  const key = src ? src.replace(/-/g, '_') : null;
  const resolvedSrc = key && window.__resources ? window.__resources[key] : null;

  if (!resolvedSrc) {
    return (
      <div className={`ph ${className}`} style={aspect ? { aspectRatio: aspect } : undefined}>
        <span>{displayLabel}</span>
      </div>
    );
  }
  return <img src={resolvedSrc} alt={alt || displayLabel} className={className} />;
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
