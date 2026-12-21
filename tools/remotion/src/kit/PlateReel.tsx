import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {INK, RED, GREEN, GOLD, NAVY, SORA, JAK, clamp, useSpringAt, Stamp, Captions} from './CartoonReel';
import {Burst, Sweep} from './GoldenReel';

type Cap = {start: number; end: number; text: string; hl: string[]};
type Snd = {file: string; at: number; volume?: number};
export type PlateReelProps = {durationSeconds: number; talk: string; sunny: string; sold: string; bugatti: string; T: Record<string, number>; captions: Cap[]; sounds: Snd[]; punches: number[]; phone: string};

const useT = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	return frame / fps;
};

// in/out envelope helper
const vis = (t: number, t0: number, t1: number, f = 0.25) => interpolate(t, [t0, t0 + f, t1 - f, t1], [0, 1, 1, 0], clamp);

// ---------- generic Dubai-style plate (not a copy of any real plate) ----------
export const Plate: React.FC<{code: string; num: string; w?: number; glow?: string; dim?: boolean}> = ({code, num, w = 620, glow, dim}) => {
	const h = w * 0.27;
	return (
		<div style={{width: w, height: h, background: '#fff', borderRadius: w * 0.03, border: `${w * 0.012}px solid ${INK}`, boxShadow: glow ? `0 0 0 8px ${glow}, 0 24px 50px rgba(0,0,0,0.45)` : '0 24px 50px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', padding: `0 ${w * 0.05}px`, boxSizing: 'border-box', opacity: dim ? 0.45 : 1, filter: dim ? 'grayscale(1)' : 'none'}}>
			<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginRight: w * 0.05, minWidth: w * 0.2}}>
				<div style={{fontFamily: SORA, fontWeight: 800, fontSize: w * 0.06, letterSpacing: '0.12em', color: INK, lineHeight: 1}}>DUBAI</div>
				<div style={{fontFamily: SORA, fontWeight: 800, fontSize: w * 0.12, color: INK, lineHeight: 1.05}}>{code}</div>
			</div>
			<div style={{flex: 1, textAlign: 'right', fontFamily: SORA, fontWeight: 800, fontSize: w * 0.17, letterSpacing: '0.02em', color: INK, lineHeight: 1}}>{num}</div>
		</div>
	);
};

const Pill: React.FC<{children: React.ReactNode; bg?: string; color?: string; size?: number; style?: React.CSSProperties}> = ({children, bg = '#fff', color = INK, size = 40, style}) => (
	<div style={{display: 'inline-block', background: bg, color, fontFamily: SORA, fontWeight: 800, fontSize: size, letterSpacing: '-0.01em', borderRadius: 999, padding: '12px 30px', boxShadow: '0 14px 30px rgba(0,0,0,0.35)', whiteSpace: 'nowrap', ...style}}>{children}</div>
);

const Pop: React.FC<{t0: number; t1: number; x?: number; y: number; children: React.ReactNode; rot?: number}> = ({t0, t1, x, y, children, rot = 0}) => {
	const t = useT();
	const sp = useSpringAt();
	if (t < t0 - 0.05 || t > t1 + 0.05) return null;
	const k = sp(t0, {damping: 10, stiffness: 220});
	const o = interpolate(t, [t1 - 0.2, t1], [1, 0], clamp);
	return (
		<div style={{position: 'absolute', left: x ?? 0, right: x === undefined ? 0 : undefined, top: y, display: 'flex', justifyContent: 'center', transform: `scale(${k}) rotate(${rot}deg)`, opacity: o}}>{children}</div>
	);
};

const Note: React.FC<{t0: number; t1: number; children: React.ReactNode}> = ({t0, t1, children}) => {
	const t = useT();
	return (
		<div style={{position: 'absolute', right: 30, top: 200, opacity: vis(t, t0, t1, 0.2)}}>
			<div style={{fontFamily: JAK, fontWeight: 800, fontSize: 22, color: '#333', background: 'rgba(255,255,255,0.9)', borderRadius: 12, padding: '7px 14px'}}>{children}</div>
		</div>
	);
};

// full-screen still/video b-roll with blurred fill
const Broll: React.FC<{t0: number; t1: number; src: string; video?: boolean; rate?: number; zoom?: [number, number]; children?: React.ReactNode}> = ({t0, t1, src, video, rate = 1, zoom = [1, 1.08], children}) => {
	const t = useT();
	const {fps} = useVideoConfig();
	if (t < t0 - 0.1 || t > t1 + 0.1) return null;
	const o = vis(t, t0, t1, 0.12);
	const z = interpolate(t, [t0, t1], zoom, clamp);
	const media = (style: React.CSSProperties) => video
		? <OffthreadVideo src={staticFile(src)} muted playbackRate={rate} style={style} />
		: <Img src={staticFile(src)} style={style} />;
	return (
		<AbsoluteFill style={{opacity: o}}>
			<Sequence from={Math.round(t0 * fps)} layout="none">
				<AbsoluteFill style={{filter: 'blur(30px) brightness(0.55)', transform: 'scale(1.2)'}}>{media({width: '100%', height: '100%', objectFit: 'cover'})}</AbsoluteFill>
				<AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${z})`}}>
					{media({width: 1080, height: 'auto', boxShadow: '0 30px 80px rgba(0,0,0,0.5)'})}
				</AbsoluteFill>
			</Sequence>
			{children}
		</AbsoluteFill>
	);
};

// digits countdown: 5 -> 1 with value meter
const DigitLadder: React.FC<{T: Record<string, number>}> = ({T}) => {
	const t = useT();
	const steps = [T.d5, T.d4, T.d3, T.d2, T.d1];
	const nums = ['12345', '1234', '123', '12', '1'];
	let i = 0;
	while (i + 1 < steps.length && t >= steps[i + 1]) i++;
	const sp = useSpringAt();
	const k = sp(steps[i], {damping: 9, stiffness: 260});
	const lvl = t >= T.d4 ? i + 1 : 1;
	return (
		<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
			<div style={{transform: `scale(${0.9 + 0.1 * k})`}}><Plate code="A" num={nums[i]} w={640} glow={i === 4 ? GOLD : undefined} /></div>
			<div style={{display: 'flex', gap: 14, marginTop: 26, alignItems: 'flex-end'}}>
				{[1, 2, 3, 4, 5].map((n) => (
					<div key={n} style={{width: 92, height: 40 + n * 34, borderRadius: 14, background: n <= lvl ? (n === 5 ? GOLD : GREEN) : 'rgba(255,255,255,0.25)', border: `4px solid ${INK}`, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 6, fontFamily: SORA, fontWeight: 800, fontSize: 30, color: n <= lvl ? '#fff' : 'rgba(255,255,255,0.7)'}}>{6 - n}</div>
				))}
			</div>
			<Pill size={30} bg={INK} color="#fff" style={{marginTop: 18}}>Fewer digits = higher value 📈</Pill>
		</div>
	);
};

export const PlateReel: React.FC<PlateReelProps> = (p) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const T = p.T;
	const sp = useSpringAt();

	let zoom = 1;
	for (const pt of p.punches) {
		const d = t - pt;
		if (d >= 0 && d < 0.9) zoom = Math.max(zoom, 1 + 0.06 * Math.sin(Math.min(1, d / 0.12) * Math.PI / 2) * (1 - Math.max(0, (d - 0.12) / 0.78)));
	}
	const card = (t0: number, t1: number) => ({opacity: vis(t, t0, t1, 0.2), transform: `scale(${t >= t0 ? 0.85 + 0.15 * sp(t0, {damping: 11, stiffness: 200}) : 0.85})`});

	return (
		<AbsoluteFill style={{background: '#000'}}>
			{/* talking head, slightly zoomed in */}
			<AbsoluteFill style={{transform: `scale(${1.18 * zoom})`, transformOrigin: '50% 58%'}}>
				<OffthreadVideo src={staticFile(p.talk)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>
			{/* soft top shade so graphics read on the wall */}
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,14,30,0.35) 0%, rgba(10,14,30,0) 40%)'}} />

			{/* S1: Nissan Sunny b-roll */}
			<Broll t0={0} t1={T.dubai - 0.05} src={p.sunny} video rate={0.67} zoom={[1.02, 1.2]}>
				<Pop t0={0.6} t1={T.dubai - 0.1} y={250} rot={-3}><Pill size={50}>🚗 Nissan Sunny ≈ <span style={{color: GREEN}}>₹5–6 lakh</span></Pill></Pop>
				<Pop t0={T.but} t1={T.dubai - 0.1} y={380} rot={2}><Pill size={56} bg={RED} color="#fff">🔢 The plate ≈ ₹2 crore*</Pill></Pop>
				<Note t0={T.but} t1={T.dubai - 0.1}>*Estimated value</Note>
			</Broll>

			{/* S2 plate > car */}
			<Pop t0={T.dubai} t1={T.how - 0.05} y={330}>
				<div style={{textAlign: 'center'}}>
					<Pill size={54}>Plate value <span style={{color: RED}}>&gt;</span> Car value 🤯</Pill>
				</div>
			</Pop>
			<Pop t0={T.how} t1={T.gen - 0.05} y={330}><Pill size={50} bg={GOLD}>How to invest in number plates 👇</Pill></Pop>

			{/* S3 digits */}
			{t >= T.gen - 0.1 && t < T.p7 + 0.1 ? (
				<div style={{position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', justifyContent: 'center', ...card(T.gen, T.p7)}}>
					<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
						<DigitLadder T={T} />
						<div style={{marginTop: 18, opacity: t >= T.rare ? 1 : 0}}>
							<Pill size={34} bg={NAVY} color="#fff">{t >= T.royal ? '👑 Royals & ultra-high-net-worth buyers' : '💎 Very rare'}</Pill>
						</div>
					</div>
				</div>
			) : null}

			{/* S4 P7 */}
			<Broll t0={T.p7} t1={T.bugatti - 0.02} src={p.sold} zoom={[1.0, 1.1]}>
				<Pop t0={T.p7 + 0.2} t1={T.bugatti - 0.05} y={260}><Pill size={50} bg={GOLD}>📅 2023 · Plate “P 7”</Pill></Pop>
				<Pop t0={T.mill} t1={T.bugatti - 0.05} y={380} rot={-2}><Pill size={66} bg={RED} color="#fff">AED 55 MILLION 💰</Pill></Pop>
			</Broll>
			<Broll t0={T.bugatti} t1={T.letters - 0.05} src={p.bugatti} zoom={[1.0, 1.08]}>
				<Pop t0={T.bugatti} t1={T.letters - 0.1} y={260}><Pill size={48}>≈ ₹140 crore <span style={{fontSize: 28, color: '#666'}}>(today’s rate)</span></Pill></Pop>
				<Pop t0={T.guinness} t1={T.letters - 0.1} y={380} rot={2}><Pill size={50} bg={GOLD}>🏆 Guinness World Record</Pill></Pop>
				<Note t0={T.p7} t1={T.letters - 0.1}>Sold 8 Apr 2023 · Source: Khaleej Times</Note>
			</Broll>

			{/* S5 letters */}
			{t >= T.letters - 0.1 && t < T.digitsQ + 0.1 ? (
				<div style={{position: 'absolute', left: 0, right: 0, top: 210, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, ...card(T.letters, T.digitsQ)}}>
					<Pill size={36} bg={INK} color="#fff">The letter matters too 🔤</Pill>
					{([['AA', T.aa, t >= T.single, undefined, t >= T.single ? ['LESS', RED, T.single] : null],
						['A', T.single, false, t >= T.single ? GREEN : undefined, t >= T.single + 0.4 ? ['MORE 👑', GREEN, T.single + 0.4] : null],
						['X', T.x, false, t >= T.x ? GOLD : undefined, t >= T.x + 0.2 ? ['+EXTRA ✨', '#B7791F', T.x + 0.2] : null]] as [string, number, boolean, string | undefined, [string, string, number] | null][]).map(([code, at, dim, glow, tag]) => (
						<div key={code} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: t >= at ? 1 : 0}}>
							<Plate code={code} num="12345" w={500} dim={dim} glow={glow} />
							<div style={{width: 200}}>{tag ? <div style={{transform: `scale(${sp(tag[2], {damping: 9, stiffness: 260})}) rotate(-6deg)`}}><Pill size={34} bg={tag[1]} color="#fff">{tag[0]}</Pill></div> : null}</div>
						</div>
					))}
				</div>
			) : null}

			{/* S6 A12345 vs A1703 */}
			{t >= T.digitsQ - 0.1 && t < T.check + 0.1 ? (
				<div style={{position: 'absolute', left: 0, right: 0, top: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, ...card(T.digitsQ, T.check)}}>
					<Pill size={36} bg={INK} color="#fff">{t >= T.ex ? 'Not just digits: the number itself' : 'Look at the number, not just digits 👀'}</Pill>
					<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: t >= T.ex ? 1 : 0.15}}>
						<Plate code="A" num="12345" w={580} glow={t >= T.fancy ? GREEN : undefined} />
						<div style={{display: 'flex', gap: 12, marginTop: 12}}>
							<Pill size={28}>5 digits</Pill>
							{t >= T.lakhs ? <Pill size={28} bg={GREEN} color="#fff">Lakhs of AED*</Pill> : null}
						</div>
					</div>
					<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: t >= T.a1703 ? 1 : 0}}>
						<Plate code="A" num="1703" w={580} dim={t >= T.fancy} />
						<div style={{display: 'flex', gap: 12, marginTop: 12}}>
							<Pill size={28}>4 digits</Pill>
							{t >= T.k20 ? <Pill size={28} bg={RED} color="#fff">~AED 20,000*</Pill> : null}
						</div>
					</div>
					{t >= T.fancy ? <Pill size={34} bg={GOLD}>✨ Fancy number = more value</Pill> : null}
				</div>
			) : null}
			<Note t0={T.lakhs} t1={T.check}>*Approximate market values</Note>

			{/* S7 checklist */}
			{t >= T.check - 0.1 && t < T.ifPlate + 0.1 ? (
				<div style={{position: 'absolute', left: 0, right: 0, top: 250, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, ...card(T.check, T.ifPlate)}}>
					{[['Number', T.check], ['Digits', T.check + 0.6], ['Letters', T.check + 1.4]].map(([l, at]) => (
						<div key={l as string} style={{opacity: t >= (at as number) ? 1 : 0.2}}><Pill size={50}>✅ {l as string}</Pill></div>
					))}
					{t >= T.slow ? <Pill size={46} bg={GREEN} color="#fff">📈 Slow & steady growth</Pill> : null}
				</div>
			) : null}

			{/* S8 property bridge */}
			<Pop t0={T.ifPlate} t1={T.cta - 0.05} y={300}>
				<div style={{textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center'}}>
					<Pill size={44}>If a plate grows like this… 🔢</Pill>
					{t >= T.property ? <Pill size={50} bg={GOLD}>🏙️ Imagine Dubai property</Pill> : null}
				</div>
			</Pop>

			{/* S9 CTA */}
			{t >= T.cta ? (
				<div style={{position: 'absolute', left: 0, right: 0, top: 260, display: 'flex', justifyContent: 'center', transform: `scale(${sp(T.cta, {damping: 9, stiffness: 200})})`}}>
					<div style={{background: '#fff', borderRadius: 34, padding: '26px 36px', boxShadow: '0 30px 70px rgba(0,0,0,0.45)', textAlign: 'center'}}>
						<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 46, color: INK, letterSpacing: '-0.02em'}}>Buying property in Dubai?</div>
						<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 18}}>
							<div style={{width: 70, height: 70, borderRadius: 35, background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
								<svg width={42} height={42} viewBox="0 0 24 24"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2z" /></svg>
							</div>
							<div style={{fontFamily: SORA, fontWeight: 800, fontSize: 56, color: INK}}>{p.phone}</div>
						</div>
						<div style={{fontFamily: JAK, fontWeight: 800, fontSize: 32, color: GREEN, marginTop: 14}}>Free consultation 🤝</div>
					</div>
				</div>
			) : null}

			<Burst t0={T.mill} x={540} y={1200} n={50} />
			<Burst t0={T.cta} x={540} y={400} n={50} />
			{[T.dubai, T.gen, T.p7, T.letters, T.digitsQ, T.check, T.cta].map((x, i) => <Sweep key={i} t0={x - 0.1} />)}

			{/* captions sit below the face */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 90}}>
				<Captions caps={p.captions} />
			</div>

			<Sequence from={0}>
				<Audio src={staticFile(p.talk)} />
			</Sequence>
			{p.sounds.map((s, i) => (
				<Sequence key={i} from={Math.round(s.at * fps)}>
					<Audio src={staticFile(s.file)} volume={s.volume ?? 0.6} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
