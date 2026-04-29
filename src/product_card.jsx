// ─── Product card & buy sheet ─────────────────────────────────────────────────

const priceOf = (p) => Math.min(...p.retailers.map(r => r.price));
const cheapestRetailer = (p) => p.retailers.reduce((a, b) => (a.price <= b.price ? a : b));
const perServing = (p) => priceOf(p) / p.servingsPerContainer;

const ProductCard = ({ product, featured, goal, onBuy, density }) => {
  const [open, setOpen] = React.useState(false);
  const cheapest = cheapestRetailer(product);
  const cheap = priceOf(product);
  const ps = perServing(product);
  const formInfo = FORMS_INFO[product.form];
  const matchesGoal = goal && product.goodFor.includes(goal);
  const pad = density === 'compact' ? 'p-5' : 'p-7';
  const gap = density === 'compact' ? 'gap-4' : 'gap-5';

  return (
    <article
      className={cn(
        'group relative rounded-3xl border bg-[color:var(--card,#fcfbf7)] transition-all duration-300',
        'hairline hover:shadow-[0_8px_30px_-10px_rgba(26,36,32,0.18)] hover:border-[color:var(--ink,#1a2420)]/20',
        featured && 'ring-1 ring-[color:var(--accent,#5a7a5b)]/60 shadow-[0_10px_40px_-15px_rgba(90,122,91,0.35)]',
      )}
    >
      {featured && (
        <div className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-[color:var(--accent,#5a7a5b)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white">
          <Check className="w-3 h-3" />
          <span>Top pick{goal ? ` for ${GOALS.find(g => g.id === goal)?.label.toLowerCase()}` : ''}</span>
        </div>
      )}

      <div className={cn('flex flex-col', pad, gap)}>
        <header className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[color:var(--ink,#1a2420)]/50">
              {product.brand}
            </div>
            <h3 className="mt-1 text-xl font-normal leading-tight tracking-tight">{product.name}</h3>
          </div>
          <div className="flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-[color:var(--bg,#f7f5f0)] hairline border flex items-center justify-center">
            <Molecule form={product.form} className="w-16 h-16 md:w-20 md:h-20" spin />
          </div>
        </header>

        {/* The three things that matter at a glance */}
        <dl className="grid grid-cols-3 gap-3 border-t hairline pt-4">
          <div>
            <dt className="font-mono text-[9px] uppercase tracking-[0.15em] text-[color:var(--ink,#1a2420)]/50">Form</dt>
            <dd className="mt-1 text-sm font-medium">{formInfo.name}</dd>
            <dd className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[color:var(--ink,#1a2420)]/60">
              <FormFactorIcon kind={product.formFactor} className="w-3 h-3" />
              <span className="capitalize">{product.formFactor}</span>
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[9px] uppercase tracking-[0.15em] text-[color:var(--ink,#1a2420)]/50">Per dose</dt>
            <dd className="mt-1 text-sm font-medium num">{product.dosePerServing}<span className="text-xs text-[color:var(--ink,#1a2420)]/50"> mg</span></dd>
            <dd className="mt-0.5 text-[11px] text-[color:var(--ink,#1a2420)]/60 num">{product.servingsPerContainer} servings</dd>
          </div>
          <div>
            <dt className="font-mono text-[9px] uppercase tracking-[0.15em] text-[color:var(--ink,#1a2420)]/50">Cheapest</dt>
            <dd className="mt-1 text-sm font-medium num">${cheap.toFixed(2)}</dd>
            <dd className="mt-0.5 text-[11px] text-[color:var(--ink,#1a2420)]/60 num">${ps.toFixed(2)}/dose</dd>
          </div>
        </dl>

        {/* Trust signal strip */}
        <div className="flex flex-col gap-1.5 text-[11px]">
          <BioBadge level={product.bioavailability} />
          {product.thirdParty.length > 0 && (
            <div className="flex items-start gap-1.5 text-[color:var(--ink,#1a2420)]/70">
              <Check className="w-3 h-3 mt-[3px] flex-shrink-0" style={{ color: 'var(--accent, #5a7a5b)' }} />
              <div className="flex flex-wrap gap-x-1.5 gap-y-0.5">
                {product.thirdParty.map((t, i) => (
                  <React.Fragment key={t}>
                    <span>{t}</span>
                    {i < product.thirdParty.length - 1 && <span className="opacity-40">·</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}
        </div>

        {featured && product.whyThisOne && (
          <p className="rounded-2xl bg-[color:var(--accent-soft,#e8efe5)] px-4 py-3 text-sm leading-relaxed text-[color:var(--ink,#1a2420)]/85">
            <span className="font-serif italic text-[color:var(--accent,#5a7a5b)]">Why this one — </span>
            {product.whyThisOne}
          </p>
        )}

        {/* Primary CTA: buy at cheapest, one tap */}
        <div className="flex items-stretch gap-2 pt-1">
          <button
            onClick={() => onBuy(product)}
            className="btn-press ring-focus flex-1 min-w-0 inline-flex items-center justify-between gap-2 rounded-full bg-[color:var(--ink,#1a2420)] px-4 py-3 text-sm font-medium text-[color:var(--bg,#f7f5f0)] hover:bg-[color:var(--ink,#1a2420)]/90"
          >
            <span className="min-w-0 flex flex-col items-start leading-tight">
              <span>Buy for <span className="num">${cheap.toFixed(2)}</span></span>
              <span className="font-mono text-[9px] uppercase tracking-[0.15em] opacity-60 truncate max-w-full">at {cheapest.name}</span>
            </span>
            <ArrowRight className="w-4 h-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" />
          </button>
          <button
            onClick={() => setOpen(v => !v)}
            aria-expanded={open}
            className="btn-press ring-focus flex-shrink-0 inline-flex items-center gap-1 rounded-full border hairline-strong px-3 text-[11px] font-medium hover:bg-black/[0.03]"
            title={`${product.retailers.length} prices`}
          >
            <span className="num">{product.retailers.length}</span>
            <svg className={cn('w-3 h-3 transition-transform', open && 'rotate-180')} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <polyline points="6 9 12 15 18 9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {open && (
          <div className="fade-up border-t hairline pt-4 -mx-1">
            <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[color:var(--ink,#1a2420)]/50 px-1 mb-2">Live price comparison</div>
            <ul className="divide-y hairline rounded-xl overflow-hidden border hairline bg-[color:var(--bg,#f7f5f0)]/60">
              {[...product.retailers].sort((a,b) => a.price - b.price).map((r, i) => (
                <li key={r.name} className="flex items-center justify-between gap-3 px-3 py-2.5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium truncate">{r.name}</span>
                      {i === 0 && <span className="rounded-full bg-[color:var(--accent,#5a7a5b)]/15 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider text-[color:var(--accent,#5a7a5b)]">Cheapest</span>}
                    </div>
                    <div className="text-[11px] text-[color:var(--ink,#1a2420)]/55 mt-0.5">{r.shipping}</div>
                  </div>
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); onBuy(product, r); }}
                    className="btn-press inline-flex items-center gap-1.5 rounded-full border hairline-strong px-3 py-1.5 text-[11px] font-medium hover:bg-[color:var(--ink,#1a2420)] hover:text-[color:var(--bg,#f7f5f0)] hover:border-transparent"
                  >
                    <span className="num">${r.price.toFixed(2)}</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
};

Object.assign(window, { ProductCard, priceOf, cheapestRetailer, perServing });
