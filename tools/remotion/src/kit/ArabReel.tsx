import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {INK, RED, GREEN, GOLD, NAVY, SORA, JAK, clamp, useSpringAt, Character, Card, Big, Small, Stamp, Captions, CartoonReelProps} from './CartoonReel';
import {Burst, EmojiPop, Sweep} from './GoldenReel';
import {Backdrop} from './SpeedReel';

export type ArabReelProps = CartoonReelProps & {pops: [number, string][]};

const GOLDGRAD = 'linear-gradient(135deg,#FFF1B8,#F2C14E 45%,#C8902B)';

// stylised Burj Al Arab: straight mast on the land side, curved sail facing the sea, helipad near the top
const Sail: React.FC<{w?: number; h?: number; heliGlow?: number; sea?: boolean; t?: number}> = ({w = 300, h = 440, heliGlow = 0, sea = true, t = 0}) => {
	const bx = w * 0.3, by = h * 0.86, top = h * 0.06;
	return (
		<svg width={w} height={h} style={{display: 'block', margin: '0 auto', overflow: 'visible'}}>
			<defs>
				<linearGradient id="sailFab" x1="0" x2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.7" stopColor="#E9F1F8" /><stop offset="1" stopColor="#BFD3E6" /></linearGradient>
				<linearGradient id="seaG" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3FA9D6" /><stop offset="1" stopColor="#1C6E9E" /></linearGradient>
			</defs>
			{sea ? <rect x={-40} y={by} width={w + 80} height={h - by + 10} fill="url(#seaG)" rx={10} /> : null}
			{sea ? [0, 1, 2].map((i) => <path key={i} d={`M ${-30 + i * 20 + (t * 30) % 40} ${by + 18 + i * 14} q 20 -8 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0`} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} />) : null}
			{/* island */}
			<ellipse cx={bx + 40} cy={by + 4} rx={w * 0.42} ry={16} fill="#E8D3A3" stroke={INK} strokeWidth={4} />
			{/* sail */}
			<path d={`M ${bx} ${by} L ${bx} ${top + 30} C ${bx + w * 0.55} ${top + 80}, ${bx + w * 0.62} ${by - 120}, ${bx + w * 0.5} ${by} Z`} fill="url(#sailFab)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
			{/* fabric seams */}
			{[0.25, 0.45, 0.65].map((f, i) => <path key={i} d={`M ${bx} ${top + 30 + (by - top - 30) * f} Q ${bx + w * 0.35} ${top + 30 + (by - top - 30) * f - 10} ${bx + w * (0.5 + 0.08 * (1 - f))} ${top + 30 + (by - top - 30) * (f + 0.08)}`} fill="none" stroke="#9FB6CC" strokeWidth={2} />)}
			{/* exoskeleton mast */}
			<path d={`M ${bx - 26} ${by} L ${bx - 4} ${top + 20} L ${bx + 4} ${top + 20} L ${bx + 12} ${by}`} fill="none" stroke={INK} strokeWidth={5} />
			{Array.from({length: 8}).map((_, i) => {
				const y = by - (i + 1) * ((by - top - 30) / 9);
				const k = (by - y) / (by - top - 20);
				return <line key={i} x1={bx - 26 + 22 * k} y1={y} x2={bx + 12 - 8 * k} y2={y - 14} stroke={INK} strokeWidth={3} />;
			})}
			<line x1={bx} y1={top + 20} x2={bx} y2={0} stroke={INK} strokeWidth={4} />
			{/* helipad */}
			<g transform={`translate(${bx - 44} ${top + 70})`}>
				{heliGlow > 0 ? <ellipse cx={0} cy={0} rx={52 + 10 * heliGlow} ry={18 + 4 * heliGlow} fill="none" stroke={GOLD} strokeWidth={6} opacity={heliGlow} /> : null}
				<line x1={10} y1={4} x2={44} y2={30} stroke={INK} strokeWidth={4} />
				<ellipse cx={0} cy={0} rx={40} ry={12} fill="#2E3440" stroke={INK} strokeWidth={4} />
				<text x={0} y={5} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={14} fill="#fff">H</text>
			</g>
			{/* bridge to land */}
			<path d={`M ${bx + 60} ${by + 6} L ${w + 40} ${by + 6}`} stroke={INK} strokeWidth={5} />
		</svg>
	);
};

const Star: React.FC<{on?: boolean; size?: number; ghost?: boolean}> = ({on = true, size = 54, ghost}) => (
	<svg width={size} height={size} viewBox="-12 -12 24 24" style={{display: 'inline-block'}}>
		<path d="M0 -10 L2.9 -3.6 L9.5 -3.1 L4.5 1.4 L5.9 8.1 L0 4.6 L-5.9 8.1 L-4.5 1.4 L-9.5 -3.1 L-2.9 -3.6 Z" fill={ghost ? 'none' : on ? GOLD : '#E1E4EA'} stroke={INK} strokeWidth={1.4} strokeDasharray={ghost ? '2 1.5' : undefined} strokeLinejoin="round" />
	</svg>
);

const Stars: React.FC<{n: number; t: number; t0: number; size?: number; gap?: number; ghostFrom?: number}> = ({n, t, t0, size = 54, gap = 0.12, ghostFrom = 99}) => {
	const sp = useSpringAt();
	return (
		<div style={{display: 'flex', justifyContent: 'center', gap: 4}}>
			{Array.from({length: n}).map((_, i) => {
				const ts = t0 + i * gap;
				const k = t >= ts ? sp(ts, {damping: 9, stiffness: 260}) : 0;
				return <div key={i} style={{transform: `scale(${k})`}}><Star size={size} ghost={i >= ghostFrom} /></div>;
			})}
		</div>
	);
};

const Counter: React.FC<{t: number; t0: number; to: number; dur?: number; fmt?: (v: number) => string; size?: number; color?: string; gold?: boolean}> = ({t, t0, to, dur = 1.1, fmt = (v) => String(Math.round(v)), size = 110, color = INK, gold}) => {
	const v = interpolate(t, [t0, t0 + dur], [0, to], {...clamp, easing: Easing.out(Easing.cubic)});
	const st: React.CSSProperties = gold ? {background: GOLDGRAD, WebkitBackgroundClip: 'text', color: 'transparent', WebkitTextStroke: `3px ${INK}`} : {};
	return <Big size={size} color={color} style={{textAlign: 'center', fontVariantNumeric: 'tabular-nums', ...st}}>{fmt(v)}</Big>;
};

// two-storey suite cross-section
const Duplex: React.FC<{t: number; t0: number}> = ({t, t0}) => {
	const p = interpolate(t, [t0, t0 + 0.8], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	const p2 = interpolate(t, [t0 + 0.6, t0 + 1.3], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	return (
		<svg width={420} height={300} style={{display: 'block', margin: '0 auto'}}>
			<rect x={20} y={20} width={380} height={270} rx={10} fill="#FFF8E6" stroke={INK} strokeWidth={5} />
			<line x1={20} y1={155} x2={400} y2={155} stroke={INK} strokeWidth={5} />
			<g opacity={p}>
				{/* lower: living */}
				<rect x={50} y={215} width={120} height={40} rx={10} fill="#C0392B" stroke={INK} strokeWidth={3} />
				<rect x={50} y={200} width={30} height={30} rx={6} fill="#C0392B" stroke={INK} strokeWidth={3} />
				<text x={110} y={280} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight={800} fontSize={18} fill={INK}>Living</text>
				<path d="M 230 290 L 230 260 L 260 260 L 260 230 L 290 230 L 290 200 L 320 200 L 320 170 L 350 170 L 350 155" fill="none" stroke={GOLD} strokeWidth={8} strokeLinejoin="round" />
				<text x={300} y={280} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight={800} fontSize={18} fill={INK}>Stairs</text>
			</g>
			<g opacity={p2}>
				{/* upper: bedroom */}
				<rect x={60} y={90} width={160} height={45} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />
				<rect x={60} y={75} width={160} height={22} rx={8} fill={GOLD} stroke={INK} strokeWidth={3} />
				<rect x={70} y={95} width={40} height={18} rx={6} fill="#E9F1F8" stroke={INK} strokeWidth={2} />
				<text x={140} y={60} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight={800} fontSize={18} fill={INK}>Bedroom</text>
				<rect x={290} y={50} width={80} height={80} rx={6} fill="#5DB7EC" stroke={INK} strokeWidth={3} />
				<line x1={330} y1={50} x2={330} y2={130} stroke={INK} strokeWidth={3} />
			</g>
			<g fontFamily="Sora" fontWeight={800} fontSize={22} fill="#fff">
				<rect x={330} y={-2} width={64} height={34} rx={8} fill={NAVY} /><text x={362} y={22} textAnchor="middle">2F</text>
				<rect x={330} y={162} width={64} height={34} rx={8} fill={NAVY} opacity={0} />
			</g>
		</svg>
	);
};

const Court: React.FC<{fill: number}> = ({fill}) => (
	<svg width={200} height={110} style={{display: 'block'}}>
		<rect x={4} y={4} width={192} height={102} rx={6} fill="#D9A066" stroke={INK} strokeWidth={4} />
		<rect x={4} y={4} width={192 * fill} height={102} rx={6} fill="url(#goldFill)" />
		<defs><linearGradient id="goldFill" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#FFF1B8" /><stop offset="0.5" stopColor="#F2C14E" /><stop offset="1" stopColor="#C8902B" /></linearGradient></defs>
		<g fill="none" stroke="#fff" strokeWidth={3}>
			<line x1={100} y1={4} x2={100} y2={106} />
			<circle cx={100} cy={55} r={16} />
			<path d="M 4 25 Q 54 25 54 55 Q 54 85 4 85" />
			<path d="M 196 25 Q 146 25 146 55 Q 146 85 196 85" />
		</g>
	</svg>
);

const RatingScale: React.FC<{t: number; T: Record<string, number>}> = ({t, T}) => {
	const sp = useSpringAt();
	const noAt = T.fact + 2.6;
	return (
		<div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
			{[7, 6, 5, 4, 3, 2, 1].map((n, i) => {
				const ts = T.fact + 0.3 + (6 - i) * 0.18;
				const k = t >= ts ? sp(ts, {damping: 12, stiffness: 220}) : 0;
				const fake = n > 5;
				const max = n === 5 && t >= T.five;
				return (
					<div key={n} style={{display: 'flex', alignItems: 'center', gap: 10, transform: `translateX(${(1 - k) * 80}px)`, opacity: k * (fake && t >= noAt ? 0.9 : 1), padding: '4px 10px', borderRadius: 14, background: max ? '#FFF1B8' : 'transparent', border: max ? `4px solid ${INK}` : '4px solid transparent'}}>
						<div style={{width: 280, display: 'flex', gap: 2, filter: fake && t >= noAt ? 'grayscale(1)' : 'none', opacity: fake && t >= noAt ? 0.35 : 1}}>
							{Array.from({length: n}).map((_, j) => <Star key={j} size={36} />)}
						</div>
						{fake && t >= noAt ? <Small size={24} color={RED}>❌ doesn’t exist</Small> : null}
						{max ? <Small size={26} color={GREEN}>✅ MAX</Small> : null}
					</div>
				);
			})}
		</div>
	);
};

const Car: React.FC = () => (
	<svg width={150} height={70} viewBox="0 0 150 70">
		<path d="M 8 44 L 14 26 Q 18 18 30 18 L 62 16 Q 74 4 98 6 L 118 18 Q 140 20 144 34 L 144 46 Z" fill="#1B1F2A" stroke={INK} strokeWidth={3} />
		<rect x={4} y={28} width={10} height={14} rx={2} fill="#D8DEE8" stroke={INK} strokeWidth={2} />
		<path d="M 70 18 Q 80 10 96 10 L 110 20 Z" fill="#9EC9E8" />
		<circle cx={38} cy={50} r={13} fill="#2E3440" stroke={INK} strokeWidth={3} /><circle cx={38} cy={50} r={5} fill="#C8CED8" />
		<circle cx={116} cy={50} r={13} fill="#2E3440" stroke={INK} strokeWidth={3} /><circle cx={116} cy={50} r={5} fill="#C8CED8" />
		<rect x={0} y={26} width={6} height={18} rx={2} fill="#C8CED8" />
	</svg>
);

export const ArabReel: React.FC<ArabReelProps> = (p) => {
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
	const carP = interpolate(t, [T.rolls + 0.3, T.gold - 0.4], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
	const heliP = interpolate(t, [T.heli, T.heli + 1.0], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	const courtFill = (i: number) => interpolate(t, [T.courts + i * 0.3, T.courts + i * 0.3 + 0.5], [0, 1], clamp);

	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{transform: `scale(${1 + (zoom - 1) * 0.5})`}}><Backdrop t={t} day /></AbsoluteFill>
			<AbsoluteFill style={{transform: `scale(${zoom}) translateX(${shake}px)`}}>
				<div style={{position: 'absolute', left: 20, top: 430, transform: 'scale(0.78)', transformOrigin: 'top left'}}>
					<Character poses={p.poses} head={p.head} heads={p.heads} faces={p.faces} amp={p.amp} punches={p.punches} />
				</div>

				{/* S1 hook */}
				<Card t0={0.1} t1={T.fact - 0.05} x={CX} y={300} w={CW} tag="Burj Al Arab" tagColor={NAVY} pad={22}>
					<div style={{position: 'relative'}}>
						<Sail t={t} h={420} />
						<div style={{marginTop: 14}}><Stars n={7} t={t} t0={1.8} size={56} gap={0.1} /></div>
						<Big size={40} style={{textAlign: 'center', marginTop: 8}}>“7-star hotel”?</Big>
						{t >= T.fake ? <Stamp t={T.fake} text="NOT TRUE 🤥" style={{left: 50, top: 170, fontSize: 54}} /> : null}
					</div>
				</Card>

				{/* S2 rating scale */}
				<Card t0={T.fact} t1={T.how - 0.05} x={CX} y={330} w={CW} tilt={-1.5} tag="Official hotel ratings" tagColor={NAVY} pad={22}>
					<RatingScale t={t} T={T} />
				</Card>

				{/* S3 question */}
				<Card t0={T.how} t1={T.y1999 - 0.05} x={CX} y={440} w={CW} tilt={2} tag="So then…" tagColor={RED}>
					<div style={{textAlign: 'center', fontSize: 110, lineHeight: 1.1}}>🤔</div>
					<Big size={50} style={{textAlign: 'center'}}>Where did</Big>
					<Big size={62} color={GOLD} style={{textAlign: 'center', WebkitTextStroke: `2px ${INK}`, marginTop: 6}}>“7-STAR”</Big>
					<Big size={50} style={{textAlign: 'center', marginTop: 6}}>come from?</Big>
				</Card>

				{/* S4 1999 + journalist */}
				<Card t0={T.y1999} t1={T.rooms - 0.05} x={CX} y={360} w={CW} tag="Opening · 1999" tagColor={NAVY}>
					<div style={{display: 'flex', alignItems: 'center', gap: 20}}>
						<div style={{width: 170, borderRadius: 18, overflow: 'hidden', border: `5px solid ${INK}`, boxShadow: `6px 6px 0 ${INK}`, flex: 'none'}}>
							<div style={{background: RED, height: 40}} />
							<div style={{background: '#fff', textAlign: 'center', padding: '10px 0'}}><Big size={54}>{Math.round(interpolate(t, [T.y1999, T.y1999 + 0.9], [1990, 1999], clamp))}</Big></div>
						</div>
						<div style={{fontSize: 90}}>🏨</div>
					</div>
					<div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 22, opacity: t >= T.journo ? 1 : 0.12, transform: `scale(${t >= T.journo ? 0.9 + 0.1 * sp(T.journo, {damping: 10, stiffness: 220}) : 0.9})`}}>
						<div style={{fontSize: 74}}>🧑‍💼</div>
						<div>
							<Big size={38}>🇬🇧 British journalist</Big>
							<Small size={24} style={{marginTop: 6}}>📰 visited the hotel (reportedly)</Small>
						</div>
					</div>
					{t >= T.surprise ? (
						<div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 18, transform: `scale(${sp(T.surprise, {damping: 8, stiffness: 240})})`}}>
							<div style={{fontSize: 64}}>😲</div><Big size={44} color={RED}>Everything was a surprise!</Big>
						</div>
					) : null}
				</Card>

				{/* S5 duplex suites */}
				<Card t0={T.rooms} t1={T.butler - 0.05} x={CX} y={360} w={CW} tilt={-1.5} tag="Rooms" tagColor={RED} pad={22}>
					<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
						<Big size={40} style={{textDecoration: t >= T.rooms + 0.6 ? `line-through 7px ${RED}` : 'none'}}>Normal rooms</Big>
						{t >= T.rooms + 0.6 ? <Big size={40}>❌</Big> : null}
					</div>
					<div style={{height: 16}} />
					<div style={{opacity: t >= T.duplex ? 1 : 0.08}}><Duplex t={t} t0={T.duplex} /></div>
					<Big size={38} color={GREEN} style={{textAlign: 'center', marginTop: 10, opacity: t >= T.floor ? 1 : 0}}>Every room = 2-floor suite ✨</Big>
				</Card>

				{/* S6 butler + Rolls */}
				<Card t0={T.butler} t1={T.gold - 0.05} x={CX} y={360} w={CW} tag="VIP treatment" tagColor={GOLD} pad={24}>
					<div style={{display: 'flex', alignItems: 'center', gap: 18}}>
						<div style={{fontSize: 96}}>🤵</div>
						<div>
							<Big size={86} color={NAVY} style={{transform: `scale(${t >= T.butler + 0.5 ? sp(T.butler + 0.5, {damping: 9, stiffness: 240}) : 0})`}}>24/7</Big>
							<Small size={26} style={{marginTop: 4}}>personal butler for every suite</Small>
						</div>
					</div>
					<div style={{height: 2, background: '#ddd', margin: '20px 0'}} />
					<div style={{opacity: t >= T.rolls ? 1 : 0.1}}>
						<div style={{position: 'relative', height: 150}}>
							<div style={{position: 'absolute', left: 0, top: 10, textAlign: 'center'}}><div style={{fontSize: 56}}>🛫</div><Small size={20}>Airport</Small></div>
							<div style={{position: 'absolute', right: 0, top: 0}}><Sail w={80} h={110} sea={false} /></div>
							<div style={{position: 'absolute', left: 60, right: 80, top: 112, height: 10, background: '#3A3F4B', borderRadius: 5}} />
							<div style={{position: 'absolute', left: 50 + carP * 230, top: 52}}><Car /></div>
						</div>
						<Big size={38} style={{textAlign: 'center', marginTop: 6}}>Rolls-Royce pickup 🚘</Big>
					</div>
				</Card>

				{/* S7 gold */}
				<Card t0={T.gold} t1={T.imagine - 0.05} x={CX} y={400} w={CW} tilt={1.5} tag="Interiors" tagColor={GOLD}>
					<div style={{textAlign: 'center', fontSize: 80, lineHeight: 1.1}}>✨🏛️✨</div>
					<div style={{opacity: t >= T.sqft ? 1 : 0.1}}>
						<Counter t={t} t0={T.sqft} to={19000} fmt={(v) => `~${Math.round(v).toLocaleString('en-US')}`} size={104} gold />
						<Big size={46} style={{textAlign: 'center', marginTop: 4}}>sq ft</Big>
					</div>
					<div style={{marginTop: 18, background: GOLDGRAD, border: `5px solid ${INK}`, borderRadius: 18, padding: '14px 10px', textAlign: 'center', opacity: t >= T.carat ? 1 : 0, transform: `scale(${t >= T.carat ? sp(T.carat, {damping: 9, stiffness: 240}) : 0})`}}>
						<Big size={44}>24-carat gold leaf</Big>
					</div>
				</Card>

				{/* S8 basketball courts */}
				<Card t0={T.imagine} t1={T.island - 0.05} x={CX - 10} y={400} w={CW + 20} tag="Imagine this" tagColor={GOLD} pad={22}>
					<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, justifyItems: 'center'}}>
						{[0, 1, 2, 3].map((i) => <div key={i} style={{opacity: t >= T.courts + i * 0.3 ? 1 : 0.15}}><Court fill={courtFill(i)} /></div>)}
					</div>
					<Big size={40} style={{textAlign: 'center', marginTop: 16}}>4 basketball courts 🏀</Big>
					<Small size={28} color="#8A6410" style={{textAlign: 'center', marginTop: 6}}>covered in 24-carat gold</Small>
				</Card>

				{/* S9 island + helipad */}
				<Card t0={T.island} t1={T.saw - 0.05} x={CX} y={330} w={CW} tilt={-1.5} tag="Location" tagColor={NAVY} pad={22}>
					<div style={{position: 'relative'}}>
						<Sail t={t} h={440} heliGlow={t >= T.heli ? 0.5 + 0.5 * Math.sin(t * 6) : 0} />
						<div style={{position: 'absolute', left: 30, top: 380, background: '#fff', border: `4px solid ${INK}`, borderRadius: 14, padding: '6px 14px', transform: `scale(${t >= T.island + 0.6 ? sp(T.island + 0.6, {damping: 10, stiffness: 220}) : 0})`}}><Small size={26} color={INK}>🏝️ Artificial island</Small></div>
						{t >= T.heli ? (
							<>
								<div style={{position: 'absolute', left: -60 + heliP * 120, top: -10 + heliP * 30, fontSize: 70, transform: 'scaleX(-1)'}}>🚁</div>
								<div style={{position: 'absolute', right: 10, top: 90, background: GOLD, border: `4px solid ${INK}`, borderRadius: 14, padding: '6px 14px', transform: `scale(${sp(T.heli + 0.4, {damping: 10, stiffness: 220})})`}}><Small size={26} color={INK}>Helipad</Small></div>
							</>
						) : null}
					</div>
				</Card>

				{/* S10 the journalist's verdict */}
				<Card t0={T.saw} t1={T.personal - 0.05} x={CX} y={380} w={CW} tilt={1.5} tag="The journalist’s verdict" tagColor={RED} pad={24}>
					<div style={{background: '#F4EFE4', border: `4px solid ${INK}`, borderRadius: 14, padding: '16px 18px'}}>
						<div style={{fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 30, letterSpacing: '0.06em', borderBottom: `3px solid ${INK}`, paddingBottom: 8, textAlign: 'center', color: INK}}>THE DAILY REVIEW · 1999</div>
						<div style={{marginTop: 16, opacity: t >= T.notEnough - 0.6 ? 1 : 0.1}}>
							<Stars n={5} t={t} t0={T.notEnough - 0.6} size={50} gap={0.08} />
							<Big size={40} color={RED} style={{textAlign: 'center', marginTop: 8}}>Not enough!</Big>
						</div>
						{t >= T.seven ? (
							<div style={{marginTop: 16, transform: `scale(${sp(T.seven, {damping: 8, stiffness: 220})})`}}>
								<Stars n={7} t={t} t0={T.seven} size={50} gap={0.06} />
								<Big size={56} style={{textAlign: 'center', marginTop: 8, fontFamily: 'Georgia, serif'}}>“A 7-STAR HOTEL”</Big>
							</div>
						) : null}
					</div>
				</Card>

				{/* S11 personal, not official */}
				<Card t0={T.personal} t1={T.world - 0.05} x={CX} y={440} w={CW} tilt={-2} tag="Fact check" tagColor={NAVY}>
					<div style={{textAlign: 'center', fontSize: 100, lineHeight: 1.1}}>🧑‍💼💬</div>
					<Big size={46} style={{textAlign: 'center'}}>His <span style={{color: GOLD, WebkitTextStroke: `2px ${INK}`}}>personal</span> rating</Big>
					<div style={{height: 90, position: 'relative'}}>
						{t >= T.official ? <Stamp t={T.official} text="NOT OFFICIAL ❌" style={{left: 40, top: 14, fontSize: 52}} /> : null}
					</div>
				</Card>

				{/* S12 the world calls it */}
				<Card t0={T.world} t1={T.extra - 0.05} x={CX} y={380} w={CW} tilt={1.5} tag="Still today" tagColor={GREEN} pad={24}>
					<div style={{position: 'relative', height: 420}}>
						<div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', fontSize: 210, transform: `rotate(${(t - T.world) * 20}deg)`}}>🌍</div>
						{[[10, 10, 0.5], [250, 40, 1.0], [30, 300, 1.5], [240, 320, 2.0], [140, 190, 2.5]].map(([x, y, d], i) => (
							t >= T.world + (d as number) ? (
								<div key={i} style={{position: 'absolute', left: x as number, top: y as number, background: '#fff', border: `4px solid ${INK}`, borderRadius: 20, padding: '8px 14px', boxShadow: `4px 4px 0 ${INK}`, transform: `scale(${sp(T.world + (d as number), {damping: 9, stiffness: 240})})`}}>
									<Small size={26} color={INK}>“7-star hotel!” ⭐</Small>
								</div>
							) : null
						))}
					</div>
				</Card>

				{/* S13 ending */}
				<Card t0={T.extra} t1={T.end - 0.05} x={CX} y={460} w={CW} tilt={-1.5} tag="So really…" tagColor={NAVY}>
					<div style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
						<Stars n={5} t={t} t0={T.extra + 0.1} size={64} gap={0.06} />
						<div style={{position: 'relative', display: 'flex', opacity: t >= T.twoStars ? 1 : 0}}>
							<Star size={64} ghost /><Star size={64} ghost />
							{t >= T.twoStars + 0.3 ? <div style={{position: 'absolute', left: -6, right: -6, top: 26, height: 10, background: RED, transform: 'rotate(-12deg)', borderRadius: 5}} /> : null}
						</div>
					</div>
					<Big size={44} style={{textAlign: 'center', marginTop: 16}}>No extra 2 stars</Big>
				</Card>
				{t >= T.end ? (
					<div style={{position: 'absolute', left: CX - 20, top: 430, width: CW, display: 'flex', justifyContent: 'center', transform: `scale(${sp(T.end, {damping: 8, stiffness: 200})}) rotate(-3deg)`}}>
						<div style={{background: GOLDGRAD, border: `7px solid ${INK}`, borderRadius: 30, padding: '22px 30px', boxShadow: `10px 10px 0 ${INK}`, textAlign: 'center'}}>
							<div style={{fontFamily: JAK, fontWeight: 800, fontSize: 28, letterSpacing: '0.1em', color: '#5A3D0A'}}>IT MADE THE WORLD SAY</div>
							<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 66, letterSpacing: '-0.03em', color: INK, lineHeight: 1.05, marginTop: 6}}>5 STARS<br />AREN’T<br />ENOUGH 🌟</div>
						</div>
					</div>
				) : null}

				<Burst t0={T.seven} x={770} y={700} n={50} />
				<Burst t0={T.end} x={770} y={640} n={60} />
				{p.pops.map(([x, e], i) => <EmojiPop key={i} t0={x} emoji={e} x={i % 2 ? 460 : 80} y={620} />)}
				{[T.fact, T.y1999, T.rooms, T.gold, T.island, T.saw, T.world].map((x, i) => <Sweep key={i} t0={x - 0.1} />)}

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
