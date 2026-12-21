#!/usr/bin/env python3
"""Build PlateReel props. Run: python projects/cartoon-reel-6/build_edit.py"""
import json
from pathlib import Path
P = Path(__file__).resolve().parent
T = {'but': 3.4, 'dubai': 6.0, 'how': 9.5, 'gen': 11.7, 'd5': 11.7, 'd4': 15.1, 'd3': 15.5, 'd2': 15.9, 'd1': 16.3,
     'rare': 18.6, 'royal': 20.8, 'p7': 24.1, 'mill': 27.6, 'bugatti': 29.7, 'guinness': 34.1, 'letters': 36.3, 'aa': 38.7,
     'single': 40.6, 'x': 45.4, 'digitsQ': 47.9, 'ex': 51.1, 'lakhs': 54.0, 'a1703': 55.7, 'fancy': 60.6, 'k20': 62.6,
     'check': 65.8, 'slow': 69.6, 'ifPlate': 71.7, 'property': 74.1, 'cta': 77.3}
CAP = [
    (0.0, 'The Nissan Sunny you see on screen', ['Nissan', 'Sunny']),
    (1.7, 'is worth 5–6 lakh rupees at most.', ['5–6', 'lakh']),
    (3.4, 'But this number plate alone', ['number', 'plate']),
    (4.5, 'is worth 2 crore rupees!', ['2', 'crore']),
    (6.0, 'In Dubai, a number plate can be worth', []),
    (7.7, 'many times more than the car.', ['many', 'times']),
    (9.5, 'Today I’ll tell you how to invest in number plates.', ['invest']),
    (11.7, 'Generally in Dubai, we see 5-digit plates like this.', ['5-digit']),
    (14.3, 'But as the digits go from 5 to 4, 3, 2, 1,', ['4,', '3,', '2,', '1,']),
    (16.4, 'the price and value go up.', ['price', 'value']),
    (18.6, 'These plates are very rare.', ['rare.']),
    (19.4, 'And single-digit plates', ['single-digit']),
    (20.8, 'are mostly used by royal families', ['royal', 'families']),
    (22.0, 'and ultra-high-net-worth individuals.', ['ultra-high-net-worth']),
    (24.1, 'In 2023, P7, a single-digit Dubai plate,', ['P7,']),
    (27.2, 'sold at auction for 55 million dirhams!', ['55', 'million']),
    (29.7, 'That’s about 140 crore Indian rupees.', ['140', 'crore']),
    (31.8, 'It set a Guinness World Record', ['Guinness', 'World', 'Record']),
    (33.7, 'as the most expensive number plate ever sold.', ['most', 'expensive']),
    (36.3, 'It’s not just the numbers.', []),
    (37.2, 'The letter in front matters a lot too.', ['letter']),
    (38.7, 'Compared to a double letter like AA,', ['AA,']),
    (40.6, 'a single letter like A is worth more.', ['A', 'more.']),
    (42.8, 'Double letters are worth less than single letters.', ['less']),
    (44.4, 'Unique letters like X also', ['X']),
    (46.0, 'carry a little extra value.', ['extra', 'value.']),
    (47.9, 'Don’t just count the digits,', ['digits,']),
    (49.5, 'look at what the number is.', ['number']),
    (51.1, 'For example, A12345 is a 5-digit plate,', ['A12345']),
    (54.0, 'but it’s worth lakhs of dirhams.', ['lakhs']),
    (55.7, 'A1703 is a random 4-digit plate.', ['A1703']),
    (58.5, 'It has fewer digits,', ['fewer']),
    (59.9, 'but the fancy one has more value.', ['fancy']),
    (62.4, 'A1703 is hardly 20,000 dirhams,', ['20,000']),
    (64.3, 'A12345 trades in lakhs.', ['lakhs.']),
    (65.8, 'Check the number, the digits and the letters,', ['number,', 'digits', 'letters,']),
    (68.1, 'and buy a good number plate.', []),
    (69.6, 'Its value grows slow and steady,', ['slow', 'steady,']),
    (70.6, 'like a good investment.', ['investment.']),
    (71.7, 'If a number plate has this much', []),
    (72.7, 'demand and appreciation,', ['demand', 'appreciation,']),
    (74.1, 'imagine the returns from a property', ['property']),
    (75.8, 'in a city like Dubai.', ['Dubai.']),
    (77.3, 'Thinking of buying property in Dubai?', ['property']),
    (79.0, 'Contact me on this number', []),
    (79.9, 'for a free consultation.', ['free', 'consultation.']),
]
dur = 81.9
captions = []
for i, (s, txt, hl) in enumerate(CAP):
    e = CAP[i + 1][0] - 0.04 if i + 1 < len(CAP) else dur - 0.2
    captions.append({'start': s, 'end': round(e, 2), 'text': txt, 'hl': hl})
sfx = [('whoosh_soft', 0.0, 0.45), ('pop', 0.6, 0.45), ('impact', T['but'], 0.5), ('ching', 4.6, 0.45),
       ('whoosh', T['dubai'] - 0.1, 0.5), ('pop', T['how'], 0.45), ('whoosh', T['gen'] - 0.1, 0.5),
       ('tick', T['d4'], 0.5), ('tick', T['d3'], 0.5), ('tick', T['d2'], 0.5), ('impact', T['d1'], 0.5), ('shimmer', T['rare'], 0.4), ('pop', T['royal'], 0.45),
       ('whoosh', T['p7'] - 0.1, 0.5), ('riser', T['mill'] - 1.0, 0.3), ('impact', T['mill'], 0.55), ('ching', T['mill'] + 0.1, 0.45),
       ('whoosh', T['bugatti'] - 0.1, 0.45), ('tada', T['guinness'], 0.5),
       ('whoosh', T['letters'] - 0.1, 0.5), ('pop', T['aa'], 0.45), ('pop', T['single'], 0.45), ('impact', T['single'] + 0.4, 0.45), ('shimmer', T['x'], 0.4),
       ('whoosh', T['digitsQ'] - 0.1, 0.5), ('pop', T['ex'] + 0.4, 0.45), ('ching', T['lakhs'], 0.4), ('pop', T['a1703'], 0.45), ('shimmer', T['fancy'], 0.4), ('pop', T['k20'], 0.45),
       ('whoosh', T['check'] - 0.1, 0.5), ('tick', T['check'], 0.5), ('tick', T['check'] + 0.6, 0.5), ('tick', T['check'] + 1.4, 0.5), ('pop', T['slow'], 0.45),
       ('whoosh', T['ifPlate'] - 0.1, 0.5), ('pop', T['property'], 0.45), ('tada', T['cta'], 0.5)]
sounds = [{'file': f'sfx/{n}.wav', 'at': round(max(0, t), 2), 'volume': round(v * 0.5, 3)} for n, t, v in sfx]
props = {'durationSeconds': dur, 'talk': 'plates/talk.mp4', 'sunny': 'plates/sunny.mp4', 'sold': 'plates/p7_sold.jpg', 'bugatti': 'plates/p7_bugatti.jpg',
         'T': T, 'captions': captions, 'sounds': sounds, 'punches': [T['but'], T['mill'], T['single'] + 0.4, T['cta']], 'phone': '+971 56 837 6676'}
json.dump(props, open(P / 'edit.json', 'w'), ensure_ascii=False, indent=1)
print('ok', len(captions))
