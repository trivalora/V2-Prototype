// ─── App: compose everything ──────────────────────────────────────────────────

const FormsTable = () => {
  const [expanded, setExpanded] = React.useState(null);
  return (
    <section className="max-w-6xl mx-auto px-6 md:px-10 py-20">
      <div className="grid md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-4 md:sticky md:top-20">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--ink,#1a2420)]/55 mb-3">The six forms · evidence</div>
          <h2 className="text-3xl md:text-4xl tracking-tight font-light leading-[1.1]">
            Why form <span className="font-serif italic text-[color:var(--accent,#5a7a5b)]">matters</span> more than dose.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[color:var(--ink,#1a2420)]/65">
            A 500&nbsp;mg oxide tablet and a 200&nbsp;mg glycinate capsule aren't close. The carrier molecule decides where — and whether — the magnesium actually lands in your body.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border hairline-strong px-3 py-1.5 text-[11px] font-medium">
            <Check className="w-3 h-3" style={{ color: 'var(--accent, #5a7a5b)' }} />
            Every claim links to a peer-reviewed study
          </div>
          <a href="#" className="mt-4 block text-[12px] font-medium inline-flex items-center gap-1.5 group">
            Read our full methodology
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"/>
          </a>
        </div>
        <div className="md:col-span-8">
          <ul className="divide-y hairline border hairline rounded-2xl overflow-hidden bg-[color:var(--card,#fcfbf7)]">
            {Object.entries(FORMS_INFO).map(([key, f]) => {
              const open = expanded === key;
              return (
                <li key={key}>
                  <button
                    onClick={() => setExpanded(open ? null : key)}
                    aria-expanded={open}
                    className="btn-press ring-focus w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-black/[0.02]"
                  >
                    <div className="w-9 h-9 rounded-xl border hairline bg-[color:var(--bg,#f7f5f0)] flex items-center justify-center flex-shrink-0">
                      <Molecule form={key} className="w-7 h-7" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium">{f.name}</div>
                      <div className="text-[12px] text-[color:var(--ink,#1a2420)]/60 leading-snug">{f.short}</div>
                    </div>
                    <div className="hidden sm:flex flex-wrap gap-1 max-w-[200px] justify-end">
                      {f.good.length ? f.good.map(g => (
                        <span key={g} className="rounded-full bg-[color:var(--accent,#5a7a5b)]/10 px-2 py-0.5 text-[10px] font-medium text-[color:var(--accent,#5a7a5b)] tracking-tight">
                          {GOALS.find(x => x.id === g)?.label.toLowerCase()}
                        </span>
                      )) : (
                        <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-[color:var(--ink,#1a2420)]/40">skip</span>
                      )}
                    </div>
                    <svg className={cn('w-3.5 h-3.5 transition-transform ml-2 text-[color:var(--ink,#1a2420)]/50', open && 'rotate-180')} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <polyline points="6 9 12 15 18 9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  {open && (
                    <div className="fade-up px-5 pb-5 pl-[72px]">
                      <p className="text-[13px] leading-relaxed text-[color:var(--ink,#1a2420)]/80">
                        {f.claim}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {f.citations.map(c => (
                          <a
                            key={c.url}
                            href={c.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-press inline-flex items-center gap-1.5 rounded-full border hairline-strong px-2.5 py-1 text-[11px] font-medium hover:bg-[color:var(--ink,#1a2420)] hover:text-[color:var(--bg,#f7f5f0)] hover:border-transparent"
                          >
                            <span>{c.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

const TrustStrip = () => (
  <section className="border-y hairline bg-[color:var(--card,#fcfbf7)]/60">
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
      <div className="flex items-center gap-2 text-[12px]">
        <Check className="w-3.5 h-3.5" style={{ color: 'var(--accent, #5a7a5b)' }}/>
        <span>We accept no supplement-brand advertising.</span>
      </div>
      <div className="flex items-center gap-2 text-[12px]">
        <Check className="w-3.5 h-3.5" style={{ color: 'var(--accent, #5a7a5b)' }}/>
        <span>Prices refreshed daily across 8 retailers.</span>
      </div>
      <div className="flex items-center gap-2 text-[12px]">
        <Check className="w-3.5 h-3.5" style={{ color: 'var(--accent, #5a7a5b)' }}/>
        <span>Evidence drawn from peer-reviewed studies.</span>
      </div>
    </div>
  </section>
);

const Nav = () => (
  <nav className="fixed top-0 left-0 right-0 z-40 bg-[color:var(--bg,#f7f5f0)]/80 backdrop-blur-md border-b hairline">
    <div className="max-w-6xl mx-auto px-6 md:px-10 h-14 flex items-center justify-between">
      <Logo />
      <div className="hidden md:flex items-center gap-8 text-sm text-[color:var(--ink,#1a2420)]/70">
        <a href="#" className="hover:text-[color:var(--ink,#1a2420)]">Browse</a>
        <a href="#" className="hover:text-[color:var(--ink,#1a2420)]">Methodology</a>
        <a href="#" className="hover:text-[color:var(--ink,#1a2420)]">About</a>
      </div>
      <button className="btn-press ring-focus rounded-full border hairline-strong px-4 py-1.5 text-[12px] font-medium hover:bg-[color:var(--ink,#1a2420)] hover:text-[color:var(--bg,#f7f5f0)] hover:border-transparent">
        Save picks
      </button>
    </div>
  </nav>
);

const Footer = () => (
  <footer className="border-t hairline mt-24">
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-12 flex flex-col md:flex-row justify-between gap-6 items-start">
      <div>
        <Logo small />
        <p className="mt-3 text-[12px] text-[color:var(--ink,#1a2420)]/55 max-w-xs leading-relaxed">
          Clear supplement decisions, backed by evidence, at the best price. Not medical advice.
        </p>
      </div>
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[color:var(--ink,#1a2420)]/45">
        © 2026 suppl.me · v2.0
      </div>
    </div>
  </footer>
);

function App() {
  const [goal, setGoal] = React.useState('sleep');
  const [buyOpen, setBuyOpen] = React.useState(false);
  const [buyProduct, setBuyProduct] = React.useState(null);
  const [buyRetailer, setBuyRetailer] = React.useState(null);
  const [tweaks, setTweaks] = React.useState(TWEAK_DEFAULTS);

  React.useEffect(() => { applyTweaks(tweaks); }, [tweaks]);

  const openBuy = (product, retailer) => {
    setBuyProduct(product);
    setBuyRetailer(retailer ?? null);
    setBuyOpen(true);
  };

  // Sort: matching goal first, then by form match, then price
  const g = GOALS.find(x => x.id === goal);
  const sorted = React.useMemo(() => {
    const copy = [...PRODUCTS];
    copy.sort((a, b) => {
      const aMatch = a.goodFor.includes(goal) ? 1 : 0;
      const bMatch = b.goodFor.includes(goal) ? 1 : 0;
      if (aMatch !== bMatch) return bMatch - aMatch;
      const aForm = a.form === g.bestFormKey ? 1 : 0;
      const bForm = b.form === g.bestFormKey ? 1 : 0;
      if (aForm !== bForm) return bForm - aForm;
      return priceOf(a) - priceOf(b);
    });
    return copy;
  }, [goal]);

  const topPick = sorted[0];
  const rest = sorted.slice(1);

  return (
    <div className="min-h-screen">
      <Nav />

      <Hero goal={goal} setGoal={setGoal} />

      <TrustStrip />

      {/* Top pick section */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 pt-20 pb-6">
        <div className="flex items-end justify-between gap-6 mb-8">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--ink,#1a2420)]/55 mb-2">
              For {g.label.toLowerCase()} · our pick
            </div>
            <h2 className="text-3xl md:text-4xl tracking-tight font-light leading-[1.1]">
              Start <span className="font-serif italic">here</span>.
            </h2>
          </div>
          <div className="text-[11px] text-[color:var(--ink,#1a2420)]/55 text-right hidden md:block">
            {sorted.length} products match · sorted by goal & price
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <ProductCard product={topPick} featured goal={goal} onBuy={openBuy} density={tweaks.density} />
          </div>
          <aside className="rounded-3xl border hairline bg-[color:var(--card,#fcfbf7)] p-6 md:p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[color:var(--ink,#1a2420)]/55 mb-3">How we chose</div>
              <ul className="space-y-3 text-sm leading-relaxed">
                <li className="flex gap-3"><span className="font-serif italic text-[color:var(--accent,#5a7a5b)] text-lg leading-none">·</span><span><span className="font-medium">Right form</span> for your goal</span></li>
                <li className="flex gap-3"><span className="font-serif italic text-[color:var(--accent,#5a7a5b)] text-lg leading-none">·</span><span>Independently <span className="font-medium">third-party tested</span></span></li>
                <li className="flex gap-3"><span className="font-serif italic text-[color:var(--accent,#5a7a5b)] text-lg leading-none">·</span><span>Clinically <span className="font-medium">effective dose</span></span></li>
                <li className="flex gap-3"><span className="font-serif italic text-[color:var(--accent,#5a7a5b)] text-lg leading-none">·</span><span>Best <span className="font-medium">price per dose</span> today</span></li>
              </ul>
            </div>
            <a href="#" className="text-[12px] font-medium inline-flex items-center gap-1.5 group">
              Read full methodology
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"/>
            </a>
          </aside>
        </div>
      </section>

      {/* Alternatives */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 pt-16 pb-8">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-2xl md:text-3xl tracking-tight font-light">
            Other <span className="font-serif italic">good</span> choices
          </h2>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[color:var(--ink,#1a2420)]/50">
            {rest.length} alternatives
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map(p => (
            <ProductCard key={p.id} product={p} goal={goal} onBuy={openBuy} density={tweaks.density} />
          ))}
        </div>
      </section>

      {tweaks.showForms && <FormsTable />}

      <Footer />

      <BuySheet
        open={buyOpen}
        product={buyProduct}
        retailer={buyRetailer}
        onClose={() => setBuyOpen(false)}
      />

      <TweaksPanel tweaks={tweaks} setTweaks={setTweaks} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
