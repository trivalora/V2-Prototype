// ─── Atoms: small UI primitives ───────────────────────────────────────────────

const cn = (...xs) => xs.filter(Boolean).join(' ');

const Logo = ({ small }) => (
  <div className="flex items-center gap-2 select-none">
    <svg viewBox="0 0 24 24" className={small ? 'w-5 h-5' : 'w-6 h-6'} aria-hidden>
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
    <span className={cn('font-serif italic tracking-tight', small ? 'text-lg' : 'text-xl')}>
      suppl<span className="not-italic font-sans font-light opacity-60">.</span>me
    </span>
  </div>
);

const Chip = ({ children, active, onClick, as: As = 'button', className }) => (
  <As
    onClick={onClick}
    className={cn(
      'btn-press ring-focus inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium tracking-tight',
      active
        ? 'bg-[color:var(--ink,#1a2420)] text-[color:var(--bg,#f7f5f0)] border-transparent'
        : 'bg-transparent hairline-strong text-[color:var(--ink,#1a2420)] hover:bg-black/[0.03]',
      className,
    )}
  >
    {children}
  </As>
);

const EvidenceBars = ({ level = 'moderate', className }) => {
  const bars = EVIDENCE_LEVEL[level]?.bars ?? 2;
  return (
    <div className={cn('inline-flex items-end gap-[3px]', className)} aria-label={EVIDENCE_LEVEL[level]?.label}>
      {[1,2,3].map(i => (
        <span
          key={i}
          className="inline-block rounded-[1px]"
          style={{
            width: 3,
            height: 4 + i * 3,
            background: i <= bars ? 'var(--accent, #5a7a5b)' : 'rgba(26,36,32,0.14)',
          }}
        />
      ))}
    </div>
  );
};

const BioBadge = ({ level }) => {
  const map = {
    high:  { label: 'High bioavailability',  dot: 'var(--accent, #5a7a5b)' },
    brain: { label: 'Crosses blood-brain barrier', dot: '#6b7a4a' },
    low:   { label: 'Low bioavailability',   dot: '#a46a4a' },
  };
  const m = map[level] ?? map.high;
  return (
    <span className="inline-flex items-center gap-2 text-[11px] tracking-tight text-[color:var(--ink,#1a2420)]/80">
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: m.dot }} />
      {m.label}
    </span>
  );
};

const FormFactorIcon = ({ kind, className = 'w-3.5 h-3.5' }) => {
  if (kind === 'capsule') return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <rect x="4" y="9" width="16" height="6" rx="3" />
      <line x1="12" y1="9" x2="12" y2="15" />
    </svg>
  );
  if (kind === 'powder') return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8h12l-1.5 11H7.5L6 8z" />
      <path d="M7 13c2-1 6-1 10 0" strokeDasharray="1.5 1.5" />
    </svg>
  );
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="6" />
      <line x1="12" y1="6" x2="12" y2="18" />
    </svg>
  );
};

// Arrow that animates on hover — tiny detail that makes the product card feel alive
const ArrowRight = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="13 6 19 12 13 18" />
  </svg>
);

const Check = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="5 12.5 10 17.5 19 7.5" />
  </svg>
);

const X = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <line x1="6" y1="6" x2="18" y2="18" />
    <line x1="18" y1="6" x2="6" y2="18" />
  </svg>
);

Object.assign(window, { cn, Logo, Chip, EvidenceBars, BioBadge, FormFactorIcon, ArrowRight, Check, X });
