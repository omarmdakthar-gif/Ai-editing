#!/usr/bin/env python3
"""Slides 2-8 of the tax carousel v3 (slide1.html is hand-written). Render: node render.js slideN.html export/slideN.png"""
from pathlib import Path
P = Path(__file__).resolve().parent
HEAD = '''<!doctype html>
<html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Inter:wght@600;700;800;900&family=JetBrains+Mono:wght@700;800&display=block" rel="stylesheet">
<link rel="stylesheet" href="base.css">
<style>
.ph{position:absolute;overflow:hidden;border-radius:26px;box-shadow:0 26px 50px rgba(0,0,0,.55);border:5px solid #F7F1E6}
.ph img{width:100%;height:100%;object-fit:cover;display:block}
.ph .lab{position:absolute;left:0;right:0;bottom:0;padding:50px 22px 18px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.85));font-weight:900;font-size:34px;line-height:1.05;color:#fff}
.ph .lab small{display:block;font-weight:700;font-size:22px;color:#FFC341;letter-spacing:.06em;margin-bottom:4px}
.card{position:absolute;height:400px;overflow:hidden;border-radius:26px;background:#F7F1E6;color:#0B0F1C;box-shadow:0 26px 50px rgba(0,0,0,.55)}
.card img{width:100%;height:170px;object-fit:cover;display:block}
.card .bd{padding:18px 24px 22px}
.card .big{font-family:'Bricolage Grotesque';font-weight:800;font-size:76px;letter-spacing:-.045em;line-height:1;color:#E0461F}
.card .t{font-weight:900;font-size:32px;margin-top:6px;line-height:1.1}
.card .s{font-weight:600;font-size:23px;color:#5D6680;margin-top:4px;line-height:1.25}
.band{position:absolute;left:46px;right:46px;display:flex;align-items:center;justify-content:center;gap:14px;padding:22px 26px;border-radius:22px;background:#34E0B1;color:#04281E;font-weight:900;font-size:33px;box-shadow:0 12px 40px rgba(52,224,177,.3)}
</style></head><body><div class="s">
'''
TAIL = '<div class="grain"></div></div></body></html>\n'


def num(i):
    return f'<div class="num">0{i} / 08</div>'


def head(k, title, top=70):
    return f'''<div style="position:absolute;left:46px;right:46px;top:{top}px;z-index:5"><span class="kick">SOURCE 0{k}</span>
<div class="D sh" style="font-size:100px;margin-top:18px">{title}</div></div>'''


S = {}
S[2] = f'''
<div style="position:absolute;inset:0;background:radial-gradient(900px 700px at 50% 0%,#20305E,#06080F 70%)"></div>
{num(2)}
<div class="D sh" style="position:absolute;left:46px;top:70px;font-size:84px">0% income<br>tax. <span class="gold">Really.</span></div>
<div class="paper" style="position:absolute;left:590px;top:96px;width:440px;padding:22px 26px;transform:rotate(4deg);font-family:'JetBrains Mono'">
  <div style="font-size:18px;color:#6E7690;letter-spacing:.1em">SALARY SLIP · EXAMPLE</div>
  <div style="height:3px;background:repeating-linear-gradient(90deg,#C8BFAE 0 12px,transparent 12px 20px);margin:12px 0"></div>
  <div style="display:flex;justify-content:space-between;font-size:30px;font-weight:800"><span>Salary</span><span>AED 20,000</span></div>
  <div style="display:flex;justify-content:space-between;font-size:30px;font-weight:800;margin-top:8px"><span>Income tax</span><span style="color:#11906A">AED 0</span></div>
  <div class="stamp" style="right:-24px;bottom:-40px;font-size:52px;color:#11906A;border-color:#11906A;transform:rotate(-14deg);background:#F7F1E6">0%</div>
</div>
<div class="D sh" style="position:absolute;left:46px;top:300px;font-size:50px;color:#C9D2EA">Yet Dubai has…</div>
<div class="ph" style="left:40px;top:380px;width:480px;height:430px;transform:rotate(-2.5deg)"><img src="img/burj_top.jpg" style="object-position:50% 10%"><div class="lab"><small>828 M</small>World’s tallest tower</div></div>
<div class="ph" style="left:560px;top:370px;width:480px;height:430px;transform:rotate(2deg)"><img src="img/szr2.jpg"><div class="lab"><small>SHEIKH ZAYED ROAD</small>Spotless highways</div></div>
<div class="ph" style="left:40px;top:840px;width:480px;height:330px;transform:rotate(1.5deg)"><img src="img/palm_iss.jpg" ><div class="lab"><small>PALM JUMEIRAH</small>Man-made islands</div></div>
<div class="ph" style="left:560px;top:830px;width:480px;height:340px;transform:rotate(-2deg)"><img src="img/dxb.jpg"><div class="lab"><small>19.5M+ A YEAR</small>Visitors from everywhere</div></div>
<div class="D sh" style="position:absolute;left:46px;right:46px;top:1196px;font-size:60px;white-space:nowrap">So where does the money <span class="gold">come from?</span></div>
<div class="src">Photos: Omar Akthar · Imre Solt, CC BY-SA 3.0 · NASA ISS022-E-24940 (public domain) · Chris Olszewski, CC BY-SA 4.0 · Visitors: Dubai DET, 2025</div>
'''

S[3] = f'''
<img class="full" src="img/night.jpg" style="filter:saturate(1.2) brightness(.55)">
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,8,15,.85) 0%,rgba(6,8,15,.35) 40%,rgba(6,8,15,.92) 100%)"></div>
{num(3)}
<div class="A sh" style="position:absolute;left:46px;top:60px;font-size:190px">It’s <span style="color:#FF3B30;position:relative">not<span style="position:absolute;left:-10px;right:-10px;top:52%;height:16px;background:#FF3B30;transform:rotate(-6deg)"></span></span> oil.</div>
<svg width="560" height="560" viewBox="-280 -280 560 560" style="position:absolute;left:260px;top:300px;filter:drop-shadow(0 20px 50px rgba(0,0,0,.6))">
  <circle r="230" fill="none" stroke="rgba(247,241,230,.18)" stroke-width="70"/>
  <circle r="230" fill="none" stroke="#34E0B1" stroke-width="70" stroke-dasharray="1430 1445" transform="rotate(-86)" opacity=".9"/>
  <circle r="230" fill="none" stroke="#FFC341" stroke-width="86" stroke-dasharray="15 1445" transform="rotate(-90)"/>
  <text y="10" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="150" fill="#FFC341" letter-spacing="-8">~1%</text>
  <text y="70" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="#F7F1E6">is oil</text>
</svg>
<div style="position:absolute;left:770px;top:300px;font-weight:900;font-size:28px;color:#FFC341">← oil’s slice 🛢️</div>
<div class="sh" style="position:absolute;left:46px;right:46px;top:900px;font-weight:700;font-size:44px;line-height:1.25">Oil is only about <b class="gold">1%</b> of Dubai’s economy.<br><span style="color:#C9D2EA;font-size:36px">Most of the UAE’s oil is in Abu Dhabi.</span></div>
<div style="position:absolute;left:46px;right:46px;top:1080px;display:flex;flex-wrap:wrap;gap:14px;font-weight:800;font-size:32px">
  <span style="padding:14px 22px;border-radius:999px;background:#34E0B1;color:#04281E">✈️ Tourism</span><span style="padding:14px 22px;border-radius:999px;background:#34E0B1;color:#04281E">🚢 Trade</span><span style="padding:14px 22px;border-radius:999px;background:#34E0B1;color:#04281E">🏙️ Real estate</span><span style="padding:14px 22px;border-radius:999px;background:#34E0B1;color:#04281E">🏦 Finance</span>
</div>
<div class="sh" style="position:absolute;left:46px;top:1190px;font-weight:700;font-size:28px;color:#C9D2EA">That’s where Dubai earns 👆</div>
<div class="src">Oil share: official Dubai statements &amp; IMF estimates (2009–2017) · Photo: CT Cooper, public domain</div>
'''

S[4] = f'''
<img class="full" src="img/szr2.jpg" style="filter:blur(18px) brightness(.4) saturate(1.2);transform:scale(1.1)">
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,8,15,.6),rgba(6,8,15,.85))"></div>
{num(4)}
{head(1, 'Small government <span class="gold">fees</span>')}
<div class="card" style="left:40px;top:290px;width:490px;transform:rotate(-1.5deg)"><img src="img/burj_base.jpg" style="object-position:50% 70%"><div class="bd"><div class="big">4%</div><div class="t">Buying a property</div><div class="s">Dubai Land Department fee, paid once</div></div></div>
<div class="card" style="left:550px;top:300px;width:490px;transform:rotate(1.5deg)"><img src="img/night.jpg" style="object-position:60% 40%"><div class="bd"><div class="big">5%</div><div class="t">Housing fee</div><div class="s">of annual rent, via your DEWA bill</div></div></div>
<div class="card" style="left:40px;top:730px;width:490px;transform:rotate(1.2deg)"><img src="img/szr2.jpg"><div class="bd"><div class="big" style="font-size:64px">AED 4–6</div><div class="t">Salik road toll</div><div class="s">per gate · free late at night</div></div></div>
<div class="card" style="left:550px;top:740px;width:490px;transform:rotate(-1.2deg)"><img src="img/port.jpg"><div class="bd"><div class="big" style="font-size:64px">Licence</div><div class="t">Setting up a business</div><div class="s">trade licence &amp; visa fees</div></div></div>
<div class="band" style="top:1170px">✅ You pay for what you use. No cut from your salary.</div>
<div class="src" style="bottom:12px">DLD · Dubai Municipality · Salik · Photos: Omar Akthar, Imre Solt (CC BY-SA 3.0), CT Cooper (PD)</div>
'''

bars = [('0%', 'Salary', 'income tax', 0, '#34E0B1'), ('5%', 'VAT', 'since 2018', 5, '#7FB4FF'), ('9%', 'Corporate tax', 'since 2023', 9, '#FFC341'), ('15%', 'Big multinationals', 'since 2025', 15, '#FF5A4A')]
coins = ''
for i, (v, l, s_, n, col) in enumerate(bars):
    cx, base = 150 + i * 260, 640
    k = round(n * 1.5)
    for j in range(k):
        coins += f'<g transform="translate({cx} {base - j * 17})"><ellipse rx="80" ry="21" cy="10" fill="#7A4B0A"/><rect x="-80" y="-4" width="160" height="14" fill="#C98A1E"/><ellipse rx="80" ry="21" fill="url(#cg)" stroke="#8C5A10" stroke-width="2"/></g>'
    if not n:
        coins += f'<ellipse cx="{cx}" cy="{base}" rx="80" ry="21" fill="none" stroke="#34E0B1" stroke-width="4" stroke-dasharray="8 8"/>'
    top = base - k * 17 - 46
    coins += f'<text x="{cx}" y="{top}" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="86" fill="{col}" letter-spacing="-3" style="filter:drop-shadow(0 0 18px {col}88)">{v}</text>'
    coins += f'<text x="{cx}" y="{base + 80}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#F7F1E6">{l}</text><text x="{cx}" y="{base + 114}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="24" fill="#9AA6C4">{s_}</text>'
S[5] = f'''
<div style="position:absolute;inset:0;background:radial-gradient(900px 700px at 50% 100%,#3A2A0C,#06080F 70%)"></div>
<div style="position:absolute;left:-200px;right:-200px;top:780px;height:400px;background:radial-gradient(closest-side,rgba(255,195,65,.25),rgba(255,195,65,0))"></div>
{num(5)}
{head(2, 'Taxes exist…<br><span class="gold">just not on your salary</span>')}
<svg width="1080" height="800" style="position:absolute;left:0;top:380px"><defs><radialGradient id="cg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFF1B8"/><stop offset=".45" stop-color="#F7C24A"/><stop offset="1" stop-color="#B9791A"/></radialGradient></defs>{coins}</svg>
<div class="band" style="top:1196px;font-size:31px">💼 Paid on spending &amp; business profits, not your payslip.</div>
<div class="src" style="bottom:12px">VAT 5% (2018) · Corporate tax 9% on profit above AED 375,000 (2023) · 15% minimum for large multinationals (2025)</div>
'''

S[6] = f'''
<img class="full" src="img/dxb.jpg" style="filter:saturate(1.15) brightness(.8)">
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,8,15,.88) 0%,rgba(6,8,15,.2) 40%,rgba(6,8,15,.35) 60%,rgba(6,8,15,.95) 100%)"></div>
{num(6)}
{head(3, 'Tourism ✈️')}
<div class="sh" style="position:absolute;left:46px;top:290px">
  <div class="D" style="font-size:250px;letter-spacing:-.06em;color:#FFC341">19.5M+</div>
  <div style="font-weight:800;font-size:44px">international visitors in 2025</div>
</div>
<div class="paper" style="position:absolute;left:80px;right:80px;top:770px;padding:26px 36px;transform:rotate(-1.5deg)">
  <div style="font-family:'JetBrains Mono';font-weight:800;font-size:22px;letter-spacing:.1em;color:#6E7690">🏨 HOTEL BILL</div>
  <div style="display:flex;justify-content:space-between;font-weight:900;font-size:34px;margin-top:12px"><span>Room</span><span>✓</span></div>
  <div style="display:flex;justify-content:space-between;font-weight:800;font-size:30px;margin-top:8px;color:#E0461F"><span>+ Municipality fee</span><span>✓</span></div>
  <div style="display:flex;justify-content:space-between;font-weight:800;font-size:30px;margin-top:6px;color:#E0461F"><span>+ Tourism Dirham (AED 7–20 / night)</span><span>✓</span></div>
  <div style="display:flex;justify-content:space-between;font-weight:800;font-size:30px;margin-top:6px;color:#E0461F"><span>+ VAT</span><span>✓</span></div>
</div>
<div class="band" style="top:1180px">🧳 Mostly paid by visitors, not residents.</div>
<div class="src" style="bottom:12px">Dubai DET: 19.59M international overnight visitors, 2025 · Photo: DXB Terminal 3, Chris Olszewski, CC BY-SA 4.0</div>
'''

S[7] = f'''
<div style="position:absolute;inset:0;background:radial-gradient(900px 800px at 50% 30%,#1C2B57,#06080F 75%)"></div>
{num(7)}
{head(4, 'Dubai <span class="gold">owns</span> businesses')}
<div class="ph" style="left:40px;top:300px;width:1000px;height:330px;transform:rotate(-1deg)"><img src="img/a380.jpg" style="object-position:50% 40%"><div class="lab"><small>AIRLINE</small>Emirates</div></div>
<div class="ph" style="left:40px;top:660px;width:490px;height:340px;transform:rotate(1.5deg)"><img src="img/port.jpg"><div class="lab"><small>PORTS</small>DP World</div></div>
<div class="ph" style="left:550px;top:660px;width:490px;height:340px;transform:rotate(-1.5deg)"><img src="img/night.jpg" style="object-position:40% 50%"><div class="lab"><small>POWER &amp; WATER</small>DEWA ⚡</div></div>
<div class="band" style="top:1060px;font-size:40px;background:#FFC341;color:#0B0F1C;box-shadow:0 12px 40px rgba(255,195,65,.35)">💰 Their profits flow back to the city.</div>
<div class="src">Photos: CodeMiner711, CC BY-SA 4.0 · Imre Solt, CC BY-SA 3.0 · CT Cooper, public domain</div>
'''

S[8] = f'''
<img class="full" src="img/burj_top.jpg" style="object-position:50% 0%">
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,8,15,.85) 0%,rgba(6,8,15,.35) 32%,rgba(6,8,15,.45) 50%,rgba(6,8,15,.95) 72%)"></div>
{num(8)}
<div class="sh" style="position:absolute;left:46px;right:46px;top:70px"><span class="kick">THE RESULT</span>
  <div style="font-weight:800;font-size:38px;margin-top:22px;color:#C9D2EA">Dubai’s 2026 budget</div>
  <div class="D" style="font-size:180px;letter-spacing:-.055em;color:#34E0B1;margin-top:4px;filter:drop-shadow(0 0 30px rgba(52,224,177,.45))">AED 107.7B</div>
  <div style="font-weight:800;font-size:42px">in revenue, <span class="teal">with a surplus</span> 📈</div>
</div>
<div class="D sh" style="position:absolute;left:46px;right:46px;top:540px;font-size:84px;line-height:1">Dubai is a city that earns from <span class="gold">growth</span>, not from your <span style="text-decoration:line-through;text-decoration-color:#FF3B30;text-decoration-thickness:9px">payslip</span>.</div>
<img src="img/omar_cut_trim.png" style="position:absolute;right:-120px;bottom:0;width:560px;filter:drop-shadow(0 20px 40px rgba(0,0,0,.7))">
<div style="position:absolute;left:46px;top:900px;width:620px">
  <div class="sh" style="font-weight:800;font-size:38px;line-height:1.2">Thinking of <span class="gold">moving</span> or <span class="gold">investing</span> in Dubai? Contact me 👇</div>
  <div style="margin-top:20px;display:inline-flex;align-items:center;gap:16px;padding:14px 30px 14px 14px;border-radius:50px;background:#F7F1E6;color:#0B0F1C;font-weight:900;font-size:40px;box-shadow:0 12px 26px rgba(0,0,0,.45)"><span style="width:64px;height:64px;border-radius:50%;background:#25D366;display:flex;align-items:center;justify-content:center"><svg width="36" height="36" viewBox="0 0 24 24"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg></span>+971 56 837 6676</div>
  <div style="margin-top:14px;display:inline-flex;align-items:center;gap:16px;padding:14px 30px 14px 14px;border-radius:50px;background:#F7F1E6;color:#0B0F1C;font-weight:900;font-size:38px;box-shadow:0 12px 26px rgba(0,0,0,.45)"><span style="width:64px;height:64px;border-radius:50%;background:linear-gradient(45deg,#F58529,#DD2A7B,#8134AF);display:flex;align-items:center;justify-content:center"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="#fff" stroke="none"/></svg></span>@omarakthar.in</div>
</div>
<div class="src">Budget: Dubai Law No. 15 of 2025 (2026 revenue AED 107.68bn, expenditure AED 99.51bn) · Photo: Omar Akthar</div>
'''

for i, body in S.items():
    (P / f'slide{i}.html').write_text(HEAD + body + TAIL)
print('ok')
