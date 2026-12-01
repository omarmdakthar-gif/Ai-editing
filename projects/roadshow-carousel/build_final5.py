"""Chennai roadshow carousel, v2: game-show night (midnight stage, spotlights, glowing answer buttons, gold coin stacks).
v1 (plum, poster-like) is kept in build_v1_plum.py. Skyline and ITC photos cropped from the company poster (src/).
"""
import random
from pathlib import Path

HERE = Path(__file__).parent
FONTS = Path('/tmp/claude-0/-home-user-Ai-editing/8ddff90f-afa3-5ebe-a03c-5f12cab7e02e/scratchpad/fonts/node_modules/@fontsource/outfit/files')
NAME = 'Omar Akthar'
PHONE = '+971 56 837 6676'
TICK = '''<svg class="tick" viewBox="0 0 24 24" aria-label="Verified"><path fill="#1D9BF0" d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484z"/><path fill="#fff" d="M10.54 16.2l-3.6-3.6 1.4-1.4 2.2 2.2 5.2-5.2 1.4 1.4z"/></svg>'''

WA = '<svg class="wa" viewBox="0 0 24 24"><path fill="#25D366" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/><path fill="#fff" d="M16.5 14.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>'


def foot():
    return (f'<div class="foot"><img src="img/avatar.png" alt=""><div><div class="fn"><b>{NAME}</b>{TICK}<span>(Dubai Property Consultant)</span></div>'
            f'<div class="fp">{WA}{PHONE}</div></div></div>')


def stage(seed=1):
    """Spotlight beams, sparkles and a few floating gold coins."""
    rnd = random.Random(seed)
    spark = ''.join(f'<circle cx="{rnd.uniform(0, 1080):.0f}" cy="{rnd.uniform(0, 1350):.0f}" r="{rnd.choice([1.5, 2, 2.5, 3.5])}" fill="#fff" opacity="{rnd.uniform(0.2, 0.8):.2f}"/>' for _ in range(70))
    beams = ''.join(f'<path d="M{x} -40 L{x - w} 1400 L{x + w} 1400 Z" fill="url(#beam)" opacity="{o}"/>' for x, w, o in [(180, 260, 0.55), (540, 330, 0.4), (900, 260, 0.55)])
    return (f'<svg class="stagebg" viewBox="0 0 1080 1350"><defs><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">'
            f'<stop offset="0" stop-color="#7FB2FF" stop-opacity="0.55"/><stop offset="1" stop-color="#7FB2FF" stop-opacity="0"/></linearGradient></defs>{beams}{spark}</svg>')


def coin(x, y, s=1, rot=0):
    return f'<div class="coin" style="left:{x}px;top:{y}px;transform:rotate({rot}deg) scale({s})">₹</div>'


def g1():
    ans = lambda n, amt, when: f'<div class="ans"><i>{n}</i><b>{amt}</b><span>{when}</span></div>'
    return f"""
<section class="slide night">
  {stage(3)}
  {coin(930, 50, 0.75, 18)}{coin(70, 1150, 1.0, -14)}{coin(210, 1215, 0.6, 24)}
  <div class="pill">⚡ You can only pick ONE</div>
  <div class="bigq">Which one would<br>you <em>choose?</em></div>
  <div class="answers">
    {ans(1, '₹3 crore', 'right now')}
    {ans(2, '₹1 crore', 'every year')}
    {ans(3, '₹1,500', 'every hour')}
    {ans(4, '₹25,000', 'every day')}
  </div>
  <div class="lock">Lock in your answer 👇 <b>Comment 1, 2, 3 or 4</b></div>
  <div class="swipe">Swipe &rarr;</div>
</section>"""


def stack(n_coins, gold):
    coins = ''.join(f'<ellipse cx="80" cy="{560 - k * 19}" rx="70" ry="17" fill="{"#F5C04A" if gold else "#5D6B9C"}" stroke="{"#9C6A0E" if gold else "#2C355E"}" stroke-width="4"/>'
                    f'<path d="M10 {560 - k * 19} v-0" />' for k in range(n_coins))
    sides = ''.join(f'<rect x="10" y="{560 - k * 19}" width="140" height="19" fill="{"#D99A22" if gold else "#46527E"}"/>' for k in range(n_coins))
    top = 560 - (n_coins - 1) * 19
    shine = f'<ellipse cx="80" cy="{top}" rx="70" ry="17" fill="{"#FFE08A" if gold else "#7C89B8"}" stroke="{"#9C6A0E" if gold else "#2C355E"}" stroke-width="4"/>' \
            f'<text x="80" y="{top + 8}" text-anchor="middle" class="cr" fill="{"#9C6A0E" if gold else "#2C355E"}">₹</text>'
    y0 = top - 22
    return f'<svg viewBox="0 {y0} 160 {600 - y0}" class="stk" style="height:{(600 - y0) * 170 / 160:.0f}px">{sides}{coins}{shine}</svg>'


def t2():
    locked = lambda n, a, w: f'<div class="lk"><i>{n}</i><div class="lkt"><b>{a}</b><span>{w}</span></div><div class="lkq">₹ ?? Cr</div></div>'
    return f"""
<section class="slide night">
  {stage(4)}
  <div class="pill">🔒 Answer locked</div>
  <div class="tq">Made your pick?</div>
  <div class="locks">
    {locked(1, '₹3 crore', 'right now')}
    {locked(2, '₹1 crore', 'every year')}
    {locked(3, '₹1,500', 'every hour')}
    {locked(4, '₹25,000', 'every day')}
  </div>
  <div class="reveal">The answer is on the<br><em>last slide</em> 👀</div>
  <div class="tease"><b>But first:</b> want your money working for you, earning amounts like these?<br><em>Read the next 2 slides carefully &rarr;</em></div>
</section>"""


def g2():
    cols = [(1, '₹3 crore', 'now', 3.0, '₹3 Cr', 'if it just sits'),
            (2, '₹1 crore', 'a year', 10.0, '₹10 Cr', '₹1 Cr × 10'),
            (3, '₹1,500', 'an hour', 13.14, '₹13.14 Cr', '× 24 × 365 × 10'),
            (4, '₹25,000', 'a day', 9.13, '₹9.13 Cr', '× 365 × 10')]
    html = ''.join(f"""<div class="col{' win' if v == 13.14 else ''}">
        {'<div class="crown">👑 WINNER</div>' if v == 13.14 else ''}
        <div class="val">{t}</div>{stack(round(v * 1.5), v == 13.14)}
        <div class="lab"><i>{n}</i><b>{a}</b><span>{w}</span></div></div>""" for n, a, w, v, t, c in cols)
    return f"""
<section class="slide night">
  {stage(5)}
  <div class="pill">🔓 The answer</div>
  <h2>In <em>10 years</em>, here's what<br>you'd walk away with&hellip;</h2>
  <div class="cols">{html}</div>
  <div class="punch"><b>₹1,500 an hour sounds small.</b> It beats them all.<span>Want your money earning every hour? See you in Chennai 👋</span></div>
  <p class="mathline">₹1,500 × 24 hrs × 365 days × 10 yrs = ₹13.14 Cr &nbsp;·&nbsp; ₹25,000 × 3,650 days = ₹9.13 Cr</p>
  {foot()}
</section>"""


def g3():
    chip = lambda ic, h, p: f'<div class="mini"><i>{ic}</i><div><b>{h}</b><span>{p}</span></div></div>'
    return f"""
<section class="slide night">
  {stage(7)}
  <div class="pill">💡 Want money that earns like this?</div>
  <h2 class="h3">It comes from assets, like<br><em>Dubai real estate.</em></h2>
  <div class="minis">
    {chip('🪪', 'Golden Visa', 'with AED 2M+ property')}
    {chip('0%', '0% tax', 'on rent &amp; capital gains')}
    {chip('📈', '6–8% yields', 'average gross rental')}
    {chip('✈️', 'Global exposure', 'a dirham asset')}
  </div>
  <div class="bang" style="background-image:url('img/skyline.jpg')">
    <div class="bangshade"></div>
    <div class="bangtx">
      <div class="bk">We're coming to you</div>
      <div class="free">FREE</div>
      <div class="bt">Dubai real estate consultation</div>
      <div class="city">in Chennai</div>
      <div class="bwhere"><span>📅 5 &amp; 6 December</span><span>📍 ITC Grand Chola</span></div>
      <div class="bq">Where, why &amp; how to invest in Dubai, answered in person.</div>
    </div>
  </div>
  {foot()}
</section>"""


def g4():
    li = lambda ic, t, d: f'<div class="get"><i>{ic}</i><div><b>{t}</b><span>{d}</span></div></div>'
    return f"""
<section class="slide night">
  {stage(9)}
  <div class="pill">🎟 Lyka Realty &times; Sobha Realty &middot; Free entry</div>
  <h2>What you get at the<br><em>free consultation</em></h2>
  <div class="gets2">
    {li('📍', 'Where to buy', 'The right Dubai area for your budget and goals')}
    {li('🏠', 'What to buy', 'Apartment, villa, off-plan or ready, and commercial properties')}
    {li('🧾', 'How to buy', 'Easiest payment plans, the process and the Golden Visa route')}
    {li('⭐', 'Exclusive projects', 'Top developers of Dubai with the best discounts')}
  </div>
  <div class="tk2">
    <div class="tkimg2" style="background-image:url('img/itc.jpg')"></div>
    <div class="tkd"><span>5 &amp; 6 December</span><b>ITC Grand Chola</b><em>Chennai</em></div>
  </div>
  <div class="reg2"><span>To register, WhatsApp</span><b>{WA}{PHONE}</b></div>
  {foot()}
</section>"""


face = lambda w: f"@font-face{{font-family:Outfit;font-weight:{w};src:url('file://{FONTS}/outfit-latin-{w}-normal.woff2') format('woff2')}}"
page = f"""<!doctype html><html><head><meta charset="utf-8"><style>
{face(400)}{face(500)}{face(600)}{face(700)}{face(800)}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
body {{ background: #111; font-family: Outfit, sans-serif; }}
.slide {{ position: relative; width: 1080px; height: 1350px; overflow: hidden; padding: 70px 60px 0; color: #fff; }}
.night {{ background: radial-gradient(70% 45% at 50% 0%, #2B4AA8 0%, #142257 40%, #080D2B 75%, #05071A 100%); }}
.night::after {{ content: ''; position: absolute; left: -10%; right: -10%; bottom: -260px; height: 520px; border-radius: 50%; background: radial-gradient(closest-side, rgba(61,224,255,0.22), transparent); pointer-events: none; }}
.stagebg {{ position: absolute; inset: 0; width: 100%; height: 100%; }}
.slide > *:not(.stagebg):not(.coin):not(.foot) {{ position: relative; z-index: 2; }}
.pill {{ display: inline-block; padding: 12px 26px; border-radius: 40px; background: rgba(255,255,255,0.1); border: 2px solid rgba(127,178,255,0.55); font-size: 28px; font-weight: 700; letter-spacing: 0.02em; backdrop-filter: blur(6px); }}
.bigq {{ margin-top: 26px; font-size: 124px; font-weight: 800; line-height: 0.95; letter-spacing: -0.03em; text-shadow: 0 10px 40px rgba(0,0,0,0.5); }}
.bigq em, h2 em {{ font-style: normal; background: linear-gradient(180deg, #FFE38A, #F5B930); -webkit-background-clip: text; color: transparent; }}
h2 {{ margin-top: 22px; font-size: 72px; font-weight: 800; line-height: 1.02; letter-spacing: -0.02em; }}
.answers {{ margin-top: 52px; display: grid; gap: 22px; }}
.ans {{ position: relative; display: flex; align-items: center; gap: 26px; height: 128px; padding: 0 44px 0 30px;
  background: linear-gradient(180deg, #1D2E78, #0F1A4E); border: 4px solid #4FA3FF; box-shadow: 0 0 26px rgba(79,163,255,0.55), inset 0 0 30px rgba(79,163,255,0.25);
  clip-path: polygon(40px 0, calc(100% - 40px) 0, 100% 50%, calc(100% - 40px) 100%, 40px 100%, 0 50%); }}
.ans i {{ flex: none; width: 78px; height: 78px; border-radius: 50%; background: #FFC940; color: #0B1236; display: grid; place-items: center; font-style: normal; font-size: 44px; font-weight: 800; margin-left: 24px; box-shadow: 0 0 20px rgba(255,201,64,0.7); }}
.ans b {{ font-size: 68px; font-weight: 800; }} .ans span {{ margin-left: auto; font-size: 38px; font-weight: 600; color: #A9C8FF; }}
.lock {{ margin-top: 40px; text-align: center; font-size: 36px; font-weight: 600; color: #DCE8FF; }} .lock b {{ color: #FFC940; font-weight: 800; }}
.swipe {{ position: absolute !important; right: 60px; bottom: 56px; background: #FFC940; color: #0B1236; font-weight: 800; font-size: 30px; padding: 14px 28px; border-radius: 40px; box-shadow: 0 0 30px rgba(255,201,64,0.5); }}
.coin {{ position: absolute; width: 120px; height: 120px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #FFF0B0, #F5C04A 45%, #C98A16 100%); border: 6px solid #B57A10;
  color: #8A5A08; font-size: 64px; font-weight: 800; display: grid; place-items: center; box-shadow: 0 16px 30px rgba(0,0,0,0.45); z-index: 1; opacity: 0.95; }}
.cols {{ margin-top: 10px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; align-items: end; height: 690px; }}
.col {{ position: relative; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 100%; }}
.val {{ font-size: 38px; font-weight: 800; color: #DCE8FF; margin-bottom: 4px; white-space: nowrap; }}
.col.win .val {{ color: #FFD45E; font-size: 46px; text-shadow: 0 0 20px rgba(255,201,64,0.6); }}
.crown {{ font-size: 24px; font-weight: 800; color: #0B1236; background: #FFC940; padding: 6px 14px; border-radius: 20px; margin-bottom: 10px; box-shadow: 0 0 24px rgba(255,201,64,0.7); white-space: nowrap; }}
.stk {{ width: 170px; display: block; flex: none; }}
.cr {{ font-family: Outfit; font-weight: 800; font-size: 26px; }}
.col.win .stk {{ filter: drop-shadow(0 0 22px rgba(255,201,64,0.55)); }}
.lab {{ margin-top: 12px; display: flex; flex-direction: column; align-items: center; }}
.lab i {{ width: 46px; height: 46px; border-radius: 50%; background: #4FA3FF; color: #0B1236; display: grid; place-items: center; font-style: normal; font-weight: 800; font-size: 26px; }}
.col.win .lab i {{ background: #FFC940; }}
.lab b {{ margin-top: 6px; font-size: 32px; font-weight: 800; }} .lab span {{ font-size: 25px; color: #A9C8FF; }}
.calc {{ margin-top: 4px; font-size: 19px; color: #7F92C8; white-space: nowrap; }}
.mathline {{ margin-top: 12px; text-align: center; font-size: 22px; color: #8FA3D8; }}
.punch {{ margin-top: 18px; background: linear-gradient(135deg, #FFE38A, #F5B930); color: #0B1236; border-radius: 24px; padding: 24px 30px; font-size: 40px; font-weight: 600; line-height: 1.2; box-shadow: 0 0 40px rgba(255,201,64,0.35); }}
.punch b {{ font-weight: 800; }} .punch span {{ display: block; margin-top: 8px; font-size: 28px; font-weight: 600; color: #3A2A00; }}
.chips {{ margin-top: 36px; display: grid; gap: 16px; }}
.chip {{ display: flex; align-items: center; gap: 22px; padding: 20px 24px; border-radius: 22px; background: rgba(255,255,255,0.08); border: 2px solid rgba(127,178,255,0.35); backdrop-filter: blur(8px); }}
.chip i {{ flex: none; width: 74px; height: 74px; border-radius: 18px; background: rgba(255,201,64,0.15); border: 2px solid rgba(255,201,64,0.6); display: grid; place-items: center; font-style: normal; font-size: 36px; font-weight: 800; color: #FFC940; }}
.chip b {{ display: block; font-size: 38px; font-weight: 800; }} .chip span {{ display: block; font-size: 26px; color: #BFD2FF; margin-top: 2px; }}
.tour {{ margin-top: 22px; height: 250px; border-radius: 24px; background-size: cover; background-position: center 30%; overflow: hidden; border: 3px solid #FFC940; box-shadow: 0 0 34px rgba(255,201,64,0.3); }}
.tourshade {{ position: absolute; inset: 0; background: linear-gradient(90deg, rgba(5,7,26,0.8) 0%, rgba(5,7,26,0.35) 50%, rgba(5,7,26,0) 80%); }}
.tourtx {{ position: absolute; left: 30px; top: 50%; transform: translateY(-50%); }}
.tourtx span {{ display: block; font-size: 28px; color: #FFC940; font-weight: 700; }} .tourtx b {{ display: block; font-size: 54px; font-weight: 800; line-height: 1.05; }}
.tourtx em {{ display: block; margin-top: 6px; font-style: normal; font-size: 30px; color: #DCE8FF; }}
.h3 {{ font-size: 56px; }}
.minis {{ margin-top: 22px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }}
.mini {{ display: flex; align-items: center; gap: 14px; padding: 12px 16px; border-radius: 16px; background: rgba(255,255,255,0.07); border: 1.5px solid rgba(127,178,255,0.3); }}
.mini i {{ flex: none; width: 50px; height: 50px; border-radius: 12px; background: rgba(255,201,64,0.15); border: 1.5px solid rgba(255,201,64,0.55); display: grid; place-items: center; font-style: normal; font-size: 24px; font-weight: 800; color: #FFC940; }}
.mini b {{ display: block; font-size: 27px; font-weight: 800; }} .mini span {{ display: block; font-size: 21px; color: #BFD2FF; }}
.bang {{ margin-top: 26px; height: 700px; border-radius: 30px; background-size: cover; background-position: center 35%; overflow: hidden; border: 4px solid #FFC940; box-shadow: 0 0 60px rgba(255,201,64,0.4); }}
.bangshade {{ position: absolute; inset: 0; background: linear-gradient(180deg, rgba(5,7,26,0.1) 0%, rgba(5,7,26,0.5) 30%, rgba(5,7,26,0.92) 100%); }}
.bangtx {{ position: absolute; left: 40px; right: 40px; bottom: 38px; }}
.bk {{ display: inline-block; background: #FFC940; color: #0B1236; font-size: 30px; font-weight: 800; padding: 8px 20px; border-radius: 12px; text-transform: uppercase; letter-spacing: 0.06em; }}
.free {{ margin-top: 8px; font-size: 190px; font-weight: 800; line-height: 0.9; letter-spacing: -0.02em; background: linear-gradient(180deg, #FFF1B8, #F5B930); -webkit-background-clip: text; color: transparent; filter: drop-shadow(0 6px 30px rgba(255,201,64,0.45)); }}
.bt {{ font-size: 54px; font-weight: 800; line-height: 1.05; }}
.city {{ font-size: 118px; font-weight: 800; line-height: 1; color: #fff; letter-spacing: -0.02em; text-shadow: 0 6px 30px rgba(0,0,0,0.6); }}
.bwhere {{ margin-top: 20px; display: flex; gap: 14px; flex-wrap: wrap; }}
.bwhere span {{ background: rgba(255,255,255,0.14); border: 2px solid rgba(255,255,255,0.4); border-radius: 40px; padding: 10px 22px; font-size: 32px; font-weight: 700; }}
.bq {{ margin-top: 16px; font-size: 30px; color: #DCE8FF; }}
.tk {{ margin-top: 40px; background: linear-gradient(180deg, #13205E, #0A1240); border: 4px solid #FFC940; border-radius: 30px; overflow: hidden; box-shadow: 0 0 50px rgba(255,201,64,0.3); }}
.tkimg {{ height: 280px; background-size: cover; background-position: center; position: relative; }}
.tkimg span {{ position: absolute; left: 20px; bottom: 16px; background: rgba(5,7,26,0.8); padding: 8px 18px; border-radius: 12px; font-size: 28px; font-weight: 700; }}
.tkrow {{ display: grid; grid-template-columns: 330px 1fr; gap: 20px; padding: 28px 34px 10px; align-items: center; }}
.date {{ text-align: center; background: #FFC940; color: #0B1236; border-radius: 22px; padding: 18px 10px; }} .date b {{ display: block; font-size: 92px; font-weight: 800; line-height: 1; }} .date span {{ font-size: 34px; font-weight: 700; }}
.ask span {{ font-size: 24px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: #FFC940; }} .ask b {{ display: block; margin-top: 6px; font-size: 42px; font-weight: 800; line-height: 1.15; }}
.tkcut {{ margin: 18px 0; border-top: 4px dashed rgba(255,201,64,0.6); position: relative; }}
.tkreg {{ display: flex; justify-content: space-between; align-items: center; padding: 0 34px 22px; }}
.tkreg span {{ font-size: 28px; color: #BFD2FF; font-weight: 600; }} .tkreg b {{ display: flex; align-items: center; gap: 10px; font-size: 40px; font-weight: 800; color: #FFD45E; }} .tkreg .wa {{ width: 40px; height: 40px; }}
.tkby {{ text-align: center; padding: 14px; background: rgba(255,255,255,0.06); font-size: 24px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #A9C8FF; }}
.gets2 {{ margin-top: 24px; display: grid; gap: 10px; }}
.get {{ display: flex; align-items: center; gap: 20px; padding: 12px 22px; border-radius: 20px; background: rgba(255,255,255,0.08); border: 2px solid rgba(127,178,255,0.35); }}
.get i {{ flex: none; width: 64px; height: 64px; border-radius: 16px; background: rgba(255,201,64,0.15); border: 2px solid rgba(255,201,64,0.6); display: grid; place-items: center; font-style: normal; font-size: 32px; }}
.get b {{ display: block; font-size: 36px; font-weight: 800; }} .get span {{ display: block; font-size: 25px; color: #BFD2FF; }}
.tk2 {{ margin-top: 18px; display: grid; grid-template-columns: 400px 1fr; border: 4px solid #FFC940; border-radius: 26px; overflow: hidden; background: #0A1240; box-shadow: 0 0 40px rgba(255,201,64,0.3); }}
.tkimg2 {{ background-size: cover; background-position: center; min-height: 180px; }}
.tkd {{ padding: 22px 26px; }} .tkd span {{ display: block; font-size: 34px; font-weight: 800; color: #FFC940; }} .tkd b {{ display: block; font-size: 52px; font-weight: 800; line-height: 1.05; }} .tkd em {{ font-style: normal; font-size: 30px; color: #DCE8FF; }}
.reg2 {{ margin-top: 18px; background: linear-gradient(135deg, #FFE38A, #F5B930); color: #0B1236; border-radius: 24px; padding: 20px 30px; box-shadow: 0 0 40px rgba(255,201,64,0.35); }}
.reg2 span {{ display: block; font-size: 30px; font-weight: 700; }} .reg2 b {{ display: flex; align-items: center; gap: 14px; font-size: 70px; font-weight: 800; line-height: 1.05; }} .reg2 .wa {{ width: 62px; height: 62px; }}
.tq {{ margin-top: 24px; font-size: 96px; font-weight: 800; line-height: 1; letter-spacing: -0.02em; }}
.locks {{ margin-top: 36px; display: grid; gap: 14px; }}
.lk {{ display: flex; align-items: center; gap: 22px; padding: 18px 24px; border-radius: 22px; background: rgba(255,255,255,0.07); border: 2px solid rgba(127,178,255,0.35); }}
.lk i {{ flex: none; width: 62px; height: 62px; border-radius: 50%; background: #FFC940; color: #0B1236; display: grid; place-items: center; font-style: normal; font-size: 34px; font-weight: 800; }}
.lkt b {{ display: block; font-size: 44px; font-weight: 800; }} .lkt span {{ font-size: 26px; color: #A9C8FF; }}
.lkq {{ margin-left: auto; font-size: 46px; font-weight: 800; color: #DCE8FF; filter: blur(7px); opacity: 0.9; }}
.reveal {{ margin-top: 46px; text-align: center; font-size: 76px; font-weight: 800; line-height: 1.02; }}
.reveal em {{ font-style: normal; background: linear-gradient(180deg, #FFE38A, #F5B930); -webkit-background-clip: text; color: transparent; }}
.tease {{ margin-top: 40px; background: rgba(255,255,255,0.08); border: 2px solid rgba(255,201,64,0.6); border-radius: 24px; padding: 26px 30px; text-align: center; font-size: 36px; line-height: 1.3; color: #DCE8FF; }}
.tease b {{ color: #FFC940; font-weight: 800; }} .tease em {{ display: block; margin-top: 10px; font-style: normal; font-weight: 800; font-size: 40px; color: #fff; }}
.tsub {{ margin-top: 18px; text-align: center; font-size: 34px; color: #DCE8FF; }}
.foot {{ position: absolute; left: 60px; right: 60px; bottom: 36px; z-index: 3; display: flex; align-items: center; gap: 16px; padding: 14px 20px; border-radius: 20px; background: rgba(255,255,255,0.08); border: 2px solid rgba(127,178,255,0.35); backdrop-filter: blur(8px); }}
.foot img {{ width: 68px; height: 68px; border-radius: 50%; border: 3px solid #FFC940; }}
.fn {{ display: flex; align-items: center; gap: 8px; font-size: 28px; }} .fn .tick {{ width: 26px; height: 26px; }} .fn span {{ font-weight: 800; color: #FFC940; }}
.fp {{ display: flex; align-items: center; gap: 8px; margin-top: 2px; font-size: 26px; font-weight: 700; color: #DCE8FF; }}
.wa {{ width: 28px; height: 28px; }}
</style></head><body>
{g1()}{t2()}{g3()}{g4()}{g2()}
</body></html>"""
(HERE / 'slides_final5.html').write_text(page)
print('slides.html')
