import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {INK, RED, GREEN, GOLD, NAVY, SORA, JAK, clamp, useSpringAt, Character, Card, Big, Small, Stamp, Captions, CartoonReelProps} from './CartoonReel';
import {Burst, EmojiPop, Sweep} from './GoldenReel';
import {Cloud} from './Backdrop';

export type SpeedReelProps = CartoonReelProps & {pops: [number, string][]; day?: boolean};

// ---------- background: Dubai at night with a highway ----------
export const Backdrop: React.FC<{t: number; day?: boolean}> = ({t, day}) => {
	const C = day
		? {sky: 'linear-gradient(180deg,#4FA8E8 0%,#8CCBF2 45%,#CDE9F8 75%,#F6E7CC 100%)', spire: '#5C82B0', t1: '#6F93C0', t2: '#87A9D1', win: '#EAF5FF', road: '#6A6F7D'}
		: {sky: 'linear-gradient(180deg,#0B1530 0%,#1B2550 45%,#3A2C5E 72%,#5B3A62 100%)', spire: '#141B38', t1: '#141B38', t2: '#1A2244', win: '#FFD98A', road: '#1E2130'};
	const towers = [[0, 980, 90], [95, 900, 70], [170, 1010, 110], [290, 860, 80], [380, 940, 95], [560, 600, 46], [620, 920, 100], [730, 880, 80], [820, 990, 120], [950, 900, 130]];
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{background: C.sky}} />
			{day ? (
				<>
					<div style={{position: 'absolute', left: 840, top: 470, width: 170, height: 170, borderRadius: 85, background: '#FFE27A', boxShadow: '0 0 90px 40px rgba(255,226,122,0.55)'}} />
					<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
						<Cloud x={((t * 18) % 1400) - 200} y={560} s={1.1} />
						<Cloud x={((t * 12 + 700) % 1400) - 200} y={760} s={0.8} />
					</svg>
				</>
			) : null}
			{!day && Array.from({length: 40}).map((_, i) => (
				<div key={i} style={{position: 'absolute', left: (i * 263) % 1080, top: (i * 137) % 700, width: 4, height: 4, borderRadius: 2, background: '#fff', opacity: 0.25 + 0.35 * Math.abs(Math.sin(t * 1.3 + i))}} />
			))}
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				{/* Burj-style spire */}
				<path d="M 583 1270 L 583 700 L 590 520 L 594 340 L 598 520 L 605 700 L 605 1270 Z" fill={C.spire} />
				{towers.map(([x, top, w], i) => (
					<g key={i}>
						<rect x={x} y={top} width={w} height={1300 - top} fill={i % 2 ? C.t1 : C.t2} />
						{Array.from({length: Math.floor((1260 - top) / 46)}).map((_, r) => (
							<rect key={r} x={x + 12} y={top + 18 + r * 46} width={w - 24} height={8} fill={C.win} opacity={day ? (((i * 7 + r * 3) % 3 === 0) ? 0.45 : 0.18) : (((i * 7 + r * 3) % 5 === 0) ? 0.55 : 0.12)} />
						))}
					</g>
				))}
				<rect x={0} y={1268} width={1080} height={652} fill={C.road} />
				<rect x={0} y={1268} width={1080} height={10} fill="#F2B321" opacity={0.8} />
				{Array.from({length: 9}).map((_, i) => {
					const x = ((i * 160 - t * 520) % 1440 + 1440) % 1440 - 180;
					return <rect key={i} x={x} y={1600} width={90} height={14} rx={7} fill="#fff" opacity={0.5} />;
				})}
			</svg>
			{/* light streaks */}
			{!day && [0, 1, 2].map((i) => {
				const x = ((t * 900 + i * 520) % 1800) - 400;
				return <div key={i} style={{position: 'absolute', top: 1560 + i * 60, left: x, width: 260, height: 6, borderRadius: 3, background: i === 1 ? 'linear-gradient(90deg,rgba(230,57,70,0),#E63946)' : 'linear-gradient(90deg,rgba(255,240,200,0),#FFF2C8)', opacity: 0.7}} />;
			})}
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, rgba(0,0,0,0) 40%, rgba(0,0,0,' + (day ? 0.12 : 0.35) + ') 100%)'}} />
		</AbsoluteFill>
	);
};

// ---------- hook banner ----------
const HookBanner: React.FC<{t1: number}> = ({t1}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const sp = useSpringAt();
	const t = frame / fps;
	if (t > t1 + 0.3) return null;
	const kIn = sp(0, {damping: 9, stiffness: 200});
	const k2 = sp(0.35, {damping: 10, stiffness: 220});
	const out = interpolate(t, [t1 - 0.05, t1 + 0.25], [0, 1], clamp);
	const strike = interpolate(t, [0.7, 1.05], [0, 1], clamp);
	const siren = Math.sin(t * 10) > 0;
	return (
		<div style={{position: 'absolute', left: 0, right: 0, top: 118, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 1 - out, transform: `translateY(${-out * 80}px)`}}>
			<div style={{transform: `scale(${kIn}) rotate(-2deg)`, background: RED, border: `7px solid ${INK}`, borderRadius: 22, padding: '12px 30px', boxShadow: `8px 8px 0 ${INK}`, display: 'flex', alignItems: 'center', gap: 16}}>
				<span style={{fontSize: 64, filter: siren ? 'brightness(1.3)' : 'brightness(0.8)'}}>🚨</span>
				<span style={{fontFamily: SORA, fontWeight: 800, fontSize: 70, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1}}>NEW DUBAI<br /><span style={{color: '#FFD23F'}}>TRAFFIC RULE?</span></span>
			</div>
			<div style={{marginTop: 22, transform: `scale(${k2}) rotate(1.5deg)`, background: '#fff', border: `5px solid ${INK}`, borderRadius: 60, padding: '10px 28px', display: 'flex', alignItems: 'center', gap: 14, boxShadow: `6px 6px 0 ${INK}`}}>
				<span style={{fontFamily: JAK, fontWeight: 800, fontSize: 36, color: '#555', position: 'relative'}}>
					20 km/h speed buffer
					<span style={{position: 'absolute', left: -6, top: '52%', height: 7, width: `${strike * 104}%`, background: RED, borderRadius: 4, transform: 'rotate(-4deg)'}} />
				</span>
				<span style={{fontFamily: SORA, fontWeight: 800, fontSize: 36, color: RED, opacity: strike}}>NOT this one ❌</span>
			</div>
		</div>
	);
};

// ---------- road pieces ----------
const CarTop: React.FC<{x: number; y: number; color?: string; brake?: number}> = ({x, y, color = '#E63946', brake = 0}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-34} y={-56} width={68} height={112} rx={20} fill={color} stroke={INK} strokeWidth={5} />
		<rect x={-24} y={-36} width={48} height={26} rx={7} fill="#BFE6FF" stroke={INK} strokeWidth={3} />
		<rect x={-24} y={18} width={48} height={20} rx={6} fill="#BFE6FF" stroke={INK} strokeWidth={3} />
		<rect x={-30} y={-58} width={14} height={8} rx={3} fill="#FFF6C8" />
		<rect x={16} y={-58} width={14} height={8} rx={3} fill="#FFF6C8" />
		<rect x={-30} y={50} width={14} height={8} rx={3} fill="#FF3B3B" opacity={0.5 + 0.5 * brake} />
		<rect x={16} y={50} width={14} height={8} rx={3} fill="#FF3B3B" opacity={0.5 + 0.5 * brake} />
		{brake > 0.1 ? <ellipse cx={0} cy={66} rx={46} ry={16} fill="#FF3B3B" opacity={0.35 * brake} /> : null}
	</g>
);

const Cam: React.FC<{x: number; y: number; label: string; flash?: number; side?: number}> = ({x, y, label, flash = 0, side = 1}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-6} y={-10} width={12} height={70} fill="#9AA3B5" stroke={INK} strokeWidth={3} />
		<rect x={-34} y={-46} width={68} height={42} rx={8} fill="#F2F4F8" stroke={INK} strokeWidth={4} />
		<circle cx={-10 * side} cy={-25} r={11} fill={INK} />
		<circle cx={-10 * side} cy={-25} r={5} fill="#5DB7EC" />
		{flash > 0 ? <circle cx={-10 * side} cy={-25} r={26 + 40 * flash} fill="#fff" opacity={1 - flash} /> : null}
		<text x={0} y={92} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={30} fill={INK}>{label}</text>
	</g>
);

const Road: React.FC<{h: number; t: number; scroll?: boolean}> = ({h, t, scroll}) => (
	<g>
		<rect x={150} y={0} width={180} height={h} fill="#3B3F4C" />
		<rect x={150} y={0} width={8} height={h} fill="#F2F4F8" />
		<rect x={322} y={0} width={8} height={h} fill="#F2F4F8" />
		{Array.from({length: Math.ceil(h / 70) + 1}).map((_, i) => (
			<rect key={i} x={237} y={((i * 70 + (scroll ? t * 220 : 0)) % (h + 70)) - 70} width={6} height={38} fill="#F2B321" />
		))}
	</g>
);

const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// S3: drivers brake only at the camera
const BrakeTrick: React.FC<{t: number; t0: number; t1: number; knowAt: number}> = ({t, t0, t1, knowAt}) => {
	const s = interpolate(t, [t0, t1], [0, 1], clamp);
	const u = s + 0.075 * Math.sin(2 * Math.PI * s);
	const deriv = 1 + 0.075 * 2 * Math.PI * Math.cos(2 * Math.PI * s);
	const speed = Math.round(interpolate(deriv, [1 - 0.47, 1 + 0.47], [92, 140], clamp));
	const H = 640;
	const y = H - 40 - u * (H - 80);
	const camY = H / 2;
	const near = Math.abs(y - camY) < 110;
	return (
		<div style={{position: 'relative'}}>
			<svg width={440} height={H} style={{display: 'block', margin: '0 auto'}}>
				<Road h={H} t={t} />
				<Cam x={390} y={camY - 20} label="" side={-1} />
				<rect x={150} y={camY - 4} width={180} height={8} fill="#fff" opacity={0.5} strokeDasharray="10 8" />
				<CarTop x={240} y={y} brake={near ? 1 : 0} />
				<g transform={`translate(${70} ${y})`}>
					<rect x={-66} y={-30} width={132} height={60} rx={30} fill={speed > 120 ? RED : GREEN} stroke={INK} strokeWidth={4} />
					<text x={0} y={11} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={30} fill="#fff">{speed}</text>
				</g>
			</svg>
			<Small size={26} style={{textAlign: 'center', marginTop: 6}}>Slow down at the camera… speed up after 😏</Small>
			{t >= knowAt ? <Stamp t={knowAt} text="NO FINE 😎" color={GREEN} style={{left: 90, top: 250, fontSize: 52}} /> : null}
		</div>
	);
};

// S5–S7: point-to-point average speed
const PointToPoint: React.FC<{t: number; T: Record<string, number>}> = ({t, T}) => {
	const sp = useSpringAt();
	const H = 560;
	const yA = H - 70, yB = 80;
	const kB = sp(T.camB, {damping: 12, stiffness: 200});
	const kKm = sp(T.ten, {damping: 12, stiffness: 200});
	const kLim = sp(T.limit, {damping: 10, stiffness: 220});
	// legal run (6 min) then fast run (5 min)
	const legal = t >= T.legal && t < T.fast;
	const fast = t >= T.fast;
	const run0 = legal ? T.legal + 0.6 : T.fast + 0.5;
	const runDur = legal ? 3.0 : 2.0;
	const u = interpolate(t, [run0, run0 + runDur], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
	const clock = (legal ? 360 : 300) * u;
	const showCar = legal || fast;
	const carY = yA - u * (yA - yB);
	const flashA = interpolate(t, [run0, run0 + 0.35], [0, 1], clamp);
	const flashB = interpolate(t, [run0 + runDur, run0 + runDur + 0.35], [0, 1], clamp);
	const done = u >= 1;
	const checks = t >= T.even; // speed at both cameras was fine
	return (
		<div style={{position: 'relative'}}>
			<svg width={440} height={H} style={{display: 'block', margin: '0 auto'}}>
				<Road h={H} t={t} />
				<g opacity={kB}><Cam x={390} y={yB} label="B" side={-1} flash={fast && done ? flashB : legal && done ? flashB : 0} /></g>
				<Cam x={390} y={yA - 40} label="A" side={-1} flash={showCar && u > 0 ? flashA : 0} />
				<line x1={150} y1={yB} x2={330} y2={yB} stroke="#fff" strokeWidth={6} strokeDasharray="14 10" opacity={kB} />
				<line x1={150} y1={yA} x2={330} y2={yA} stroke="#fff" strokeWidth={6} strokeDasharray="14 10" />
				{/* 10 km bracket */}
				<g opacity={kKm}>
					<line x1={110} y1={yB} x2={110} y2={yA} stroke={GOLD} strokeWidth={7} />
					<line x1={92} y1={yB} x2={128} y2={yB} stroke={GOLD} strokeWidth={7} />
					<line x1={92} y1={yA} x2={128} y2={yA} stroke={GOLD} strokeWidth={7} />
					<g transform={`translate(64 ${(yA + yB) / 2}) scale(${kKm})`}>
						<rect x={-60} y={-32} width={120} height={64} rx={14} fill={GOLD} stroke={INK} strokeWidth={4} />
						<text x={0} y={12} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={32} fill={INK}>10 km</text>
					</g>
				</g>
				{/* speed limit sign */}
				<g transform={`translate(392 ${(yA + yB) / 2 + 10}) scale(${kLim})`}>
					<circle r={50} fill="#fff" stroke={RED} strokeWidth={12} />
					<text y={14} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={40} fill={INK}>100</text>
				</g>
				{showCar ? <CarTop x={240} y={carY} color={fast ? RED : GREEN} /> : null}
				{checks ? (
					<g>
						{[yA, yB].map((yy, i) => (
							<g key={i} transform={`translate(240 ${yy + (i ? 60 : -70)}) scale(${sp(T.even + i * 0.35, {damping: 10, stiffness: 240})})`}>
								<rect x={-92} y={-26} width={184} height={52} rx={26} fill={GREEN} stroke={INK} strokeWidth={4} />
								<text y={10} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={26} fill="#fff">✓ 98 km/h</text>
							</g>
						))}
					</g>
				) : null}
			</svg>
			{/* timer + maths */}
			<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 10, opacity: showCar ? 1 : 0.25}}>
				<span style={{fontSize: 46}}>⏱️</span>
				<span style={{fontFamily: SORA, fontWeight: 800, fontSize: 58, color: fast ? RED : GREEN, fontVariantNumeric: 'tabular-nums'}}>{fmtTime(showCar ? clock : 0)}</span>
				<span style={{fontFamily: JAK, fontWeight: 800, fontSize: 26, color: '#555', width: 170, lineHeight: 1.1, whiteSpace: 'pre-line'}}>{legal ? 'At 100 km/h:\nat least 6 min' : fast ? 'Reached B in\n5 minutes' : 'A → B'}</span>
			</div>
			{t >= T.calc && t < T.even ? (
				<div style={{marginTop: 14, background: '#FFF1F1', border: `5px solid ${RED}`, borderRadius: 20, padding: '12px 16px', textAlign: 'center', transform: `scale(${sp(T.calc, {damping: 11, stiffness: 220})})`}}>
					<Small size={30} color={INK}>10 km ÷ 5 min =</Small>
					<Big size={64} color={RED} style={{marginTop: 6, opacity: t >= T.v120 ? 1 : 0.15}}>120 km/h avg</Big>
				</div>
			) : null}
			{t >= T.fine - 0.45 ? <Stamp t={T.fine - 0.45} text="FINE 🚫" style={{left: 120, top: 220, fontSize: 80}} /> : null}
		</div>
	);
};

const Row: React.FC<{t: number; icon: string; text: string; color?: string}> = ({t, icon, text, color = INK}) => {
	const sp = useSpringAt();
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const k = frame >= t * fps ? Math.min(1, sp(t, {damping: 11, stiffness: 220})) : 0;
	return (
		<div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '10px 0', opacity: 0.15 + 0.85 * k, transform: `translateX(${(1 - k) * 30}px)`}}>
			<div style={{fontSize: 46, width: 62, textAlign: 'center'}}>{icon}</div>
			<div style={{flex: 1, fontFamily: SORA, fontWeight: 800, fontSize: 34, color, letterSpacing: '-0.02em', lineHeight: 1.1}}>{text}</div>
		</div>
	);
};

const Note: React.FC<{show: boolean; children: React.ReactNode}> = ({show, children}) => (
	<div style={{position: 'absolute', left: 470, right: 34, top: 1236, textAlign: 'right', opacity: show ? 1 : 0}}>
		<div style={{display: 'inline-block', fontFamily: JAK, fontWeight: 800, fontSize: 21, color: '#4A4F5A', background: 'rgba(255,255,255,0.92)', borderRadius: 14, padding: '8px 14px'}}>{children}</div>
	</div>
);

export const SpeedReel: React.FC<SpeedReelProps> = (p) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const T = p.T;
	const sp = useSpringAt();

	let zoom = 1;
	for (const pt of p.punches) {
		const d = t - pt;
		if (d >= 0 && d < 0.9) zoom = Math.max(zoom, 1 + 0.05 * Math.sin(Math.min(1, d / 0.12) * Math.PI / 2) * (1 - Math.max(0, (d - 0.12) / 0.78)));
	}
	const shake = p.punches.some((pt) => t - pt >= 0 && t - pt < 0.18) ? Math.sin(frame * 3.3) * 6 : 0;
	const CX = 520, CW = 500;

	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{transform: `scale(${1 + (zoom - 1) * 0.5})`}}><Backdrop t={t} day={p.day} /></AbsoluteFill>
			<AbsoluteFill style={{transform: `scale(${zoom}) translateX(${shake}px)`}}>
				<div style={{position: 'absolute', left: 20, top: 430, transform: 'scale(0.78)', transformOrigin: 'top left'}}>
					<Character poses={p.poses} head={p.head} heads={p.heads} faces={p.faces} amp={p.amp} punches={p.punches} />
				</div>

				{/* S0 hook banner */}
				<HookBanner t1={T.explain} />

				{/* S1 the buffer news */}
				<Card t0={0.35} t1={T.but - 0.05} x={CX} y={470} w={CW} tag="In the news" tagColor={NAVY}>
					<div style={{display: 'flex', alignItems: 'center', gap: 22}}>
						<svg width={150} height={150}><circle cx={75} cy={75} r={66} fill="#fff" stroke={RED} strokeWidth={16} /><text x={75} y={92} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={52} fill={INK}>100</text></svg>
						<div>
							<Big size={62} color={RED} style={{textDecoration: t >= T.removing ? 'line-through' : 'none'}}>+20</Big>
							<Small size={28}>km/h buffer</Small>
						</div>
					</div>
					<div style={{height: 2, background: '#ddd', margin: '18px 0 12px'}} />
					<Small size={30} color={INK} style={{opacity: t >= T.march ? 1 : 0.2}}>Ends 1 March 2027</Small>
					<div style={{position: 'relative', height: 10}}>
						{t >= T.removing ? <Stamp t={T.removing} text="REMOVED" style={{left: 150, top: -210, fontSize: 50}} /> : null}
					</div>
				</Card>
				<Note show={t >= 0.35 && t < T.but - 0.05}>Source: RTA & Dubai Police, 17 Dec 2026</Note>

				{/* S2 the twist */}
				<Card t0={T.but} t1={T.explain - 0.05} x={CX} y={480} w={CW} tilt={2} tag="But wait…" tagColor={RED}>
					<div style={{fontSize: 130, textAlign: 'center', lineHeight: 1.1}}>{t >= T.without ? '🙈' : '📸'}</div>
					<Big size={50} style={{textAlign: 'center'}}>Caught speeding</Big>
					<Big size={50} color={RED} style={{textAlign: 'center', marginTop: 8, opacity: t >= T.without ? 1 : 0.15}}>with no camera<br />watching?</Big>
				</Card>

				{/* S3 the trick drivers use */}
				<Card t0={T.explain} t1={T.system - 0.05} x={CX - 10} y={300} w={CW + 20} tag="The trick" tagColor={NAVY} pad={20}>
					<BrakeTrick t={t} t0={T.currently + 0.4} t1={T.know - 0.1} knowAt={T.know} />
				</Card>

				{/* S4 the system */}
				<Card t0={T.system} t1={T.imagine - 0.05} x={CX} y={420} w={CW} tilt={-2} tag="Dubai Police tested" tagColor={GREEN}>
					<div style={{fontSize: 80, textAlign: 'center', lineHeight: 1.1, whiteSpace: 'nowrap'}}>📸 ⟷ 📸</div>
					<Big size={58} style={{textAlign: 'center', marginTop: 12}}>AVERAGE SPEED</Big>
					<Big size={44} color={GREEN} style={{textAlign: 'center', marginTop: 8, opacity: t >= T.enforce ? 1 : 0.15}}>ENFORCEMENT SYSTEM</Big>
				</Card>
				<Note show={t >= T.system && t < T.imagine - 0.05}>Tested, not implemented: Dubai Police, Feb 2026</Note>

				{/* S5–S7 point to point */}
				<Card t0={T.imagine} t1={T.although + 0.9} x={CX - 20} y={270} w={CW + 40} tag="How it works" tagColor={RED} pad={18}>
					<PointToPoint t={t} T={T} />
				</Card>

				{/* S8 not confirmed yet */}
				<Card t0={T.although + 0.95} t1={T.letme - 0.05} x={CX} y={380} w={CW} tag="So far" tagColor={NAVY}>
					<Row t={T.although + 1.1} icon="🧪" text="Tested by Dubai Police" />
					<Row t={T.confirmed} icon="❓" text="Rollout not confirmed" color="#B7791F" />
					<Row t={T.buffer2} icon="🚫" text="Buffer ends: 1 Mar 2027" color={RED} />
					<div style={{height: 2, background: '#ddd', margin: '12px 0 4px'}} />
					<div style={{opacity: t >= T.next ? 1 : 0.12, transform: `scale(${t >= T.next ? sp(T.next, {damping: 9, stiffness: 220}) : 1})`}}>
						<Big size={52} color={INK} style={{textAlign: 'center', marginTop: 10}}>Next big change? 🤔</Big>
					</div>
				</Card>

				{/* S9 comment CTA */}
				{t >= T.letme ? (
					<div style={{position: 'absolute', left: CX - 20, top: 480, width: CW + 40, display: 'flex', justifyContent: 'center', transform: `scale(${sp(T.letme, {damping: 8, stiffness: 200})}) rotate(-3deg)`}}>
						<div style={{background: '#fff', border: `7px solid ${INK}`, borderRadius: 34, padding: '22px 34px', boxShadow: `10px 10px 0 ${INK}`, textAlign: 'center'}}>
							<div style={{fontSize: 90, lineHeight: 1}}>💬</div>
							<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 56, color: INK, letterSpacing: '-0.02em', lineHeight: 1.05, marginTop: 8}}>What do<br />you think?</div>
							<div style={{fontFamily: JAK, fontWeight: 800, fontSize: 30, color: RED, marginTop: 12}}>Tell me in the comments 👇</div>
						</div>
					</div>
				) : null}

				<Burst t0={T.system} x={770} y={560} />
				<Burst t0={T.v120} x={770} y={900} />
				<Burst t0={T.letme} x={770} y={600} n={60} />
				{p.pops.map(([x, e], i) => <EmojiPop key={i} t0={x} emoji={e} x={i % 2 ? 460 : 80} y={620} />)}
				{[T.explain, T.imagine, T.although + 0.95].map((x, i) => <Sweep key={i} t0={x - 0.1} />)}

				<Captions caps={p.captions} />
			</AbsoluteFill>

			<Audio src={staticFile(p.voice)} />
			{p.sounds.map((s, i) => (
				<Sequence key={i} from={Math.round(s.at * fps)}>
					<Audio src={staticFile(s.file)} volume={s.volume ?? 0.6} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
