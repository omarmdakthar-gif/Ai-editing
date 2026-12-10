import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

// Illustrated, animated backgrounds for CartoonReel: an Indian bank (money section) and Dubai (solution section).
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const mix = (a: string, b: string, k: number) => {
	const pa = a.match(/\w\w/g)!.map((h) => parseInt(h, 16));
	const pb = b.match(/\w\w/g)!.map((h) => parseInt(h, 16));
	return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
const W = 1080;
const GROUND = 1268;

export const Cloud: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 0.9}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
		<ellipse cx={0} cy={0} rx={90} ry={42} fill="#fff" />
		<ellipse cx={-60} cy={12} rx={60} ry={32} fill="#fff" />
		<ellipse cx={70} cy={14} rx={66} ry={30} fill="#fff" />
		<ellipse cx={10} cy={-28} rx={58} ry={40} fill="#fff" />
	</g>
);

const LED: React.FC<{x: number; y: number; w: number; h: number; label: string; value: string; year: string; up: boolean}> = ({x, y, w, h, label, value, year, up}) => (
	<g transform={`translate(${x} ${y})`}>
		<line x1={w * 0.2} y1={-60} x2={w * 0.2} y2={0} stroke="#3B3B3B" strokeWidth={6} />
		<line x1={w * 0.8} y1={-60} x2={w * 0.8} y2={0} stroke="#3B3B3B" strokeWidth={6} />
		<rect width={w} height={h} rx={18} fill="#121417" stroke="#3B3B3B" strokeWidth={8} />
		<rect x={12} y={12} width={w - 24} height={h - 24} rx={10} fill="#0B0C0E" />
		<text x={34} y={h / 2 + 14} fontFamily="Sora, sans-serif" fontWeight={800} fontSize={40} fill="#9AA3AE" letterSpacing="2">{label}</text>
		<text x={w - 34} y={h / 2 + 22} textAnchor="end" fontFamily="'Courier New', monospace" fontWeight={700} fontSize={70} fill={up ? '#FF4D4D' : '#FFB020'} style={{filter: `drop-shadow(0 0 8px ${up ? '#FF4D4D' : '#FFB020'})`}}>{value}{up ? ' ▲' : ''}</text>
		<rect x={w / 2 - 70} y={h - 6} width={140} height={44} rx={10} fill="#FFB020" />
		<text x={w / 2} y={h + 28} textAnchor="middle" fontFamily="Sora, sans-serif" fontWeight={800} fontSize={30} fill="#121417">{year}</text>
	</g>
);

const BankScene: React.FC<{T: Record<string, number>; t: number}> = ({T, t}) => {
	// USD/INR board: 94 in the hook, 45.70 in 2010, counts up to ~94 by "ten dollars"
	let rate = 94.0, year = 'TODAY', up = true;
	if (t >= T.y2010 && t < T.now) { rate = 45.7; year = '2010'; up = false; }
	if (t >= T.now) {
		rate = interpolate(t, [T.now + 0.2, T.ten], [45.7, 94.0], {...clamp, easing: Easing.inOut(Easing.quad)});
		year = rate > 93.9 ? 'TODAY' : String(Math.round(interpolate(rate, [45.7, 94], [2010, 2026])));
		up = rate > 50;
	}
	const sway = Math.sin(t * 1.4) * 1.2;
	const lossFlash = interpolate(t, [T.loss, T.loss + 0.08, T.loss + 0.7], [0, 0.35, 0], clamp);
	const notesOn = t >= T.loss && t < T.y2010 + 0.5;
	return (
		<svg width={W} height={1920} viewBox={`0 0 ${W} 1920`} style={{position: 'absolute', inset: 0}}>
			<defs>
				<linearGradient id="bkSky" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#F9C98F" />
					<stop offset="1" stopColor="#FFF1DE" />
				</linearGradient>
				<linearGradient id="col" x1="0" y1="0" x2="1" y2="0">
					<stop offset="0" stopColor="#EFE2CC" /><stop offset="0.5" stopColor="#FFF8EC" /><stop offset="1" stopColor="#D9C6A6" />
				</linearGradient>
			</defs>
			<rect width={W} height={1920} fill="url(#bkSky)" />
			<Cloud x={((t * 18) % 1400) - 200} y={120} s={0.9} />
			<Cloud x={((t * 12 + 700) % 1400) - 200} y={260} s={0.6} o={0.7} />
			{/* far city */}
			{[[0, 760, 150], [130, 700, 120], [240, 820, 140], [880, 720, 110], [970, 650, 130]].map(([x, y, w], i) => (
				<rect key={i} x={x} y={y} width={w} height={GROUND - y} fill="#EBCBA4" />
			))}
			{/* bank building */}
			<g transform={`translate(0 0)`}>
				<polygon points={`60,560 540,420 1020,560`} fill="#F6EBDA" stroke="#9C7B55" strokeWidth={8} strokeLinejoin="round" />
				<circle cx={540} cy={510} r={44} fill="#E2B33C" stroke="#9C7B55" strokeWidth={6} />
				<text x={540} y={530} textAnchor="middle" fontFamily="Sora, sans-serif" fontWeight={800} fontSize={54} fill="#7A5A1E">₹</text>
				<rect x={70} y={560} width={940} height={90} fill="#E9D9BF" stroke="#9C7B55" strokeWidth={8} />
				<text x={540} y={626} textAnchor="middle" fontFamily="Sora, sans-serif" fontWeight={800} fontSize={60} letterSpacing="18" fill="#7A5A1E">BANK</text>
				<rect x={90} y={650} width={900} height={500} fill="#E7D6B8" />
				{[0, 1, 2, 3, 4, 5].map((i) => (
					<g key={i}>
						<rect x={110 + i * 156} y={660} width={74} height={480} fill="url(#col)" stroke="#9C7B55" strokeWidth={5} />
						<rect x={100 + i * 156} y={650} width={94} height={22} fill="#F6EBDA" stroke="#9C7B55" strokeWidth={5} />
						<rect x={100 + i * 156} y={1128} width={94} height={22} fill="#F6EBDA" stroke="#9C7B55" strokeWidth={5} />
					</g>
				))}
				<rect x={490} y={820} width={100} height={330} rx={50} fill="#6B4E2E" />
				{[0, 1, 2].map((i) => (
					<rect key={i} x={40 - i * 20} y={1150 + i * 40} width={1000 + i * 40} height={40} fill={['#E9DCC6', '#DFCFB4', '#D4C2A3'][i]} stroke="#9C7B55" strokeWidth={4} />
				))}
			</g>
			{/* pavement */}
			<rect x={0} y={GROUND} width={W} height={1920 - GROUND} fill="#CDB490" />
			{Array.from({length: 9}).map((_, i) => <line key={i} x1={0} y1={GROUND + 40 + i * 80} x2={W} y2={GROUND + 40 + i * 80} stroke="#BFA47E" strokeWidth={4} />)}
			{/* forex board */}
			<g transform={`rotate(${sway} 540 150)`}>
				<LED x={140} y={150} w={800} h={150} label="USD/INR" value={rate.toFixed(2)} year={year} up={up} />
			</g>
			{/* notes raining after the loss */}
			{notesOn ? Array.from({length: 14}).map((_, i) => {
				const d = t - T.loss - i * 0.06;
				if (d < 0) return null;
				const x = (i * 173) % 1040 + 20 + Math.sin(d * 3 + i) * 40;
				const y = -80 + d * 520;
				return <g key={i} transform={`translate(${x} ${y}) rotate(${d * 160 + i * 30})`} opacity={0.85}>
					<rect x={-50} y={-24} width={100} height={48} rx={6} fill="#8FD1A8" stroke="#2F6B48" strokeWidth={4} />
					<text x={0} y={12} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={28} fill="#2F6B48">₹</text>
				</g>;
			}) : null}
			<rect width={W} height={1920} fill="#E63946" opacity={lossFlash} />
		</svg>
	);
};

const Tower: React.FC<{x: number; top: number; w: number; fill: string; lit: number; seed: number}> = ({x, top, w, fill, lit, seed}) => (
	<g>
		<rect x={x} y={top} width={w} height={GROUND - top} fill={fill} />
		{lit > 0 ? Array.from({length: Math.floor((GROUND - top) / 46)}).map((_, r) => (
			Array.from({length: Math.max(1, Math.floor(w / 34))}).map((__, c) => (
				((r * 7 + c * 3 + seed) % 5) < 3 ? <rect key={`${r}-${c}`} x={x + 10 + c * 34} y={top + 18 + r * 46} width={16} height={20} fill="#FFD66B" opacity={lit * 0.9} /> : null
			))
		)) : null}
	</g>
);

export const DubaiScene: React.FC<{T: Record<string, number>; t: number; D: number}> = ({T, t, D}) => {
	// day -> sunset (perks) -> night (CTA)
	const k1 = interpolate(t, [T.perks - 0.6, T.perks + 0.6], [0, 1], clamp);
	const k2 = interpolate(t, [T.cta - 0.6, T.cta + 0.6], [0, 1], clamp);
	const sky = (day: string, set: string, night: string) => mix(mix(day, set, k1), night, k2);
	const top = sky('#5DB7EC', '#F2875E', '#0B1638');
	const bot = sky('#FFE9C9', '#FFD27A', '#3B2C6B');
	const far = sky('#A9CBE3', '#E79A79', '#232B57');
	const mid = sky('#7FA6C6', '#B9626A', '#151C3F');
	const near = sky('#5A7FA3', '#8A4458', '#0E1330');
	const water = sky('#3FA7D6', '#E08A63', '#1B2457');
	const ground = sky('#EAD3AE', '#E7B989', '#2A2440');
	const lit = k2;
	const sunY = interpolate(k1, [0, 1], [300, 520]);
	const drift = (t - T.peg) * 6;
	// abra boat across the water
	const boatX = ((t - T.peg) * 60) % 1400 - 200;
	return (
		<svg width={W} height={1920} viewBox={`0 0 ${W} 1920`} style={{position: 'absolute', inset: 0}}>
			<defs>
				<linearGradient id="dSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient>
			</defs>
			<rect width={W} height={1920} fill="url(#dSky)" />
			{/* sun / moon */}
			<circle cx={180} cy={sunY} r={70} fill={k2 > 0.5 ? '#F4F1E6' : '#FFD45A'} opacity={1} style={{filter: `drop-shadow(0 0 40px ${k2 > 0.5 ? '#ffffff88' : '#FFB74D'})`}} />
			{k2 > 0 ? Array.from({length: 40}).map((_, i) => <circle key={i} cx={(i * 137) % W} cy={(i * 89) % 600 + 20} r={i % 3 ? 2 : 3} fill="#fff" opacity={k2 * (0.5 + 0.5 * Math.sin(t * 3 + i))} />) : null}
			{k2 < 1 ? <>
				<Cloud x={((t * 14) % 1400) - 200} y={170} s={0.8} o={0.85 * (1 - k2)} />
				<Cloud x={((t * 9 + 600) % 1400) - 200} y={300} s={0.55} o={0.7 * (1 - k2)} />
			</> : null}
			{/* far skyline */}
			<g transform={`translate(${-drift * 0.3} 0)`}>
				{[[-20, 520, 90], [60, 600, 70], [300, 560, 80], [400, 480, 70], [560, 600, 90], [900, 540, 80], [1010, 470, 90]].map(([x, y, w], i) => <Tower key={i} x={x} top={y} w={w} fill={far} lit={lit * 0.6} seed={i} />)}
			</g>
			{/* landmarks */}
			<g transform={`translate(${-drift * 0.6} 0)`}>
				{/* Burj Al Arab */}
				<g transform="translate(70 0)">
					<path d={`M 0 ${GROUND} L 0 250 Q 150 420 120 ${GROUND} Z`} fill={mid} />
					<line x1={-8} y1={240} x2={-8} y2={GROUND} stroke={mid} strokeWidth={10} />
					<line x1={-8} y1={250} x2={60} y2={330} stroke={near} strokeWidth={6} />
				</g>
				{/* Museum of the Future */}
				<g transform="translate(455 420)">
					<ellipse cx={0} cy={0} rx={78} ry={110} fill="none" stroke={mid} strokeWidth={46} />
					<rect x={-40} y={90} width={80} height={GROUND - 510} fill={mid} />
				</g>
				{/* Burj Khalifa */}
				<g transform={`translate(780 ${GROUND})`}>
					<path d="M -66 0 L -66 -330 L -50 -330 L -50 -600 L -36 -600 L -36 -820 L -24 -820 L -24 -980 L -13 -980 L -13 -1090 L -5 -1090 L 0 -1200 L 5 -1090 L 13 -1090 L 13 -980 L 24 -980 L 24 -820 L 36 -820 L 36 -600 L 50 -600 L 50 -330 L 66 -330 L 66 0 Z" fill={near} />
					{lit > 0 ? <circle cx={0} cy={-1200} r={8} fill="#FF5A5A" opacity={0.5 + 0.5 * Math.sin(t * 6)} /> : null}
				</g>
				{/* Dubai Frame */}
				<g transform="translate(985 300)" fill={mid}>
					<rect x={0} y={0} width={34} height={GROUND - 300} />
					<rect x={86} y={0} width={34} height={GROUND - 300} />
					<rect x={0} y={0} width={120} height={30} />
				</g>
				{[[180, 640, 110], [610, 560, 100], [860, 680, 100]].map(([x, y, w], i) => <Tower key={i} x={x} top={y} w={w} fill={near} lit={lit} seed={i + 4} />)}
			</g>
			{/* water + boat */}
			<rect x={0} y={GROUND - 110} width={W} height={110} fill={water} />
			{[0, 1, 2, 3].map((i) => <line key={i} x1={((t * 40 + i * 300) % 1300) - 150} y1={GROUND - 80 + i * 18} x2={((t * 40 + i * 300) % 1300) - 70} y2={GROUND - 80 + i * 18} stroke="#ffffff" strokeOpacity={0.5} strokeWidth={5} strokeLinecap="round" />)}
			<g transform={`translate(${boatX} ${GROUND - 62})`}>
				<path d="M -70 0 L 70 0 L 52 26 L -52 26 Z" fill="#8B5A2B" stroke="#3E2A14" strokeWidth={4} />
				<rect x={-46} y={-34} width={92} height={34} rx={6} fill="#F1E3C6" stroke="#3E2A14" strokeWidth={4} />
			</g>
			{/* promenade */}
			<rect x={0} y={GROUND} width={W} height={1920 - GROUND} fill={ground} />
			<rect x={0} y={GROUND} width={W} height={14} fill={mix(ground, '#000000', 0.15)} />
			{/* palms */}
			{[[1000, 1.0], [880, 0.8]].map(([x, s], i) => (
				<g key={i} transform={`translate(${x} ${GROUND + 10}) scale(${s})`}>
					<path d="M -10 0 Q 10 -160 0 -300 L 14 -300 Q 26 -160 12 0 Z" fill="#8A6A44" />
					{[-150, -110, -60, -20, 20, 60].map((a, j) => (
						<path key={j} transform={`translate(6 -300) rotate(${a + Math.sin(t * 1.5 + j) * 4})`} d="M 0 0 Q 70 -30 150 10 Q 70 -8 0 0 Z" fill={sky('#2F9E5B', '#3E7A4A', '#1A3B33')} />
					))}
				</g>
			))}
			{/* fireworks at night */}
			{k2 > 0.6 ? [0, 1, 2].map((i) => {
				const ph = ((t - T.cta) * 0.6 + i * 0.33) % 1;
				const cx = [300, 620, 900][i], cy = [180, 120, 220][i];
				const r = ph * 120;
				return <g key={i} opacity={(1 - ph) * k2}>{Array.from({length: 12}).map((_, j) => {
					const a = (j / 12) * Math.PI * 2;
					return <line key={j} x1={cx + Math.cos(a) * r * 0.5} y1={cy + Math.sin(a) * r * 0.5} x2={cx + Math.cos(a) * r} y2={cy + Math.sin(a) * r} stroke={['#FFD23F', '#FF6B9A', '#7BDFF2'][i]} strokeWidth={6} strokeLinecap="round" />;
				})}</g>;
			}) : null}
		</svg>
	);
};

export const Plane: React.FC<{t0: number; t: number}> = ({t0, t}) => {
	const p = interpolate(t, [t0 - 0.5, t0 + 1.1], [0, 1], clamp);
	if (p <= 0 || p >= 1) return null;
	const x = -300 + p * 1700, y = 260 - Math.sin(p * Math.PI) * 60;
	return (
		<svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
			<path d={`M ${x - 600} ${y + 10} L ${x - 40} ${y + 6}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
			<g transform={`translate(${x} ${y}) rotate(-6)`}>
				<path d="M -90 0 Q -80 -18 0 -16 L 70 -14 Q 100 -8 100 0 Q 100 8 70 10 L -80 10 Z" fill="#fff" stroke="#14161B" strokeWidth={6} />
				<path d="M -10 -4 L -50 -70 L -20 -70 L 30 -4 Z" fill="#E63946" stroke="#14161B" strokeWidth={5} />
				<path d="M -10 6 L -40 56 L -14 56 L 26 6 Z" fill="#E63946" stroke="#14161B" strokeWidth={5} />
				<path d="M -80 -2 L -100 -44 L -78 -44 L -60 -6 Z" fill="#1F9D74" stroke="#14161B" strokeWidth={5} />
				{[0, 1, 2, 3].map((i) => <circle key={i} cx={10 + i * 18} cy={-5} r={4} fill="#5DB7EC" />)}
			</g>
		</svg>
	);
};

export const Backdrop: React.FC<{T: Record<string, number>; D: number}> = ({T, D}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	// slide from bank to Dubai at the peg
	const sw = interpolate(t, [T.peg - 0.15, T.peg + 0.65], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const secret = interpolate(t, [T.secret - 0.1, T.secret + 0.3, T.peg - 0.3, T.peg], [0, 1, 1, 0], clamp);
	return (
		<AbsoluteFill>
			{sw < 1 ? <AbsoluteFill style={{transform: `translateX(${-sw * W}px)`}}><BankScene T={T} t={t} /></AbsoluteFill> : null}
			{sw > 0 ? <AbsoluteFill style={{transform: `translateX(${(1 - sw) * W}px)`}}><DubaiScene T={T} t={t} D={D} /></AbsoluteFill> : null}
			{/* "secret" spotlight */}
			{secret > 0 ? <AbsoluteFill style={{background: 'radial-gradient(circle at 26% 44%, rgba(10,14,30,0) 0px, rgba(10,14,30,0) 260px, rgba(10,14,30,0.82) 520px)', opacity: secret}} /> : null}
			<Plane t0={T.peg} t={t} />
		</AbsoluteFill>
	);
};
