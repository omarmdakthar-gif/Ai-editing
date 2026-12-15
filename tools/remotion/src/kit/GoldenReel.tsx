import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {INK, RED, GREEN, GOLD, NAVY, SKIN, SORA, JAK, clamp, useSpringAt, Character, Card, Big, Small, Stamp, Captions, NameTag, CartoonReelProps} from './CartoonReel';
import {GoldenBackdrop} from './GoldenBackdrop';

export type GoldenReelProps = CartoonReelProps & {cast: {img: string; aspect: number; name: string; role: string}[]; phone: string};

const GOLDGRAD = 'linear-gradient(135deg,#FFF1B8 0%,#F2C14E 40%,#C8902B 75%,#F7DC86 100%)';

// generic gold visa card (not a copy of any official document)
const VisaCard: React.FC<{w?: number; shineAt?: number}> = ({w = 440, shineAt = 0}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const shine = interpolate(frame, [shineAt * fps, (shineAt + 0.9) * fps], [-0.4, 1.4], clamp);
	return (
		<div style={{width: w, height: w * 0.62, borderRadius: w * 0.06, background: GOLDGRAD, border: `${Math.max(3, w / 80)}px solid ${INK}`, position: 'relative', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.35)'}}>
			<div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.12) 0 8px, rgba(255,255,255,0) 8px 24px)'}} />
			<div style={{position: 'absolute', left: w * 0.07, top: w * 0.07, fontFamily: JAK, fontWeight: 800, fontSize: w * 0.05, letterSpacing: '0.14em', color: '#5A3D0A'}}>UNITED ARAB EMIRATES</div>
			<div style={{position: 'absolute', left: w * 0.07, top: w * 0.17, fontFamily: SORA, fontWeight: 800, fontSize: w * 0.12, letterSpacing: '-0.02em', color: INK, lineHeight: 1}}>GOLDEN VISA</div>
			<div style={{position: 'absolute', left: w * 0.07, top: w * 0.33, fontFamily: JAK, fontWeight: 800, fontSize: w * 0.055, color: '#5A3D0A'}}>10-YEAR RESIDENCY</div>
			<div style={{position: 'absolute', right: w * 0.07, bottom: w * 0.07, width: w * 0.16, height: w * 0.16, borderRadius: '50%', background: '#fff8', border: `3px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: w * 0.09}}>⭐</div>
			<div style={{position: 'absolute', left: w * 0.07, bottom: w * 0.09, width: w * 0.13, height: w * 0.09, borderRadius: 6, background: 'linear-gradient(135deg,#FCE9A6,#B8862B)', border: `2px solid ${INK}`}} />
			<div style={{position: 'absolute', top: 0, bottom: 0, width: w * 0.25, left: `${shine * 100}%`, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.8), rgba(255,255,255,0))', transform: 'skewX(-20deg)'}} />
		</div>
	);
};

// film character figure for the hook (cartoon body + supplied face cut-out)
const Figure: React.FC<{img: string; aspect: number; role: string; t: number}> = ({img, aspect, role, t}) => {
	const hw = 250, hh = hw / aspect;
	const coat = '#FBFBF8';
	const bob = Math.sin(t * 3 + role.length) * 4;
	return (
		<svg viewBox="0 0 360 760" width={360} height={760} style={{overflow: 'visible'}}>
			<ellipse cx={180} cy={742} rx={120} ry={16} fill="rgba(0,0,0,0.3)" />
			<rect x={118} y={560} width={52} height={175} rx={20} fill="#23262D" stroke={INK} strokeWidth={6} />
			<rect x={190} y={560} width={52} height={175} rx={20} fill="#23262D" stroke={INK} strokeWidth={6} />
			<g transform={`translate(0 ${bob * 0.3})`}>
				<path d="M 70 340 Q 70 300 110 296 L 250 296 Q 290 300 290 340 L 282 610 Q 180 630 78 610 Z" fill={coat} stroke={INK} strokeWidth={7} />
				<path d="M 140 296 L 220 296 L 180 420 Z" fill={role === 'student' ? '#3A5BA0' : '#2A2E36'} stroke={INK} strokeWidth={5} />
				<path d="M 136 298 L 112 360 L 176 470 Z M 224 298 L 248 360 L 184 470 Z" fill={coat} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
				<rect x={210} y={470} width={50} height={40} rx={6} fill="none" stroke={INK} strokeWidth={4} />
				{role === 'doctor' ? <g>
					<path d="M 128 300 Q 150 330 210 300 Q 262 288 270 330 Q 278 380 250 420" fill="none" stroke="#2E86DE" strokeWidth={10} strokeLinecap="round" />
					<path d="M 128 300 Q 110 360 140 400" fill="none" stroke="#2E86DE" strokeWidth={10} strokeLinecap="round" />
					<circle cx={250} cy={428} r={16} fill="#C9CED6" stroke={INK} strokeWidth={5} />
					<rect x={96} y={420} width={30} height={30} fill="#fff" stroke={INK} strokeWidth={3} /><path d="M 111 424 L 111 446 M 100 435 L 122 435" stroke={RED} strokeWidth={6} />
				</g> : null}
				{role === 'student' ? <g>
					<path d="M 140 300 Q 120 400 160 440 Q 180 460 180 430 M 220 300 Q 240 400 200 440 Q 180 460 180 430" fill="none" stroke="#2E86DE" strokeWidth={10} strokeLinecap="round" />
					<circle cx={180} cy={442} r={16} fill="#C9CED6" stroke={INK} strokeWidth={5} />
					<rect x={92} y={386} width={44} height={20} rx={4} fill={GOLD} stroke={INK} strokeWidth={3} />
					<text x={114} y={402} textAnchor="middle" fontFamily={SORA} fontWeight={800} fontSize={13} fill={INK}>MBBS</text>
				</g> : null}
				{/* arms */}
				<path d="M 76 330 Q 30 440 60 560" fill="none" stroke={INK} strokeWidth={58} strokeLinecap="round" />
				<path d="M 76 330 Q 30 440 60 560" fill="none" stroke={coat} strokeWidth={46} strokeLinecap="round" />
				<circle cx={60} cy={566} r={26} fill={SKIN} stroke={INK} strokeWidth={6} />
				<path d="M 284 330 Q 340 400 300 480" fill="none" stroke={INK} strokeWidth={58} strokeLinecap="round" />
				<path d="M 284 330 Q 340 400 300 480" fill="none" stroke={coat} strokeWidth={46} strokeLinecap="round" />
				{/* props */}
				{role === 'scientist' ? <g transform="translate(300 450)">
					<path d="M -14 -60 L 14 -60 L 14 -20 L 44 40 Q 48 56 30 56 L -30 56 Q -48 56 -44 40 L -14 -20 Z" fill="#DFF6FF" stroke={INK} strokeWidth={5} />
					<path d="M -36 22 L 36 22 L 44 40 Q 48 56 30 56 L -30 56 Q -48 56 -44 40 Z" fill="#5BE37A" />
					{[0, 1, 2].map((i) => <circle key={i} cx={-10 + i * 12} cy={10 - (((t * 40 + i * 20) % 60))} r={5} fill="#5BE37A" />)}
				</g> : null}
				<circle cx={300} cy={484} r={26} fill={SKIN} stroke={INK} strokeWidth={6} />
				{/* head */}
				<g transform={`translate(0 ${bob}) rotate(${Math.sin(t * 2.4 + role.length) * 3} 180 300)`}>
					<image href={staticFile(img)} x={180 - hw / 2} y={318 - hh} width={hw} height={hh}
						style={{filter: 'drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 8px 10px rgba(0,0,0,0.35))'}} />
					{role === 'student' ? <g transform={`translate(180 ${318 - hh + 18}) rotate(-8)`}>
						<path d="M -120 0 L 0 -46 L 120 0 L 0 46 Z" fill="#1B1E25" stroke={INK} strokeWidth={5} />
						<rect x={-56} y={8} width={112} height={36} fill="#1B1E25" />
						<path d="M 100 4 L 104 70" stroke={GOLD} strokeWidth={6} /><circle cx={104} cy={76} r={10} fill={GOLD} />
					</g> : null}
				</g>
			</g>
		</svg>
	);
};

// props held in the cartoon's right hand, per category
const PROPS: Record<string, (t: number) => React.ReactNode> = {
	steth: () => <g transform="scale(1.6) translate(0 -20)"><path d="M -30 -110 Q -50 -40 0 -20 Q 50 -40 30 -110" fill="none" stroke="#2E86DE" strokeWidth={10} /><circle cx={-30} cy={-114} r={7} fill={INK} /><circle cx={30} cy={-114} r={7} fill={INK} /><line x1={0} y1={-20} x2={0} y2={10} stroke="#2E86DE" strokeWidth={10} /><circle cx={0} cy={22} r={22} fill="#C9CED6" stroke={INK} strokeWidth={6} /></g>,
	scroll: () => <g transform="rotate(-20)"><rect x={-70} y={-30} width={140} height={60} rx={10} fill="#FFF6DA" stroke={INK} strokeWidth={6} /><circle cx={-70} cy={0} r={30} fill="#F5E6BF" stroke={INK} strokeWidth={6} /><circle cx={70} cy={0} r={30} fill="#F5E6BF" stroke={INK} strokeWidth={6} /><rect x={-10} y={-32} width={20} height={64} fill={RED} /></g>,
	beaker: (t) => <g transform="translate(0 -40)"><path d="M -16 -60 L 16 -60 L 16 -20 L 50 44 Q 54 62 34 62 L -34 62 Q -54 62 -50 44 L -16 -20 Z" fill="#DFF6FF" stroke={INK} strokeWidth={6} /><path d="M -40 24 L 40 24 L 50 44 Q 54 62 34 62 L -34 62 Q -54 62 -50 44 Z" fill="#5BE37A" />{[0, 1, 2].map((i) => <circle key={i} cx={-10 + i * 12} cy={14 - ((t * 50 + i * 22) % 70)} r={6} fill="#5BE37A" />)}</g>,
	controller: () => <g transform="translate(0 -30)"><path d="M -80 -30 Q -90 -40 -60 -40 L 60 -40 Q 90 -40 80 -30 L 92 30 Q 96 56 70 50 L 40 20 L -40 20 L -70 50 Q -96 56 -92 30 Z" fill="#2E2F3A" stroke={INK} strokeWidth={6} /><rect x={-62} y={-14} width={34} height={10} fill="#fff" /><rect x={-50} y={-26} width={10} height={34} fill="#fff" />{[[44, -20, RED], [62, -4, GREEN], [44, 10, GOLD], [26, -4, '#5DB7EC']].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={8} fill={c as string} />)}</g>,
	clapper: (t) => <g transform="translate(0 -40)"><rect x={-70} y={-20} width={140} height={90} rx={6} fill="#1B1E25" stroke={INK} strokeWidth={6} /><text x={0} y={42} textAnchor="middle" fontFamily={SORA} fontWeight={800} fontSize={26} fill="#fff">TAKE 1</text><g transform={`rotate(${-18 * Math.abs(Math.sin(t * 5))} -70 -20)`}><rect x={-70} y={-50} width={140} height={30} fill="#fff" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-60 + i * 36} -50 L ${-44 + i * 36} -20 L ${-30 + i * 36} -20 L ${-46 + i * 36} -50 Z`} fill={INK} />)}</g></g>,
	phone: (t) => <g transform="translate(0 -50)"><rect x={-44} y={-80} width={88} height={160} rx={16} fill="#1B1E25" stroke={INK} strokeWidth={6} /><rect x={-34} y={-66} width={68} height={128} rx={8} fill="#FF6B9A" /><circle cx={0} cy={0} r={18} fill="#fff" opacity={0.6 + 0.4 * Math.sin(t * 8)} /><circle cx={0} cy={0} r={10} fill={RED} /></g>,
	trophy: () => <g transform="translate(0 -50)"><path d="M -50 -60 L 50 -60 Q 50 20 0 30 Q -50 20 -50 -60 Z" fill={GOLD} stroke={INK} strokeWidth={6} /><path d="M -50 -46 Q -86 -40 -70 -6 Q -60 10 -40 4 M 50 -46 Q 86 -40 70 -6 Q 60 10 40 4" fill="none" stroke={INK} strokeWidth={8} /><rect x={-10} y={30} width={20} height={30} fill={GOLD} stroke={INK} strokeWidth={5} /><rect x={-40} y={58} width={80} height={22} rx={4} fill="#8B5A2B" stroke={INK} strokeWidth={5} /></g>,
};

const Row: React.FC<{t: number; icon: string; text: string; color?: string}> = ({t, icon, text, color = INK}) => {
	const sp = useSpringAt();
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const k = frame >= t * fps ? Math.min(1, sp(t, {damping: 11, stiffness: 220})) : 0;
	return (
		<div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '10px 0', opacity: 0.18 + 0.82 * k, transform: `translateX(${(1 - k) * 30}px)`}}>
			<div style={{fontSize: 46, width: 62, textAlign: 'center'}}>{icon}</div>
			<div style={{flex: 1, fontFamily: SORA, fontWeight: 800, fontSize: 34, color, letterSpacing: '-0.02em', lineHeight: 1.1}}>{text}</div>
		</div>
	);
};

const Tracker: React.FC<{times: number[]; t: number}> = ({times, t}) => {
	const sp = useSpringAt();
	const icons = ['🩺', '🎓', '🔬', '🎮', '🎬', '📱', '🏅'];
	return (
		<div style={{background: 'rgba(255,255,255,0.97)', borderRadius: 26, padding: '14px 16px', boxShadow: '0 18px 40px rgba(0,0,0,0.35)'}}>
			<div style={{fontFamily: JAK, fontWeight: 800, fontSize: 22, letterSpacing: '0.12em', color: '#6B6F7A', marginBottom: 10}}>7 CATEGORIES · {times.filter((x) => t >= x).length}/7</div>
			<div style={{display: 'flex', gap: 8}}>
				{icons.map((ic, i) => {
					const on = t >= times[i];
					const k = on ? sp(times[i], {damping: 9, stiffness: 240}) : 0;
					return <div key={i} style={{flex: 1, height: 70, borderRadius: 14, background: on ? GOLDGRAD : '#E9ECF1', border: `4px solid ${on ? INK : '#D3D8E0'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, opacity: on ? 1 : 0.45, transform: `scale(${on ? 0.8 + 0.2 * k : 1})`, filter: on ? 'none' : 'grayscale(1)'}}>{ic}</div>;
				})}
			</div>
		</div>
	);
};


export const Burst: React.FC<{t0: number; x: number; y: number; n?: number; dur?: number}> = ({t0, x, y, n = 40, dur = 1.6}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const d = frame / fps - t0;
	if (d < 0 || d > dur) return null;
	const cols = ['#FFD23F', '#F2C14E', '#E63946', '#1F9D74', '#5DB7EC', '#fff'];
	return (
		<svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
			{Array.from({length: n}).map((_, i) => {
				const a = (i / n) * Math.PI * 2 + i;
				const v = 500 + ((i * 53) % 400);
				const px = x + Math.cos(a) * v * d, py = y + Math.sin(a) * v * d + 900 * d * d;
				return <rect key={i} x={px} y={py} width={14} height={24} fill={cols[i % cols.length]} transform={`rotate(${d * 600 + i * 30} ${px + 7} ${py + 12})`} opacity={1 - Math.max(0, d - dur + 0.5) / 0.5} />;
			})}
		</svg>
	);
};

export const EmojiPop: React.FC<{t0: number; emoji: string; x: number; y: number}> = ({t0, emoji, x, y}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const d = frame / fps - t0;
	if (d < 0 || d > 1.4) return null;
	const k = Math.min(1, d / 0.18);
	return <div style={{position: 'absolute', left: x - 50, top: y - 50 - d * 120, fontSize: 100 * (0.4 + 0.6 * k) * (d < 0.18 ? 1.2 - 0.2 * k : 1), opacity: 1 - Math.max(0, d - 0.9) / 0.5, transform: `rotate(${Math.sin(d * 10) * 12}deg)`, filter: 'drop-shadow(0 6px 6px rgba(0,0,0,0.35))'}}>{emoji}</div>;
};

export const Rays: React.FC<{t0: number; x: number; y: number}> = ({t0, x, y}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const d = frame / fps - t0;
	if (d < 0 || d > 0.7) return null;
	const r0 = 120 + d * 500, r1 = r0 + 90 * (1 - d / 0.7);
	return (
		<svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
			{Array.from({length: 12}).map((_, i) => {
				const a = (i / 12) * Math.PI * 2;
				return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke="#FFD23F" strokeWidth={12} strokeLinecap="round" opacity={1 - d / 0.7} />;
			})}
		</svg>
	);
};

export const Sweep: React.FC<{t0: number}> = ({t0}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const d = frame / fps - t0;
	if (d < 0 || d > 0.5) return null;
	return <div style={{position: 'absolute', top: -400, bottom: -400, width: 260, left: -300 + (d / 0.5) * 1700, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,244,200,0.55), rgba(255,255,255,0))', transform: 'rotate(18deg)', pointerEvents: 'none'}} />;
};

export const GoldenReel: React.FC<GoldenReelProps> = (p) => {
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

	// cartoon Omar enters after the hook
	const backIn = T.castBack, backOut = T.but3;
	const backVis = interpolate(t, [backIn - 0.1, backIn + 0.2, backOut - 0.25, backOut], [0, 1, 1, 0], clamp);
	const standVis = Math.min(interpolate(t, [T.aama - 0.15, T.aama + 0.25], [0, 1], clamp), 1 - backVis);
	const standPop = sp(T.aama - 0.15, {damping: 10, stiffness: 180});

	// prop in hand during the categories
	const propAt: [number, string][] = [[T.c1 + 0.6, 'steth'], [T.c2 + 0.6, 'scroll'], [T.c3 + 0.6, 'beaker'], [T.gamers, 'controller'], [T.film, 'clapper'], [T.creators, 'phone'], [T.athletes, 'trophy'], [T.routes - 0.2, '']];
	let prop = '', propT = 0;
	for (const [a, k] of propAt) if (t >= a) { prop = k; propT = a; }
	const propK = sp(propT, {damping: 9, stiffness: 260});
	const rightItem = prop ? (hx: number, hy: number) => <g transform={`translate(${hx} ${hy - 30}) scale(${propK})`}>{PROPS[prop](t)}</g> : undefined;

	// hook cast
	const inBack = t >= backIn - 0.1 && t < backOut + 0.1;
	const castT = inBack ? [backIn + 0.4, backIn + 0.2, backIn] : [0, T.maaran, T.vasool];
	const visaT = inBack ? [1e9, 1e9, 1e9] : [T.v1, T.v2, T.v3];
	const badgeT = [T.innovation, T.skill, T.talent];
	const badge = ['💡 Innovation', '🛠️ Skill', '🌟 Talent'];
	const castOut = inBack ? interpolate(t, [backOut - 0.3, backOut + 0.1], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)}) : interpolate(t, [T.aama - 0.2, T.aama + 0.3], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
	const showCast = inBack || castOut < 1;
	const catTimes = [T.c1, T.c2, T.c3, T.gamers, T.film, T.creators, T.athletes];

	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{transform: `scale(${1 + (zoom - 1) * 0.5})`}}><GoldenBackdrop T={T} D={D} /></AbsoluteFill>
			<AbsoluteFill style={{transform: `scale(${zoom}) translateX(${shake}px)`}}>
				{/* ---- HOOK: the three "golden visa holders" ---- */}
				{showCast && castOut < 1 ? (
					<>
						<div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', opacity: inBack ? 0 : 1 - castOut}}>
							<div style={{display: 'inline-block', background: GOLDGRAD, border: `6px solid ${INK}`, borderRadius: 24, padding: '12px 34px', fontFamily: SORA, fontWeight: 800, fontSize: 58, color: INK, boxShadow: `8px 8px 0 ${INK}`, transform: `scale(${sp(0.1, {damping: 10, stiffness: 200})}) rotate(-2deg)`}}>🎬 GOLDEN VISA CLUB</div>
						</div>
						{p.cast.map((c, i) => {
							const k = sp(castT[i], {damping: 11, stiffness: 170});
							if (t < castT[i] - 0.05) return null;
							const x = [10, 360, 710][i];
							const active = inBack ? t >= badgeT[i] : i === (t >= T.vasool ? 2 : t >= T.maaran ? 1 : 0);
							return (
								<div key={i} style={{position: 'absolute', left: x, top: 470, width: 360, opacity: (1 - castOut), transform: `translateY(${(1 - k) * 600 - castOut * 900}px) scale(${active ? 1.04 : 0.94})`, transformOrigin: 'bottom center', filter: active || (!inBack && t >= T.aama - 1) ? 'none' : 'brightness(0.8)'}}>
									<Figure img={c.img} aspect={c.aspect} role={c.role} t={t} />
									<div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
										<div style={{background: '#fff', borderRadius: 30, padding: '8px 18px', fontFamily: SORA, fontWeight: 800, fontSize: 30, color: INK, border: `4px solid ${INK}`, whiteSpace: 'nowrap'}}>{c.name}</div>
									</div>
									{inBack && t >= badgeT[i] ? (
										<div style={{position: 'absolute', left: 0, right: 0, top: -30, display: 'flex', justifyContent: 'center', transform: `scale(${sp(badgeT[i], {damping: 8, stiffness: 260})})`}}>
											<div style={{background: GOLDGRAD, border: `5px solid ${INK}`, borderRadius: 26, padding: '8px 20px', fontFamily: SORA, fontWeight: 800, fontSize: 36, color: INK, boxShadow: `5px 5px 0 ${INK}`, whiteSpace: 'nowrap'}}>{badge[i]}</div>
										</div>
									) : null}
									{t >= visaT[i] ? (
										<div style={{position: 'absolute', left: 80, top: 400, transform: `scale(${sp(visaT[i], {damping: 8, stiffness: 260})}) rotate(-8deg)`}}>
											<VisaCard w={200} shineAt={visaT[i] + 0.2} />
										</div>
									) : null}
								</div>
							);
						})}
					</>
				) : null}

				{inBack && t >= T.toppro - 0.1 ? (
					<div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center', opacity: 1 - castOut}}>
						<div style={{background: '#fff', border: `6px solid ${INK}`, borderRadius: 26, padding: '14px 30px', boxShadow: `8px 8px 0 ${INK}`, fontFamily: SORA, fontWeight: 800, fontSize: 48, color: INK, transform: `scale(${sp(T.toppro - 0.1, {damping: 9, stiffness: 220})}) rotate(-2deg)`, whiteSpace: 'nowrap'}}>🌍 World’s top talent → <span style={{color: GREEN}}>Dubai ✈️</span></div>
					</div>
				) : null}

				{/* ---- cartoon Omar ---- */}
				{standVis > 0 ? (
					<div style={{position: 'absolute', left: 20, top: 430, transform: `scale(${0.78 * (0.5 + 0.5 * standPop)})`, transformOrigin: '230px 900px', opacity: standVis}}>
						<Character poses={p.poses} head={p.head} heads={p.heads} faces={p.faces} amp={p.amp} punches={p.punches} rightItem={rightItem} />
					</div>
				) : null}

				{/* ---- MYTH ---- */}
				<Card t0={T.aama + 0.1} t1={T.but1 - 0.05} x={CX} y={360} w={CW} tag="What everyone thinks" tagColor={NAVY}>
					<div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
						<div style={{textAlign: 'center', opacity: t >= T.kodi ? 1 : 0.2}}>
							<div style={{fontSize: 80}}>💰</div>
							<Big size={44}>₹5 CRORE</Big>
						</div>
						<Big size={56}>+</Big>
						<div style={{textAlign: 'center', opacity: t >= T.property1 ? 1 : 0.2}}>
							<div style={{fontSize: 80}}>🏠</div>
							<Big size={40}>Property</Big>
						</div>
					</div>
					<div style={{textAlign: 'center', fontFamily: SORA, fontWeight: 800, fontSize: 56, margin: '6px 0'}}>↓</div>
					<div style={{display: 'flex', justifyContent: 'center', opacity: t >= T.golden1 ? 1 : 0.2}}><VisaCard w={340} shineAt={T.golden1} /></div>
				</Card>
				<Card t0={T.but1} t1={T.c1 - 0.05} x={CX} y={360} w={CW} tilt={-2} tag="The truth" tagColor={GREEN}>
					<div style={{display: 'flex', alignItems: 'center', gap: 18}}>
						<div style={{width: 150, height: 150, borderRadius: 30, background: GOLDGRAD, border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SORA, fontWeight: 800, fontSize: 120, color: INK, transform: `scale(${t >= T.seven ? sp(T.seven, {damping: 8, stiffness: 240}) : 0.6})`}}>7</div>
						<Big size={52}>categories</Big>
					</div>
					<div style={{position: 'relative', height: 150, marginTop: 14}}>
						{t >= T.rupee ? <Stamp t={T.rupee} text="₹0 INVESTMENT" color={GREEN} style={{left: 10, top: 34, fontSize: 46}} /> : null}
					</div>
				</Card>

				{/* ---- CATEGORIES ---- */}
				<Card t0={T.c1} t1={T.c2 - 0.05} x={CX} y={330} w={CW} tag="Category 1" tagColor={GOLD}>
					<div style={{fontSize: 100, lineHeight: 1.05}}>🩺</div>
					<Big size={50}>Doctors</Big>
					<Small size={30} style={{marginTop: 6}}>Skilled doctors, surgeons &amp; medical specialists</Small>
					<div style={{height: 2, background: '#ddd', margin: '18px 0 6px'}} />
					<Row t={T.c1q} icon="✅" text="Meet UAE qualifications" color={GREEN} />
				</Card>
				<Card t0={T.c2} t1={T.c3 - 0.05} x={CX} y={330} w={CW} tag="Category 2" tagColor={GOLD}>
					<div style={{fontSize: 100, lineHeight: 1.05}}>🎓</div>
					<Big size={50}>Outstanding students</Big>
					<div style={{height: 2, background: '#ddd', margin: '18px 0 6px'}} />
					<Row t={T.c2q} icon="🏆" text="University topper" />
					<Row t={T.c2r} icon="✅" text="Continue your career in the UAE" color={GREEN} />
				</Card>
				<Card t0={T.c3} t1={T.many - 0.05} x={CX} y={330} w={CW} tag="Category 3" tagColor={GOLD}>
					<div style={{fontSize: 100, lineHeight: 1.05}}>🔬</div>
					<Big size={50}>Scientists &amp; researchers</Big>
					<div style={{height: 2, background: '#ddd', margin: '18px 0 6px'}} />
					<Row t={T.c3q} icon="✅" text="Work recognised by UAE govt or scientific councils" color={GREEN} />
				</Card>
				<Card t0={T.many} t1={T.routes - 0.05} x={CX} y={330} w={CW} tag="And more…" tagColor={GOLD}>
					<Row t={T.gamers} icon="🎮" text="Gamers" />
					<Row t={T.film} icon="🎬" text="Film makers" />
					<Row t={T.creators} icon="📱" text="Content creators" />
					<Row t={T.athletes} icon="🏅" text="Athletes" />
					<div style={{height: 2, background: '#ddd', margin: '12px 0 4px'}} />
					<Row t={T.extra} icon="⭐" text="Extraordinary in your field" color={GREEN} />
				</Card>
				{t >= T.c1 - 0.05 && t < T.routes - 0.05 ? (
					<div style={{position: 'absolute', left: 60, right: 60, top: 150, transform: `translateY(${(1 - sp(T.c1, {damping: 12, stiffness: 160})) * -300}px)`}}>
						<Tracker times={catTimes} t={t} />
					</div>
				) : null}

				{/* ---- ROUTES ---- */}
				<Card t0={T.routes} t1={T.castBack - 0.05} x={CX} y={360} w={CW} tag="Ways to a Golden Visa" tagColor={NAVY}>
					<Row t={T.routes + 0.2} icon="🏠" text="Buying property" />
					<div style={{position: 'relative', height: 130}}>
						<Stamp t={T.routes + 1.6} text="JUST ONE WAY" color={NAVY} style={{left: 30, top: 30, fontSize: 52}} />
					</div>
				</Card>

				{/* ---- PROPERTY ROUTE ---- */}
				<Card t0={T.but3} t1={T.share - 0.05} x={CX} y={340} w={CW} tag="The property route" tagColor={GREEN}>
					<Row t={T.kodi2} icon="🏙️" text="₹5 crore property in Dubai" />
					<Row t={T.downpay} icon="✅" text="Down payment complete" color={GREEN} />
					<div style={{display: 'flex', justifyContent: 'center', marginTop: 12, opacity: t >= T.golden9 ? 1 : 0.15, transform: `scale(${t >= T.golden9 ? sp(T.golden9, {damping: 9, stiffness: 220}) : 0.9})`}}><VisaCard w={380} shineAt={T.golden9 + 0.2} /></div>
				</Card>
				<div style={{position: 'absolute', left: 40, right: 40, top: 1200, opacity: t >= T.kodi2 && t < T.share - 0.05 ? 1 : 0}}>
					<div style={{fontFamily: JAK, fontWeight: 800, fontSize: 21, lineHeight: 1.25, color: '#4A4F5A', background: 'rgba(255,255,255,0.94)', borderRadius: 16, padding: '10px 16px'}}>*≈ AED 2M property value. Eligibility criteria &amp; processing times apply.</div>
				</div>

				{/* ---- SHARE ---- */}
				<Card t0={T.share} t1={T.cta - 0.05} x={CX} y={360} w={CW} tag="Know someone?" tagColor={RED}>
					<Big size={44}>Could your friends or family qualify?</Big>
					<div style={{position: 'relative', height: 300, marginTop: 10}}>
						<div style={{position: 'absolute', left: 170, top: 100, width: 120, height: 120, borderRadius: 60, background: GREEN, border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${t >= T.shareW ? 1 + Math.max(0, Math.sin((t - T.shareW) * 8)) * 0.1 : 0.9})`}}>
							<svg width={60} height={60} viewBox="0 0 24 24"><path d="M3 12 L21 3 L14 21 L11 13 Z" fill="#fff" stroke={INK} strokeWidth={1.5} strokeLinejoin="round" /></svg>
						</div>
						{['👨‍⚕️', '👩‍🎓', '🧑‍🔬', '🎮', '🏅'].map((em, i) => {
							const a = (-150 + i * 75) * Math.PI / 180;
							const R = 170;
							const fx = 230 + Math.cos(a) * R, fy = 160 + Math.sin(a) * R * 0.75;
							const ta = T.shareW - 0.6 + i * 0.12;
							const f = interpolate(t, [ta, ta + 0.45], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
							return (
								<React.Fragment key={i}>
									<div style={{position: 'absolute', left: fx - 38, top: fy - 38, width: 76, height: 76, borderRadius: 38, background: '#EEF3FA', border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, transform: `scale(${t >= T.share + 0.3 + i * 0.1 ? 1 : 0})`}}>{em}</div>
									{f > 0 && f < 1 ? <div style={{position: 'absolute', left: 230 + (fx - 230) * f - 16, top: 160 + (fy - 160) * f - 16, fontSize: 32, transform: `rotate(${(a * 180) / Math.PI + 45}deg)`}}>✈️</div> : null}
								</React.Fragment>
							);
						})}
					</div>
				</Card>

				{/* ---- CTA ---- */}
				<Card t0={T.cta} t1={D + 1} x={CX - 20} y={340} w={CW + 30} tag="Golden Visa property" tagColor={GREEN}>
					<Big size={44}>Buying in Dubai with a Golden Visa?</Big>
					<div style={{marginTop: 22, opacity: t >= T.number - 0.2 ? 1 : 0.15, transform: `scale(${t >= T.number - 0.2 ? sp(T.number - 0.2, {damping: 9, stiffness: 220}) : 0.9})`, transformOrigin: 'left center'}}>
						<Small size={26}>Call / WhatsApp</Small>
						<div style={{display: 'inline-flex', alignItems: 'center', gap: 12, marginTop: 8, background: '#25A35A', color: '#fff', border: `5px solid ${INK}`, borderRadius: 20, padding: '12px 22px', boxShadow: `6px 6px 0 ${INK}`, fontFamily: SORA, fontWeight: 800, fontSize: 46, letterSpacing: '-0.01em', whiteSpace: 'nowrap'}}>📞 {p.phone}</div>
					</div>
					<div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 24, opacity: t >= T.free - 0.2 ? 1 : 0.15}}>
						<div style={{fontSize: 46}}>🤝</div>
						<Big size={40} color={GREEN}>Free consultation</Big>
					</div>
				</Card>

				{/* ---- extra effects ---- */}
				<Burst t0={T.v1} x={190} y={760} n={30} />
				<Burst t0={T.v2} x={540} y={760} n={30} />
				<Burst t0={T.v3} x={890} y={760} n={30} />
				<Burst t0={T.golden1} x={770} y={720} />
				<Burst t0={T.rupee} x={770} y={600} />
				<Burst t0={T.extra} x={770} y={600} />
				<Burst t0={T.toppro} x={540} y={300} n={50} />
				<Burst t0={T.golden9} x={770} y={760} n={50} />
				<Burst t0={T.free} x={770} y={800} />
				{[T.c1, T.c2, T.c3, T.many, T.but1, T.cta].map((x, i) => <Rays key={i} t0={x} x={250} y={620} />)}
				{([[T.aama, '🤔'], [T.seven, '😲'], [T.rupee, '💸'], [T.c1, '🩺'], [T.c2, '🎓'], [T.c3, '🔬'], [T.many, '🔥'], [T.routes, '🏡'], [T.kodi2, '💰'], [T.golden9, '💯'], [T.shareW, '📲'], [T.number, '📞']] as [number, string][]).map(([x, e], i) => <EmojiPop key={i} t0={x} emoji={e} x={i % 2 ? 420 : 110} y={560} />)}
				{[T.aama, T.c1, T.routes, T.castBack, T.but3, T.share, T.cta].map((x, i) => <Sweep key={i} t0={x - 0.1} />)}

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
