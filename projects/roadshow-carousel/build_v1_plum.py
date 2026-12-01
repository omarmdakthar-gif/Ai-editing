"""Chennai roadshow carousel: money quiz hook -> 10-year maths -> why Dubai + roadshow -> event ticket.
Lyka Realty plum and gold palette (matches the company's roadshow poster). Images cropped from that poster (src/).
"""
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


def r1():
    opt = lambda n, amt, when, c: f'<div class="opt"><i style="background:{c}">{n}</i><b>{amt}</b><span>{when}</span></div>'
    return f"""
<section class="slide plum">
  <div class="q1">Which one would<br>you <em>choose?</em></div>
  <div class="sticker">
    <div class="sth">Pick one 👇</div>
    {opt(1, '₹3 crore', 'right now', '#E85D75')}
    {opt(2, '₹1 crore', 'every year', '#F2A541')}
    {opt(3, '₹1,500', 'every hour', '#3DB58A')}
    {opt(4, '₹25,000', 'every day', '#4C8DF6')}
  </div>
  <div class="c1">Comment your number <span>&middot;</span> Swipe &rarr;</div>
</section>"""


def r2():
    data = [('₹3 crore now', 3.0, '₹3 Cr', 'If it just sits, it stays ₹3 crore'),
            ('₹1 crore every year', 10.0, '₹10 Cr', '₹1 Cr × 10 years'),
            ('₹1,500 every hour', 13.14, '₹13.14 Cr', '₹1,500 × 24 hrs × 365 days × 10 yrs'),
            ('₹25,000 every day', 9.13, '₹9.13 Cr', '₹25,000 × 365 days × 10 yrs')]
    bars = ''.join(f"""<div class="bar{' win' if v == 13.14 else ''}"><div class="bl"><b>{i + 1}</b>{l}</div>
      <div class="track"><div class="fill" style="width:{v / 13.14 * 100:.1f}%"><span>{t}</span></div></div><div class="calc">{c}</div></div>""" for i, (l, v, t, c) in enumerate(data))
    return f"""
<section class="slide cream">
  <div class="kick">The maths</div>
  <h2>In 10 years, you'd have&hellip;</h2>
  <div class="bars">{bars}</div>
  <div class="big2"><b>₹1,500 an hour sounds small.<br>It beats them all.</b><span>Want your money earning for you every hour? Swipe &rarr;</span></div>
  {foot()}
</section>"""


def r3():
    tile = lambda ic, h, p: f'<div class="tile"><i>{ic}</i><b>{h}</b><span>{p}</span></div>'
    return f"""
<section class="slide cream">
  <div class="kick">Why Dubai</div>
  <h2>Your money,<br>working <em>every hour</em></h2>
  <div class="tiles">
    {tile('🪪', 'Golden Visa', '10-year UAE residency with property worth AED 2M+')}
    {tile('0%', '0% tax', 'on rental income and capital gains for individuals')}
    {tile('📈', '6–8% yields', 'average gross rental yields across Dubai')}
    {tile('🌍', 'Global exposure', 'a dirham asset in one of the world’s fastest-growing cities')}
  </div>
  <div class="evt" >
    <div class="evimg" style="background-image:url('img/skyline.jpg')"></div>
    <div class="evtx"><div class="evk">We're coming to</div><div class="evh">Chennai</div>
      <div class="evd">Dubai property roadshow &middot; <b>5 &amp; 6 December</b> &middot; ITC Grand Chola</div>
      <div class="evp">Free consultation: <b>where, why and how</b> to invest in Dubai.</div></div>
  </div>
  {foot()}
</section>"""


def r4():
    row = lambda k, v: f'<div class="tr"><span>{k}</span><b>{v}</b></div>'
    return f"""
<section class="slide plum">
  <div class="kick lt">You're invited</div>
  <h2 class="lt">Free Dubai real estate<br><em>consultation in Chennai</em></h2>
  <div class="ticket">
    <div class="tmain">
      <div class="tbrand">Lyka Realty &times; Sobha Realty</div>
      <div class="timg" style="background-image:url('img/itc.jpg')"></div>
      {row('Dates', '5 &amp; 6 December')}
      {row('Venue', 'ITC Grand Chola, Chennai')}
      {row('Ask us anything', 'Where to buy, what to buy,<br>how to buy')}
    </div>
    <div class="tstub"><div class="adm">ADMIT<br>FREE</div><div class="reg">Register on WhatsApp</div><div class="regn">{WA}{PHONE}</div></div>
  </div>
  {foot()}
</section>"""


face = lambda w: f"@font-face{{font-family:Outfit;font-weight:{w};src:url('file://{FONTS}/outfit-latin-{w}-normal.woff2') format('woff2')}}"
page = f"""<!doctype html><html><head><meta charset="utf-8"><style>
{face(400)}{face(500)}{face(600)}{face(700)}{face(800)}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
body {{ background: #111; font-family: Outfit, sans-serif; }}
.slide {{ position: relative; width: 1080px; height: 1350px; overflow: hidden; padding: 64px 60px 0; }}
.plum {{ background: radial-gradient(90% 60% at 80% 0%, #7A1F5C 0%, #4A1238 55%, #2C0A22 100%); color: #FFF6EA; }}
.cream {{ background: #FBF4EA; color: #3B0E2E; }}
.kick {{ font-size: 26px; font-weight: 700; letter-spacing: 0.24em; text-transform: uppercase; color: #B8862F; }}
.kick.lt {{ color: #E8B85C; }}
h2 {{ margin-top: 14px; font-size: 70px; font-weight: 800; line-height: 1.02; letter-spacing: -0.01em; }}
h2 em {{ font-style: normal; color: #B8862F; }} h2.lt em {{ color: #E8B85C; }}
.q1 {{ font-size: 112px; font-weight: 800; line-height: 1; letter-spacing: -0.02em; margin-top: 20px; }}
.q1 em {{ font-style: normal; color: #E8B85C; }}
.sticker {{ margin-top: 70px; background: #fff; border-radius: 36px; padding: 30px 30px 18px; color: #2A0A20; box-shadow: 0 30px 60px rgba(0,0,0,0.35); transform: rotate(-1.5deg); }}
.sth {{ text-align: center; font-size: 30px; font-weight: 700; color: #8A6A7E; margin-bottom: 14px; }}
.opt {{ display: flex; align-items: center; gap: 22px; background: #F4EEF2; border-radius: 22px; padding: 30px 26px; margin-bottom: 16px; }}
.opt i {{ flex: none; width: 76px; height: 76px; border-radius: 50%; color: #fff; display: grid; place-items: center; font-style: normal; font-size: 36px; font-weight: 800; }}
.opt b {{ font-size: 62px; font-weight: 800; }} .opt span {{ font-size: 34px; font-weight: 500; color: #6B4A5E; margin-left: auto; }}
.c1 {{ position: absolute; left: 60px; right: 60px; bottom: 70px; text-align: center; font-size: 38px; font-weight: 700; }} .c1 span {{ color: #E8B85C; margin: 0 10px; }}
.bars {{ margin-top: 40px; display: grid; gap: 26px; }}
.bl {{ display: flex; align-items: center; gap: 14px; font-size: 32px; font-weight: 600; }}
.bl b {{ width: 44px; height: 44px; border-radius: 50%; background: #3B0E2E; color: #fff; display: grid; place-items: center; font-size: 24px; }}
.track {{ margin-top: 10px; height: 66px; background: #EFE3D3; border-radius: 16px; }}
.fill {{ height: 100%; background: #C9A9BC; border-radius: 16px; display: flex; align-items: center; justify-content: flex-end; padding-right: 18px; min-width: 200px; }}
.fill span {{ font-size: 36px; font-weight: 800; color: #3B0E2E; white-space: nowrap; }}
.calc {{ margin-top: 6px; font-size: 22px; color: #8A6A7E; }}
.bar.win .fill {{ background: linear-gradient(90deg, #D9A441, #F2C46B); box-shadow: 0 10px 24px rgba(217,164,65,0.45); }}
.bar.win .bl b {{ background: #D9A441; }} .bar.win .bl::after {{ content: '👑 Winner'; margin-left: 6px; font-size: 26px; font-weight: 800; color: #B8862F; }}
.big2 {{ margin-top: 40px; background: #3B0E2E; color: #FFF6EA; border-radius: 26px; padding: 30px 34px; }}
.big2 b {{ display: block; font-size: 48px; font-weight: 800; line-height: 1.1; color: #F2C46B; }} .big2 span {{ display: block; margin-top: 12px; font-size: 30px; }}
.tiles {{ margin-top: 34px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }}
.tile {{ background: #fff; border-radius: 24px; padding: 22px 24px 24px; box-shadow: 0 8px 20px rgba(59,14,46,0.08); }}
.tile i {{ display: grid; place-items: center; width: 62px; height: 62px; border-radius: 16px; background: #F4E6CC; font-style: normal; font-size: 32px; font-weight: 800; color: #B8862F; }}
.tile b {{ display: block; margin-top: 14px; font-size: 38px; font-weight: 800; }} .tile span {{ display: block; margin-top: 6px; font-size: 25px; line-height: 1.3; color: #6B4A5E; }}
.evt {{ margin-top: 26px; display: grid; grid-template-columns: 300px 1fr; background: #3B0E2E; color: #FFF6EA; border-radius: 26px; overflow: hidden; }}
.evimg {{ background-size: cover; background-position: center; min-height: 300px; }}
.evtx {{ padding: 26px 30px; }}
.evk {{ font-size: 26px; font-weight: 600; color: #E8B85C; letter-spacing: 0.1em; text-transform: uppercase; }}
.evh {{ font-size: 76px; font-weight: 800; line-height: 1; }}
.evd {{ margin-top: 10px; font-size: 27px; line-height: 1.3; }} .evd b {{ color: #F2C46B; }}
.evp {{ margin-top: 10px; font-size: 27px; line-height: 1.3; color: #E9D8E2; }} .evp b {{ color: #fff; }}
.ticket {{ margin-top: 50px; display: grid; grid-template-columns: 1fr 300px; filter: drop-shadow(0 30px 50px rgba(0,0,0,0.4)); }}
.tmain {{ background: #FBF4EA; color: #3B0E2E; border-radius: 28px 0 0 28px; padding: 30px 34px; position: relative; }}
.tbrand {{ font-size: 26px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: #B8862F; }}
.timg {{ margin-top: 16px; height: 250px; border-radius: 16px; background-size: cover; background-position: center; }}
.tr {{ display: grid; gap: 4px; padding: 22px 0; border-bottom: 2px dashed #E3D2BC; }} .tr:last-child {{ border-bottom: none; }}
.tr span {{ font-size: 22px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #8A6A7E; }} .tr b {{ font-size: 38px; font-weight: 800; line-height: 1.15; }}
.tstub {{ background: linear-gradient(180deg, #F2C46B, #D9A441); color: #2C0A22; border-radius: 0 28px 28px 0; border-left: 6px dashed #FBF4EA; padding: 34px 22px; display: flex; flex-direction: column; justify-content: space-between; text-align: center; }}
.adm {{ font-size: 54px; font-weight: 800; line-height: 1; letter-spacing: 0.04em; }}
.reg {{ font-size: 30px; font-weight: 800; line-height: 1.2; }} .regn {{ display: flex; flex-direction: column; align-items: center; gap: 10px; font-size: 28px; font-weight: 800; line-height: 1.15; white-space: nowrap; }}
.regn .wa {{ width: 50px; height: 50px; }}
.foot {{ position: absolute; left: 60px; right: 60px; bottom: 40px; display: flex; align-items: center; gap: 16px; border-top: 2px solid rgba(184,134,47,0.5); padding-top: 18px; }}
.foot img {{ width: 72px; height: 72px; border-radius: 50%; border: 3px solid #D9A441; }}
.fn {{ display: flex; align-items: center; gap: 8px; font-size: 28px; }} .fn .tick {{ width: 26px; height: 26px; }} .fn span {{ font-weight: 800; color: #B8862F; }}
.plum .fn span {{ color: #E8B85C; }}
.fp {{ display: flex; align-items: center; gap: 8px; margin-top: 4px; font-size: 26px; font-weight: 700; }}
.wa {{ width: 28px; height: 28px; }}
</style></head><body>
{r1()}{r2()}{r3()}{r4()}
</body></html>"""
(HERE / 'slides.html').write_text(page)
print('slides.html')
