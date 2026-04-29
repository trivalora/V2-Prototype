// ─── Magnesium molecules: skeletal structural formulae with 3D wedge/dash bonds
// Each is the *real* structural formula of Mg²⁺ complexed with its ligand(s).
// Design: skeletal convention. Atom labels (C implicit; N, O, Mg explicit).
// Stereochemistry: solid wedge = coming out of plane; dashed wedge = going in.

const ATOM_COLORS = {
  Mg: 'var(--accent, #5a7a5b)',
  O:  '#b84a3e',
  N:  '#2c5a8a',
  S:  '#c78a1a',
  C:  'currentColor',
  H:  'currentColor',
};

const AtomLabel = ({ x, y, sym, size = 11 }) => (
  <g>
    <circle cx={x} cy={y} r={size * 0.85} fill="var(--card, #fcfbf7)" />
    <text
      x={x} y={y + size * 0.36}
      textAnchor="middle"
      fontFamily="Geist Mono, ui-monospace, monospace"
      fontSize={size}
      fontWeight="600"
      fill={ATOM_COLORS[sym] || 'currentColor'}
    >{sym}</text>
  </g>
);

const MgCenter = ({ x, y, r = 16 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="var(--accent, #5a7a5b)" opacity="0.12" />
    <circle cx={x} cy={y} r={r * 0.7} fill="var(--accent, #5a7a5b)" opacity="0.25" />
    <circle cx={x} cy={y} r={r * 0.42} fill="var(--accent, #5a7a5b)" />
    <text x={x} y={y + r * 0.18} textAnchor="middle"
      fontFamily="Geist Mono, ui-monospace, monospace"
      fontSize={r * 0.7} fontWeight="700" fill="var(--card, #fcfbf7)"
    >Mg</text>
    <text x={x + r * 0.55} y={y - r * 0.45}
      fontFamily="Geist Mono, ui-monospace, monospace"
      fontSize={r * 0.42} fontWeight="600" fill="var(--accent, #5a7a5b)"
    >2+</text>
  </g>
);

// Bond primitives ————————————————————————————————————————————————————————————
const Bond = ({ x1, y1, x2, y2, double, triple, coord }) => {
  if (coord) return (
    <line x1={x1} y1={y1} x2={x2} y2={y2}
      stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2.5" opacity="0.6" />
  );
  if (triple) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const ox = -dy / len * 3, oy = dx / len * 3;
    return (<>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1.1" />
      <line x1={x1 + ox} y1={y1 + oy} x2={x2 + ox} y2={y2 + oy} stroke="currentColor" strokeWidth="1.1" />
      <line x1={x1 - ox} y1={y1 - oy} x2={x2 - ox} y2={y2 - oy} stroke="currentColor" strokeWidth="1.1" />
    </>);
  }
  if (double) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const ox = -dy / len * 2.6, oy = dx / len * 2.6;
    const sx = dx / len * 4, sy = dy / len * 4;
    return (<>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1.1" />
      <line x1={x1 + ox + sx} y1={y1 + oy + sy} x2={x2 + ox - sx} y2={y2 + oy - sy} stroke="currentColor" strokeWidth="1.1" />
    </>);
  }
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1.2" />;
};

// Solid wedge (bond coming toward viewer)
const Wedge = ({ x1, y1, x2, y2 }) => {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ox = -dy / len * 3.5, oy = dx / len * 3.5;
  return <polygon points={`${x1},${y1} ${x2 + ox},${y2 + oy} ${x2 - ox},${y2 - oy}`} fill="currentColor" />;
};

// Dashed wedge (bond going away)
const DashWedge = ({ x1, y1, x2, y2, segs = 6 }) => {
  const parts = [];
  for (let i = 0; i < segs; i++) {
    const t1 = i / segs, t2 = (i + 0.55) / segs;
    const mx1 = x1 + (x2 - x1) * t1, my1 = y1 + (y2 - y1) * t1;
    const mx2 = x1 + (x2 - x1) * t2, my2 = y1 + (y2 - y1) * t2;
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    const w = 0.8 + t1 * 3;
    const ox = -dy / len * w, oy = dx / len * w;
    parts.push(<line key={i}
      x1={mx1 + ox} y1={my1 + oy} x2={mx2 + ox} y2={my2 + oy}
      stroke="currentColor" strokeWidth="1.1" />);
    parts.push(<line key={i + 'b'}
      x1={mx1 - ox} y1={my1 - oy} x2={mx2 - ox} y2={my2 - oy}
      stroke="currentColor" strokeWidth="1.1" />);
  }
  return <>{parts}</>;
};

// ─────────────────────────────────────────────────────────────────────────────
// Magnesium bisglycinate: Mg²⁺ chelated by two glycine (NH₂-CH₂-COO⁻) ligands
// forming a 5-membered chelate ring through N and O.
const MoleculeGlycinate = ({ className }) => (
  <svg viewBox="0 0 320 240" fill="none" className={className} style={{ overflow: 'visible' }}>
    {/* Left glycinate ring */}
    <Bond x1={160} y1={120} x2={108} y2={88} coord />
    <Bond x1={160} y1={120} x2={108} y2={152} />
    <Bond x1={108} y1={88} x2={66} y2={108} />
    <Bond x1={66} y1={108} x2={66} y2={152} />
    <Bond x1={66} y1={152} x2={108} y2={152} double />
    {/* Left terminal carboxylate (implicit C at 66,108) — it's actually:
        N(H2)-CH2-C(=O)-O^-  so 108,88 is N; 66,108 is CH2; 66,152 is C(=O); 108,152 is O-
        Let's relabel: leave atoms minimal for legibility. */}
    <AtomLabel x={108} y={88} sym="N" />
    <AtomLabel x={66} y={152} sym="O" size={10} />
    <AtomLabel x={108} y={152} sym="O" size={10} />
    {/* Terminal hydrogens on N */}
    <Bond x1={108} y1={88} x2={92} y2={62} />
    <Bond x1={108} y1={88} x2={124} y2={62} />
    <AtomLabel x={88} y={58} sym="H" size={9} />
    <AtomLabel x={128} y={58} sym="H" size={9} />

    {/* Right glycinate ring (mirror) */}
    <Bond x1={160} y1={120} x2={212} y2={88} coord />
    <Bond x1={160} y1={120} x2={212} y2={152} />
    <Bond x1={212} y1={88} x2={254} y2={108} />
    <Bond x1={254} y1={108} x2={254} y2={152} />
    <Bond x1={254} y1={152} x2={212} y2={152} double />
    <AtomLabel x={212} y={88} sym="N" />
    <AtomLabel x={254} y={152} sym="O" size={10} />
    <AtomLabel x={212} y={152} sym="O" size={10} />
    <Bond x1={212} y1={88} x2={228} y2={62} />
    <Bond x1={212} y1={88} x2={196} y2={62} />
    <AtomLabel x={232} y={58} sym="H" size={9} />
    <AtomLabel x={192} y={58} sym="H" size={9} />

    {/* Out-of-plane wedge bonds from Mg to show octahedral/tetrahedral geometry */}
    <g opacity="0.4">
      <Wedge x1={160} y1={120} x2={160} y2={190} />
      <DashWedge x1={160} y1={120} x2={160} y2={55} />
    </g>

    <MgCenter x={160} y={120} r={17} />
  </svg>
);

// ─────────────────────────────────────────────────────────────────────────────
// Magnesium L-threonate: Mg²⁺ with threonate (sugar acid, C4H7O5⁻).
// Drawn as: HOCH2-CH(OH)-CH(OH)-COO⁻ chain, chelating Mg through two oxygens.
const MoleculeThreonate = ({ className }) => (
  <svg viewBox="0 0 320 240" fill="none" className={className} style={{ overflow: 'visible' }}>
    {/* Carbon backbone: zigzag */}
    <Bond x1={42} y1={88} x2={72} y2={108} />
    <Bond x1={72} y1={108} x2={102} y2={88} />
    <Bond x1={102} y1={88} x2={132} y2={108} />
    <Bond x1={132} y1={108} x2={162} y2={88} />
    {/* Carboxylate end */}
    <Bond x1={162} y1={88} x2={192} y2={108} double />
    <Bond x1={162} y1={88} x2={172} y2={58} />
    <AtomLabel x={192} y={112} sym="O" size={10} />
    <AtomLabel x={176} y={54} sym="O" size={10} />

    {/* Hydroxyls along chain — stereo with wedges */}
    <Wedge x1={72} y1={108} x2={72} y2={144} />
    <AtomLabel x={72} y={152} sym="OH" size={10} />
    <DashWedge x1={102} y1={88} x2={102} y2={52} />
    <AtomLabel x={102} y={46} sym="OH" size={10} />
    <Wedge x1={132} y1={108} x2={132} y2={144} />
    <AtomLabel x={132} y={152} sym="OH" size={10} />
    {/* Terminal CH2OH */}
    <Bond x1={42} y1={88} x2={22} y2={68} />
    <AtomLabel x={16} y={62} sym="OH" size={10} />

    {/* Mg chelated by carboxylate + nearest OH */}
    <Bond x1={240} y1={130} x2={192} y2={108} coord />
    <Bond x1={240} y1={130} x2={176} y2={54} coord />
    <Bond x1={240} y1={130} x2={132} y2={152} coord />

    <g opacity="0.4">
      <Wedge x1={240} y1={130} x2={280} y2={180} />
      <DashWedge x1={240} y1={130} x2={290} y2={88} />
    </g>

    <MgCenter x={240} y={130} r={17} />
  </svg>
);

// ─────────────────────────────────────────────────────────────────────────────
// Magnesium malate: Mg²⁺ with malate (HOOC-CH(OH)-CH2-COO⁻²).
const MoleculeMalate = ({ className }) => (
  <svg viewBox="0 0 320 240" fill="none" className={className} style={{ overflow: 'visible' }}>
    {/* Malate backbone */}
    <Bond x1={90} y1={120} x2={120} y2={100} double />
    <Bond x1={90} y1={120} x2={70} y2={150} />
    <Bond x1={120} y1={100} x2={152} y2={120} />
    <Bond x1={152} y1={120} x2={184} y2={100} />
    <Bond x1={184} y1={100} x2={216} y2={120} />
    <Bond x1={216} y1={120} x2={246} y2={100} double />
    <Bond x1={216} y1={120} x2={236} y2={150} />

    {/* Labels for terminal O's (carboxylates) */}
    <AtomLabel x={124} y={96} sym="O" size={10} />
    <AtomLabel x={66} y={156} sym="O" size={10} />
    <AtomLabel x={250} y={96} sym="O" size={10} />
    <AtomLabel x={240} y={156} sym="O" size={10} />

    {/* Hydroxyl on central chiral carbon — stereo wedge */}
    <Wedge x1={152} y1={120} x2={152} y2={160} />
    <AtomLabel x={152} y={168} sym="OH" size={10} />

    {/* Mg coordination from both carboxylate ends */}
    <Bond x1={160} y1={50} x2={120} y2={100} coord />
    <Bond x1={160} y1={50} x2={184} y2={100} coord />

    <g opacity="0.35">
      <DashWedge x1={160} y1={50} x2={200} y2={20} />
      <Wedge x1={160} y1={50} x2={120} y2={20} />
    </g>

    <MgCenter x={160} y={50} r={16} />
  </svg>
);

// ─────────────────────────────────────────────────────────────────────────────
// Magnesium taurate: Mg²⁺ with taurate (H₂N-CH2-CH2-SO3⁻).
const MoleculeTaurate = ({ className }) => (
  <svg viewBox="0 0 320 240" fill="none" className={className} style={{ overflow: 'visible' }}>
    {/* Backbone: H2N-CH2-CH2-SO3- */}
    <Bond x1={48} y1={120} x2={78} y2={100} />
    <Bond x1={78} y1={100} x2={108} y2={120} />
    <Bond x1={108} y1={120} x2={138} y2={100} />
    {/* Sulfonate */}
    <Bond x1={138} y1={100} x2={168} y2={80} double />
    <Bond x1={138} y1={100} x2={168} y2={120} double />
    <Bond x1={138} y1={100} x2={138} y2={140} />

    <AtomLabel x={42} y={124} sym="N" />
    <Bond x1={48} y1={120} x2={28} y2={100} />
    <Bond x1={48} y1={120} x2={28} y2={140} />
    <AtomLabel x={22} y={96} sym="H" size={9} />
    <AtomLabel x={22} y={144} sym="H" size={9} />

    <AtomLabel x={138} y={100} sym="S" size={11} />
    <AtomLabel x={172} y={76} sym="O" size={10} />
    <AtomLabel x={172} y={124} sym="O" size={10} />
    <AtomLabel x={138} y={148} sym="O" size={10} />

    {/* Mg coord to sulfonate O and amine N */}
    <Bond x1={230} y1={110} x2={172} y2={76} coord />
    <Bond x1={230} y1={110} x2={172} y2={124} coord />
    <Bond x1={230} y1={110} x2={42} y2={124} coord />

    <g opacity="0.35">
      <Wedge x1={230} y1={110} x2={275} y2={155} />
      <DashWedge x1={230} y1={110} x2={275} y2={65} />
    </g>

    <MgCenter x={230} y={110} r={17} />
  </svg>
);

// ─────────────────────────────────────────────────────────────────────────────
// Magnesium citrate: Mg²⁺ with citrate (3 carboxylates around central C-OH).
const MoleculeCitrate = ({ className }) => (
  <svg viewBox="0 0 320 240" fill="none" className={className} style={{ overflow: 'visible' }}>
    {/* Central citrate C — three arms */}
    <Bond x1={160} y1={120} x2={120} y2={100} />
    <Bond x1={160} y1={120} x2={200} y2={100} />
    <Bond x1={160} y1={120} x2={160} y2={160} />
    {/* Central OH */}
    <Wedge x1={160} y1={120} x2={196} y2={148} />
    <AtomLabel x={204} y={154} sym="OH" size={10} />
    {/* Arm 1 */}
    <Bond x1={120} y1={100} x2={88} y2={118} />
    <Bond x1={88} y1={118} x2={60} y2={98} double />
    <Bond x1={88} y1={118} x2={80} y2={150} />
    <AtomLabel x={56} y={94} sym="O" size={10} />
    <AtomLabel x={76} y={156} sym="O" size={10} />
    {/* Arm 2 */}
    <Bond x1={200} y1={100} x2={232} y2={118} />
    <Bond x1={232} y1={118} x2={260} y2={98} double />
    <Bond x1={232} y1={118} x2={240} y2={150} />
    <AtomLabel x={264} y={94} sym="O" size={10} />
    <AtomLabel x={244} y={156} sym="O" size={10} />
    {/* Arm 3 (down) */}
    <Bond x1={160} y1={160} x2={160} y2={192} />
    <Bond x1={160} y1={192} x2={132} y2={210} double />
    <Bond x1={160} y1={192} x2={188} y2={210} />
    <AtomLabel x={128} y={214} sym="O" size={10} />
    <AtomLabel x={192} y={214} sym="O" size={10} />

    {/* Mg coordinated by all three carboxylates */}
    <Bond x1={160} y1={40} x2={56} y2={94} coord />
    <Bond x1={160} y1={40} x2={264} y2={94} coord />
    <Bond x1={160} y1={40} x2={160} y2={192} coord />

    <MgCenter x={160} y={40} r={16} />
  </svg>
);

// ─────────────────────────────────────────────────────────────────────────────
// Magnesium oxide: simplest — Mg²⁺ ⋯ O²⁻ ionic.
const MoleculeOxide = ({ className }) => (
  <svg viewBox="0 0 320 240" fill="none" className={className} style={{ overflow: 'visible' }}>
    {/* Ionic dotted bond */}
    <line x1={120} y1={120} x2={200} y2={120}
      stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
    <MgCenter x={100} y={120} r={22} />
    <g>
      <circle cx={220} cy={120} r="22" fill="#b84a3e" opacity="0.12" />
      <circle cx={220} cy={120} r="16" fill="#b84a3e" opacity="0.25" />
      <circle cx={220} cy={120} r="10" fill="#b84a3e" />
      <text x={220} y={124} textAnchor="middle"
        fontFamily="Geist Mono, ui-monospace, monospace"
        fontSize="14" fontWeight="700" fill="var(--card, #fcfbf7)"
      >O</text>
      <text x={234} y={110}
        fontFamily="Geist Mono, ui-monospace, monospace"
        fontSize="9" fontWeight="600" fill="#b84a3e"
      >2−</text>
    </g>
    {/* Lattice hint — small repeating motif */}
    <g opacity="0.2">
      <circle cx={60} cy={60} r="5" fill="var(--accent, #5a7a5b)" />
      <circle cx={260} cy={60} r="5" fill="#b84a3e" />
      <circle cx={60} cy={180} r="5" fill="#b84a3e" />
      <circle cx={260} cy={180} r="5" fill="var(--accent, #5a7a5b)" />
    </g>
  </svg>
);

const MOLECULES = {
  glycinate: MoleculeGlycinate,
  threonate: MoleculeThreonate,
  malate: MoleculeMalate,
  taurate: MoleculeTaurate,
  citrate: MoleculeCitrate,
  oxide: MoleculeOxide,
};

const Molecule = ({ form, className, spin }) => {
  const Comp = MOLECULES[form] ?? MoleculeGlycinate;
  return (
    <div className={cn(spin && 'float-slow', className)} style={{ color: 'var(--ink, #1a2420)' }}>
      <Comp className="w-full h-full" />
    </div>
  );
};

Object.assign(window, { Molecule, MOLECULES });
