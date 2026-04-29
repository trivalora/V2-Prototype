// ─── Tweaks panel ─────────────────────────────────────────────────────────────

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "density": "comfortable",
  "accent": "sage",
  "showForms": true
}/*EDITMODE-END*/;

const ACCENT_PRESETS = {
  sage:   { accent: '#5a7a5b', ink: '#1a2420', bg: '#f7f5f0', card: '#fcfbf7', accentSoft: '#e8efe5', inkSoft: '#3a4a3e' },
  clay:   { accent: '#a06548', ink: '#241b16', bg: '#f6f1ea', card: '#fcf9f3', accentSoft: '#f0e3d6', inkSoft: '#4a3a32' },
  ink:    { accent: '#4a6a8a', ink: '#141820', bg: '#f4f5f7', card: '#fcfcfd', accentSoft: '#dbe5ee', inkSoft: '#2e3a48' },
};

function applyTweaks(t) {
  const p = ACCENT_PRESETS[t.accent] ?? ACCENT_PRESETS.sage;
  const root = document.documentElement;
  root.style.setProperty('--accent', p.accent);
  root.style.setProperty('--ink', p.ink);
  root.style.setProperty('--bg', p.bg);
  root.style.setProperty('--card', p.card);
  root.style.setProperty('--accent-soft', p.accentSoft);
  root.style.setProperty('--ink-soft', p.inkSoft);
}

const TweaksPanel = ({ tweaks, setTweaks }) => {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    const onMsg = (e) => {
      if (e.data?.type === '__activate_edit_mode') setVisible(true);
      if (e.data?.type === '__deactivate_edit_mode') setVisible(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const update = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [k]: v } }, '*');
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[90] w-72 rounded-2xl border hairline-strong bg-[color:var(--card,#fcfbf7)] p-4 shadow-2xl">
      <div className="font-serif italic text-base mb-3 flex items-center justify-between">
        <span>Tweaks</span>
        <span className="font-mono text-[9px] not-italic uppercase tracking-[0.2em] text-[color:var(--ink,#1a2420)]/50">design</span>
      </div>

      <div className="space-y-4">
        <div>
          <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[color:var(--ink,#1a2420)]/55 mb-2">Density</div>
          <div className="flex gap-1.5">
            {['comfortable', 'compact'].map(d => (
              <Chip key={d} active={tweaks.density === d} onClick={() => update('density', d)}>{d}</Chip>
            ))}
          </div>
        </div>

        <div>
          <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[color:var(--ink,#1a2420)]/55 mb-2">Accent</div>
          <div className="flex gap-1.5">
            {['sage', 'clay', 'ink'].map(a => (
              <Chip key={a} active={tweaks.accent === a} onClick={() => update('accent', a)}>{a}</Chip>
            ))}
          </div>
        </div>

        <div>
          <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[color:var(--ink,#1a2420)]/55 mb-2">Show all forms section</div>
          <div className="flex gap-1.5">
            <Chip active={tweaks.showForms} onClick={() => update('showForms', true)}>On</Chip>
            <Chip active={!tweaks.showForms} onClick={() => update('showForms', false)}>Off</Chip>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { TWEAK_DEFAULTS, TweaksPanel, applyTweaks });
