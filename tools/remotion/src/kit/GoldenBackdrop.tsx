import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {DubaiScene} from './Backdrop';

// Backgrounds for the Golden Visa reel: cinema stage (hook), gold room (categories), Dubai (rest).
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const W = 1080;

const Stage: React.FC<{t: number}> = ({t}) => {
	const sway = Math.sin(t * 1.3) * 6;
	return (
		<svg width={W} height={1920} viewBox={`0 0 ${W} 1920`} style={{position: 'absolute', inset: 0}}>
			<defs>
				<radialGradient id="stg" cx="0.5" cy="0.45" r="0.7"><stop offset="0" stopColor="#3A1F5C" /><stop offset="1" stopColor="#0E0A1F" /></radialGradient>
				<linearGradient id="cur" x1="0" y1="0" x2="1" y2="0">
					{Array.from({length: 9}).map((_, i) => <stop key={i} offset={i / 8} stopColor={i % 2 ? '#7A0F1E' : '#B3192E'} />)}
				</linearGradient>
				<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4C2" stopOpacity="0.55" /><stop offset="1" stopColor="#FFF4C2" stopOpacity="0" /></linearGradient>
			</defs>
			<rect width={W} height={1920} fill="url(#stg)" />
			{/* spotlight beams */}
			{[180, 540, 900].map((x, i) => (
				<path key={i} d={`M ${x - 40 + sway * (i - 1)} 0 L ${x + 40 + sway * (i - 1)} 0 L ${x + 230} 1220 L ${x - 230} 1220 Z`} fill="url(#beam)" opacity={0.5 + 0.2 * Math.sin(t * 2 + i)} />
			))}
			{/* stage floor */}
			<path d="M 0 1180 L 1080 1180 L 1080 1920 L 0 1920 Z" fill="#4A2A18" />
			{Array.from({length: 10}).map((_, i) => <line key={i} x1={0} y1={1200 + i * 40} x2={W} y2={1200 + i * 40} stroke="#3A2012" strokeWidth={4} />)}
			<rect x={0} y={1170} width={W} height={20} fill="#E2B33C" />
			{/* curtains */}
			<path d={`M 0 0 L 190 0 Q ${150 + sway} 600 ${120 + sway} 1180 L 0 1180 Z`} fill="url(#cur)" />
			<path d={`M 1080 0 L 890 0 Q ${930 - sway} 600 ${960 - sway} 1180 L 1080 1180 Z`} fill="url(#cur)" />
			<path d="M 0 0 L 1080 0 L 1080 110 Q 900 170 720 110 Q 540 170 360 110 Q 180 170 0 110 Z" fill="#9A1426" />
			{/* marquee bulbs */}
			{Array.from({length: 22}).map((_, i) => <circle key={i} cx={25 + i * 49} cy={150} r={10} fill="#FFD66B" opacity={(i + Math.floor(t * 6)) % 2 ? 1 : 0.35} style={{filter: 'drop-shadow(0 0 8px #FFD66B)'}} />)}
			{/* floating sparkles */}
			{Array.from({length: 24}).map((_, i) => {
				const y = 1150 - (((t * 60 + i * 97) % 1000));
				return <circle key={i} cx={(i * 131) % W} cy={y} r={i % 3 ? 4 : 6} fill="#FFD23F" opacity={0.6} />;
			})}
		</svg>
	);
};

const GoldRoom: React.FC<{t: number; t0: number}> = ({t, t0}) => {
	const icons = ['🩺', '🎓', '🔬', '🎮', '🎬', '📱', '🏅'];
	return (
		<svg width={W} height={1920} viewBox={`0 0 ${W} 1920`} style={{position: 'absolute', inset: 0}}>
			<defs>
				<linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B2545" /><stop offset="1" stopColor="#13315C" /></linearGradient>
				<radialGradient id="gg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#F2C14E" stopOpacity="0.45" /><stop offset="1" stopColor="#F2C14E" stopOpacity="0" /></radialGradient>
			</defs>
			<rect width={W} height={1920} fill="url(#gr)" />
			<g transform={`rotate(${(t - t0) * 8} 540 640)`} opacity={0.5}>
				{Array.from({length: 16}).map((_, i) => <path key={i} d="M 540 640 L 1700 560 L 1700 720 Z" fill="#F2C14E" opacity={0.12} transform={`rotate(${i * 22.5} 540 640)`} />)}
			</g>
			<circle cx={540} cy={640} r={520} fill="url(#gg)" />
			{Array.from({length: 14}).map((_, i) => {
				const y = 1250 - (((t - t0) * 40 + i * 113) % 1250);
				return <text key={i} x={(i * 157 + 60) % W} y={y} fontSize={54} opacity={0.18} textAnchor="middle">{icons[i % icons.length]}</text>;
			})}
			{/* podium floor */}
			<rect x={0} y={1200} width={W} height={720} fill="#0A1C36" />
			<ellipse cx={300} cy={1210} rx={360} ry={40} fill="#F2C14E" opacity={0.25} />
			<rect x={0} y={1196} width={W} height={8} fill="#F2C14E" opacity={0.7} />
		</svg>
	);
};

export const GoldenBackdrop: React.FC<{T: Record<string, number>; D: number}> = ({T, D}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const dubai = <DubaiScene T={{peg: T.aama, perks: T.routes, cta: T.share}} t={t} D={D} />;
	const scenes: {t: number; el: React.ReactNode}[] = [
		{t: 0, el: <Stage t={t} />},
		{t: T.aama, el: dubai},
		{t: T.c1, el: <GoldRoom t={t} t0={T.c1} />},
		{t: T.routes, el: dubai},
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
