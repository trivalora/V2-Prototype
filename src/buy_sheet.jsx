// ─── Buy sheet: confirms the purchase destination ─────────────────────────────

const BuySheet = ({ open, product, retailer, onClose }) => {
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open || !product) return null;
  const chosen = retailer ?? cheapestRetailer(product);
  const sorted = [...product.retailers].sort((a,b) => a.price - b.price);

  return (
    <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative fade-up w-full md:max-w-lg bg-[color:var(--bg,#f7f5f0)] md:rounded-3xl rounded-t-3xl border hairline shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between gap-4 p-6 border-b hairline">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[color:var(--ink,#1a2420)]/50">
              Going to checkout
            </div>
            <h3 className="mt-1 text-lg font-normal leading-tight">
              {product.brand} — {product.name}
            </h3>
          </div>
          <button onClick={onClose} className="btn-press ring-focus w-8 h-8 rounded-full border hairline-strong flex items-center justify-center hover:bg-black/[0.04]">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="rounded-2xl bg-[color:var(--accent-soft,#e8efe5)] p-4">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-[color:var(--ink,#1a2420)]/60">You'll pay</div>
                <div className="mt-1 text-3xl font-light tracking-tight num">${chosen.price.toFixed(2)}</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-[color:var(--ink,#1a2420)]/60">at</div>
                <div className="mt-1 text-sm font-medium">{chosen.name}</div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-[11px] text-[color:var(--ink,#1a2420)]/65">
              <Check className="w-3 h-3" style={{ color: 'var(--accent, #5a7a5b)' }} />
              <span>{chosen.shipping}</span>
              <span>·</span>
              <span>{product.servingsPerContainer} servings · <span className="num">${(chosen.price / product.servingsPerContainer).toFixed(2)}</span>/dose</span>
            </div>
          </div>

          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[color:var(--ink,#1a2420)]/50 mb-2">
              Switch retailer
            </div>
            <ul className="space-y-1.5">
              {sorted.map(r => {
                const active = r.name === chosen.name;
                return (
                  <li key={r.name}>
                    <button
                      className={cn(
                        'btn-press w-full flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left',
                        active ? 'bg-[color:var(--ink,#1a2420)] text-[color:var(--bg,#f7f5f0)] border-transparent' : 'hairline-strong hover:bg-black/[0.03]',
                      )}
                      onClick={() => { /* select without closing — would re-route in a real app */ }}
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-medium truncate">{r.name}</span>
                        <span className={cn('block text-[11px] mt-0.5', active ? 'opacity-70' : 'opacity-55')}>{r.shipping}</span>
                      </span>
                      <span className="num text-sm">${r.price.toFixed(2)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <a
            href="#"
            onClick={(e) => { e.preventDefault(); onClose(); }}
            className="btn-press ring-focus block w-full text-center rounded-full bg-[color:var(--ink,#1a2420)] px-5 py-3.5 text-sm font-medium text-[color:var(--bg,#f7f5f0)] hover:opacity-95"
          >
            Continue to {chosen.name} →
          </a>

          <p className="text-[11px] text-center text-[color:var(--ink,#1a2420)]/50 leading-relaxed">
            We earn a small commission from partner retailers at no extra cost to you. It funds our independent research.
          </p>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { BuySheet });
