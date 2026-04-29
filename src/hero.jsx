// ─── Hero: goal picker drives everything ──────────────────────────────────────

const Hero = ({ goal, setGoal }) => {
  const g = GOALS.find(x => x.id === goal);

  // Mount UnicornScene into this container using its own ESM React tree
  const unicornRef = React.useCallback((el) => {
    if (!el) return;
    const mount = () => window.__unicornMount?.(el);
    if (window.__unicornMount) { mount(); }
    else { window.addEventListener('unicorn-ready', mount, { once: true }); }
  }, []);

  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-24 relative overflow-hidden">

      {/* UnicornStudio 3D asset — behind the goal card, non-interactive */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          right: '-80px',
          transform: 'translateY(-52%)',
          width: '720px',
          height: '720px',
          overflow: 'hidden',
          pointerEvents: 'none',
          zIndex: 0,
          mixBlendMode: 'multiply',
        }}
      >
        {/* Scale the 1440×900 scene down to fit the 720px clipping box */}
        <div
          ref={unicornRef}
          style={{
            transform: 'scale(0.5)',
            transformOrigin: 'top left',
            width: '1440px',
            height: '900px',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-10 relative" style={{ zIndex: 1 }}>
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[color:var(--ink,#1a2420)]/55 mb-6">
              Magnesium
            </div>
            <h1 className="text-5xl md:text-7xl leading-[1.02] tracking-tight font-light">
              The <span className="font-serif italic text-[color:var(--accent,#5a7a5b)]">right</span> magnesium
              <br/>for what you want.
            </h1>
            <p className="mt-6 text-lg md:text-xl leading-relaxed text-[color:var(--ink,#1a2420)]/70 max-w-xl font-light">
              There are seven common forms — most don't do what you think. Tell us your goal; we'll show you the one form that works, and the cheapest place to buy it.
            </p>

            <div className="mt-10">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--ink,#1a2420)]/55 mb-3">
                I want magnesium for —
              </div>
              <div className="flex flex-wrap gap-2">
                {GOALS.map(goalOpt => (
                  <Chip key={goalOpt.id} active={goalOpt.id === goal} onClick={() => setGoal(goalOpt.id)}>
                    {goalOpt.label}
                  </Chip>
                ))}
              </div>
            </div>
          </div>

          {/* Goal card — shows what the chosen goal means in plain English */}
          <div className="md:col-span-5 md:pt-8">
            <div key={goal} className="fade-up rounded-3xl border hairline bg-[color:var(--card,#fcfbf7)] p-6 md:p-8 relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-48 h-48 opacity-[0.08]">
                <Molecule form={FORMS_INFO[g.bestFormKey] ? g.bestFormKey : 'glycinate'} className="w-full h-full" />
              </div>
              <div className="relative">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--ink,#1a2420)]/55">
                  For <span className="text-[color:var(--accent,#5a7a5b)]">{g.label.toLowerCase()}</span>
                </div>
                <div className="mt-4 text-2xl md:text-3xl font-normal leading-snug tracking-tight">
                  You want <span className="font-serif italic">{FORMS_INFO[g.bestFormKey].name.toLowerCase()}</span>.
                </div>
                <p className="mt-3 text-sm text-[color:var(--ink,#1a2420)]/70 leading-relaxed">
                  {FORMS_INFO[g.bestFormKey].short.charAt(0).toUpperCase() + FORMS_INFO[g.bestFormKey].short.slice(1)}. It {g.blurb}.
                </p>
                <div className="mt-5 flex items-center gap-3 border-t hairline pt-4">
                  <EvidenceBars level={g.evidence} />
                  <div>
                    <div className="text-[12px] font-medium">{EVIDENCE_LEVEL[g.evidence].label}</div>
                    <div className="text-[11px] text-[color:var(--ink,#1a2420)]/55 leading-snug">{EVIDENCE_LEVEL[g.evidence].desc}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { Hero });
