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


def stack(n_coins, gold):
    coins = ''.join(f'<ellipse cx="80" cy="{560 - k * 19}" rx="70" ry="17" fill="{"#F5C04A" if gold else "#5D6B9C"}" stroke="{"#9C6A0E" if gold else "#2C355E"}" stroke-width="4"/>'
                    f'<path d="M10 {560 - k * 19} v-0" />' for k in range(n_coins))
    sides = ''.join(f'<rect x="10" y="{560 - k * 19}" width="140" height="19" fill="{"#D99A22" if gold else "#46527E"}"/>' for k in range(n_coins))
    top = 560 - (n_coins - 1) * 19
    shine = f'<ellipse cx="80" cy="{top}" rx="70" ry="17" fill="{"#FFE08A" if gold else "#7C89B8"}" stroke="{"#9C6A0E" if gold else "#2C355E"}" stroke-width="4"/>' \
            f'<text x="80" y="{top + 8}" text-anchor="middle" class="cr" fill="{"#9C6A0E" if gold else "#2C355E"}">₹</text>'
    y0 = top - 22
    return f'<svg viewBox="0 {y0} 160 {600 - y0}" class="stk" style="height:{(600 - y0) * 170 / 160:.0f}px">{sides}{coins}{shine}</svg>'


def n1():
    opt = lambda n, amt, when, c: f'<div class="nopt"><i style="background:{c}">{n}</i><b>{amt}</b><span>{when}</span></div>'
    return f"""
<section class="slide nat" style="background-image:url('img/n_clouds.jpg')">
  <div class="nq">Which one would<br>you choose?</div>
  <div class="nopts">
    {opt(1, '₹3 crore', 'right now', '#E85D75')}
    {opt(2, '₹1 crore', 'every year', '#F2A541')}
    {opt(3, '₹1,500', 'every hour', '#2FA36F')}
    {opt(4, '₹25,000', 'every day', '#3D7BE8')}
  </div>
  <div class="ncta">Comment your number 👇</div>
  <div class="nswipe">Swipe &rarr;</div>
</section>"""


def n2():
    cols = [(1, '₹3 crore', 'now', 3.0, '₹3 Cr'), (2, '₹1 crore', 'a year', 10.0, '₹10 Cr'),
            (3, '₹1,500', 'an hour', 13.14, '₹13.14 Cr'), (4, '₹25,000', 'a day', 9.13, '₹9.13 Cr')]
    html = ''.join(f"""<div class="col{' win' if v == 13.14 else ''}">
        {'<div class="crown">👑 WINNER</div>' if v == 13.14 else ''}
        <div class="val">{t}</div>{stack(round(v * 1.15), v == 13.14)}
        <div class="lab"><i>{n}</i><b>{a}</b><span>{w}</span></div></div>""" for n, a, w, v, t in cols)
    return f"""
<section class="slide nat" style="background-image:url('img/n_skyabove.jpg');background-position:center 30%">
  <div class="nh">In 10 years,<br>you'd have&hellip;</div>
  <div class="glass2"><div class="cols ncols">{html}</div>
    <p class="nmath">₹1,500 × 24 hrs × 365 days × 10 yrs = ₹13.14 Cr</p></div>
  <div class="npunch"><b>₹1,500 an hour sounds small. It beats them all.</b><span>Want your money earning for you every hour? Swipe &rarr;</span></div>
  {foot()}
</section>"""


def n3():
    return f"""
<section class="slide nat" style="background-image:url('img/n_temple.jpg');background-position:62% center">
  <div class="tshade"></div>
  <div class="nwhy"><span>Why Dubai?</span><em>Golden Visa</em><em>0% tax on rent &amp; gains</em><em>6–8% avg. yields</em><em>Global exposure</em></div>
  <div class="ncome">We're coming to</div>
  <div class="nchen">Chennai</div>
  <div class="nfree"><b>FREE</b><span>Dubai real estate<br>consultation</span></div>
  <div class="nvenue"><div><span>When</span><b>5 &amp; 6 December</b></div><div><span>Where</span><b>ITC Grand Chola</b></div></div>
  {foot()}
</section>"""


def n4():
    li = lambda t, d: f'<li><b>{t}</b><span>{d}</span></li>'
    return f"""
<section class="slide nat" style="background-image:url('img/n_burj.jpg');background-position:center 20%">
  <div class="card4">
    <div class="c4k">Lyka Realty &times; Sobha Realty &middot; Free entry</div>
    <div class="c4h">What you get at the free consultation</div>
    <ul class="c4l">
      {li('Where to buy', 'the right Dubai area for your budget')}
      {li('What to buy', 'apartment, villa, off-plan or ready')}
      {li('How to buy', 'payment plans and the Golden Visa route')}
      {li('Exclusive projects', 'incl. the easiest payment plan of 2026')}
    </ul>
    <div class="c4w"><div><span>Dates</span><b>5 &amp; 6 December</b></div><div><span>Venue</span><b>ITC Grand Chola, Chennai</b></div></div>
    <div class="c4r"><span>To register, WhatsApp</span><b>{WA}{PHONE}</b></div>
  </div>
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
.nat {{ background-size: cover; background-position: center; color: #12213F; }}
.nat .foot {{ background: rgba(255,255,255,0.88); border: none; color: #12213F; box-shadow: 0 10px 30px rgba(0,0,0,0.15); }}
.nat .fn span {{ color: #C8102E; }} .nat .fp {{ color: #12213F; }} .nat .foot img {{ border-color: #fff; }}
.nq {{ margin-top: 30px; font-size: 118px; font-weight: 800; line-height: 0.95; letter-spacing: -0.03em; color: #13234A; }}
.nopts {{ margin-top: 60px; display: grid; gap: 22px; }}
.nopt {{ display: flex; align-items: center; gap: 24px; padding: 34px 32px; border-radius: 28px; background: rgba(255,255,255,0.86); box-shadow: 0 14px 34px rgba(30,40,90,0.18); }}
.nopt i {{ flex: none; width: 78px; height: 78px; border-radius: 50%; color: #fff; display: grid; place-items: center; font-style: normal; font-size: 42px; font-weight: 800; }}
.nopt b {{ font-size: 64px; font-weight: 800; color: #13234A; }} .nopt span {{ margin-left: auto; font-size: 36px; font-weight: 600; color: #4B5A7E; }}
.ncta {{ margin-top: 40px; text-align: center; font-size: 42px; font-weight: 800; color: #13234A; }}
.nswipe {{ position: absolute !important; right: 60px; bottom: 56px; background: #13234A; color: #fff; font-weight: 700; font-size: 30px; padding: 14px 28px; border-radius: 40px; }}
.nh {{ font-size: 92px; font-weight: 800; line-height: 0.98; letter-spacing: -0.02em; color: #fff; text-shadow: 0 4px 24px rgba(10,40,90,0.45); }}
.glass2 {{ margin-top: 26px; background: rgba(255,255,255,0.85); border-radius: 30px; padding: 20px 20px 18px; box-shadow: 0 20px 50px rgba(10,40,90,0.25); }}
.ncols {{ height: 600px; margin-top: 0; }}
.ncols .col {{ justify-content: flex-end; }} .ncols .lab {{ margin-top: 10px; }}
.nat .val {{ color: #13234A; }} .nat .col.win .val {{ color: #B87A00; text-shadow: none; }} .nat .lab b {{ color: #13234A; }} .nat .lab span {{ color: #4B5A7E; }}
.nat .lab i {{ background: #3D7BE8; color: #fff; }} .nat .col.win .lab i {{ background: #E8A317; }}
.nmath {{ margin-top: 10px; text-align: center; font-size: 22px; color: #4B5A7E; }}
.npunch {{ margin-top: 20px; background: #13234A; color: #fff; border-radius: 24px; padding: 22px 28px; }}
.npunch b {{ display: block; font-size: 40px; font-weight: 800; color: #FFC940; }} .npunch span {{ display: block; margin-top: 6px; font-size: 28px; }}
.tshade {{ position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10,15,40,0.55) 0%, rgba(10,15,40,0.15) 35%, rgba(10,15,40,0.35) 60%, rgba(10,15,40,0.8) 100%); }}
.nwhy {{ display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }}
.nwhy span {{ font-size: 24px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #FFE38A; margin-right: 6px; }}
.nwhy em {{ font-style: normal; font-size: 24px; font-weight: 600; color: #fff; background: rgba(255,255,255,0.16); border: 1.5px solid rgba(255,255,255,0.4); border-radius: 30px; padding: 6px 14px; }}
.ncome {{ margin-top: 70px; font-size: 54px; font-weight: 700; color: #fff; text-shadow: 0 3px 16px rgba(0,0,0,0.5); }}
.nchen {{ font-size: 230px; font-weight: 800; line-height: 0.88; letter-spacing: -0.04em; color: #fff; margin-left: -8px; text-shadow: 0 8px 40px rgba(0,0,0,0.45); }}
.nfree {{ margin-top: 210px; display: flex; align-items: center; gap: 24px; background: #FFC940; color: #13234A; border-radius: 26px; padding: 22px 32px; box-shadow: 0 16px 40px rgba(0,0,0,0.35); }}
.nfree b {{ font-size: 110px; font-weight: 800; line-height: 1; letter-spacing: -0.02em; }} .nfree span {{ font-size: 46px; font-weight: 800; line-height: 1.05; }}
.nvenue {{ margin-top: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }}
.nvenue div {{ background: rgba(255,255,255,0.9); border-radius: 22px; padding: 16px 24px; }}
.nvenue span {{ display: block; font-size: 22px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #4B5A7E; }} .nvenue b {{ display: block; font-size: 42px; font-weight: 800; color: #13234A; }}
.card4 {{ position: absolute !important; left: 50px; right: 50px; bottom: 160px; background: rgba(255,255,255,0.92); border-radius: 32px; padding: 32px 36px 0; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,0.3); }}
.c4k {{ font-size: 22px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: #C8102E; }}
.c4h {{ margin-top: 8px; font-size: 54px; font-weight: 800; line-height: 1.02; color: #13234A; }}
.c4l {{ list-style: none; margin-top: 16px; }}
.c4l li {{ display: grid; grid-template-columns: 280px 1fr; gap: 16px; align-items: baseline; padding: 10px 0; border-bottom: 1.5px solid #E3E8F2; }}
.c4l b {{ font-size: 32px; font-weight: 800; color: #13234A; }} .c4l span {{ font-size: 26px; color: #4B5A7E; }}
.c4w {{ margin-top: 16px; display: grid; grid-template-columns: 1fr 1.35fr; gap: 12px; }}
.c4w div {{ background: #EEF2F9; border-radius: 16px; padding: 12px 18px; }} .c4w span {{ display: block; font-size: 20px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #4B5A7E; }} .c4w b {{ display: block; font-size: 32px; font-weight: 800; color: #13234A; }}
.c4r {{ margin: 18px -36px 0; background: #FFC940; padding: 18px 36px 20px; }} .c4r span {{ display: block; font-size: 28px; font-weight: 700; color: #13234A; }}
.c4r b {{ display: flex; align-items: center; gap: 14px; font-size: 68px; font-weight: 800; color: #13234A; line-height: 1.05; }} .c4r .wa {{ width: 60px; height: 60px; }}
.foot {{ position: absolute; left: 60px; right: 60px; bottom: 36px; z-index: 3; display: flex; align-items: center; gap: 16px; padding: 14px 20px; border-radius: 20px; background: rgba(255,255,255,0.08); border: 2px solid rgba(127,178,255,0.35); backdrop-filter: blur(8px); }}
.foot img {{ width: 68px; height: 68px; border-radius: 50%; border: 3px solid #FFC940; }}
.fn {{ display: flex; align-items: center; gap: 8px; font-size: 28px; }} .fn .tick {{ width: 26px; height: 26px; }} .fn span {{ font-weight: 800; color: #FFC940; }}
.fp {{ display: flex; align-items: center; gap: 8px; margin-top: 2px; font-size: 26px; font-weight: 700; color: #DCE8FF; }}
.wa {{ width: 28px; height: 28px; }}
</style></head><body>
{n1()}{n2()}{n3()}{n4()}
</body></html>"""
(HERE / 'slides_nature.html').write_text(page)
print('slides.html')
