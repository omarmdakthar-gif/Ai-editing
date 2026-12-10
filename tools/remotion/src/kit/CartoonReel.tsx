import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import '@fontsource/sora/800.css';
import {Backdrop} from './Backdrop';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';

// ---------- types ----------
type Cap = {start: number; end: number; text: string; hl: string[]};
type Pose = {t: number; pose: string};
type Snd = {file: string; at: number; volume?: number};
export type CartoonReelProps = {
	durationSeconds: number;
	voice: string;
	head: string;
	heads?: Record<string, string>;
	faces?: {t: number; face: string}[];
	handle: string;
	title: string;
	T: Record<string, number>;
	captions: Cap[];
	poses: Pose[];
	sounds: Snd[];
	punches: number[];
	amp: number[];
	music?: {file: string; volume: number};
	dp?: string;
	name?: string;
};

// ---------- palette ----------
export const INK = '#14161B';
export const CREAM = '#F5EFE6';
export const RED = '#E63946';
export const GREEN = '#1F9D74';
export const GOLD = '#F2B321';
export const NAVY = '#1D3557';
export const SKIN = '#C98A63';
export const SORA = 'Sora, sans-serif';
export const JAK = '"Plus Jakarta Sans", sans-serif';

export const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

// spring that starts at time t (seconds)
export const useSpringAt = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	return (t: number, cfg: {damping?: number; stiffness?: number; mass?: number} = {}) =>
		spring({frame: frame - Math.round(t * fps), fps, config: {damping: cfg.damping ?? 12, stiffness: cfg.stiffness ?? 160, mass: cfg.mass ?? 0.7}});
};

// ---------- character ----------
type Hand = 'fist' | 'point' | 'open' | 'thumb';
type PoseDef = {la: number; lb: number; ra: number; rb: number; lh: Hand; rh: Hand; lean: number};
export const POSES: Record<string, PoseDef> = {
	pocket: {la: 12, lb: -8, ra: 6, rb: -30, lh: 'fist', rh: 'fist', lean: -1},
	showWallet: {la: 12, lb: -8, ra: 40, rb: 70, lh: 'fist', rh: 'fist', lean: 2},
	idle: {la: 12, lb: -8, ra: 12, rb: -8, lh: 'fist', rh: 'fist', lean: 0},
	point: {la: 38, lb: -105, ra: 118, rb: -8, lh: 'fist', rh: 'point', lean: 2},
	pointDown: {la: 38, lb: -105, ra: 70, rb: -25, lh: 'fist', rh: 'point', lean: 3},
	handsUp: {la: 150, lb: 18, ra: 150, rb: 18, lh: 'open', rh: 'open', lean: -3},
	shrug: {la: 28, lb: 70, ra: 28, rb: 70, lh: 'open', rh: 'open', lean: 0},
	facepalm: {la: 38, lb: -105, ra: 18, rb: 158, lh: 'fist', rh: 'open', lean: -2},
	fingerUp: {la: 38, lb: -105, ra: 22, rb: 150, lh: 'fist', rh: 'point', lean: 0},
	armsOpen: {la: 72, lb: 22, ra: 72, rb: 22, lh: 'open', rh: 'open', lean: 0},
	thumbsUp: {la: 22, lb: 88, ra: 22, rb: 88, lh: 'thumb', rh: 'thumb', lean: 0},
	wave: {la: 38, lb: -105, ra: 128, rb: 32, lh: 'fist', rh: 'open', lean: 1},
};

const HandShape: React.FC<{x: number; y: number; dir: number; kind: Hand; side: number}> = ({x, y, dir, kind, side}) => {
	// dir: direction (radians) the forearm points, in screen coords
	const fx = Math.cos(dir), fy = Math.sin(dir);
	const stroke = {stroke: INK, strokeWidth: 6};
	return (
		<g>
			{kind === 'point' ? (
				<line x1={x} y1={y} x2={x + fx * 52} y2={y + fy * 52} stroke={INK} strokeWidth={26} strokeLinecap="round" />
			) : null}
			{kind === 'point' ? (
				<line x1={x} y1={y} x2={x + fx * 52} y2={y + fy * 52} stroke={SKIN} strokeWidth={15} strokeLinecap="round" />
			) : null}
			{kind === 'thumb' ? (
				<g>
					<line x1={x} y1={y - 4} x2={x} y2={y - 52} stroke={INK} strokeWidth={26} strokeLinecap="round" />
					<line x1={x} y1={y - 4} x2={x} y2={y - 52} stroke={SKIN} strokeWidth={15} strokeLinecap="round" />
				</g>
			) : null}
			<circle cx={x} cy={y} r={kind === 'open' ? 33 : 29} fill={SKIN} {...stroke} />
			{kind === 'open' ? (
				<g>
					{[-0.5, -0.17, 0.17, 0.5].map((o, i) => {
						const a = dir + o;
						return <circle key={i} cx={x + Math.cos(a) * 34} cy={y + Math.sin(a) * 34} r={11} fill={SKIN} stroke={INK} strokeWidth={5} />;
					})}
					<circle cx={x} cy={y} r={28} fill={SKIN} />
				</g>
			) : null}
			{kind === 'thumb' ? <path d={`M ${x - 18 * side} ${y - 8} q ${12 * side} 6 ${24 * side} 0`} stroke={INK} strokeWidth={4} fill="none" /> : null}
		</g>
	);
};

const Arm: React.FC<{sx: number; sy: number; a: number; b: number; side: number; hand: Hand; wiggle: number; item?: (x: number, y: number) => React.ReactNode}> = ({sx, sy, a, b, side, hand, wiggle, item}) => {
	// side: -1 = viewer left, +1 = viewer right. angle 0 = straight down, positive = outward/up.
	const U = 175, F = 150;
	const ar = (a * Math.PI) / 180;
	const br = ((a + b + wiggle) * Math.PI) / 180;
	const ex = sx + side * Math.sin(ar) * U, ey = sy + Math.cos(ar) * U;
	const hx = ex + side * Math.sin(br) * F, hy = ey + Math.cos(br) * F;
	const dir = Math.atan2(hy - ey, hx - ex);
	const cuffX = ex + side * Math.sin(br) * (F - 40), cuffY = ey + Math.cos(br) * (F - 40);
	const cuff2X = ex + side * Math.sin(br) * (F - 22), cuff2Y = ey + Math.cos(br) * (F - 22);
	return (
		<g>
			<polyline points={`${sx},${sy} ${ex},${ey} ${hx},${hy}`} fill="none" stroke={INK} strokeWidth={66} strokeLinecap="round" strokeLinejoin="round" />
			<polyline points={`${sx},${sy} ${ex},${ey} ${cuffX},${cuffY}`} fill="none" stroke="#2A2E36" strokeWidth={54} strokeLinecap="round" strokeLinejoin="round" />
			<line x1={cuffX} y1={cuffY} x2={cuff2X} y2={cuff2Y} stroke={INK} strokeWidth={56} strokeLinecap="butt" />
			<line x1={cuffX} y1={cuffY} x2={cuff2X} y2={cuff2Y} stroke="#fff" strokeWidth={46} strokeLinecap="butt" />
			{item ? item(hx, hy) : null}
			<HandShape x={hx} y={hy} dir={dir} kind={hand} side={side} />
		</g>
	);
};

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const Sparkle: React.FC<{x: number; y: number; r: number; rot: number; color?: string}> = ({x, y, r, rot, color = GOLD}) => (
	<path transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 30})`} d="M0 -30 Q 5 -5 30 0 Q 5 5 0 30 Q -5 5 -30 0 Q -5 -5 0 -30 Z" fill={color} stroke={INK} strokeWidth={4} />
);

// cartoon emotion effects drawn around the head (head box: x 135..465, y -118..387)
const FaceFx: React.FC<{face: string; k: number; t: number}> = ({face, k, t}) => {
	const o = Math.min(1, k);
	if (face === 'shocked') {
		return (
			<g opacity={o}>
				{[[-70, -150, -30], [0, -175, 0], [70, -150, 30]].map(([dx, y, r], i) => (
					<line key={i} x1={300 + dx} y1={y + 5} x2={300 + dx * 1.35} y2={y - 45 * k} stroke={INK} strokeWidth={10} strokeLinecap="round" transform={`rotate(${r} ${300 + dx} ${y})`} />
				))}
				<path transform={`translate(455 ${-10 + Math.sin(t * 6) * 4}) scale(${0.6 + 0.4 * k})`} d="M0 -38 Q 26 4 0 26 Q -26 4 0 -38 Z" fill="#8FD3FF" stroke={INK} strokeWidth={5} />
			</g>
		);
	}
	if (face === 'sad') {
		const drift = Math.sin(t * 2) * 8;
		return (
			<g opacity={o}>
				<g transform={`translate(${300 + drift} ${-205 + (1 - k) * 30})`}>
					{[0, 1, 2, 3].map((i) => {
						const ph = ((t * 2.2 + i * 0.27) % 1);
						return <line key={i} x1={-60 + i * 40} y1={30 + ph * 70} x2={-66 + i * 40} y2={52 + ph * 70} stroke="#5AA9E6" strokeWidth={7} strokeLinecap="round" opacity={1 - ph} />;
					})}
					<path d="M -95 20 Q -110 -20 -70 -28 Q -60 -70 -10 -60 Q 20 -90 60 -55 Q 110 -60 105 -15 Q 125 15 90 25 Z" fill="#9AA4B2" stroke={INK} strokeWidth={6} />
				</g>
			</g>
		);
	}
	if (face === 'thinking') {
		return (
			<g opacity={o} fontFamily={SORA} fontWeight={800}>
				<text x={455} y={-60 + Math.sin(t * 4) * 8} fontSize={92 * k} fill={NAVY} stroke="#fff" strokeWidth={4} paintOrder="stroke">?</text>
				<text x={505} y={-120 + Math.sin(t * 4 + 1) * 8} fontSize={60 * k} fill={NAVY} stroke="#fff" strokeWidth={4} paintOrder="stroke">?</text>
			</g>
		);
	}
	if (face === 'excited') {
		return (
			<g opacity={o}>
				<Sparkle x={120} y={-70} r={26 * k} rot={t * 90} />
				<Sparkle x={490} y={-40} r={32 * k} rot={-t * 90} />
				<Sparkle x={470} y={-150} r={18 * k} rot={t * 120} color="#fff" />
				<Sparkle x={150} y={-170} r={16 * k} rot={-t * 120} color="#fff" />
			</g>
		);
	}
	return null;
};

export const Character: React.FC<{poses: Pose[]; head: string; heads?: Record<string, string>; faces?: {t: number; face: string}[]; amp: number[]; punches: number[]; rightItem?: (x: number, y: number) => React.ReactNode}> = ({poses, head, heads, faces, amp, punches, rightItem}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	let i = 0;
	while (i + 1 < poses.length && poses[i + 1].t <= t) i++;
	const cur = POSES[poses[i].pose];
	const prev = i > 0 ? POSES[poses[i - 1].pose] : POSES.idle;
	const k = spring({frame: frame - Math.round(poses[i].t * fps), fps, config: {damping: 11, stiffness: 170, mass: 0.6}});
	const P = {
		la: lerp(prev.la, cur.la, k), lb: lerp(prev.lb, cur.lb, k),
		ra: lerp(prev.ra, cur.ra, k), rb: lerp(prev.rb, cur.rb, k),
		lean: lerp(prev.lean, cur.lean, k),
	};
	const lh = k > 0.5 ? cur.lh : prev.lh;
	const rh = k > 0.5 ? cur.rh : prev.rh;
	const a = amp[Math.min(frame, amp.length - 1)] ?? 0;
	const breathe = Math.sin(t * 2.2) * 4;
	const headTilt = Math.sin(t * 3.1) * 2.2 + a * 3.5 * Math.sin(frame * 0.7);
	const headLift = -a * 10;
	const wiggle = poses[i].pose === 'wave' ? Math.sin(t * 14) * 16 : 0;
	// little hop on punches
	let hop = 0;
	for (const p of punches) {
		const d = t - p;
		if (d >= 0 && d < 0.4) hop = Math.max(hop, Math.sin((d / 0.4) * Math.PI) * 18);
	}
	const cx = 300;
	// current facial expression
	let face = 'happy', faceT = 0;
	for (const f of faces ?? []) if (f.t <= t) { face = f.face; faceT = f.t; }
	const fk = spring({frame: frame - Math.round(faceT * fps), fps, config: {damping: 10, stiffness: 200, mass: 0.5}});
	const headSrc = heads?.[face] ?? head;
	const squash = 1 + (1 - fk) * 0.08;
	return (
		<svg viewBox="0 0 600 1150" width={600} height={1150} style={{overflow: 'visible'}}>
			<g transform={`translate(0 ${-hop}) rotate(${P.lean} 300 1080)`}>
				{/* shadow */}
				<ellipse cx={cx} cy={1112 + hop} rx={170 - hop * 2} ry={20} fill="rgba(20,22,27,0.16)" />
				{/* legs */}
				<rect x={cx - 92} y={735} width={78} height={330} rx={30} fill="#23262D" stroke={INK} strokeWidth={6} />
				<rect x={cx + 14} y={735} width={78} height={330} rx={30} fill="#23262D" stroke={INK} strokeWidth={6} />
				<ellipse cx={cx - 62} cy={1072} rx={58} ry={26} fill={INK} />
				<ellipse cx={cx + 62} cy={1072} rx={58} ry={26} fill={INK} />
				{/* torso */}
				<g transform={`translate(0 ${breathe * 0.4})`}>
					<path d={`M ${cx - 150} 420 Q ${cx - 160} 395 ${cx - 120} 382 L ${cx + 120} 382 Q ${cx + 160} 395 ${cx + 150} 420 L ${cx + 138} 770 Q ${cx} 800 ${cx - 138} 770 Z`} fill="#2A2E36" stroke={INK} strokeWidth={7} />
					{/* shirt */}
					<path d={`M ${cx - 62} 382 L ${cx + 62} 382 L ${cx + 8} 610 L ${cx - 8} 610 Z`} fill="#FBFBF8" stroke={INK} strokeWidth={5} />
					{/* collar */}
					<path d={`M ${cx - 62} 382 L ${cx - 18} 440 L ${cx} 392 L ${cx + 18} 440 L ${cx + 62} 382`} fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
					{/* lapels */}
					<path d={`M ${cx - 66} 384 L ${cx - 104} 470 L ${cx - 70} 500 L ${cx - 6} 640 L ${cx - 30} 520 Z`} fill="#1E2127" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
					<path d={`M ${cx + 66} 384 L ${cx + 104} 470 L ${cx + 70} 500 L ${cx + 6} 640 L ${cx + 30} 520 Z`} fill="#1E2127" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
					<circle cx={cx + 4} cy={668} r={8} fill={INK} />
					<circle cx={cx + 4} cy={720} r={8} fill={INK} />
					<rect x={cx + 70} y={540} width={50} height={8} rx={4} fill={INK} />
				</g>
				{/* arms */}
				<Arm sx={cx - 125} sy={420} a={P.la} b={P.lb} side={-1} hand={lh} wiggle={0} />
				<Arm sx={cx + 125} sy={420} a={P.ra} b={P.rb} side={1} hand={rh} wiggle={wiggle} item={rightItem} />
				{/* head */}
				<g transform={`translate(0 ${headLift + breathe * 0.6}) rotate(${headTilt} ${cx} 370)`}>
					<g transform={`translate(${cx} 370) scale(${2 - squash} ${squash}) translate(${-cx} -370)`}>
					<image href={staticFile(headSrc)} x={cx - 165} y={-118} width={330} height={505}
						style={{filter: 'drop-shadow(0 0 0 #fff) drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 8px 10px rgba(0,0,0,0.25))'}} />
					</g>
					<FaceFx face={face} k={fk} t={t} />
				</g>
			</g>
		</svg>
	);
};

// ---------- building blocks ----------
export const Card: React.FC<{t0: number; t1: number; x: number; y: number; w: number; tilt?: number; tag?: string; tagColor?: string; children: React.ReactNode; pad?: number}> = ({t0, t1, x, y, w, tilt = 0, tag, tagColor = RED, children, pad = 30}) => {
	const sp = useSpringAt();
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const tIn = sp(t0, {damping: 11, stiffness: 180});
	const out = interpolate(frame, [t1 * fps - 6, t1 * fps], [0, 1], clamp);
	if (frame < t0 * fps - 1 || frame > t1 * fps + 1) return null;
	const s = tIn * (1 - out * 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, transform: `translateX(${(1 - tIn) * 260 + out * 600}px) scale(${s}) rotate(${tilt * tIn}deg)`, transformOrigin: 'center', opacity: 1 - out}}>
			<div style={{background: 'rgba(255,255,255,0.97)', borderRadius: 36, boxShadow: '0 28px 60px rgba(10,14,30,0.35), 0 6px 14px rgba(10,14,30,0.18)', overflow: 'hidden', position: 'relative'}}>
				{tag ? (
					<div style={{background: tagColor, color: '#fff', fontFamily: JAK, fontWeight: 800, fontSize: 26, letterSpacing: '0.12em', padding: '14px 30px', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12}}>
						<span style={{width: 12, height: 12, borderRadius: 6, background: '#fff', opacity: 0.9}} />{tag}
					</div>
				) : null}
				<div style={{padding: pad}}>{children}</div>
			</div>
		</div>
	);
};

const BgWord: React.FC<{text: string; t0: number; t1: number; color?: string}> = ({text, t0, t1, color = INK}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	if (frame < t0 * fps || frame > t1 * fps) return null;
	const o = interpolate(frame, [t0 * fps, t0 * fps + 8, t1 * fps - 8, t1 * fps], [0, 1, 1, 0], clamp);
	const drift = interpolate(frame, [t0 * fps, t1 * fps], [30, -30]);
	return (
		<div style={{position: 'absolute', top: 120, left: 0, right: 0, textAlign: 'center', opacity: o * 0.13, transform: `translateX(${drift}px)`, fontFamily: SORA, fontWeight: 800, fontSize: Math.min(230, 1350 / Math.max(1, text.length)), letterSpacing: '-0.04em', color: 'transparent', WebkitTextStroke: `5px ${color}`, whiteSpace: 'nowrap', lineHeight: 1}}>{text}</div>
	);
};

export const Big: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({children, size = 92, color = INK, style}) => (
	<div style={{fontFamily: SORA, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: '-0.04em', color, ...style}}>{children}</div>
);
export const Small: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({children, size = 30, color = '#4A4F5A', style}) => (
	<div style={{fontFamily: JAK, fontWeight: 800, fontSize: size, lineHeight: 1.2, color, ...style}}>{children}</div>
);

export const Stamp: React.FC<{t: number; text: string; color?: string; style?: React.CSSProperties}> = ({t, text, color = RED, style}) => {
	const sp = useSpringAt();
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	if (frame < t * fps) return null;
	const k = sp(t, {damping: 9, stiffness: 260});
	return (
		<div style={{position: 'absolute', transform: `scale(${interpolate(k, [0, 1], [2.4, 1])}) rotate(-12deg)`, opacity: Math.min(1, k * 1.5), border: `7px solid ${color}`, color, borderRadius: 16, padding: '8px 22px', fontFamily: SORA, fontWeight: 800, fontSize: 56, letterSpacing: '-0.02em', background: 'rgba(255,255,255,0.92)', whiteSpace: 'nowrap', ...style}}>{text}</div>
	);
};

// Bundle of notes (the hook money)
const CashStack: React.FC<{t0: number; lossAt: number}> = ({t0, lossAt}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const N = 10;
	return (
		<div style={{position: 'relative', height: 300, width: 400, margin: '10px auto 0'}}>
			{Array.from({length: N}).map((_, i) => {
				const appear = interpolate(frame, [(t0 + 0.25 + i * 0.07) * fps, (t0 + 0.25 + i * 0.07) * fps + 5], [0, 1], clamp);
				const gone = i >= N / 2 ? interpolate(frame, [(lossAt + (i - N / 2) * 0.06) * fps, (lossAt + (i - N / 2) * 0.06) * fps + 12], [0, 1], clamp) : 0;
				return (
					<div key={i} style={{position: 'absolute', left: 30 + (i % 2) * 14, bottom: i * 26, width: 330, height: 70, borderRadius: 10, background: gone > 0 ? `rgba(230,57,70,${1 - gone})` : '#7CC59A', border: `5px solid rgba(20,22,27,${1 - gone})`, opacity: appear * (1 - gone), transform: `translate(${gone * (i % 2 ? 220 : -220)}px, ${-gone * 140}px) rotate(${gone * (i % 2 ? 40 : -40)}deg) scale(${appear})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SORA, fontWeight: 800, fontSize: 34, color: '#0F5132'}}>
						₹ 500 ₹
					</div>
				);
			})}
		</div>
	);
};

const Bar: React.FC<{t: number; from?: number; to: number; color: string; label: string; shrinkAt?: number; shrinkTo?: number}> = ({t, from = 0, to, color, label, shrinkAt, shrinkTo}) => {
	const sp = useSpringAt();
	let w = lerp(from, to, sp(t, {damping: 14, stiffness: 120}));
	if (shrinkAt !== undefined && shrinkTo !== undefined) w = lerp(w, shrinkTo, sp(shrinkAt, {damping: 14, stiffness: 120}));
	return (
		<div style={{height: 62, background: '#EEE7DC', border: `5px solid ${INK}`, borderRadius: 16, overflow: 'hidden', position: 'relative'}}>
			<div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${w}%`, background: color, borderRight: w > 1 ? `5px solid ${INK}` : 'none'}} />
			<div style={{position: 'absolute', left: 18, top: 0, bottom: 0, display: 'flex', alignItems: 'center', fontFamily: SORA, fontWeight: 800, fontSize: 32, color: INK}}>{label}</div>
		</div>
	);
};

// Value of 1 unit of currency vs USD, indexed to 1997 = 100. INR from annual average INR/USD (approx.), AED pegged.
const INR_RATE: [number, number][] = [[1997, 36.3], [2000, 44.9], [2003, 46.6], [2005, 44.1], [2008, 43.5], [2010, 45.7], [2012, 53.4], [2014, 61.0], [2016, 67.2], [2018, 68.4], [2020, 74.1], [2022, 78.6], [2024, 83.7], [2026, 94.0]];
const PegChart: React.FC<{t: number}> = ({t}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const W = 520, H = 330;
	const prog = interpolate(frame, [t * fps, (t + 2.6) * fps], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const X = (y: number) => 40 + ((y - 1997) / (2026 - 1997)) * (W - 80);
	const Y = (v: number) => 30 + (1 - (v - 10) / 100) * (H - 80);
	const inr = INR_RATE.map(([y, r]) => [X(y), Y((36.3 / r) * 100)]);
	const aed = [[X(1997), Y(100)], [X(2026), Y(100)]];
	const path = (pts: number[][]) => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ');
	const len = 900;
	const lastInr = inr[inr.length - 1];
	return (
		<svg width={W} height={H} style={{display: 'block'}}>
			<line x1={40} y1={H - 40} x2={W - 30} y2={H - 40} stroke={INK} strokeWidth={4} />
			<text x={40} y={H - 8} fontFamily={JAK} fontWeight={800} fontSize={24} fill="#555">1997</text>
			<text x={W - 100} y={H - 8} fontFamily={JAK} fontWeight={800} fontSize={24} fill="#555">2026</text>
			<path d={path(aed)} stroke={GREEN} strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - prog)} />
			<path d={path(inr)} stroke={RED} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - prog)} />
			<g opacity={interpolate(prog, [0.85, 1], [0, 1], clamp)}>
				<text x={W - 210} y={Y(100) - 20} fontFamily={SORA} fontWeight={800} fontSize={30} fill={GREEN}>AED  100%</text>
				<text x={lastInr[0] - 175} y={lastInr[1] + 44} fontFamily={SORA} fontWeight={800} fontSize={30} fill={RED}>INR ~39%</text>
			</g>
		</svg>
	);
};

export const Chip: React.FC<{t: number; icon: string; text: string; color: string}> = ({t, icon, text, color}) => {
	const sp = useSpringAt();
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	if (frame < t * fps - 1) return <div style={{height: 124, marginBottom: 22}} />;
	const k = sp(t, {damping: 10, stiffness: 220});
	return (
		<div style={{display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(255,255,255,0.97)', borderRadius: 64, padding: '14px 30px 14px 14px', marginBottom: 22, boxShadow: '0 18px 40px rgba(10,14,30,0.35)', transform: `scale(${k}) translateX(${(1 - k) * 80}px)`, transformOrigin: 'left center', height: 124, boxSizing: 'border-box'}}>
			<div style={{width: 96, height: 96, flexShrink: 0, borderRadius: 48, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44}}>{icon}</div>
			<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 40, letterSpacing: '-0.02em', color: INK, lineHeight: 1.05}}>{text}</div>
		</div>
	);
};

// ---------- captions ----------
export const Captions: React.FC<{caps: Cap[]}> = ({caps}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const c = caps.find((x) => t >= x.start && t < x.end);
	if (!c) return null;
	const raw = c.text.split(' ');
	const ws: {w: string; hl: boolean}[] = [];
	for (const w of raw) {
		const hl = c.hl.includes(w);
		const last = ws[ws.length - 1];
		if (hl && last && last.hl) last.w += ' ' + w;
		else ws.push({w, hl});
	}
	const span = Math.max(0.6, Math.min(c.end - c.start, 2.6) * 0.8);
	const popIn = spring({frame: frame - Math.round(c.start * fps), fps, config: {damping: 13, stiffness: 220, mass: 0.5}});
	return (
		<div style={{position: 'absolute', left: 50, right: 50, top: 1310, display: 'flex', justifyContent: 'center', transform: `scale(${0.85 + 0.15 * popIn})`}}>
			<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 14px', maxWidth: 940}}>
				{ws.map(({w, hl}, i) => {
					const wt = c.start + (i / ws.length) * span;
					const on = t >= wt;
					const k = spring({frame: frame - Math.round(wt * fps), fps, config: {damping: 12, stiffness: 260, mass: 0.4}});
					return (
						<span key={i} style={{fontFamily: SORA, fontWeight: 800, fontSize: hl ? 70 : 60, lineHeight: 1.14, letterSpacing: '0em', color: hl ? '#FFD23F' : '#fff', WebkitTextStroke: `9px ${INK}`, paintOrder: 'stroke fill', opacity: on ? 1 : 0.0, transform: `translateY(${(1 - k) * 18}px) scale(${hl ? 0.85 + 0.15 * k : 1})`, display: 'inline-block', filter: 'drop-shadow(0 6px 0 rgba(10,14,30,0.55))'}}>{w}</span>
					);
				})}
			</div>
		</div>
	);
};

export const NameTag: React.FC<{dp: string; name: string; title: string; handle: string}> = ({dp, name, title, handle}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const handleIn = interpolate(frame, [1.2 * fps, 1.6 * fps], [0, 1], clamp);
	return (
			<div style={{position: 'absolute', left: 0, right: 0, top: 1515, display: 'flex', justifyContent: 'center', opacity: handleIn, transform: `translateY(${(1 - handleIn) * 30}px)`}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(255,255,255,0.96)', borderRadius: 80, padding: '10px 34px 10px 10px', boxShadow: '0 16px 36px rgba(10,14,30,0.35)'}}>
					<div style={{width: 84, height: 84, borderRadius: 42, overflow: 'hidden', border: `4px solid ${GOLD}`, flexShrink: 0}}>
						<Img src={staticFile(dp)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
					</div>
					<div>
						<div style={{display: 'flex', alignItems: 'center', gap: 8}}>
							<span style={{fontFamily: SORA, fontWeight: 800, fontSize: 34, color: INK, lineHeight: 1}}>{name}</span>
							<svg width={30} height={30} viewBox="0 0 24 24"><path fill="#1D9BF0" d="M22.5 12.5c0-1.58-.88-2.95-2.18-3.65.15-.44.23-.91.23-1.4 0-2.33-1.89-4.22-4.22-4.22-.49 0-.96.08-1.4.23C14.23 2.17 12.86 1.3 11.28 1.3c-1.58 0-2.95.87-3.65 2.16-.44-.15-.91-.23-1.4-.23C3.9 3.23 2 5.12 2 7.45c0 .49.08.96.23 1.4C.94 9.55.06 10.92.06 12.5s.88 2.95 2.17 3.65c-.15.44-.23.91-.23 1.4 0 2.33 1.89 4.22 4.22 4.22.49 0 .96-.08 1.4-.23.7 1.29 2.07 2.16 3.65 2.16 1.58 0 2.95-.87 3.65-2.16.44.15.91.23 1.4.23 2.33 0 4.22-1.89 4.22-4.22 0-.49-.08-.96-.23-1.4 1.3-.7 2.18-2.07 2.18-3.65z"/><path fill="#fff" d="M10.1 16.6 6.6 13.1l1.5-1.5 2 2 5.8-5.8 1.5 1.5z"/></svg>
						</div>
						<div style={{fontFamily: JAK, fontWeight: 800, fontSize: 22, color: '#6B6F7A', marginTop: 6}}>{title} · {handle}</div>
					</div>
				</div>
			</div>
	);
};

// ---------- main ----------
export const CartoonReel: React.FC<CartoonReelProps> = (p) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const T = p.T;
	const D = p.durationSeconds;

	// background tint per section

	// camera punch
	let zoom = 1;
	for (const pt of p.punches) {
		const d = t - pt;
		if (d >= 0 && d < 0.9) zoom = Math.max(zoom, 1 + 0.05 * Math.sin(Math.min(1, d / 0.12) * Math.PI / 2) * (1 - Math.max(0, (d - 0.12) / 0.78)));
	}
	const shake = p.punches.some((pt) => t - pt >= 0 && t - pt < 0.18) ? Math.sin(frame * 3.3) * 6 : 0;

	const CX = 520; // card x (right column)
	const CW = 500;

	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{transform: `scale(${1 + (zoom - 1) * 0.5})`}}><Backdrop T={T} D={D} /></AbsoluteFill>
			<AbsoluteFill style={{transform: `scale(${zoom}) translateX(${shake}px)`}}>
				{/* background words */}

				{/* character */}
				<div style={{position: 'absolute', left: 20, top: 430, transform: 'scale(0.78)', transformOrigin: 'top left'}}>
					<Character poses={p.poses} head={p.head} heads={p.heads} faces={p.faces} amp={p.amp} punches={p.punches} />
				</div>

				{/* ---- S1 hook ---- */}
				<Card t0={0.25} t1={T.y2010 - 0.05} x={CX} y={360} w={CW} tag="Your savings">
					<Big size={88}>₹1 CRORE</Big>
					<CashStack t0={0.25} lossAt={T.loss} />
					<Stamp t={T.loss} text="−₹50 LAKH" style={{left: 70, top: 200}} />
				</Card>

				{/* ---- S2 2010 vs now ---- */}
				<Card t0={T.y2010} t1={T.crore2 - 0.05} x={CX} y={360} w={CW} tag="₹1,000 in dollars" tagColor={NAVY}>
					<Small>2010</Small>
					<div style={{height: 10}} />
					<Bar t={T.y2010 + 0.4} to={92} color="#7CC59A" label="$22" />
					<div style={{height: 34}} />
					<Small style={{opacity: t >= T.now ? 1 : 0.25}}>TODAY</Small>
					<div style={{height: 10}} />
					<div style={{opacity: t >= T.now ? 1 : 0.25}}>
						<Bar t={T.now + 0.2} to={92} shrinkAt={T.ten} shrinkTo={44} color={t >= T.ten ? '#F28B82' : '#7CC59A'} label={t >= T.ten ? '≈ $10.6' : '$ ?'} />
					</div>
					<Small size={20} style={{marginTop: 22, color: '#777'}}>Approx. annual avg. rates: ₹45.7/$ (2010), ~₹94/$ (2026)</Small>
				</Card>

				{/* ---- S3 crore -> 50 lakh ---- */}
				<Card t0={T.crore2} t1={T.secret - 0.05} x={CX} y={380} w={CW} tag="In dollar terms" tagColor={RED}>
					<Big size={78}>₹1 CRORE</Big>
					<Small size={30} style={{margin: '14px 0'}}>saved in 2010 is now worth…</Small>
					<Big size={96} color={t >= T.half ? RED : '#bbb'} style={{transform: `scale(${t >= T.half ? 1 : 0.9})`}}>₹50 LAKH</Big>
					<div style={{display: 'flex', gap: 14, marginTop: 24}}>
						<div style={{flex: 1, height: 40, background: '#7CC59A', border: `5px solid ${INK}`, borderRadius: 10}} />
						<div style={{flex: 1, height: 40, background: t >= T.half ? 'transparent' : '#7CC59A', border: `5px dashed ${t >= T.half ? RED : INK}`, borderRadius: 10}} />
					</div>
				</Card>

				{/* ---- S4 secret ---- */}
				<Card t0={T.secret} t1={T.peg - 0.05} x={CX + 10} y={430} w={CW - 20} tilt={3} tag="Wait…" tagColor={NAVY}>
					<div style={{fontSize: 120, textAlign: 'center', lineHeight: 1.1}}>🤫</div>
					<Big size={58} style={{textAlign: 'center'}}>Most people<br />don’t know this</Big>
				</Card>

				{/* ---- S5 peg ---- */}
				<Card t0={T.peg} t1={T.world - 0.05} x={CX - 20} y={330} w={CW + 40} tag="Since 1997" tagColor={GREEN}>
					<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
						<Big size={70} color={GREEN}>AED</Big>
						<div style={{fontSize: 66}}>🔒</div>
						<Big size={70} color={NAVY}>USD</Big>
					</div>
					<Small size={30} style={{textAlign: 'center', margin: '8px 0 6px'}}>1 USD = 3.6725 AED, fixed</Small>
					<div style={{display: t >= T.locked ? 'block' : 'none', marginTop: 6}}>
						<Small size={22} style={{color: '#666', marginBottom: 4}}>Value vs US dollar (1997 = 100%)</Small>
						<PegChart t={T.locked} />
					</div>
				</Card>
				<Card t0={T.world} t1={T.dubai - 0.05} x={CX} y={400} w={CW} tilt={2} tag="Around the world" tagColor={NAVY}>
					<div style={{fontSize: 130, textAlign: 'center', lineHeight: 1.1}}>🌍</div>
					<div style={{position: 'relative', height: 90}}>
						<Stamp t={T.world + 1.9} text="RATE UNCHANGED" color={GREEN} style={{left: 0, top: 6, fontSize: 44}} />
					</div>
					<Small size={26} style={{textAlign: 'center', color: '#666'}}>Same rate for 29 years</Small>
				</Card>

				{/* ---- S6 shield ---- */}
				<Card t0={T.dubai} t1={T.perks - 0.05} x={CX} y={360} w={CW} tag="Dubai property" tagColor={NAVY}>
					<div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
						<div style={{textAlign: 'center'}}>
							<div style={{fontSize: 80}}>💰</div>
							<Small size={26}>Your ₹</Small>
						</div>
						<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 60, color: INK, transform: `translateX(${Math.sin(t * 6) * 6}px)`}}>➜</div>
						<div style={{textAlign: 'center', transform: `scale(${t >= T.protect ? 1.08 : 1})`}}>
							<div style={{fontSize: 96}}>🛡️</div>
							<Small size={26} color={GREEN}>AED asset</Small>
						</div>
					</div>
					<div style={{height: 2, background: '#ddd', margin: '20px 0'}} />
					<Big size={44} style={{opacity: t >= T.protect ? 1 : 0.2}}>Not just a deal.</Big>
					<Big size={44} color={GREEN} style={{marginTop: 8, opacity: t >= T.protect ? 1 : 0.2}}>A currency shield.</Big>
					<Small size={24} color={RED} style={{marginTop: 14, opacity: t >= T.depr ? 1 : 0}}>Protects your savings from a falling ₹</Small>
				</Card>

				{/* ---- S7 perks ---- */}
				<div style={{position: 'absolute', left: CX - 50, top: 340, width: CW + 70, opacity: t >= T.perks - 0.05 && t < T.cta ? 1 : 0}}>
					<Chip t={T.b1} icon="🌍" text="Global exposure" color="#8EC5FF" />
					<Chip t={T.b2} icon="📈" text="Up to ~7% rental yield*" color="#7CC59A" />
					<Chip t={T.b3} icon="🧾" text="0% income tax in UAE*" color={GOLD} />
					<Chip t={T.b4} icon="🏅" text="Golden Visa (AED 2M+)" color="#F4A3A8" />
					<Small size={21} style={{color: '#4A4F5A', marginTop: 6, background: 'rgba(255,255,255,0.92)', borderRadius: 16, padding: '10px 16px', opacity: t >= T.b2 ? 1 : 0}}>*Yields vary by area &amp; aren’t guaranteed. Tax may apply in your home country.</Small>
				</div>

				{/* ---- S8 CTA ---- */}
				<Card t0={T.cta} t1={D + 1} x={CX - 30} y={350} w={CW + 40} tilt={-2} tag="Free 1-on-1" tagColor={GREEN}>
					<Small size={30}>Comment</Small>
					<div style={{display: 'inline-block', marginTop: 10, background: RED, color: '#fff', border: `6px solid ${INK}`, borderRadius: 22, padding: '10px 26px', fontFamily: SORA, fontWeight: 800, fontSize: 96, letterSpacing: '-0.03em', boxShadow: `8px 8px 0 ${INK}`, transform: `scale(${1 + Math.max(0, Math.sin((t - T.cta) * 5)) * 0.04})`}}>RUPEE</div>
					<div style={{height: 26}} />
					<Big size={44}>Free consultation on buying in Dubai</Big>
					<div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 22, opacity: t >= T.personal ? 1 : 0.15}}>
						<div style={{fontSize: 44}}>🤝</div>
						<Small size={30} color={INK}>I’ll talk to you personally</Small>
					</div>
				</Card>

				<Captions caps={p.captions} />
			</AbsoluteFill>

			<NameTag dp={p.dp ?? p.head} name={p.name ?? p.handle} title={p.title} handle={p.handle} />

			<Audio src={staticFile(p.voice)} />
			{p.music ? <Audio src={staticFile(p.music.file)} volume={p.music.volume} /> : null}
			{p.sounds.map((s, i) => (
				<Sequence key={i} from={Math.round(s.at * fps)}>
					<Audio src={staticFile(s.file)} volume={s.volume ?? 0.6} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
