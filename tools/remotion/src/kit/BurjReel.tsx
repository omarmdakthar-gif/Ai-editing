import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {INK, RED, GREEN, GOLD, NAVY, SORA, JAK, clamp, useSpringAt, Character, Card, Big, Small, Stamp, Captions, CartoonReelProps} from './CartoonReel';
import {Burst, EmojiPop, Sweep} from './GoldenReel';
import {Backdrop} from './SpeedReel';

export type BurjReelProps = CartoonReelProps & {pops: [number, string][]};

// stylised supertall tower that "builds" from 0..1, with a crane while under construction
const Tower: React.FC<{p: number; crane?: boolean; w?: number; h?: number; lit?: boolean}> = ({p, crane = true, w = 300, h = 520, lit}) => {
	const cx = w / 2;
	// stepped silhouette, bottom -> top
	const tiers = [[0, 110], [0.18, 90], [0.36, 72], [0.52, 56], [0.66, 42], [0.78, 30], [0.88, 18], [0.95, 8]];
	const top = h - p * (h - 10);
	return (
		<svg width={w} height={h} style={{display: 'block', margin: '0 auto'}}>
			<defs>
				<clipPath id="built"><rect x={0} y={top} width={w} height={h} /></clipPath>
				<linearGradient id="glass" x1="0" x2="1"><stop offset="0" stopColor="#9EC9E8" /><stop offset="0.5" stopColor="#E8F4FC" /><stop offset="1" stopColor="#7FB2D8" /></linearGradient>
			</defs>
			{/* ghost outline of the full tower */}
			<g opacity={0.18}>
				{tiers.map(([f, hw], i) => <rect key={i} x={cx - (hw as number) / 2} y={(1 - (tiers[i + 1]?.[0] ?? 1)) * (h - 10) + 10} width={hw as number} height={((tiers[i + 1]?.[0] ?? 1) - (f as number)) * (h - 10)} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="8 6" />)}
				<line x1={cx} y1={0} x2={cx} y2={12} stroke={INK} strokeWidth={3} />
			</g>
			<g clipPath="url(#built)">
				{tiers.map(([f, hw], i) => <rect key={i} x={cx - (hw as number) / 2} y={(1 - (tiers[i + 1]?.[0] ?? 1)) * (h - 10) + 10} width={hw as number} height={((tiers[i + 1]?.[0] ?? 1) - (f as number)) * (h - 10)} fill="url(#glass)" stroke={INK} strokeWidth={4} />)}
				<rect x={cx - 2} y={0} width={4} height={14} fill={INK} />
				{lit ? Array.from({length: 26}).map((_, i) => <rect key={i} x={cx - 40 + (i % 5) * 18} y={h - 30 - Math.floor(i / 5) * 60} width={8} height={8} fill="#FFE27A" />) : null}
			</g>
			{crane && p < 1 ? (
				<g transform={`translate(${cx} ${top})`}>
					<rect x={-4} y={-90} width={8} height={90} fill={GOLD} stroke={INK} strokeWidth={3} />
					<rect x={-70} y={-96} width={150} height={10} fill={GOLD} stroke={INK} strokeWidth={3} />
					<line x1={60} y1={-86} x2={60} y2={-40} stroke={INK} strokeWidth={3} />
					<rect x={52} y={-42} width={16} height={12} fill={INK} />
				</g>
			) : null}
			<rect x={0} y={h - 6} width={w} height={6} fill={INK} />
		</svg>
	);
};

// real photo of the tower, revealed from the base up (p 0..1) with a ghosted outline of the rest
const BURJ = 'burj/burj_khalifa.jpg';
const PhotoTower: React.FC<{p: number; h?: number; crane?: boolean}> = ({p, h = 600, crane = true}) => {
	const w = Math.round(h * 1280 / 2241);
	const top = 0.93 - p * 0.9; // fraction of image height where the built part starts
	return (
		<div style={{position: 'relative', width: w, height: h, margin: '0 auto', borderRadius: 16, overflow: 'hidden', border: `4px solid ${INK}`}}>
			<Img src={staticFile(BURJ)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', filter: 'grayscale(1) brightness(1.25)', opacity: 0.35}} />
			<Img src={staticFile(BURJ)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', clipPath: `inset(${top * 100}% 0 0 0)`}} />
			{crane && p < 0.999 ? (
				<svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
					<g transform={`translate(${w / 2} ${top * h})`}>
						<rect x={-3} y={-70} width={6} height={70} fill={GOLD} stroke={INK} strokeWidth={2} />
						<rect x={-55} y={-76} width={120} height={8} fill={GOLD} stroke={INK} strokeWidth={2} />
						<line x1={50} y1={-68} x2={50} y2={-30} stroke={INK} strokeWidth={2} />
						<rect x={44} y={-32} width={12} height={9} fill={INK} />
					</g>
					<line x1={0} y1={top * h} x2={w} y2={top * h} stroke={GOLD} strokeWidth={3} strokeDasharray="10 6" />
				</svg>
			) : null}
		</div>
	);
};
const Credit: React.FC<{text: string}> = ({text}) => (
	<div style={{fontFamily: JAK, fontSize: 15, color: '#6B7080', textAlign: 'center', marginTop: 8}}>{text}</div>
);
const BURJ_CREDIT = 'Photo: Donaldytong / Wikimedia, CC BY-SA 3.0';

const NameSign: React.FC<{t: number; flipAt: number; showAt: number}> = ({t, flipAt, showAt}) => {
	const sp = useSpringAt();
	const k = t >= flipAt ? sp(flipAt, {damping: 12, stiffness: 160}) : 0;
	const rot = k * 180;
	const front = rot < 90;
	return (
		<div style={{perspective: 900, opacity: t >= showAt ? 1 : 0}}>
			<div style={{transform: `rotateX(${rot}deg)`, background: front ? '#fff' : 'linear-gradient(135deg,#FFF1B8,#F2C14E 45%,#C8902B)', border: `6px solid ${INK}`, borderRadius: 22, padding: '16px 10px', textAlign: 'center', boxShadow: `8px 8px 0 ${INK}`}}>
				<div style={{transform: front ? 'none' : 'rotateX(180deg)', fontFamily: SORA, fontWeight: 800, fontSize: 64, letterSpacing: '-0.03em', color: INK, lineHeight: 1}}>
					{front ? 'BURJ DUBAI' : 'BURJ KHALIFA'}
				</div>
			</div>
		</div>
	);
};

const CrashChart: React.FC<{t: number; t0: number}> = ({t, t0}) => {
	const p = interpolate(t, [t0, t0 + 1.4], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const pts = [[20, 170], [90, 120], [160, 80], [230, 40], [260, 60], [300, 170], [340, 210], [420, 225]];
	const d = pts.map((q, i) => `${i ? 'L' : 'M'} ${q[0]} ${q[1]}`).join(' ');
	return (
		<svg width={440} height={250} style={{display: 'block', margin: '0 auto'}}>
			<line x1={20} y1={235} x2={430} y2={235} stroke={INK} strokeWidth={4} />
			<path d={d} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={700} strokeDashoffset={700 * (1 - p)} />
			<text x={250} y={30} fontFamily="Sora" fontWeight={800} fontSize={28} fill={INK} opacity={p > 0.5 ? 1 : 0}>2008 📉</text>
		</svg>
	);
};

const Counter: React.FC<{t: number; t0: number; to: number; color: string; prefix?: string; suffix?: string; size?: number}> = ({t, t0, to, color, prefix = '$', suffix = 'B', size = 104}) => {
	const v = interpolate(t, [t0, t0 + 1.0], [0, to], {...clamp, easing: Easing.out(Easing.cubic)});
	return <Big size={size} color={color} style={{textAlign: 'center', fontVariantNumeric: 'tabular-nums'}}>{prefix}{Math.round(v)}{suffix}</Big>;
};

// Abu Dhabi -> Dubai money transfer
const Transfer: React.FC<{t: number; t0: number}> = ({t, t0}) => {
	const p = interpolate(t, [t0, t0 + 1.4], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
	return (
		<div style={{position: 'relative', height: 170}}>
			<div style={{position: 'absolute', left: 0, top: 40, width: 150, textAlign: 'center'}}>
				<div style={{fontSize: 56}}>🏛️</div>
				<Small size={24} color={INK}>Abu Dhabi</Small>
			</div>
			<div style={{position: 'absolute', right: 0, top: 40, width: 150, textAlign: 'center'}}>
				<div style={{fontSize: 56}}>🏙️</div>
				<Small size={24} color={INK}>Dubai</Small>
			</div>
			<div style={{position: 'absolute', left: 140, right: 140, top: 80, height: 8, background: '#E6E8EE', borderRadius: 4}}>
				<div style={{width: `${p * 100}%`, height: '100%', background: GREEN, borderRadius: 4}} />
			</div>
			{p > 0 && p < 1 ? [0, 1, 2].map((i) => {
				const q = Math.max(0, Math.min(1, p * 1.3 - i * 0.15));
				return <div key={i} style={{position: 'absolute', left: 120 + q * 180, top: 30 - Math.sin(q * Math.PI) * 30 + i * 8, fontSize: 40}}>💵</div>;
			}) : null}
		</div>
	);
};

const Fireworks: React.FC<{t: number; t0: number}> = ({t, t0}) => {
	const d = t - t0;
	if (d < 0) return null;
	const bursts = [[150, 120, 0], [380, 90, 0.5], [270, 60, 1.0], [110, 70, 1.6], [400, 140, 2.1], [250, 110, 2.7], [170, 50, 3.3], [350, 60, 3.9], [260, 120, 4.5]];
	const cols = ['#FFD23F', '#E63946', '#5DB7EC', '#1F9D74', '#fff'];
	return (
		<svg width={500} height={260} style={{position: 'absolute', left: 0, top: 0}}>
			{bursts.map(([x, y, s], bi) => {
				const k = (d - (s as number)) / 0.9;
				if (k < 0 || k > 1) return null;
				return Array.from({length: 14}).map((_, i) => {
					const a = (i / 14) * Math.PI * 2;
					const r = 10 + k * 60;
					return <circle key={`${bi}-${i}`} cx={(x as number) + Math.cos(a) * r} cy={(y as number) + Math.sin(a) * r + k * k * 20} r={4} fill={cols[(bi + i) % cols.length]} opacity={1 - k} />;
				});
			})}
		</svg>
	);
};

export const BurjReel: React.FC<BurjReelProps> = (p) => {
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
	const build1 = interpolate(t, [0.2, 1.4], [0, 0.5], {...clamp, easing: Easing.out(Easing.cubic)});
	const build2 = interpolate(t, [T.lifeline, T.lifeline + 2.2], [0.5, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});

	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{transform: `scale(${1 + (zoom - 1) * 0.5})`}}><Backdrop t={t} day /></AbsoluteFill>
			<AbsoluteFill style={{transform: `scale(${zoom}) translateX(${shake}px)`}}>
				<div style={{position: 'absolute', left: 20, top: 430, transform: 'scale(0.78)', transformOrigin: 'top left'}}>
					<Character poses={p.poses} head={p.head} heads={p.heads} faces={p.faces} amp={p.amp} punches={p.punches} />
				</div>

				{/* S1 hook: half built */}
				<Card t0={0.15} t1={T.name - 0.05} x={CX} y={300} w={CW} tag="Burj Khalifa" tagColor={NAVY} pad={20}>
					<div style={{position: 'relative'}}>
						<PhotoTower p={build1} h={580} />
						<Credit text={BURJ_CREDIT} />
						{t >= T.noMoney ? <Stamp t={T.noMoney} text="NO MONEY 💸" style={{left: 40, top: 150, fontSize: 52}} /> : null}
					</div>
				</Card>

				{/* S2 the name twist */}
				<Card t0={T.name} t1={T.crash - 0.05} x={CX} y={460} w={CW} tilt={2} tag="Wait…" tagColor={RED}>
					<div style={{textAlign: 'center', fontSize: 100, lineHeight: 1.1}}>🤯</div>
					<Big size={56} style={{textAlign: 'center'}}>“Burj Khalifa”</Big>
					<Big size={44} color={RED} style={{textAlign: 'center', marginTop: 10, opacity: t >= T.notName ? 1 : 0.12}}>was NOT its name!</Big>
				</Card>

				{/* S3 crash */}
				<Card t0={T.crash} t1={T.debt - 0.05} x={CX} y={380} w={CW} tag="2008 market crash" tagColor={RED} pad={22}>
					<CrashChart t={t} t0={T.crash + 0.3} />
					<div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 12, opacity: t >= T.especially ? 1 : 0.15}}>
						<div style={{fontSize: 50}}>🏗️</div>
						<Big size={40}>Burj Dubai</Big>
						{t >= T.noMoney2 ? <div style={{marginLeft: 'auto', transform: `scale(${sp(T.noMoney2, {damping: 9, stiffness: 240})})`}}><Big size={34} color={RED}>No money 💸</Big></div> : null}
					</div>
				</Card>

				{/* S4 debt */}
				<Card t0={T.debt} t1={T.situation - 0.05} x={CX} y={460} w={CW} tilt={-2} tag="Dubai World debt" tagColor={RED}>
					<Counter t={t} t0={T.debt + 0.15} to={26} color={RED} />
					<Small size={30} style={{textAlign: 'center', marginTop: 8}}>billion dollars they couldn’t repay</Small>
				</Card>

				{/* S5 Abu Dhabi help */}
				<Card t0={T.situation} t1={T.lifeline - 0.05} x={CX - 20} y={330} w={CW + 40} tag="The rescue" tagColor={GREEN}>
					<div style={{display: 'flex', gap: 18, alignItems: 'center', opacity: t >= T.sheikh ? 1 : 0.15, transform: `scale(${t >= T.sheikh ? 0.9 + 0.1 * sp(T.sheikh, {damping: 10, stiffness: 200}) : 0.9})`}}>
						<div style={{flex: 'none', width: 170, height: 210, borderRadius: 18, overflow: 'hidden', border: `5px solid ${INK}`, boxShadow: `6px 6px 0 ${INK}`}}>
							<Img src={staticFile('burj/khalifa_2010.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%'}} />
						</div>
						<div>
							<Big size={36}>Sheikh Khalifa bin Zayed Al Nahyan</Big>
							<Small size={22} style={{marginTop: 8}}>Ruler of Abu Dhabi · UAE President</Small>
						</div>
					</div>
					<Credit text="Photo (2010): President’s Secretariat, India (GODL-India)" />
					<div style={{height: 2, background: '#ddd', margin: '16px 0 4px'}} />
					<Transfer t={t} t0={T.money} />
					<div style={{opacity: t >= T.money ? 1 : 0}}><Counter t={t} t0={T.money} to={25} color={GREEN} size={92} /></div>
				</Card>

				{/* S6 lifeline: tower completes */}
				<Card t0={T.lifeline} t1={T.opening - 0.05} x={CX} y={300} w={CW} tag="Lifeline" tagColor={GREEN} pad={20}>
					<div style={{position: 'relative'}}>
						<PhotoTower p={build2} h={580} />
						<Credit text={BURJ_CREDIT} />
						{t >= T.complete ? <Stamp t={T.complete} text="COMPLETED ✅" color={GREEN} style={{left: 60, top: 260, fontSize: 48}} /> : null}
					</div>
				</Card>

				{/* S7 opening + rename */}
				<Card t0={T.opening} t1={T.thats - 0.05} x={CX - 10} y={330} w={CW + 20} tag="Opening ceremony · 2010" tagColor={NAVY} pad={22}>
					<div style={{position: 'relative', background: '#0E1A3A', borderRadius: 22, height: 270, overflow: 'hidden'}}>
						<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', justifyContent: 'center'}}>
							<Img src={staticFile(BURJ)} style={{height: 270, filter: 'brightness(0.85) contrast(1.1)', maskImage: 'linear-gradient(to bottom, #000 80%, transparent)'}} />
						</div>
						<Fireworks t={t} t0={T.opening + 0.2} />
					</div>
					<div style={{marginTop: 18}}>
						<NameSign t={t} flipAt={T.khalifa} showAt={T.burjDubai} />
					</div>
					<Small size={26} style={{textAlign: 'center', marginTop: 14, opacity: t >= T.honour ? 1 : 0}}>🙏 In honour of Sheikh Khalifa</Small>
				</Card>

				{/* S8 that's how */}
				{t >= T.thats && t < T.follow - 0.05 ? (
					<div style={{position: 'absolute', left: CX - 30, top: 440, width: CW + 60, display: 'flex', justifyContent: 'center', transform: `scale(${sp(T.thats, {damping: 8, stiffness: 200})}) rotate(-3deg)`}}>
						<div style={{background: 'linear-gradient(135deg,#FFF1B8,#F2C14E 45%,#C8902B)', border: `7px solid ${INK}`, borderRadius: 30, padding: '20px 30px', boxShadow: `10px 10px 0 ${INK}`, textAlign: 'center'}}>
							<div style={{fontFamily: JAK, fontWeight: 800, fontSize: 28, letterSpacing: '0.12em', color: '#5A3D0A'}}>THAT’S HOW IT GOT ITS NAME</div>
							<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 78, letterSpacing: '-0.03em', color: INK, lineHeight: 1.05}}>BURJ<br />KHALIFA 🏙️</div>
						</div>
					</div>
				) : null}

				{/* S9 follow */}
				{t >= T.follow ? (
					<div style={{position: 'absolute', left: CX - 30, top: 460, width: CW + 60, display: 'flex', justifyContent: 'center', transform: `scale(${sp(T.follow, {damping: 8, stiffness: 200})}) rotate(2deg)`}}>
						<div style={{background: '#fff', border: `7px solid ${INK}`, borderRadius: 30, padding: '22px 30px', boxShadow: `10px 10px 0 ${INK}`, textAlign: 'center'}}>
							<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 46, color: INK, lineHeight: 1.1}}>More Dubai stories?</div>
							<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 52, color: RED, marginTop: 10}}>Follow {p.handle} 👆</div>
						</div>
					</div>
				) : null}

				<Burst t0={T.khalifa} x={770} y={700} n={60} />
				<Burst t0={T.follow} x={770} y={600} />
				{p.pops.map(([x, e], i) => <EmojiPop key={i} t0={x} emoji={e} x={i % 2 ? 460 : 80} y={620} />)}
				{[T.crash, T.situation, T.opening].map((x, i) => <Sweep key={i} t0={x - 0.1} />)}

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
