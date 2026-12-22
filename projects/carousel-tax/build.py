#!/usr/bin/env python3
"""Build the 8 tax-carousel slides as HTML. Render: for i in 1..8: node render.js slideN.html export/slideN.png"""
from pathlib import Path
P = Path(__file__).resolve().parent
N = 8

HEAD = """<!doctype html>
<html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Kaushan+Script&family=Inter:wght@500;600;700;800;900&family=JetBrains+Mono:wght@700;800&display=block" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden;background:#070B16}
.s{position:relative;width:1080px;height:1350px;overflow:hidden;font-family:Inter,sans-serif;color:#fff}
.bg{position:absolute;inset:0;width:1080px;height:1350px;object-fit:cover}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,11,22,.72) 0%,rgba(7,11,22,.55) 45%,rgba(7,11,22,.9) 100%)}
.n{position:absolute;right:40px;top:30px;padding:8px 18px;border-radius:24px;background:rgba(0,0,0,.45);font-weight:700;font-size:24px;z-index:5}
.o{color:#FFB054}
.g{color:#3DDC97}
.kick{display:inline-block;padding:10px 22px;border-radius:40px;background:#FFB054;color:#0B1530;font-weight:900;font-size:28px;letter-spacing:.08em}
.h1{font-family:Anton,sans-serif;font-size:118px;line-height:.98;letter-spacing:.005em;text-transform:uppercase;text-shadow:0 6px 24px rgba(0,0,0,.5)}
.h2{font-family:Anton,sans-serif;font-size:92px;line-height:1;text-transform:uppercase;letter-spacing:.01em;text-shadow:0 6px 24px rgba(0,0,0,.45)}
.p{font-weight:600;font-size:42px;line-height:1.3;letter-spacing:-.01em;text-shadow:0 2px 12px rgba(0,0,0,.55)}
.card{background:#fff;color:#0B1530;border-radius:30px;box-shadow:0 18px 40px rgba(0,0,0,.45)}
.row{display:flex;align-items:center;gap:26px;padding:24px 30px;border-bottom:2px solid #EEF0F4}
.row:last-child{border-bottom:none}
.ic{flex:none;width:88px;height:88px;border-radius:24px;display:flex;align-items:center;justify-content:center;font-size:50px;background:#FFF3E2}
.rt{font-weight:800;font-size:38px;line-height:1.15}
.rs{font-weight:600;font-size:28px;color:#5B6273;margin-top:4px}
.amt{margin-left:auto;font-weight:900;font-size:40px;color:#E8731C;white-space:nowrap}
.band{display:flex;align-items:center;gap:18px;padding:22px 30px;border-radius:26px;background:#3DDC97;color:#06281A;font-weight:800;font-size:36px;box-shadow:0 12px 28px rgba(0,0,0,.35)}
.src{position:absolute;left:62px;right:62px;bottom:30px;font-weight:600;font-size:19px;color:rgba(255,255,255,.62)}
.swipe{position:absolute;right:50px;bottom:46px;padding:14px 26px;border-radius:40px;background:#fff;color:#0B1530;font-weight:900;font-size:30px;box-shadow:0 10px 24px rgba(0,0,0,.4)}
.chip{display:inline-flex;align-items:center;gap:18px;padding:16px 34px 16px 16px;border-radius:50px;background:#fff;color:#0B1530;font-weight:800;font-size:44px;box-shadow:0 12px 26px rgba(0,0,0,.45)}
.chip .ci{width:70px;height:70px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.chip small{display:block;font-weight:700;font-size:24px;color:#6b6457;letter-spacing:.02em}
.pill{display:inline-flex;align-items:center;gap:12px;padding:14px 24px;border-radius:40px;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.25);font-weight:700;font-size:32px;backdrop-filter:blur(6px)}
</style></head><body><div class="s">
"""
TAIL = "</div></body></html>\n"


def num(i):
    return f'<div class="n">{i}/{N}</div>'


def src(t):
    return f'<div class="src">{t}</div>'


def source_head(k, title):
    return f'''<div style="position:absolute;left:62px;top:80px;right:62px">
  <span class="kick">SOURCE #{k}</span>
  <div class="h2" style="margin-top:22px">{title}</div>
</div>'''


WA = '<svg width="40" height="40" viewBox="0 0 24 24"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>'
IG = '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="#fff" stroke="none"/></svg>'

S = {}

S[1] = f'''
<img class="bg" src="src/burj_top.jpg">
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,11,22,.88) 0%,rgba(7,11,22,.55) 34%,rgba(7,11,22,.15) 52%,rgba(7,11,22,.7) 72%,rgba(7,11,22,.96) 100%)"></div>
{num(1)}
<div class="p" style="position:absolute;left:62px;right:62px;top:96px;font-size:46px">
  They can’t catch <span class="o">thieves, murderers, rapists</span> or <span class="o">terrorists</span>…
  <div style="margin-top:18px;font-weight:800;font-size:50px">but miss your income tax, and they’ll find you. 🫣</div>
</div>
<img src="src/omar_cut_trim.png" style="position:absolute;right:-130px;bottom:330px;width:560px;filter:drop-shadow(0 20px 40px rgba(0,0,0,.6))">
<div style="position:absolute;left:62px;right:62px;bottom:120px">
  <div class="p" style="font-size:38px;margin-bottom:18px;max-width:600px">So when the world is <span class="o">THIS strict</span> about income tax…</div>
  <div class="h1">How does Dubai<br>run with <span style="display:inline-block;background:#3DDC97;color:#06281A;padding:0 18px;border-radius:18px;transform:rotate(-2deg)">0% tax?</span></div>
</div>
<div class="swipe">Swipe →</div>
'''

S[2] = f'''
<img class="bg" src="src/burj_base.jpg"><div class="shade"></div>
{num(2)}
<div style="position:absolute;left:62px;top:80px"><div class="h2">0% income tax.<br><span class="o">Really.</span></div></div>
<div class="card" style="position:absolute;left:62px;right:62px;top:340px;padding:34px 40px;transform:rotate(-1.5deg);font-family:'JetBrains Mono',monospace">
  <div style="display:flex;justify-content:space-between;font-size:26px;color:#5B6273;letter-spacing:.08em"><span>🧾 SALARY SLIP · DUBAI (EXAMPLE)</span></div>
  <div style="height:2px;background:repeating-linear-gradient(90deg,#C9CDD6 0 12px,transparent 12px 22px);margin:22px 0"></div>
  <div style="display:flex;justify-content:space-between;font-size:44px;font-weight:800"><span>Salary</span><span>AED 20,000</span></div>
  <div style="display:flex;justify-content:space-between;font-size:44px;font-weight:800;margin-top:14px"><span>Income tax</span><span style="color:#16A66B">AED 0</span></div>
  <div style="position:absolute;right:-18px;top:-62px;padding:8px 22px;border:6px solid #16A66B;color:#16A66B;border-radius:14px;font-family:Anton;font-size:56px;transform:rotate(8deg);background:#fff">0%</div>
</div>
<div class="p" style="position:absolute;left:62px;right:62px;top:720px;font-size:40px">Yet Dubai has…</div>
<div style="position:absolute;left:62px;right:62px;top:790px;display:grid;grid-template-columns:1fr 1fr;gap:18px">
  <div class="pill">🏙️ World’s tallest tower</div>
  <div class="pill">🛣️ Spotless highways</div>
  <div class="pill">🏝️ Man-made islands</div>
  <div class="pill">✈️ 19.5M+ visitors a year</div>
</div>
<div style="position:absolute;left:62px;right:62px;bottom:110px"><div class="h2" style="font-size:84px">So where does<br>the money <span class="o">come from?</span> 🤔</div></div>
{src("Visitors: Dubai Department of Economy & Tourism, 19.59M international overnight visitors in 2025")}
'''

S[3] = f'''
<img class="bg" src="src/burj_blur.jpg"><div class="shade"></div>
{num(3)}
<div style="position:absolute;left:62px;top:80px;right:62px"><div class="h1">It’s <span class="o">not</span> oil 🛢️</div></div>
<div class="card" style="position:absolute;left:62px;right:62px;top:280px;padding:40px">
  <div style="font-weight:800;font-size:34px;color:#5B6273">Oil’s share of Dubai’s economy</div>
  <div style="display:flex;align-items:baseline;gap:18px;margin-top:6px"><span style="font-family:Anton;font-size:150px;line-height:1;color:#E8731C">~1%</span><span style="font-weight:700;font-size:34px">that’s it.</span></div>
  <div style="height:34px;border-radius:17px;background:#EEF0F4;margin-top:16px;overflow:hidden"><div style="width:2%;height:100%;background:#E8731C"></div></div>
</div>
<div style="position:absolute;left:62px;right:62px;top:720px;display:flex;gap:22px">
  <div class="card" style="flex:1;padding:28px;text-align:center"><div style="font-size:48px;letter-spacing:4px">🛢️🛢️🛢️<br>🛢️🛢️🛢️</div><div style="font-weight:900;font-size:36px;margin-top:10px">ABU DHABI</div><div class="rs">most of the UAE’s oil</div></div>
  <div class="card" style="flex:1;padding:28px;text-align:center"><div style="font-size:48px;line-height:2.3">🛢️</div><div style="font-weight:900;font-size:36px;margin-top:10px">DUBAI</div><div class="rs">very little oil</div></div>
</div>
<div style="position:absolute;left:62px;right:62px;top:1050px">
  <div class="p" style="font-size:38px;margin-bottom:16px">Dubai earns from…</div>
  <div style="display:flex;flex-wrap:wrap;gap:16px"><span class="pill">✈️ Tourism</span><span class="pill">🚢 Trade</span><span class="pill">🏠 Real estate</span><span class="pill">🏦 Finance</span></div>
</div>
{src("Oil share: official Dubai statements (Zawya, 2017) and IMF estimate; recent tables no longer list oil separately")}
'''

S[4] = f'''
<img class="bg" src="src/burj_blur.jpg"><div class="shade"></div>
{num(4)}
{source_head(1, 'Small government<br><span class="o">fees</span>')}
<div class="card" style="position:absolute;left:62px;right:62px;top:400px;overflow:hidden">
  <div class="row"><div class="ic">🏠</div><div><div class="rt">Buying a property</div><div class="rs">Dubai Land Department fee, paid once</div></div><div class="amt">4%</div></div>
  <div class="row"><div class="ic">🏢</div><div><div class="rt">Housing fee</div><div class="rs">of annual rent, in your DEWA bill</div></div><div class="amt">5%</div></div>
  <div class="row"><div class="ic">🚗</div><div><div class="rt">Salik road toll</div><div class="rs">per gate · free late at night</div></div><div class="amt">AED 4–6</div></div>
  <div class="row"><div class="ic">📄</div><div><div class="rt">Setting up a business</div><div class="rs">trade licence &amp; visa fees</div></div><div class="amt" style="font-size:34px">one-time / yearly</div></div>
</div>
<div class="band" style="position:absolute;left:62px;right:62px;top:1000px">✅ You pay for what you use. No cut from your salary.</div>
{src("Rates: Dubai Land Department, Dubai Municipality, Salik (variable pricing since Jan 2025)")}
'''

bars = [('0%', 'Salary', 'income tax', 0.02, '#3DDC97'), ('5%', 'VAT', 'since 2018', 0.33, '#5DA9FF'), ('9%', 'Corporate tax', 'since 2023', 0.6, '#FFB054'), ('15%', 'Big multinationals', 'since 2025', 1.0, '#FF6B6B')]
barhtml = ''.join(f'''<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%">
  <div style="font-family:Anton;font-size:64px;color:{c}">{v}</div>
  <div style="width:150px;height:{max(8, int(h * 400))}px;background:{c};border-radius:18px 18px 6px 6px;margin-top:8px"></div>
  <div style="font-weight:800;font-size:30px;margin-top:16px;text-align:center;line-height:1.1">{l}</div>
  <div style="font-weight:600;font-size:24px;color:rgba(255,255,255,.65);margin-top:4px">{s}</div>
</div>''' for v, l, s, h, c in bars)
S[5] = f'''
<img class="bg" src="src/burj_blur.jpg"><div class="shade"></div>
{num(5)}
{source_head(2, 'Taxes exist…<br><span class="o">just not on your salary</span>')}
<div style="position:absolute;left:40px;right:40px;top:440px;height:640px;display:flex;gap:10px;align-items:flex-end">{barhtml}</div>
<div class="band" style="position:absolute;left:62px;right:62px;top:1110px;font-size:33px">💼 Paid on spending &amp; business profits, not your payslip.</div>
{src("VAT 5% (2018) · Corporate tax 9% on profit above AED 375,000 (June 2023) · 15% minimum tax for large multinationals (2025) · UAE Federal Tax Authority")}
'''

S[6] = f'''
<img class="bg" src="src/burj_blur.jpg"><div class="shade"></div>
{num(6)}
{source_head(3, 'Tourism ✈️')}
<div style="position:absolute;left:62px;right:62px;top:330px">
  <div style="font-family:Anton;font-size:230px;line-height:.95;color:#FFB054">19.5M+</div>
  <div class="p" style="font-size:44px">international visitors in 2025</div>
</div>
<div class="card" style="position:absolute;left:62px;right:62px;top:740px;padding:30px 40px;transform:rotate(1.2deg)">
  <div style="font-weight:900;font-size:30px;color:#5B6273;letter-spacing:.06em">🏨 YOUR HOTEL BILL</div>
  <div style="display:flex;justify-content:space-between;font-weight:800;font-size:36px;margin-top:18px"><span>Room</span><span>✓</span></div>
  <div style="display:flex;justify-content:space-between;font-weight:700;font-size:32px;margin-top:12px;color:#E8731C"><span>+ Municipality fee</span><span>✓</span></div>
  <div style="display:flex;justify-content:space-between;font-weight:700;font-size:32px;margin-top:10px;color:#E8731C"><span>+ Tourism Dirham (AED 7–20/night)</span><span>✓</span></div>
  <div style="display:flex;justify-content:space-between;font-weight:700;font-size:32px;margin-top:10px;color:#E8731C"><span>+ VAT</span><span>✓</span></div>
</div>
<div class="band" style="position:absolute;left:62px;right:62px;top:1130px">🧳 Mostly paid by visitors, not residents.</div>
{src("Visitors: Dubai Department of Economy & Tourism, 19.59M (2025)")}
'''

biz = [('✈️', 'Emirates', 'airline'), ('🚢', 'DP World', 'ports'), ('⚡', 'DEWA', 'power &amp; water')]
bizhtml = ''.join(f'<div class="card" style="flex:1;padding:34px 10px;text-align:center"><div style="font-size:84px">{e}</div><div style="font-weight:900;font-size:40px;margin-top:10px">{n}</div><div class="rs">{d}</div></div>' for e, n, d in biz)
S[7] = f'''
<img class="bg" src="src/burj_blur.jpg"><div class="shade"></div>
{num(7)}
{source_head(4, 'Dubai <span class="o">owns</span><br>businesses')}
<div style="position:absolute;left:62px;right:62px;top:430px;display:flex;gap:22px">{bizhtml}</div>
<div style="position:absolute;left:0;right:0;top:760px;text-align:center;font-size:80px;line-height:1">⬇️ ⬇️ ⬇️</div>
<div class="card" style="position:absolute;left:150px;right:150px;top:880px;padding:30px;text-align:center"><div style="font-size:80px">🏛️</div><div style="font-weight:900;font-size:42px">Government of Dubai</div></div>
<div class="band" style="position:absolute;left:62px;right:62px;top:1140px">💰 Their profits flow back to the city.</div>
'''

S[8] = f'''
<img class="bg" src="src/burj_top.jpg">
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,11,22,.9) 0%,rgba(7,11,22,.6) 40%,rgba(7,11,22,.85) 62%,rgba(7,11,22,.96) 100%)"></div>
{num(8)}
<div style="position:absolute;left:62px;right:62px;top:80px">
  <span class="kick">THE RESULT</span>
  <div class="p" style="font-size:38px;margin-top:24px">Dubai’s 2026 budget</div>
  <div style="font-family:Anton;font-size:150px;line-height:1;color:#3DDC97;margin-top:6px">AED 107.7 BN</div>
  <div class="p" style="font-size:40px">in revenue, <span class="g">with a surplus</span> 📈</div>
</div>
<div style="position:absolute;left:62px;right:62px;top:560px;font-family:'Kaushan Script';font-size:74px;line-height:1.15;color:#FFB054;text-shadow:0 4px 18px rgba(0,0,0,.5)">Dubai is a city that earns from growth, not from your payslip.</div>
<div style="position:absolute;left:62px;right:62px;top:900px">
  <div class="p" style="font-size:42px">Thinking of <span class="o">moving</span> or <span class="o">investing</span> in Dubai? Contact me 👇</div>
  <div style="margin-top:22px"><span class="chip"><span class="ci" style="background:#25D366">{WA}</span><span><small>WHATSAPP</small>+971 56 837 6676</span></span></div>
  <div style="margin-top:18px"><span class="chip" style="font-size:40px"><span class="ci" style="background:linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)">{IG}</span>@omarakthar.in</span></div>
</div>
{src("Budget: Dubai Law No. 15 of 2025 (2026 revenue AED 107.68 bn, expenditure AED 99.51 bn)")}
'''

for i in range(1, N + 1):
    (P / f'slide{i}.html').write_text(HEAD + S[i] + TAIL)
print('ok')
