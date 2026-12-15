import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {INK, RED, GREEN, GOLD, NAVY, SORA, JAK, clamp, useSpringAt, Character, Card, Big, Small, Stamp, Captions, CartoonReelProps} from './CartoonReel';
import {Burst, EmojiPop, Sweep} from './GoldenReel';

export type AirTaxiReelProps = CartoonReelProps & {bg: string; pops: [number, string][]};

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

const Note: React.FC<{show: boolean; children: React.ReactNode}> = ({show, children}) => (
	<div style={{position: 'absolute', left: 480, right: 30, top: 1100, textAlign: 'right', opacity: show ? 1 : 0}}>
		<div style={{display: 'inline-block', fontFamily: JAK, fontWeight: 800, fontSize: 21, color: '#4A4F5A', background: 'rgba(255,255,255,0.92)', borderRadius: 14, padding: '8px 14px'}}>{children}</div>
	</div>
);

// retro TV with "flying cars coming soon" broadcast
const RetroTV: React.FC<{t: number; nowAt: number}> = ({t, nowAt}) => (
	<div style={{position: 'relative', width: 440, height: 330, margin: '0 auto'}}>
		<div style={{position: 'absolute', inset: 0, borderRadius: 34, background: '#8B5A2B', border: `6px solid ${INK}`, boxShadow: 'inset 0 0 0 10px #A86F3A'}} />
		<div style={{position: 'absolute', left: 26, top: 26, width: 300, height: 230, borderRadius: 26, overflow: 'hidden', border: `5px solid ${INK}`, background: '#1B2A4A'}}>
			<div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.07) 0 2px, rgba(0,0,0,0) 2px 5px)'}} />
			<div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontSize: 70, transform: `translate(${Math.sin(t * 3) * 40}px, ${Math.sin(t * 5) * 8}px)`}}>🚗</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 124, textAlign: 'center', fontFamily: SORA, fontWeight: 800, fontSize: 30, color: '#FFE27A', letterSpacing: '0.04em'}}>FLYING CARS</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 162, textAlign: 'center', fontFamily: JAK, fontWeight: 800, fontSize: 22, color: '#fff', opacity: 0.85}}>“coming soon…”</div>
			<div style={{position: 'absolute', right: 12, bottom: 10, width: 46, height: 32, borderRadius: 8, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
				<div style={{width: 0, height: 0, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderLeft: '13px solid #fff'}} />
			</div>
			<div style={{position: 'absolute', inset: 0, background: '#fff', opacity: 0.15 + 0.1 * Math.sin(t * 40)}} />
		</div>
		{[0, 1].map((i) => <div key={i} style={{position: 'absolute', left: 350, top: 50 + i * 70, width: 52, height: 52, borderRadius: 26, background: '#3E2A14', border: `4px solid ${INK}`}} />)}
		<div style={{position: 'absolute', left: 90, top: -60, width: 6, height: 70, background: INK, transform: 'rotate(-25deg)', transformOrigin: 'bottom'}} />
		<div style={{position: 'absolute', left: 300, top: -60, width: 6, height: 70, background: INK, transform: 'rotate(25deg)', transformOrigin: 'bottom'}} />
		{t >= nowAt ? <Stamp t={nowAt} text="NOW: DUBAI ✅" color={GREEN} style={{left: 60, top: 230, fontSize: 50}} /> : null}
	</div>
);

// DXB -> Dubai Marina route with a flying taxi
const RouteMap: React.FC<{t: number; t0: number}> = ({t, t0}) => {
	const p = interpolate(t, [t0 + 0.3, t0 + 2.6], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const A = [400, 70], B = [60, 150];
	const bx = (k: number) => (1 - k) ** 2 * A[0] + 2 * (1 - k) * k * 230 + k * k * B[0];
	const by = (k: number) => (1 - k) ** 2 * A[1] + 2 * (1 - k) * k * -20 + k * k * B[1];
	return (
		<svg width={460} height={210} style={{display: 'block', margin: '0 auto'}}>
			<rect x={0} y={0} width={460} height={210} rx={20} fill="#E8F1F8" />
			<path d="M 0 160 Q 120 140 200 200 L 0 210 Z" fill="#7EC8E3" />
			<path d={`M ${A[0]} ${A[1]} Q 230 -20 ${B[0]} ${B[1]}`} fill="none" stroke={NAVY} strokeWidth={5} strokeDasharray="12 10" />
			<path d={`M ${A[0]} ${A[1]} Q 230 -20 ${B[0]} ${B[1]}`} fill="none" stroke={GOLD} strokeWidth={8} strokeDasharray={600} strokeDashoffset={600 * (1 - p)} strokeLinecap="round" />
			{[[A, 'DXB'], [B, 'MARINA']].map(([pt, l], i) => (
				<g key={i}>
					<circle cx={(pt as number[])[0]} cy={(pt as number[])[1]} r={14} fill={i ? GREEN : RED} stroke={INK} strokeWidth={4} />
					<text x={(pt as number[])[0]} y={(pt as number[])[1] + 42} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={24} fill={INK}>{l as string}</text>
				</g>
			))}
			<text x={bx(p)} y={by(p) + 14} textAnchor="middle" fontSize={40} transform={`rotate(${-20} ${bx(p)} ${by(p)})`}>🚁</text>
		</svg>
	);
};

const Bar: React.FC<{t: number; frac: number; color: string; icon: string; label: string; dur: number}> = ({t, frac, color, icon, label, dur}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const k = interpolate(frame, [t * fps, (t + dur) * fps], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	return (
		<div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 12, opacity: frame >= t * fps ? 1 : 0.25}}>
			<div style={{fontSize: 44, width: 54}}>{icon}</div>
			<div style={{flex: 1, height: 54, background: '#EEF1F5', border: `4px solid ${INK}`, borderRadius: 14, position: 'relative', overflow: 'hidden'}}>
				<div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${frac * k * 100}%`, background: color}} />
				<div style={{position: 'absolute', left: 14, top: 0, bottom: 0, display: 'flex', alignItems: 'center', fontFamily: SORA, fontWeight: 800, fontSize: 28, color: INK}}>{label}</div>
			</div>
		</div>
	);
};

export const AirTaxiReel: React.FC<AirTaxiReelProps> = (p) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const T = p.T;
	const D = p.durationSeconds;
	const sp = useSpringAt();

	let zoom = 1;
	for (const pt of p.punches) {
		const d = t - pt;
		if (d >= 0 && d < 0.9) zoom = Math.max(zoom, 1 + 0.04 * Math.sin(Math.min(1, d / 0.12) * Math.PI / 2) * (1 - Math.max(0, (d - 0.12) / 0.78)));
	}
	const CX = 520, CW = 500;

	return (
		<AbsoluteFill style={{background: '#000'}}>
			{/* Omar's air-taxi footage, full screen */}
			<AbsoluteFill style={{transform: `scale(${1 + (zoom - 1) * 0.6})`}}>
				<OffthreadVideo src={staticFile(p.bg)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,10,25,0) 55%, rgba(5,10,25,0.55) 72%, rgba(5,10,25,0.8) 100%)'}} />
			<AbsoluteFill style={{transform: `scale(${zoom})`}}>
				{/* small presenter until the route segment, so the air taxis stay visible */}
				<div style={{position: 'absolute', left: -122, top: 600, transform: `scale(${interpolate(t, [T.dxb - 0.4, T.dxb + 0.2], [0.36, 0.42], clamp)})`, transformOrigin: '230px 1042px'}}>
					<Character poses={p.poses} head={p.head} heads={p.heads} faces={p.faces} amp={p.amp} punches={p.punches} />
				</div>

				{/* S5 route + time race */}
				<Card t0={T.test} t1={T.soon - 0.05} x={CX - 10} y={360} w={CW + 20} tag="First test run" tagColor={NAVY}>
					<RouteMap t={t} t0={T.dxb} />
					<Bar t={T.car} frac={1} color="#F28B82" icon="🚗" label="Car: 35–45 min" dur={1.6} />
					<Bar t={T.ten} frac={0.22} color="#7CC59A" icon="🚁" label="" dur={0.5} />
					<div style={{position: 'relative', height: 30}}>
						{t >= T.ten ? <Stamp t={T.ten} text="JUST 8–10 MIN ⚡" color={GREEN} style={{left: 90, top: -64, fontSize: 44}} /> : null}
					</div>
				</Card>
				<Note show={t >= T.test && t < T.soon - 0.05}>Joby Aviation test flight · ~32 km</Note>

				{/* S6 coming soon */}
				<Card t0={T.soon} t1={T.next - 0.05} x={CX} y={380} w={CW} tag="Coming soon" tagColor={GREEN}>
					<Row t={T.soon + 0.2} icon="✅" text="2026: test flights" />
					<Row t={T.soon + 0.8} icon="🚀" text="2027: passenger service*" color={GREEN} />
					<div style={{height: 2, background: '#ddd', margin: '12px 0 4px'}} />
					<Row t={T.traffic} icon="🚦" text="Traffic & travel" />
					<Row t={T.change} icon="🔄" text="Changed completely" color={GREEN} />
				</Card>
				<Note show={t >= T.soon && t < T.next - 0.05}>*Expected launch, subject to approvals.</Note>

				{/* S7 next level */}
				{t >= T.next && t < T.begin - 0.05 ? (
					<div style={{position: 'absolute', left: CX - 30, top: 430, width: CW + 60, display: 'flex', justifyContent: 'center', transform: `scale(${sp(T.nextLevel - 0.2, {damping: 8, stiffness: 200})}) rotate(-4deg)`}}>
						<div style={{background: 'linear-gradient(135deg,#FFF1B8,#F2C14E 45%,#C8902B)', border: `7px solid ${INK}`, borderRadius: 30, padding: '20px 34px', boxShadow: `10px 10px 0 ${INK}`, textAlign: 'center'}}>
							<div style={{fontFamily: JAK, fontWeight: 800, fontSize: 30, letterSpacing: '0.14em', color: '#5A3D0A'}}>DUBAI IS ON THE</div>
							<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 92, letterSpacing: '-0.03em', color: INK, lineHeight: 1}}>NEXT LEVEL 🚀</div>
						</div>
					</div>
				) : null}

				{/* S8 just the beginning */}
				<Card t0={T.begin} t1={T.habibi - 0.05} x={CX} y={380} w={CW} tag="Just the beginning" tagColor={NAVY}>
					<Row t={T.loop} icon="🚇" text="Dubai Loop" />
					<Row t={T.creek} icon="🗼" text="Creek Tower" />
					<Row t={T.square} icon="🛍️" text="Dubai Square mall" />
					<Row t={T.futur} icon="🔮" text="& more futuristic projects" color={GREEN} />
				</Card>
				<Note show={t >= T.begin && t < T.habibi - 0.05}>*Planned projects · timelines not yet confirmed.</Note>

				{/* S9 habibi */}
				{t >= T.habibi ? (
					<div style={{position: 'absolute', left: CX - 30, top: 430, width: CW + 60, display: 'flex', justifyContent: 'center', transform: `scale(${sp(T.habibi, {damping: 8, stiffness: 200})}) rotate(3deg)`}}>
						<div style={{background: '#fff', border: `7px solid ${INK}`, borderRadius: 30, padding: '20px 34px', boxShadow: `10px 10px 0 ${INK}`, textAlign: 'center'}}>
							<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 64, letterSpacing: '-0.02em', color: INK, lineHeight: 1.05}}>So habibi,</div>
							<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 64, letterSpacing: '-0.02em', color: RED, lineHeight: 1.05}}>come to Dubai! ✈️</div>
						</div>
					</div>
				) : null}

				{/* effects: kept near the small presenter so the sky stays clear */}
				<Burst t0={T.iconic + 0.3} x={120} y={1250} />
				<Burst t0={T.today} x={120} y={1250} />
				<Burst t0={T.ten} x={770} y={700} />
				<Burst t0={T.nextLevel - 0.2} x={760} y={540} n={60} />
				<Burst t0={T.habibi} x={760} y={540} n={60} />
				{p.pops.map(([x, e], i) => <EmojiPop key={i} t0={x} emoji={e} x={i % 2 ? 210 : 50} y={1130} />)}
				{[T.test, T.soon, T.begin].map((x, i) => <Sweep key={i} t0={x - 0.1} />)}

				{/* captions shifted right of the presenter */}
				<div style={{position: 'absolute', left: 190, top: 0, width: 890, height: 1920}}>
					<Captions caps={p.captions} />
				</div>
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
