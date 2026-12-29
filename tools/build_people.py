"""Build data/people.json: twelve profiles with their papers. Input: tools/people/crossref.json (papers by author from Crossref, December 2026).
The words, the first paper to read and the links were chosen by hand; the sources of every fact are in FACTS."""
import json, re
from html import unescape
R = json.load(open('tools/people/crossref.json'))
P = [  # id, name in the file, name to show, years or country, subject, idea, known for, read first, why this one, learn here, facts [text, source], profile
 ('randall','Robert B. Randall','Robert B. Randall','Australia','signals','Echoes and rings in a spectrum','He made two tools part of daily practice. The cepstrum turns a whole family of sidebands into one line, so that gear faults stand out. Envelope analysis finds how often a bearing rings, not how it rings.',
  '10.1016/j.ymssp.2010.07.017','A step-by-step tutorial for bearings: separate the gear signal, choose the band, look at the envelope.',['signals-envelope','features-frequency'],
  [['Came to university research in 1988 after years at the instrument maker Brüel & Kjær, retired in 2008 and still publishes','https://research.unsw.edu.au/people/emeritus-professor-bob-randall'],['Book: Vibration-based Condition Monitoring, second edition 2021','https://doi.org/10.1002/9781119477631']],'https://research.unsw.edu.au/people/emeritus-professor-bob-randall'),
 ('antoni','Jerome Antoni','Jerome Antoni','France','signals','Where does the signal hit?','He gave the theory for signals that repeat, but never exactly: cyclostationary signals. His spectral kurtosis answers a practical question: in which frequency band are the hits of a bearing clearest?',
  '10.1016/j.ymssp.2004.09.001','It explains the spectral kurtosis from its definition to its use on signals that change.',['signals-envelope','signals-time-frequency'],
  [['Mechanical engineer with a PhD in signal processing; also works on finding sources of sound','https://ieee-ims.org/contact/jerome-antoni']],'https://ieee-ims.org/contact/jerome-antoni'),
 ('muszynska','Agnes Muszynska','Agnes Muszynska','Poland and United States, 1935 to 2024','rotors','When the oil pushes the shaft','She explained oil whirl and oil whip with a simple model. The oil film turns at a little less than half the shaft speed and pushes the shaft along. When this motion meets a natural frequency of the rotor, it locks on and grows.',
  '10.1016/s0022-460x(86)80146-8','The paper with the model of whirl and whip.',['anatomy-rotor','machines-rotor'],
  [['Worked on rotor dynamics at Bently from 1981 to 1999','https://en.wikipedia.org/wiki/Agnes_Muszy%C5%84ska'],['Book: Rotordynamics, 2005, more than 1,100 pages','https://core.ac.uk/download/301540175.pdf']],'https://en.wikipedia.org/wiki/Agnes_Muszy%C5%84ska'),
 ('zuo','Ming J. Zuo','Ming J. Zuo','Canada','gears','A crack makes a tooth softer','His work joins two views of a gearbox. Models show how a crack lowers the stiffness of one tooth and what this does to the vibration. Reliability theory then says what it means for the whole machine.',
  '10.1016/j.ymssp.2017.05.024','A review of dynamic models of gearbox faults: which model shows what.',['anatomy-gears','features-machine'],
  [['Fellow of the Canadian Academy of Engineering','https://apps.ualberta.ca/directory/person/mzuo']],'https://apps.ualberta.ca/directory/person/mzuo'),
 ('lei','Yaguo Lei','Yaguo Lei','China','learning','Let the network find the features','With co-workers he showed early that a deep network can learn the features of a fault from the spectrum by itself. He is as well known for reviews that put the field in order: intelligent diagnosis, remaining life and planetary gearboxes.',
  '10.1016/j.ymssp.2019.106587','Past, present and future of learning methods for machine faults in one paper.',['learning-machine-learning','prognosis-overview'],
  [['Fellow of ASME and IET','https://gr.xjtu.edu.cn/web/yaguolei/english'],['Book: Intelligent Fault Diagnosis and Remaining Useful Life Prediction of Rotating Machinery, 2016','https://gr.xjtu.edu.cn/yaguolei/zh_CN/zhym/998647/list/index.htm']],'https://gr.xjtu.edu.cn/web/yaguolei/english'),
 ('yan','Ruqiang Yan','Ruqiang Yan','China','learning','From wavelets to networks you can read','He began with wavelets and entropy, measures that find short hits in a signal. Later he brought these ideas into deep networks, for transfer to new machines and for answers that people can check.',
  '10.1016/j.sigpro.2013.04.015','A review of wavelets for rotating machines, with examples.',['signals-wavelet','learning-transfer'],
  [['Fellow of ASME (2019) and IEEE (2022)','https://ieee-ims.org/contact/ruqiang-yan'],['Editor-in-chief of IEEE Transactions on Instrumentation and Measurement from 2022 to 2024','https://ieeesystemscouncil.org/node/1962']],'https://ieee-ims.org/contact/ruqiang-yan'),
 ('gao','Robert X. Gao','Robert X. Gao','United States','learning','The machine and its twin','He connects sensors, signal processing and learning for factories. One line of this work compares a real machine with its digital twin: where the two drift apart, something has changed.',
  '10.1016/j.ymssp.2018.05.050','A much used overview of deep learning for machine health. He is one of its six authors.',['ai-twin','nets-cnn'],
  [['Works on sensing, signal analysis and learning for manufacturing','https://csewebstg.case.edu/sites/default/files/field/person/cv/CV_RGao_Updated_2024.pdf']],'https://csewebstg.case.edu/sites/default/files/field/person/cv/CV_RGao_Updated_2024.pdf'),
 ('jardine','Andrew K. S. Jardine','Andrew K. S. Jardine','Canada','maintenance','Repair now or wait?','He turned measurements into decisions. His method joins the age of a part with its condition, weighs the cost of a planned repair against a failure, and says: go on, plan the repair, or stop now.',
  '10.1016/j.ymssp.2005.09.012','It orders the whole field in three steps: collect data, process them, decide.',['prognosis-maintenance','prognosis-overview'],
  [['Book: Maintenance, Replacement and Reliability, first published in 1973','https://www.mie.utoronto.ca/mie/faculty/jardine'],['Lifetime achievement award for engineering asset management, 2013','https://news.engineering.utoronto.ca/?p=771']],'https://www.mie.utoronto.ca/mie/faculty/jardine'),
 ('jzhang','Jianjing Zhang','Jianjing Zhang','United States','learning','A memory for wear','Wear has a history. His paper of 2018 uses a network with a memory (LSTM) that follows how the condition of a machine develops and predicts the time that is left. Later work covers production and explainable models.',
  '10.1016/j.jmsy.2018.05.011','How a network with a memory is used for remaining life.',['nets-lstm','prognosis-rul'],
  [['Review with R. X. Gao on clean data and models that can be explained, 2021, free to read','https://doi.org/10.1186/s10033-021-00587-y']],'https://doi.org/10.1186/s10033-021-00587-y'),
 ('antonino','Jose A. Antonino-Daviu','Jose Alfonso Antonino-Daviu','Spain','motors','Listen while the motor starts','A broken rotor bar hides when a motor runs steadily with little load. He looks at the current while the motor starts. The fault line then falls and rises again, a V that is hard to mistake.',
  '10.1109/tia.2006.876082','The wavelet method for the starting current, checked on motors in industry.',['anatomy-motor','engineering-electrical'],
  [['Named IEEE Fellow for 2027, for the diagnosis of motors from current transients and magnetic flux','https://www.upv.es/noticias-upv/noticia-16240-la-upv-suma-do-en.html'],['SDEMPED Diagnostic Achievement Award, 2019','https://www.mdpi.com/article/1509174/author-biographies']],'https://www.egr.msu.edu/empower/members/jose-antonino-daviu'),
 ('glowacz','Adam Glowacz','Adam Glowacz','Poland','motors','Sound and heat instead of contact','He finds faults without touching the machine. A microphone or an infrared camera records motors, drills and grinders, and short feature vectors from sound or heat pictures tell the faults apart.',
  '10.1016/j.ymssp.2018.07.044','Faults of a small motor found from its sound alone.',['measure-contact','datasets-heterogeneous'],
  [['Most of his papers are on sound and thermal images of motors and power tools','https://typeset.io/authors/adam-glowacz-2f7mgytp3v']],'https://typeset.io/authors/adam-glowacz-2f7mgytp3v'),
 ('smith','Wade A. Smith','Wade A. Smith','Australia','signals','How hard is the test?','He checked a very widely used set of bearing data, from Case Western Reserve University, file by file, with three established methods. Some files are easy, some cannot be solved at all. Since then a paper can say how hard its test was. He also follows the wear of gears through vibration.',
  '10.1016/j.ymssp.2015.04.021','Read it before you use the CWRU data.',['datasets-choose','learning-evaluation'],
  [['Works on vibration diagnosis, prognosis and gear wear','https://research.unsw.edu.au/people/dr-wade-smith']],'https://research.unsw.edu.au/people/dr-wade-smith')]
FIELD = r'fault|diagnos|prognos|bearing|gear|rotor|rotat|motor|vibrat|whirl|rub|maintenance|reliab|monitor|health|life|kurto|cyclosta|cepstr|spectral|wavelet|entrop|machine|wear|deconvol|replacement|condition|current|therm|blind|seal|degrad|anomaly|precession'
OFF = r'additive|fracture|human action|medical|hough|food|fused|deposition|surface roughness|fuzzy lifetime|defect inspection|vaccin|hvac'
clean = lambda s: re.sub(r'\s+', ' ', unescape(unescape(re.sub(r'<[^>]+>', '', s)))).replace('ȁ', '—').strip()
def rec(p):
    t = clean(p['title']); t = t if t != t.upper() else t.capitalize()
    a = p['author_names']; names = [clean(x if x != x.upper() else x.title()) for x in a]
    return [t, ', '.join(names[:6]) + (' and others' if len(names) > 6 else ''), p['year'], clean(p['journal'] or ''), p['doi'], p['cited_by'] or 0]
out, dois = [], {}
for i, key, name, land, sub, idea, text, first, why, learn, facts, prof in P:
    L = [p for p in R[key] if not (key.startswith('Wade') and any('Wade R' in a for a in p['author_names']))]
    dois[i] = {p['doi'] for p in L}
    good = [p for p in L if re.search(FIELD, p['title'], re.I) and not re.search(OFF, p['title'], re.I) and not p['type'].startswith('proc')]
    f = next(p for p in L if p['doi'].lower() == first)
    papers = [rec(p) for p in good if p['doi'].lower() != first][:9]
    out.append(dict(id=i, name=name, land=land, subject=sub, idea=idea, text=text, first=rec(f), why=why, learn=learn, facts=facts, profile=prof, papers=papers))
ids = [p['id'] for p in out]; links = []
for a in range(len(ids)):
    for b in range(a + 1, len(ids)):
        both = dois[ids[a]] & dois[ids[b]]
        if both: links.append([ids[a], ids[b], len(both)])
json.dump(dict(checked='2026-12-29', people=out, links=links), open('data/people.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(links)
for p in out: print(p['name'], len(p['papers']), p['first'][0][:60], p['first'][2], p['first'][5], '|', '; '.join(x[0][:38] for x in p['papers'][:9]))
