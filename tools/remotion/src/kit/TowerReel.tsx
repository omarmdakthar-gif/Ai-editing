import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {INK, GOLD, SORA, JAK, clamp, useSpringAt, Character, Captions, CartoonReelProps} from './CartoonReel';
import {Burst, EmojiPop} from './GoldenReel';

// A band of floors on the photo (photo pixel coords, 1450x2576)
export type Band = {t0: number; t1: number; y1: number; y2: number; x1: number; x2: number; label: string; color?: string; icon?: string; title?: string; head?: string; note?: string; line?: boolean};
export type Cam = {t: number; z: number; f: number}; // zoom, photo y to keep at screen y 820
export type TowerReelProps = CartoonReelProps & {photo: string; bands: Band[]; cams: Cam[]; ruler: {t0: number; t1: number}; pops: [number, string][]};

const PW = 1450, PH = 2576, S0 = 1080 / PW;
const YEL = '#FFD23F';

const camAt = (cams: Cam[], t: number) => {
	let i = 0;
	while (i < cams.length - 1 && cams[i + 1].t <= t) i++;
	const a = cams[i], b = cams[Math.min(i + 1, cams.length - 1)];
	if (a === b || t <= a.t) return {z: a.z, f: a.f};
	// ease into the next keyframe over 0.7 s before it
	const k = interpolate(t, [b.t - 0.7, b.t], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	return {z: a.z + (b.z - a.z) * k, f: a.f + (b.f - a.f) * k};
};

const BandMark: React.FC<{b: Band; t: number; z: number}> = ({b, t, z}) => {
	if (t < b.t0 || t > b.t1 + 0.3) return null;
	const draw = interpolate(t, [b.t0, b.t0 + 0.45], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	const out = interpolate(t, [b.t1, b.t1 + 0.3], [1, 0], clamp);
	const col = b.color ?? YEL;
	const sw = 7 / z;
	const w = b.x2 - b.x1, h = Math.max(b.y2 - b.y1, 6);
	const per = 2 * (w + h);
	const tagX = b.x2 + 18 / z;
	const fs = 40 / z;
	if (b.line) {
		// vertical bracket (used for tall ranges / spire)
		return (
			<g opacity={out}>
				<line x1={b.x2 + 30 / z} y1={b.y2} x2={b.x2 + 30 / z} y2={b.y2 - (b.y2 - b.y1) * draw} stroke={col} strokeWidth={sw * 1.3} strokeLinecap="round" />
				<line x1={b.x2 + 14 / z} y1={b.y2} x2={b.x2 + 46 / z} y2={b.y2} stroke={col} strokeWidth={sw} />
				{draw > 0.98 ? <line x1={b.x2 + 14 / z} y1={b.y1} x2={b.x2 + 46 / z} y2={b.y1} stroke={col} strokeWidth={sw} /> : null}
				<text x={b.x2 + 58 / z} y={(b.y1 + b.y2) / 2} fontFamily="Sora" fontWeight={800} fontSize={fs * 1.1} fill={col} stroke={INK} strokeWidth={6 / z} paintOrder="stroke" dominantBaseline="middle" opacity={draw}>{b.label}</text>
			</g>
		);
	}
	return (
		<g opacity={out}>
			<rect x={b.x1} y={b.y1} width={w} height={h} rx={8 / z} fill={col} fillOpacity={0.22 * draw} stroke={col} strokeWidth={sw} strokeDasharray={per} strokeDashoffset={per * (1 - draw)} />
			<g opacity={draw}>
				<line x1={b.x2} y1={(b.y1 + b.y2) / 2} x2={tagX} y2={(b.y1 + b.y2) / 2} stroke={col} strokeWidth={sw * 0.7} />
				<text x={tagX + 6 / z} y={(b.y1 + b.y2) / 2} fontFamily="Sora" fontWeight={800} fontSize={fs} fill={col} stroke={INK} strokeWidth={6 / z} paintOrder="stroke" dominantBaseline="middle">{b.label}</text>
			</g>
		</g>
	);
};

// title chip that pops in screen space while a band is active
const BandTitle: React.FC<{b: Band; t: number}> = ({b, t}) => {
	const sp = useSpringAt();
	if (!b.title || t < b.t0 || t > b.t1) return null;
	const k = sp(b.t0 + 0.1, {damping: 11, stiffness: 220});
	return (
		<div style={{position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', justifyContent: 'center', transform: `scale(${0.6 + 0.4 * k})`, opacity: k}}>
			<div style={{background: '#fff', border: `6px solid ${INK}`, borderRadius: 26, padding: '14px 30px', boxShadow: `8px 8px 0 ${INK}`, display: 'flex', alignItems: 'center', gap: 16}}>
				{b.icon ? <span style={{fontSize: 60}}>{b.icon}</span> : null}
				<div>
					<div style={{fontFamily: JAK, fontWeight: 800, fontSize: 26, letterSpacing: '0.1em', color: '#6B7080'}}>{b.head ?? `FLOORS ${b.label}`}</div>
					<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 54, letterSpacing: '-0.02em', color: INK, lineHeight: 1.05}}>{b.title}</div>
					{b.note ? <div style={{fontFamily: JAK, fontWeight: 700, fontSize: 22, color: '#6B7080', marginTop: 6}}>{b.note}</div> : null}
				</div>
			</div>
		</div>
	);
};

export const TowerReel: React.FC<TowerReelProps> = (p) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const T = p.T;
	const sp = useSpringAt();
	const {z, f} = camAt(p.cams, t);
	const sc = S0 * z;
	// keep tower centred (photo x 725) and focus f at screen y 820, then clamp so photo covers frame
	let tx = 540 - 725 * sc;
	let ty = 820 - f * sc;
	tx = Math.min(0, Math.max(1080 - PW * sc, tx));
	ty = Math.min(0, Math.max(1920 - PH * sc, ty));

	let punch = 1;
	for (const pt of p.punches) {
		const d = t - pt;
		if (d >= 0 && d < 0.6) punch = Math.max(punch, 1 + 0.035 * Math.sin(Math.min(1, d / 0.1) * Math.PI / 2) * (1 - Math.max(0, (d - 0.1) / 0.5)));
	}
	const r = p.ruler;
	const rk = interpolate(t, [r.t0, r.t0 + 1.0], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const rOut = interpolate(t, [r.t1, r.t1 + 0.3], [1, 0], clamp);
	const BASE = 2230, TIP = 68;

	return (
		<AbsoluteFill style={{background: '#7FA6D6', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `scale(${punch})`}}>
				<div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${sc})`}}>
					<Img src={staticFile(p.photo)} style={{width: PW, height: PH, display: 'block'}} />
					<svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{(() => null)()}
						{p.bands.map((b, i) => <BandMark key={i} b={b} t={t} z={z * S0} />)}
						{t >= r.t0 && t < r.t1 + 0.3 ? (
							<g opacity={rOut}>
								<line x1={1110} y1={BASE} x2={1110} y2={BASE - (BASE - TIP) * rk} stroke={YEL} strokeWidth={9 / (z * S0)} strokeLinecap="round" />
								<line x1={1080} y1={BASE} x2={1140} y2={BASE} stroke={YEL} strokeWidth={7 / (z * S0)} />
								{rk > 0.98 ? <line x1={1080} y1={TIP} x2={1140} y2={TIP} stroke={YEL} strokeWidth={7 / (z * S0)} /> : null}
								<line x1={760} y1={TIP} x2={1080} y2={TIP} stroke={YEL} strokeWidth={4 / (z * S0)} strokeDasharray="14 10" opacity={rk > 0.98 ? 1 : 0} />
								<text x={1095} y={BASE - (BASE - TIP) * rk + 90} fontFamily="Sora" fontWeight={800} fontSize={64 / (z * S0)} fill={YEL} stroke={INK} strokeWidth={10 / (z * S0)} paintOrder="stroke" textAnchor="end">{Math.round(828 * rk)} m</text>
							</g>
						) : null}
					</svg>
				</div>
			</AbsoluteFill>

			{/* hook title */}
			{t < T.f1 - 0.1 ? (
				<div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center', transform: `scale(${sp(0.1, {damping: 10, stiffness: 200})}) rotate(-2deg)`}}>
					<div style={{background: YEL, border: `7px solid ${INK}`, borderRadius: 28, padding: '16px 30px', boxShadow: `10px 10px 0 ${INK}`, textAlign: 'center'}}>
						<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 62, color: INK, lineHeight: 1.05, letterSpacing: '-0.02em'}}>What’s INSIDE<br />Burj Khalifa? 🤔</div>
					</div>
				</div>
			) : null}
			{p.bands.map((b, i) => <BandTitle key={i} b={b} t={t} />)}

			{/* comment CTA */}
			{t >= T.cta ? (
				<div style={{position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', justifyContent: 'center', transform: `scale(${sp(T.cta, {damping: 8, stiffness: 200})}) rotate(2deg)`}}>
					<div style={{background: '#fff', border: `7px solid ${INK}`, borderRadius: 30, padding: '20px 30px', boxShadow: `10px 10px 0 ${INK}`, textAlign: 'center'}}>
						<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 40, color: INK}}>Want a Burj Khalifa home? 🏙️</div>
						<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 34, color: '#6B7080', marginTop: 10}}>Comment 💬</div>
						<div style={{display: 'inline-block', marginTop: 8, background: YEL, border: `5px solid ${INK}`, borderRadius: 16, padding: '6px 22px', fontFamily: SORA, fontWeight: 800, fontSize: 56, color: INK, transform: `scale(${t >= T.cmt ? 1 + 0.12 * Math.sin(Math.min(1, (t - T.cmt) / 0.3) * Math.PI) : 1})`}}>BURJ KHALIFA</div>
						<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 32, color: '#E63946', marginTop: 12, opacity: t >= T.contact ? 1 : 0}}>I’ll contact you! 📲 {p.handle}</div>
					</div>
				</div>
			) : null}

			<div style={{position: 'absolute', left: -30, top: 1390, transform: 'scale(0.44)', transformOrigin: 'top left'}}>
				<Character poses={p.poses} head={p.head} heads={p.heads} faces={p.faces} amp={p.amp} punches={p.punches} />
			</div>
			{p.pops.map(([x, e], i) => <EmojiPop key={i} t0={x} emoji={e} x={i % 2 ? 860 : 120} y={560} />)}
			<Burst t0={T.total + 0.9} x={540} y={500} />
			<Burst t0={T.cta} x={540} y={330} />
			<div style={{position: 'absolute', inset: 0, transform: 'translateY(-90px)'}}>
				<Captions caps={p.captions} />
			</div>
			<div style={{position: 'absolute', right: 24, bottom: 24, fontFamily: JAK, fontWeight: 700, fontSize: 20, color: 'rgba(255,255,255,0.8)', textShadow: '0 1px 3px rgba(0,0,0,0.6)'}}>Floor uses: Burj Khalifa floor plan (Wikipedia)</div>

			<Audio src={staticFile(p.voice)} />
			{p.sounds.map((s, i) => (
				<Sequence key={i} from={Math.round(s.at * fps)}>
					<Audio src={staticFile(s.file)} volume={s.volume ?? 0.6} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
