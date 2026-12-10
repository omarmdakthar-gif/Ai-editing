import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {INK, RED, GREEN, GOLD, NAVY, SORA, JAK, clamp, useSpringAt, Character, Card, Big, Small, Stamp, Captions, NameTag, CartoonReelProps} from './CartoonReel';
import {LicenceBackdrop} from './LicenceBackdrop';

export type LicenceReelProps = CartoonReelProps;

// --- the licence card (generic design, not a copy of the official card) ---
const LicenceCard: React.FC<{dp: string; w?: number; shineAt?: number}> = ({dp, w = 500, shineAt = 0}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const s = w / 500;
	const shine = interpolate(frame, [shineAt * fps, (shineAt + 0.9) * fps], [-0.4, 1.4], clamp);
	return (
		<div style={{width: 500, height: 316, transform: `scale(${s})`, transformOrigin: 'top left', borderRadius: 30, overflow: 'hidden', position: 'relative', background: 'linear-gradient(135deg,#FBEFD5 0%,#EBCB92 55%,#D9AE6A 100%)', border: `6px solid ${INK}`, boxShadow: '0 26px 50px rgba(10,14,30,0.4)'}}>
			<div style={{position: 'absolute', inset: 0, background: 'repeating-radial-gradient(circle at 80% 120%, rgba(255,255,255,0.18) 0 6px, rgba(255,255,255,0) 6px 22px)'}} />
			<div style={{height: 70, background: '#0F6E62', display: 'flex', alignItems: 'center', padding: '0 24px', gap: 12}}>
				<div style={{width: 40, height: 26, borderRadius: 4, overflow: 'hidden', display: 'flex', border: '2px solid #fff'}}>
					<div style={{width: 10, background: '#E63946'}} />
					<div style={{flex: 1, display: 'flex', flexDirection: 'column'}}><div style={{flex: 1, background: '#1F9D74'}} /><div style={{flex: 1, background: '#fff'}} /><div style={{flex: 1, background: '#14161B'}} /></div>
				</div>
				<div style={{fontFamily: JAK, fontWeight: 800, color: '#fff', fontSize: 24, letterSpacing: '0.1em'}}>UAE · DRIVING LICENCE</div>
			</div>
			<div style={{display: 'flex', padding: '22px 24px', gap: 22}}>
				<div style={{width: 128, height: 160, borderRadius: 14, overflow: 'hidden', border: `4px solid ${INK}`, background: '#fff', flexShrink: 0}}>
					<Img src={staticFile(dp)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
				</div>
				<div style={{flex: 1}}>
					<div style={{fontFamily: JAK, fontWeight: 800, fontSize: 18, color: '#7A5A2E'}}>NAME</div>
					<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 32, color: INK, letterSpacing: '-0.02em'}}>OMAR AKTHAR</div>
					<div style={{fontFamily: JAK, fontWeight: 800, fontSize: 18, color: '#7A5A2E', marginTop: 12}}>CLASS</div>
					<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 28, color: INK}}>LIGHT VEHICLE 🚗</div>
					<div style={{display: 'flex', gap: 8, marginTop: 14}}>
						<div style={{width: 58, height: 42, borderRadius: 8, background: 'linear-gradient(135deg,#F8DD8A,#C9A23C)', border: `3px solid ${INK}`}} />
						<div style={{flex: 1, height: 10, marginTop: 16, borderRadius: 5, background: 'rgba(20,22,27,0.25)'}} />
					</div>
				</div>
			</div>
			<div style={{position: 'absolute', top: 0, bottom: 0, width: 120, left: `${shine * 100}%`, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.75), rgba(255,255,255,0))', transform: 'skewX(-20deg)'}} />
		</div>
	);
};

// wallet in the character's right hand: closed -> opens -> card slides up
const walletItem = (t: number, T: Record<string, number>) => (hx: number, hy: number) => {
	if (t < T.walletOut - 0.15 || t > T.hundred + 0.2) return null;
	const open = interpolate(t, [T.walletOpen, T.walletOpen + 0.25], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
	const rise = interpolate(t, [T.card - 0.1, T.card + 0.35], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	const cardGone = interpolate(t, [T.cardFly, T.cardFly + 0.12], [1, 0], clamp);
	const ww = 120 + open * 110;
	return (
		<g transform={`translate(${hx} ${hy - 40})`}>
			{/* card rising out */}
			<g opacity={cardGone * (open > 0.5 ? 1 : 0)} transform={`translate(0 ${-rise * 110})`}>
				<rect x={-62} y={-60} width={124} height={80} rx={10} fill="#EBCB92" stroke={INK} strokeWidth={5} />
				<rect x={-62} y={-60} width={124} height={20} rx={6} fill="#0F6E62" />
				<rect x={-50} y={-32} width={32} height={40} rx={4} fill="#fff" stroke={INK} strokeWidth={3} />
			</g>
			{/* wallet */}
			<rect x={-ww / 2} y={-40} width={ww} height={86} rx={14} fill="#7A4A26" stroke={INK} strokeWidth={6} />
			{open > 0.05 ? <line x1={0} y1={-38} x2={0} y2={44} stroke="#4E2D15" strokeWidth={5} /> : null}
			<rect x={-ww / 2 + 10} y={-30} width={ww - 20} height={66} rx={10} fill="none" stroke="#C9935E" strokeWidth={3} strokeDasharray="8 6" />
			{open > 0.5 ? <rect x={6} y={-24} width={ww / 2 - 20} height={22} rx={4} fill="#9B6A3E" /> : null}
		</g>
	);
};

const Confetti: React.FC<{t0: number; dur?: number}> = ({t0, dur = 2.4}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const d = frame / fps - t0;
	if (d < 0 || d > dur) return null;
	const cols = ['#FFD23F', '#E63946', '#1F9D74', '#5DB7EC', '#FF6B9A', '#fff'];
	return (
		<svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
			{Array.from({length: 70}).map((_, i) => {
				const vx = ((i * 73) % 100 - 50) * 14, vy = -900 - ((i * 37) % 60) * 14;
				const x = 540 + vx * d, y = 760 + vy * d + 1500 * d * d;
				return <rect key={i} x={x} y={y} width={18} height={30} fill={cols[i % cols.length]} transform={`rotate(${d * 500 + i * 40} ${x + 9} ${y + 15})`} opacity={1 - Math.max(0, d - dur + 0.5) / 0.5} />;
			})}
		</svg>
	);
};

const Row: React.FC<{t: number; icon: string; text: string; mark?: string; markColor?: string}> = ({t, icon, text, mark, markColor = RED}) => {
	const sp = useSpringAt();
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const k = frame >= t * fps ? sp(t, {damping: 11, stiffness: 220}) : 0;
	return (
		<div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '12px 0', opacity: 0.2 + 0.8 * Math.min(1, k), transform: `translateX(${(1 - Math.min(1, k)) * 30}px)`}}>
			<div style={{fontSize: 48, width: 64, textAlign: 'center'}}>{icon}</div>
			<div style={{flex: 1, fontFamily: SORA, fontWeight: 800, fontSize: 36, color: INK, letterSpacing: '-0.02em', lineHeight: 1.1}}>{text}</div>
			{mark ? <div style={{fontFamily: SORA, fontWeight: 800, fontSize: 46, color: markColor, transform: `scale(${k})`}}>{mark}</div> : null}
		</div>
	);
};

const Pill: React.FC<{t: number; icon: string; text: string}> = ({t, icon, text}) => {
	const sp = useSpringAt();
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	if (frame < t * fps - 1) return <div style={{height: 100, marginBottom: 16}} />;
	const k = sp(t, {damping: 10, stiffness: 220});
	return (
		<div style={{display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(255,255,255,0.97)', borderRadius: 56, padding: '10px 30px 10px 12px', marginBottom: 16, height: 100, boxSizing: 'border-box', boxShadow: '0 16px 36px rgba(0,0,0,0.35)', transform: `scale(${k}) translateX(${(1 - k) * 80}px)`, transformOrigin: 'left center'}}>
			<div style={{width: 78, height: 78, borderRadius: 39, background: '#EEF3FA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48}}>{icon}</div>
			<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 42, color: INK, letterSpacing: '-0.02em'}}>{text}</div>
		</div>
	);
};

const Footnote: React.FC<{show: boolean; children: React.ReactNode; style?: React.CSSProperties}> = ({show, children, style}) => (
	<div style={{fontFamily: JAK, fontWeight: 800, fontSize: 21, lineHeight: 1.25, color: '#4A4F5A', background: 'rgba(255,255,255,0.94)', borderRadius: 16, padding: '10px 16px', opacity: show ? 1 : 0, ...style}}>{children}</div>
);


// Cartoon Omar driving a red convertible (side view, facing right). Wheels sit at y = 0.
const DriveCar: React.FC<{head: string; amp: number; t: number; rental?: boolean}> = ({head, amp, t, rental}) => {
	const bump = Math.sin(t * 15) * 3 + Math.sin(t * 6.3) * 2;
	const spin = (t * 1100) % 360;
	const headBob = -amp * 8 + Math.sin(t * 9) * 3;
	const tilt = Math.sin(t * 3.1) * 2 + amp * 2 * Math.sin(t * 21);
	const HW = 250, HH = 383;
	const wave = Math.sin(t * 16) * 6;
	return (
		<svg viewBox="-420 -760 860 840" width={860} height={840} style={{overflow: 'visible'}}>
			{/* speed lines */}
			{[0, 1, 2, 3].map((i) => {
				const ph = ((t * 3 + i * 0.27) % 1);
				return <line key={i} x1={-360 - ph * 220} y1={-200 + i * 45} x2={-360 - ph * 220 - 90} y2={-200 + i * 45} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8 * (1 - ph)} />;
			})}
			{/* exhaust puffs */}
			{[0, 1, 2].map((i) => {
				const ph = ((t * 1.6 + i / 3) % 1);
				return <circle key={i} cx={-340 - ph * 160} cy={-40 - ph * 40} r={14 + ph * 26} fill="#E9EDF2" opacity={0.75 * (1 - ph)} />;
			})}
			<ellipse cx={0} cy={22} rx={340} ry={20} fill="rgba(0,0,0,0.2)" />
			<g transform={`translate(0 ${bump})`}>
				{/* antenna + UAE flag */}
				<line x1={-280} y1={-150} x2={-300} y2={-380} stroke={INK} strokeWidth={5} />
				<g transform="translate(-300 -380)">
					<path d={`M 0 0 Q 40 ${-6 + wave} 80 ${wave * 0.5} L 80 ${50 + wave * 0.5} Q 40 ${44 + wave} 0 50 Z`} fill="#fff" stroke={INK} strokeWidth={4} />
					<path d={`M 22 ${0} Q 51 ${-4 + wave * 0.8} 80 ${wave * 0.5} L 80 ${17 + wave * 0.5} Q 51 ${13 + wave * 0.8} 22 17 Z`} fill="#1F9D74" />
					<path d={`M 22 33 Q 51 ${29 + wave * 0.8} 80 ${33 + wave * 0.5} L 80 ${50 + wave * 0.5} Q 51 ${46 + wave * 0.8} 22 50 Z`} fill={INK} />
					<rect x={0} y={0} width={22} height={50} fill="#E63946" />
				</g>
				{/* driver torso */}
				<path d="M -150 -150 L -150 -320 Q -150 -350 -110 -352 L 10 -352 Q 46 -350 46 -320 L 46 -150 Z" fill="#2A2E36" stroke={INK} strokeWidth={7} />
				<path d="M -82 -352 L 12 -352 L -30 -240 Z" fill="#FBFBF8" stroke={INK} strokeWidth={5} />
				<path d="M -86 -350 L -112 -290 L -40 -200 Z" fill="#1E2127" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
				<path d="M 16 -350 L 40 -290 L -24 -200 Z" fill="#1E2127" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
				{/* head */}
				<g transform={`translate(0 ${headBob}) rotate(${tilt} -52 -350)`}>
					<image href={staticFile(head)} x={-52 - HW / 2} y={-352 - HH + 12} width={HW} height={HH}
						style={{filter: 'drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 8px 10px rgba(0,0,0,0.25))'}} />
				</g>
				{/* windshield */}
				<path d="M 110 -150 L 150 -150 L 96 -280 L 74 -280 Z" fill="#BFE6FF" stroke={INK} strokeWidth={6} strokeLinejoin="round" opacity={0.9} />
				{/* steering wheel + arm */}
				<line x1={96} y1={-250} x2={108} y2={-180} stroke={INK} strokeWidth={14} strokeLinecap="round" />
				<polyline points="10,-320 70,-250 100,-232" fill="none" stroke={INK} strokeWidth={60} strokeLinecap="round" strokeLinejoin="round" />
				<polyline points="10,-320 70,-250 92,-236" fill="none" stroke="#2A2E36" strokeWidth={48} strokeLinecap="round" strokeLinejoin="round" />
				<circle cx={104} cy={-230} r={24} fill="#C98A63" stroke={INK} strokeWidth={6} />
				{/* body */}
				<path d="M -330 -30 L -330 -120 Q -326 -150 -290 -154 L 130 -154 Q 200 -150 270 -120 Q 330 -104 336 -70 L 336 -30 Q 330 -10 300 -10 L -300 -10 Q -326 -10 -330 -30 Z" fill="#E63946" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
				<path d="M -320 -118 L 320 -100" stroke="#fff" strokeWidth={8} opacity={0.5} />
				<line x1={-40} y1={-150} x2={-40} y2={-30} stroke={INK} strokeWidth={5} opacity={0.5} />
				<rect x={0} y={-110} width={50} height={10} rx={5} fill={INK} />
				<rect x={318} y={-96} width={20} height={22} rx={6} fill="#FFE27A" stroke={INK} strokeWidth={4} />
				<rect x={-336} y={-116} width={14} height={26} rx={4} fill="#FFB020" stroke={INK} strokeWidth={4} />
				{rental ? <g><rect x={-250} y={-108} width={170} height={48} rx={10} fill="#fff" stroke={INK} strokeWidth={5} /><text x={-165} y={-74} textAnchor="middle" fontFamily={SORA} fontWeight={800} fontSize={30} fill={INK}>RENTAL</text></g> : null}
			</g>
			{[-210, 210].map((wx) => (
				<g key={wx} transform={`translate(${wx} -20) rotate(${spin})`}>
					<circle r={60} fill="#23262D" stroke={INK} strokeWidth={8} />
					<circle r={26} fill="#C9CED6" stroke={INK} strokeWidth={5} />
					<line x1={-26} y1={0} x2={26} y2={0} stroke={INK} strokeWidth={6} />
					<line x1={0} y1={-26} x2={0} y2={26} stroke={INK} strokeWidth={6} />
				</g>
			))}
		</svg>
	);
};

const CitySign: React.FC<{T: Record<string, number>; t: number}> = ({T, t}) => {
	const sp = useSpringAt();
	const cities: [number, string, string][] = [[T.ny, '🇺🇸', 'NEW YORK'], [T.london, '🇬🇧', 'LONDON'], [T.eu, '🇪🇺', 'EUROPE'], [T.asia, '🌏', 'ASIA']];
	let c = -1;
	for (let i = 0; i < cities.length; i++) if (t >= cities[i][0] - 0.1) c = i;
	if (c < 0) return null;
	const k = sp(cities[c][0] - 0.1, {damping: 10, stiffness: 240});
	return (
		<div style={{display: 'inline-flex', alignItems: 'center', gap: 22, background: '#0F6E3A', border: '6px solid #fff', outline: `5px solid ${INK}`, borderRadius: 22, padding: '16px 40px', transform: `rotateX(${(1 - k) * 90}deg)`, boxShadow: '0 18px 40px rgba(0,0,0,0.35)'}}>
			<div style={{fontSize: 72}}>{cities[c][1]}</div>
			<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 70, color: '#fff', letterSpacing: '0.02em'}}>{cities[c][2]}</div>
			<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 60, color: '#fff'}}>→</div>
		</div>
	);
};

export const LicenceReel: React.FC<LicenceReelProps> = (p) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const T = p.T;
	const D = p.durationSeconds;
	const sp = useSpringAt();

	let zoom = 1;
	for (const pt of p.punches) {
		const d = t - pt;
		if (d >= 0 && d < 0.9) zoom = Math.max(zoom, 1 + 0.05 * Math.sin(Math.min(1, d / 0.12) * Math.PI / 2) * (1 - Math.max(0, (d - 0.12) / 0.78)));
	}
	const shake = p.punches.some((pt) => t - pt >= 0 && t - pt < 0.18) ? Math.sin(frame * 3.3) * 6 : 0;
	const CX = 520, CW = 500;
	const H = (p.heads?.happy ?? p.head);
	// driving windows: car rolls in from the left, rolls out to the right
	const drives: [number, number, number, boolean][] = [[T.drive1, T.tourist - 0.1, 440, false], [T.drive2, T.but - 0.05, 400, true]];
	let carEl: React.ReactNode = null;
	let standVis = 1;
	for (const [a, b, x, rental] of drives) {
		if (t < a - 0.05 || t > b + 0.1) continue;
		const inK = interpolate(t, [a, a + 0.7], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.1))});
		const outK = interpolate(t, [b - 0.45, b], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
		standVis = Math.min(interpolate(t, [a - 0.05, a + 0.15], [1, 0], clamp) + interpolate(t, [b - 0.1, b + 0.1], [0, 1], clamp), 1);
		const cx = x + (1 - inK) * -1100 + outK * 1300;
		carEl = (
			<div style={{position: 'absolute', left: cx - 430, top: 1240 - 760, width: 860, height: 840}}>
				<DriveCar head={H} amp={p.amp[Math.min(frame, p.amp.length - 1)] ?? 0} t={t} rental={rental} />
			</div>
		);
	}

	// hook card flies from the wallet (screen ~ 550,800) to the right column
	const fly = sp(T.cardFly, {damping: 13, stiffness: 140});
	const hookOut = interpolate(t, [T.uae - 0.2, T.uae], [0, 1], clamp);
	const count = Math.round(interpolate(t, [T.hundred, T.hundred + 0.7], [0, 100], {...clamp, easing: Easing.out(Easing.cubic)}));

	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{transform: `scale(${1 + (zoom - 1) * 0.5})`}}><LicenceBackdrop T={T} D={D} /></AbsoluteFill>
			<AbsoluteFill style={{transform: `scale(${zoom}) translateX(${shake}px)`}}>
				<div style={{position: 'absolute', left: 20, top: 430, transform: `scale(${0.78 * (0.6 + 0.4 * standVis)})`, transformOrigin: '230px 900px', opacity: standVis}}>
					<Character poses={p.poses} head={p.head} heads={p.heads} faces={p.faces} amp={p.amp} punches={p.punches} rightItem={walletItem(t, T)} />
				</div>

				{/* ---- S1 hook: the card from the wallet ---- */}
				{t >= T.cardFly && hookOut < 1 ? (
					<div style={{position: 'absolute', left: CX - 10, top: 330, opacity: 1 - hookOut, transform: `translate(${(1 - fly) * -10}px, ${(1 - fly) * 420}px) scale(${0.25 + 0.75 * fly}) rotate(${(1 - fly) * -25 - 3}deg)`, transformOrigin: 'left top'}}>
						<LicenceCard dp={p.dp ?? p.head} shineAt={T.cardFly + 0.4} />
					</div>
				) : null}
				{t >= T.hundred && hookOut < 1 ? (
					<div style={{position: 'absolute', left: CX, top: 700, width: CW, opacity: 1 - hookOut}}>
						<div style={{background: 'rgba(255,255,255,0.97)', borderRadius: 32, padding: '22px 28px', boxShadow: '0 22px 50px rgba(10,14,30,0.35)', transform: `scale(${sp(T.hundred, {damping: 11, stiffness: 200})})`}}>
							<div style={{display: 'flex', alignItems: 'baseline', gap: 10}}>
								<Big size={110} color={NAVY}>{count}{count >= 100 ? '+' : ''}</Big>
								<div style={{fontSize: 70}}>🌍</div>
							</div>
							<Big size={48}>countries*</Big>
						</div>
					</div>
				) : null}

				<div style={{position: 'absolute', left: 40, right: 40, top: 1200, opacity: t >= T.hundred + 0.8 && hookOut < 1 ? 1 - hookOut : 0}}>
					<Footnote show>*Some countries also ask for an International Driving Permit (IDP). Check before you travel.</Footnote>
				</div>

				{/* ---- S2 the test: romba kashtam ---- */}
				<Card t0={T.uae} t1={T.aana - 0.05} x={CX} y={360} w={CW} tag="UAE driving test" tagColor={RED}>
					<Row t={T.uae + 0.3} icon="📖" text="Theory test" mark="✓" markColor={GREEN} />
					<Row t={T.uae + 0.8} icon="🅿️" text="Parking test" mark="✗" />
					<Row t={T.uae + 1.3} icon="🛣️" text="Road test" mark="✗" />
					<Row t={T.uae + 1.8} icon="🔁" text="Road test… again" mark="✗" />
					<div style={{position: 'relative', height: 100}}>
						<Stamp t={T.kashtam} text="SO HARD 😩" style={{left: 60, top: 18}} />
					</div>
				</Card>

				{/* ---- S3 passed ---- */}
				<Card t0={T.aana} t1={T.drive1 - 0.05} x={CX} y={380} w={CW} tilt={-2} tag="But once you pass…" tagColor={GREEN}>
					<div style={{textAlign: 'center', fontSize: 110, lineHeight: 1.05}}>🎉</div>
					<div style={{display: 'flex', justifyContent: 'center', marginTop: 8}}>
						<div style={{width: 380, height: 240}}><LicenceCard dp={p.dp ?? p.head} w={380} shineAt={T.aana + 0.3} /></div>
					</div>
					<div style={{position: 'relative', height: 90}}>
						<Stamp t={T.aana + 0.35} text="PASSED ✓" color={GREEN} style={{left: 90, top: 14}} />
					</div>
				</Card>
				<Confetti t0={T.aana + 0.1} />

				{/* ---- S4 road trip ---- */}
				{t >= T.drive1 && t < T.tourist - 0.05 ? (
					<div style={{position: 'absolute', left: 40, right: 40, top: 180, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
						<div style={{background: 'rgba(255,255,255,0.97)', borderRadius: 30, padding: '14px 30px', boxShadow: '0 18px 40px rgba(0,0,0,0.3)', transform: `scale(${sp(T.drive1 + 0.2, {damping: 11, stiffness: 200})})`}}>
							<Big size={50} color={NAVY}>Drive easily in lots of countries*</Big>
						</div>
						<CitySign T={T} t={t} />
						<Footnote show={t >= T.recog - 0.3} style={{maxWidth: 820, textAlign: 'center'}}>*Rules vary — some countries also ask for an International Driving Permit (IDP). Check before you travel.</Footnote>
					</div>
				) : null}

				{/* ---- S5 tourist ---- */}
				<Card t0={T.tourist} t1={T.but - 0.05} x={CX} y={360} w={CW} tag="Going as a tourist?" tagColor={NAVY}>
					<Row t={T.airport} icon="✈️" text="Land at the airport" />
					<Row t={T.rent} icon="🔑" text="Rent a car" />
					<Row t={T.notension} icon="😎" text="Drive. No stress." />
				</Card>

				{/* ---- S6 settle ---- */}
				<Card t0={T.but} t1={T.cta - 0.05} x={CX} y={360} w={CW} tag="Moving there for good?" tagColor={RED}>
					<div style={{textAlign: 'center', fontSize: 110, lineHeight: 1.05}}>🏡</div>
					<Big size={44} style={{textAlign: 'center', marginTop: 10}}>Settling permanently?</Big>
					<div style={{height: 2, background: '#ddd', margin: '20px 0'}} />
					<Big size={46} color={GREEN} style={{textAlign: 'center', opacity: t >= T.apply - 0.6 ? 1 : 0.15, transform: `scale(${t >= T.apply - 0.6 ? 1 : 0.92})`}}>Apply for that country’s licence</Big>
				</Card>

				{/* ---- S7 CTA ---- */}
				<Card t0={T.cta} t1={T.dubai - 0.05} x={CX - 20} y={350} w={CW + 30} tilt={-2} tag="Get the list" tagColor={GREEN}>
					<Small size={30}>Comment</Small>
					<div style={{display: 'inline-block', marginTop: 10, background: RED, color: '#fff', border: `6px solid ${INK}`, borderRadius: 22, padding: '10px 30px', fontFamily: SORA, fontWeight: 800, fontSize: 104, letterSpacing: '-0.02em', boxShadow: `8px 8px 0 ${INK}`, transform: `scale(${1 + Math.max(0, Math.sin((t - T.cta) * 5)) * 0.04})`}}>UAE</div>
					<Big size={40} style={{marginTop: 24}}>I’ll send you the country list 📋</Big>
					<div style={{marginTop: 18}}>
						{[0, 1, 2, 3].map((i) => (
							<div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10, opacity: t >= T.list + i * 0.15 ? 1 : 0}}>
								<div style={{width: 30, height: 30, borderRadius: 8, background: GREEN, color: '#fff', fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800}}>✓</div>
								<div style={{height: 22, flex: 1, maxWidth: 300 - i * 40, borderRadius: 11, background: '#D9DEE6', filter: 'blur(1px)'}} />
							</div>
						))}
					</div>
				</Card>

				{/* ---- S8 Dubai property + follow ---- */}
				<Card t0={T.dubai} t1={D + 1} x={CX - 20} y={360} w={CW + 30} tag="Dubai property?" tagColor={NAVY}>
					<Big size={50}>Investing in Dubai?</Big>
					<div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 18, opacity: t >= T.contact - 0.2 ? 1 : 0.15}}>
						<div style={{fontSize: 52}}>📩</div>
						<Big size={42} color={GREEN}>Contact me</Big>
					</div>
					<div style={{height: 2, background: '#ddd', margin: '22px 0'}} />
					<div style={{display: 'inline-flex', alignItems: 'center', gap: 14, background: t >= T.follow - 0.3 ? '#1D9BF0' : '#C9D3DF', color: '#fff', borderRadius: 22, padding: '14px 30px', fontFamily: SORA, fontWeight: 800, fontSize: 48, transform: `scale(${t >= T.follow - 0.3 ? 1 + Math.max(0, Math.sin((t - T.follow) * 6)) * 0.05 : 0.95})`, boxShadow: `6px 6px 0 ${INK}`, border: `5px solid ${INK}`}}>
						+ Follow
					</div>
					<Small size={28} style={{marginTop: 14}}>for more videos like this</Small>
				</Card>

				{carEl}
				<Captions caps={p.captions} />
			</AbsoluteFill>

			<NameTag dp={p.dp ?? p.head} name={p.name ?? p.handle} title={p.title} handle={p.handle} />

			<Audio src={staticFile(p.voice)} />
			{p.sounds.map((s, i) => (
				<Sequence key={i} from={Math.round(s.at * fps)}>
					<Audio src={staticFile(s.file)} volume={s.volume ?? 0.6} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
