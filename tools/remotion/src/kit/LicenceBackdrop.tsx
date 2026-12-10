import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {Cloud, DubaiScene} from './Backdrop';

// Illustrated, animated backgrounds for the UAE-driving-licence reel.
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const W = 1080;
const GROUND = 1268;
const INK = '#14161B';

const Car: React.FC<{x: number; y: number; s?: number; color?: string; t: number; tag?: string}> = ({x, y, s = 1, color = '#E63946', t, tag}) => {
	const bob = Math.sin(t * 18) * 1.5;
	const spin = (t * 900) % 360;
	return (
		<g transform={`translate(${x} ${y + bob}) scale(${s})`}>
			<ellipse cx={0} cy={6} rx={150} ry={12} fill="rgba(0,0,0,0.18)" />
			<path d="M -140 -20 L -140 -60 Q -136 -76 -116 -80 L -70 -84 L -30 -132 Q -20 -140 0 -140 L 70 -140 Q 90 -140 102 -126 L 136 -84 Q 150 -80 150 -64 L 150 -20 Z" fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
			<path d="M -52 -86 L -22 -124 L 30 -124 L 30 -86 Z" fill="#BFE6FF" stroke={INK} strokeWidth={5} />
			<path d="M 42 -86 L 42 -124 L 88 -124 L 116 -86 Z" fill="#BFE6FF" stroke={INK} strokeWidth={5} />
			<rect x={136} y={-70} width={14} height={14} rx={4} fill="#FFE27A" stroke={INK} strokeWidth={3} />
			{tag ? <g><rect x={-118} y={-66} width={86} height={30} rx={8} fill="#fff" stroke={INK} strokeWidth={4} /><text x={-75} y={-43} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={18} fill={INK}>{tag}</text></g> : null}
			{[-82, 92].map((wx) => (
				<g key={wx} transform={`translate(${wx} -18) rotate(${spin})`}>
					<circle r={34} fill="#23262D" stroke={INK} strokeWidth={6} />
					<circle r={14} fill="#C9CED6" />
					<line x1={-14} y1={0} x2={14} y2={0} stroke={INK} strokeWidth={4} />
				</g>
			))}
		</g>
	);
};

// Desert highway (hook) or green countryside (tourist drive)
const RoadScene: React.FC<{t: number; green?: boolean; car?: boolean}> = ({t, green, car}) => {
	const sky0 = green ? '#6EC3F2' : '#F6B26B', sky1 = green ? '#E3F5FF' : '#FFE8C2';
	const hill1 = green ? '#8FCB7A' : '#F0C58C', hill2 = green ? '#5FAE5F' : '#E3A867';
	const dash = (t * 900) % 160;
	return (
		<svg width={W} height={1920} viewBox={`0 0 ${W} 1920`} style={{position: 'absolute', inset: 0}}>
			<defs><linearGradient id={`rs${green ? 1 : 0}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky0} /><stop offset="1" stopColor={sky1} /></linearGradient></defs>
			<rect width={W} height={1920} fill={`url(#rs${green ? 1 : 0})`} />
			<circle cx={860} cy={260} r={90} fill="#FFD45A" style={{filter: 'drop-shadow(0 0 40px #FFB74D)'}} />
			<Cloud x={((t * 16) % 1400) - 200} y={200} s={0.8} />
			<Cloud x={((t * 10 + 700) % 1400) - 200} y={360} s={0.55} o={0.7} />
			{!green ? (
				<g fill="#E7B98A" transform={`translate(${-((t * 8) % 200)} 0)`}>
					{[[60, 900, 60], [140, 840, 40], [200, 960, 70], [700, 880, 50], [770, 800, 36], [820, 930, 60], [1100, 870, 60]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={1100 - y} />)}
					<path d="M 470 1100 L 470 780 L 480 780 L 486 700 L 492 780 L 502 780 L 502 1100 Z" />
				</g>
			) : (
				<g transform={`translate(${-((t * 10) % 300)} 0)`}>
					{[0, 1, 2, 3, 4].map((i) => (
						<g key={i} transform={`translate(${i * 300 + 120} 1010)`}>
							<rect x={-6} y={-40} width={12} height={60} fill="#7A5A3A" />
							<circle cx={0} cy={-70} r={46} fill="#3E8F4E" />
						</g>
					))}
				</g>
			)}
			<path d={`M 0 1120 Q 270 ${green ? 980 : 1040} 540 1100 T 1080 1080 L 1080 1300 L 0 1300 Z`} fill={hill1} />
			<path d={`M 0 1180 Q 300 ${green ? 1080 : 1120} 650 1170 T 1080 1150 L 1080 1300 L 0 1300 Z`} fill={hill2} />
			{/* road */}
			<rect x={0} y={1190} width={W} height={150} fill="#3B3F48" />
			<rect x={0} y={1190} width={W} height={10} fill="#E8E2D2" />
			<rect x={0} y={1330} width={W} height={10} fill="#E8E2D2" />
			{Array.from({length: 9}).map((_, i) => <rect key={i} x={i * 160 - dash} y={1260} width={90} height={12} rx={6} fill="#F6D45B" />)}
			<rect x={0} y={1340} width={W} height={1920 - 1340} fill={green ? '#79B86A' : '#E9C796'} />
			{car ? <Car x={760} y={1300} s={1.05} t={t} color="#E63946" tag="RENTAL" /> : null}
		</svg>
	);
};

// Driving-test yard: overcast while it's "romba kashtam", sunny once you pass
const TestYard: React.FC<{T: Record<string, number>; t: number}> = ({T, t}) => {
	const pass = interpolate(t, [T.aana - 0.1, T.aana + 0.5], [0, 1], clamp);
	const fall = interpolate(t, [T.kashtam, T.kashtam + 0.35], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
	const flash = interpolate(t, [T.kashtam, T.kashtam + 0.08, T.kashtam + 0.6], [0, 0.3, 0], clamp);
	const mixc = (a: string, b: string) => {
		const pa = a.match(/\w\w/g)!.map((h) => parseInt(h, 16)), pb = b.match(/\w\w/g)!.map((h) => parseInt(h, 16));
		return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * pass).toString(16).padStart(2, '0')).join('');
	};
	return (
		<svg width={W} height={1920} viewBox={`0 0 ${W} 1920`} style={{position: 'absolute', inset: 0}}>
			<defs><linearGradient id="ty" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixc('#8E9AAB', '#5DB7EC')} /><stop offset="1" stopColor={mixc('#D5DAE1', '#FFF0D2')} /></linearGradient></defs>
			<rect width={W} height={1920} fill="url(#ty)" />
			{pass > 0 ? (
				<g opacity={pass} transform={`rotate(${t * 12} 540 300)`}>
					{Array.from({length: 12}).map((_, i) => <path key={i} d="M 540 300 L 1640 220 L 1640 380 Z" fill="#FFE9A8" opacity={0.35} transform={`rotate(${i * 30} 540 300)`} />)}
				</g>
			) : null}
			<circle cx={540} cy={300} r={80} fill="#FFD45A" opacity={pass} />
			<Cloud x={((t * 20) % 1400) - 200} y={180} s={1.1} o={0.95 - pass * 0.4} />
			<Cloud x={((t * 14 + 600) % 1400) - 200} y={330} s={0.8} o={0.9 - pass * 0.4} />
			{/* building with sign */}
			<rect x={560} y={760} width={480} height={440} fill="#E9E3D6" stroke="#9AA0A8" strokeWidth={6} />
			<rect x={600} y={700} width={400} height={84} rx={12} fill="#1D3557" />
			<text x={800} y={756} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={40} fill="#fff" letterSpacing="6">DRIVING TEST</text>
			{[0, 1, 2].map((i) => <rect key={i} x={600 + i * 140} y={830} width={100} height={90} fill="#BFD8EE" stroke="#9AA0A8" strokeWidth={5} />)}
			{/* fence */}
			{Array.from({length: 22}).map((_, i) => <rect key={i} x={i * 50} y={1110} width={10} height={90} fill="#B8BEC6" />)}
			<rect x={0} y={1130} width={W} height={8} fill="#B8BEC6" />
			{/* tarmac */}
			<rect x={0} y={1200} width={W} height={1920 - 1200} fill="#4A4F58" />
			{Array.from({length: 7}).map((_, i) => <rect key={i} x={i * 170 + 20} y={1250} width={12} height={110} fill="#F2F2F2" transform={`skewX(-20)`} />)}
			{/* cones */}
			{[[620, 1240], [760, 1250], [900, 1240], [1020, 1260]].map(([x, y], i) => {
				const r = i % 2 ? 80 : -80;
				return (
					<g key={i} transform={`translate(${x} ${y}) rotate(${fall * r * (i === 3 ? 0 : 1)})`}>
						<path d="M -26 0 L -8 -80 L 8 -80 L 26 0 Z" fill="#FF7A1A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
						<rect x={-17} y={-48} width={34} height={12} fill="#fff" />
						<rect x={-36} y={-4} width={72} height={12} rx={4} fill="#FF7A1A" stroke={INK} strokeWidth={5} />
					</g>
				);
			})}
			<rect width={W} height={1920} fill="#E63946" opacity={flash} />
		</svg>
	);
};

// Airport: terminal, tower, runway, a plane landing
const AirportScene: React.FC<{T: Record<string, number>; t: number}> = ({T, t}) => {
	const p = interpolate(t, [T.tourist - 0.2, T.land + 0.5], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
	const px = interpolate(p, [0, 1], [1250, 420]);
	const py = interpolate(p, [0, 1], [250, 1150]);
	const roll = interpolate(t, [T.land + 0.5, T.land + 2], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
	return (
		<svg width={W} height={1920} viewBox={`0 0 ${W} 1920`} style={{position: 'absolute', inset: 0}}>
			<defs><linearGradient id="as" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4FA8E0" /><stop offset="1" stopColor="#DDF1FF" /></linearGradient></defs>
			<rect width={W} height={1920} fill="url(#as)" />
			<Cloud x={((t * 14) % 1400) - 200} y={220} s={0.9} />
			<Cloud x={((t * 9 + 650) % 1400) - 200} y={420} s={0.6} o={0.8} />
			{/* tower */}
			<rect x={120} y={640} width={50} height={480} fill="#D6DCE4" stroke="#8C96A3" strokeWidth={5} />
			<path d="M 80 600 L 210 600 L 190 660 L 100 660 Z" fill="#2E4057" />
			<rect x={70} y={580} width={150} height={24} rx={6} fill="#D6DCE4" stroke="#8C96A3" strokeWidth={5} />
			{/* terminal */}
			<path d="M 240 1120 L 240 900 Q 640 800 1080 900 L 1080 1120 Z" fill="#E8EEF5" stroke="#8C96A3" strokeWidth={6} />
			{Array.from({length: 10}).map((_, i) => <rect key={i} x={270 + i * 82} y={950} width={60} height={130} fill="#9CC8EA" stroke="#8C96A3" strokeWidth={4} />)}
			<rect x={520} y={860} width={300} height={56} rx={10} fill="#F2B321" />
			<text x={670} y={899} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={30} fill={INK} letterSpacing="4">ARRIVALS</text>
			{/* runway */}
			<rect x={0} y={1120} width={W} height={1920 - 1120} fill="#8BC07A" />
			<rect x={0} y={1180} width={W} height={150} fill="#4A4F58" />
			{Array.from({length: 8}).map((_, i) => <rect key={i} x={i * 150 + 30} y={1250} width={80} height={10} fill="#fff" />)}
			{/* plane */}
			<g transform={`translate(${px - roll * 260} ${py}) rotate(${(1 - p) * 18}) scale(${0.9 + p * 0.5})`}>
				<path d="M -150 0 Q -135 -30 0 -28 L 120 -24 Q 168 -14 168 0 Q 168 14 120 18 L -135 18 Z" fill="#fff" stroke={INK} strokeWidth={7} />
				<path d="M -20 -6 L -80 -110 L -34 -110 L 50 -6 Z" fill="#1F9D74" stroke={INK} strokeWidth={6} />
				<path d="M -20 10 L -66 90 L -24 90 L 44 10 Z" fill="#1F9D74" stroke={INK} strokeWidth={6} />
				<path d="M -130 -4 L -164 -74 L -128 -74 L -100 -10 Z" fill="#E63946" stroke={INK} strokeWidth={6} />
				{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={-10 + i * 26} cy={-8} r={6} fill="#5DB7EC" />)}
				<circle cx={-40} cy={30} r={12} fill={INK} opacity={p > 0.6 ? 1 : 0} />
				<circle cx={60} cy={30} r={12} fill={INK} opacity={p > 0.6 ? 1 : 0} />
			</g>
		</svg>
	);
};

// Suburb street for "settle permanently"
const HomeScene: React.FC<{t: number}> = ({t}) => {
	const houses = [[40, '#F4A261', '#9C4F2B'], [300, '#A8DADC', '#2E4057'], [560, '#FFE5A3', '#B5651D'], [820, '#F7C6C7', '#7A3B4E']] as const;
	return (
		<svg width={W} height={1920} viewBox={`0 0 ${W} 1920`} style={{position: 'absolute', inset: 0}}>
			<defs><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F7A86B" /><stop offset="1" stopColor="#FFE8CC" /></linearGradient></defs>
			<rect width={W} height={1920} fill="url(#hs)" />
			<circle cx={200} cy={380} r={80} fill="#FFD45A" />
			<Cloud x={((t * 12) % 1400) - 200} y={240} s={0.8} />
			{houses.map(([x, wall, roof], i) => (
				<g key={i} transform={`translate(${x} 0)`}>
					<rect x={0} y={880} width={220} height={320} fill={wall} stroke={INK} strokeWidth={6} />
					<path d="M -20 890 L 110 760 L 240 890 Z" fill={roof} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
					<rect x={80} y={1060} width={60} height={140} fill="#6B4E2E" stroke={INK} strokeWidth={5} />
					<rect x={24} y={930} width={56} height={56} fill="#FFF6C9" stroke={INK} strokeWidth={5} />
					<rect x={140} y={930} width={56} height={56} fill="#FFF6C9" stroke={INK} strokeWidth={5} />
				</g>
			))}
			<rect x={0} y={1200} width={W} height={1920 - 1200} fill="#9BC77E" />
			<rect x={0} y={1230} width={W} height={110} fill="#4A4F58" />
			{/* moving van */}
			<g transform={`translate(${interpolate(Math.sin(t * 0.7), [-1, 1], [740, 780])} 1320)`}>
				<rect x={-130} y={-150} width={190} height={130} rx={10} fill="#fff" stroke={INK} strokeWidth={6} />
				<text x={-35} y={-75} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={26} fill={INK}>MOVING</text>
				<path d="M 60 -110 L 120 -110 L 150 -60 L 150 -20 L 60 -20 Z" fill="#F2B321" stroke={INK} strokeWidth={6} />
				{[-80, 100].map((wx) => <circle key={wx} cx={wx} cy={-18} r={28} fill="#23262D" stroke={INK} strokeWidth={6} />)}
			</g>
		</svg>
	);
};


// Road trip through cities: the road keeps scrolling, landmark layers slide in per city
const Statue: React.FC<{x: number}> = ({x}) => (
	<g transform={`translate(${x} 0)`} fill="#6FB7A0" stroke="#2F6F5E" strokeWidth={5} strokeLinejoin="round">
		<rect x={-60} y={980} width={120} height={210} fill="#C9B79A" stroke="#8C7A5E" />
		<path d="M -34 980 L -26 800 Q 0 770 26 800 L 34 980 Z" />
		<circle cx={0} cy={770} r={26} />
		{[-40, -20, 0, 20, 40].map((a) => <line key={a} x1={0} y1={760} x2={Math.sin((a * Math.PI) / 180) * 50} y2={760 - Math.cos((a * Math.PI) / 180) * 50} />)}
		<path d="M 18 800 L 40 680 L 54 684 L 34 806 Z" />
		<path d="M 36 680 L 58 684 L 54 660 L 40 658 Z" fill="#F2B321" stroke="#B07A12" />
		<path d="M 47 658 Q 36 630 50 610 Q 66 634 52 658 Z" fill="#FF8A3D" stroke="#C4501A" />
	</g>
);
const BigBen: React.FC<{x: number}> = ({x}) => (
	<g transform={`translate(${x} 0)`} stroke="#6B5733" strokeWidth={5} strokeLinejoin="round">
		<rect x={-50} y={760} width={100} height={430} fill="#D8B878" />
		<rect x={-58} y={690} width={116} height={90} fill="#E3C68A" />
		<circle cx={0} cy={735} r={36} fill="#FFF7E0" />
		<line x1={0} y1={735} x2={0} y2={710} stroke="#14161B" strokeWidth={5} />
		<line x1={0} y1={735} x2={18} y2={742} stroke="#14161B" strokeWidth={5} />
		<path d="M -58 690 L 0 560 L 58 690 Z" fill="#5C6B7A" />
		<line x1={0} y1={560} x2={0} y2={520} />
		<rect x={70} y={960} width={300} height={230} fill="#D8B878" />
		{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={90 + i * 56} y={1000} width={30} height={60} fill="#B99A5C" />)}
	</g>
);
const PhoneBox: React.FC<{x: number}> = ({x}) => (
	<g transform={`translate(${x} 0)`} stroke="#14161B" strokeWidth={5}>
		<rect x={-34} y={1050} width={68} height={140} rx={6} fill="#D7263D" />
		<rect x={-22} y={1074} width={44} height={70} fill="#FFE9A8" />
	</g>
);
const Eiffel: React.FC<{x: number}> = ({x}) => (
	<g transform={`translate(${x} 0)`} fill="#8C6A4A" stroke="#5A422C" strokeWidth={4} strokeLinejoin="round">
		<path d="M -130 1190 Q -60 960 -22 640 L -8 520 L 0 470 L 8 520 L 22 640 Q 60 960 130 1190 L 80 1190 Q 40 1080 0 1080 Q -40 1080 -80 1190 Z" />
		<rect x={-70} y={950} width={140} height={22} />
		<rect x={-34} y={760} width={68} height={16} />
	</g>
);
const Pagoda: React.FC<{x: number}> = ({x}) => (
	<g transform={`translate(${x} 0)`} stroke="#14161B" strokeWidth={5} strokeLinejoin="round">
		{[0, 1, 2, 3].map((i) => (
			<g key={i}>
				<rect x={-60 + i * 10} y={1110 - i * 100} width={120 - i * 20} height={80} fill="#F6E7CF" />
				<path d={`M ${-110 + i * 14} ${1110 - i * 100} Q 0 ${1080 - i * 100} ${110 - i * 14} ${1110 - i * 100} L ${84 - i * 14} ${1090 - i * 100} L ${-84 + i * 14} ${1090 - i * 100} Z`} fill="#C8323C" />
			</g>
		))}
		<line x1={0} y1={790} x2={0} y2={720} />
		<rect x={-60} y={1110} width={120} height={80} fill="#F6E7CF" />
	</g>
);
const Blossom: React.FC<{x: number}> = ({x}) => (
	<g transform={`translate(${x} 0)`}>
		<path d="M -8 1190 Q -2 1100 -20 1040 L 0 1040 Q 14 1100 10 1190 Z" fill="#6B4E2E" />
		{[[-40, 1020, 50], [20, 1000, 56], [60, 1040, 40], [-10, 970, 44]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#F7B6C8" stroke="#D97D9B" strokeWidth={4} />)}
	</g>
);
const Towers: React.FC<{items: number[][]; fill: string}> = ({items, fill}) => (
	<g>{items.map(([x, top, w], i) => (
		<g key={i}>
			<rect x={x} y={top} width={w} height={1190 - top} fill={fill} />
			{Array.from({length: Math.floor((1190 - top) / 50)}).map((_, r) => <rect key={r} x={x + 12} y={top + 16 + r * 50} width={w - 24} height={14} fill="#ffffff" opacity={0.25} />)}
		</g>
	))}</g>
);

const WorldDrive: React.FC<{T: Record<string, number>; t: number}> = ({T, t}) => {
	const stops = [T.drive1, T.ny - 0.25, T.london - 0.25, T.eu - 0.25, T.asia - 0.15];
	let prog = 0;
	for (let i = 1; i < stops.length; i++) prog += interpolate(t, [stops[i] - 0.35, stops[i] + 0.35], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const skies = [['#F6B26B', '#FFE8C2'], ['#5FA8E8', '#DDEFFF'], ['#8FA3B8', '#E3E8EE'], ['#7EC3F0', '#EAF6FF'], ['#F49A7A', '#FFE3C9']];
	const k = Math.min(prog, skies.length - 1), i0 = Math.floor(k), f = k - i0, i1 = Math.min(i0 + 1, skies.length - 1);
	const mix = (a: string, b: string) => {
		const pa = a.match(/\w\w/g)!.map((h) => parseInt(h, 16)), pb = b.match(/\w\w/g)!.map((h) => parseInt(h, 16));
		return '#' + pa.map((v, j) => Math.round(v + (pb[j] - v) * f).toString(16).padStart(2, '0')).join('');
	};
	const top = mix(skies[i0][0], skies[i1][0]), bot = mix(skies[i0][1], skies[i1][1]);
	const cam = prog * W + (t - T.drive1) * 25;
	const dash = (t * 1100) % 160;
	const layer = (i: number, el: React.ReactNode) => {
		const x = i * W - cam;
		if (x < -W * 1.2 || x > W * 1.2) return null;
		return <g key={i} transform={`translate(${x} 0)`}>{el}</g>;
	};
	return (
		<svg width={W} height={1920} viewBox={`0 0 ${W} 1920`} style={{position: 'absolute', inset: 0}}>
			<defs><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
			<rect width={W} height={1920} fill="url(#wd)" />
			<Cloud x={((t * 30) % 1400) - 200} y={260} s={0.8} />
			<Cloud x={((t * 22 + 700) % 1400) - 200} y={420} s={0.55} o={0.7} />
			{layer(0, <g>
				<path d="M 0 1190 Q 300 1040 600 1190 Z M 400 1190 Q 760 1010 1100 1190 Z" fill="#E7B98A" />
				<path d="M 820 1190 L 820 860 L 834 860 L 842 720 L 850 860 L 864 860 L 864 1190 Z" fill="#D9A777" />
			</g>)}
			{layer(1, <g><Towers items={[[60, 760, 110], [190, 820, 90], [560, 700, 100], [690, 800, 120], [960, 760, 100]]} fill="#7D93AE" />
				<path d="M 400 1190 L 400 760 L 420 760 L 420 680 L 440 680 L 446 560 L 452 680 L 472 680 L 472 760 L 492 760 L 492 1190 Z" fill="#5F7491" />
				<Statue x={860} /></g>)}
			{layer(2, <g><Towers items={[[620, 880, 100], [930, 840, 120]]} fill="#9AA6B4" /><BigBen x={300} /><PhoneBox x={800} /></g>)}
			{layer(3, <g>
				{[[40, '#F4A261'], [150, '#A8DADC'], [260, '#FFE5A3'], [370, '#F7C6C7']].map(([x, c], i) => <g key={i}><rect x={x as number} y={960} width={100} height={230} fill={c as string} stroke="#14161B" strokeWidth={4} /><path d={`M ${x} 960 L ${(x as number) + 50} 900 L ${(x as number) + 100} 960 Z`} fill="#9C4F2B" stroke="#14161B" strokeWidth={4} /></g>)}
				<Eiffel x={760} /></g>)}
			{layer(4, <g>
				<path d="M 380 1190 L 700 760 Q 740 720 780 760 L 1100 1190 Z" fill="#8BA4C4" />
				<path d="M 640 840 L 700 760 Q 740 720 780 760 L 840 840 Q 800 820 770 850 Q 740 820 710 850 Q 680 820 640 840 Z" fill="#fff" />
				<Pagoda x={240} /><Blossom x={900} /></g>)}
			<rect x={0} y={1180} width={W} height={20} fill="#9BC77E" />
			<rect x={0} y={1190} width={W} height={150} fill="#3B3F48" />
			<rect x={0} y={1190} width={W} height={10} fill="#E8E2D2" />
			<rect x={0} y={1330} width={W} height={10} fill="#E8E2D2" />
			{Array.from({length: 9}).map((_, j) => <rect key={j} x={j * 160 - dash} y={1262} width={90} height={12} rx={6} fill="#F6D45B" />)}
			<rect x={0} y={1340} width={W} height={1920 - 1340} fill="#79B86A" />
		</svg>
	);
};

export const LicenceBackdrop: React.FC<{T: Record<string, number>; D: number}> = ({T, D}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scenes: {t: number; el: React.ReactNode}[] = [
		{t: 0, el: <RoadScene t={t} />},
		{t: T.uae, el: <TestYard T={T} t={t} />},
		{t: T.drive1, el: <WorldDrive T={T} t={t} />},
		{t: T.tourist, el: <AirportScene T={T} t={t} />},
		{t: T.rent, el: <RoadScene t={t} green />},
		{t: T.but, el: <HomeScene t={t} />},
		{t: T.cta, el: <DubaiScene T={{peg: T.cta, perks: T.cta + 1, cta: T.dubai}} t={t} D={D} />},
	];
	let i = 0;
	while (i + 1 < scenes.length && scenes[i + 1].t - 0.15 <= t) i++;
	const sw = interpolate(t, [scenes[i].t - 0.15, scenes[i].t + 0.5], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	return (
		<AbsoluteFill>
			{i > 0 && sw < 1 ? <AbsoluteFill style={{transform: `translateX(${-sw * W}px)`}}>{scenes[i - 1].el}</AbsoluteFill> : null}
			<AbsoluteFill style={{transform: `translateX(${i > 0 ? (1 - sw) * W : 0}px)`}}>{scenes[i].el}</AbsoluteFill>
		</AbsoluteFill>
	);
};
