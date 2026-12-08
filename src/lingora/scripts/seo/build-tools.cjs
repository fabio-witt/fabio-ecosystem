/**
 * Free practice tools (/practice/**): playable without an account, with the
 * GrammarBay game loop in small (XP, combo, best score and a daily streak kept
 * in the browser) and a gentle invitation to keep the progress in the app.
 *
 * Also writes /about (who makes GrammarBay, editorial standards – the trust
 * signals search engines and AI answer engines look for).
 *
 * Data: tools-data.cjs and the app's German nouns (de-nouns.ts). Writes
 * /practice/** and /about.html at the repo root and their URLs into sitemap.xml.
 * Run: node src/lingora/scripts/seo/build-tools.cjs
 */
const fs = require('node:fs');
const path = require('node:path');
const shell = require('./site-shell.cjs');
const { load } = require('../tests/load.cjs');
const { caseTrainer, serEstar, habenSein, adjectiveEndings, porPara, pastTenses } = require('./tools-data.cjs');

const { APP, esc } = shell;
const repo = path.resolve(__dirname, '../../../..');
const out = path.join(repo, 'practice');
const SITE = 'https://grammarbay.com';

// ── German nouns from the app ──────────────────────────────────────────────
const ENDINGS = [
  [/(ung|heit|keit|schaft|tät|ion|ik|ie|ei|in)$/, 'f', (e) => `Nouns ending in -${e} are almost always feminine (die).`],
  [/(chen|lein|ment|um)$/, 'n', (e) => `Nouns ending in -${e} are neuter (das).`],
  [/(ling|ismus|ich|ig|or)$/, 'm', (e) => `Nouns ending in -${e} are usually masculine (der).`],
];
const nouns = load('features/vocabulary/de-nouns.ts').allGermanNouns().map(([word, info]) => {
  const rule = ENDINGS.find(([pattern, gender]) => pattern.test(word) && gender === info.gender);
  const hint = rule ? rule[2](rule[0].exec(word)[1]) : 'No reliable ending rule – learn this one with its article.';
  const plural = info.plural && info.plural !== '-' ? ` · plural: die ${info.plural}` : '';
  return { q: word, opts: ['der', 'die', 'das'], ok: ['der', 'die', 'das'].indexOf(info.article), why: `${info.article} ${word}${plural}. ${hint}`, fixed: true };
});
const fromData = (items) => items.map(([q, opts, why]) => ({ q, opts, ok: 0, why }));

// ── The trainer engine (one cached file for all tools) ─────────────────────
const engine = `(function(){var box=document.getElementById('trainer');if(!box)return;
var data=JSON.parse(document.getElementById('trainer-data').textContent),id=box.dataset.tool,size=+box.dataset.round||10;
var KEY='gb_tools_v1',st;try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){st={}}st.xp=st.xp||0;st.best=st.best||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var $=function(s){return box.querySelector(s)},round,pos,right,combo,gained;
function chips(){$('.t-xp').textContent='⭐ '+st.xp+' XP';$('.t-streak').textContent='🔥 '+(st.days||0)+(st.days===1?' day':' days')}
function start(){round=shuffle(data).slice(0,size);pos=0;right=0;combo=0;gained=0;$('.t-end').hidden=true;$('.t-play').hidden=false;show()}
function show(){var it=round[pos];$('.t-count').textContent=(pos+1)+' / '+round.length;$('.t-bar i').style.width=(pos/round.length*100)+'%';
$('.t-q').textContent=it.q;$('.t-fb').textContent='';$('.t-fb').className='t-fb';$('.t-why').textContent='';$('.t-next').hidden=true;
var opts=it.opts.map(function(o,i){return{o:o,ok:i===it.ok}});if(!it.fixed)opts=shuffle(opts);
var wrap=$('.t-opts');wrap.innerHTML='';opts.forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x.o;b.dataset.ok=x.ok?'1':'0';
b.addEventListener('click',function(){answer(b,x.ok)});wrap.appendChild(b)});var f=wrap.querySelector('button');if(f&&pos>0)f.focus({preventScroll:true})}
function answer(b,ok){var it=round[pos];box.querySelectorAll('.t-opts button').forEach(function(o){o.disabled=true;if(o.dataset.ok==='1')o.classList.add('right')});
if(ok){right++;combo++;var x=10+Math.min(combo-1,5)*2;gained+=x;$('.t-fb').textContent='✓ +'+x+' XP'+(combo>1?' · combo ×'+combo:'');$('.t-fb').className='t-fb ok'}
else{combo=0;b.classList.add('wrong');$('.t-fb').textContent='✗ Not quite';$('.t-fb').className='t-fb no'}
$('.t-why').textContent=it.why;$('.t-next').hidden=false;$('.t-next').focus({preventScroll:true})}
function next(){pos++;if(pos<round.length)return show();finish()}
function finish(){$('.t-bar i').style.width='100%';var d=today();if(st.last!==d){var y=new Date();y.setDate(y.getDate()-1);
var yd=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();st.days=st.last===yd?(st.days||0)+1:1;st.last=d}
st.xp+=gained;var best=st.best[id]||0,record=right>best;if(record)st.best[id]=right;save();chips();
$('.t-play').hidden=true;$('.t-end').hidden=false;$('.t-score').textContent=right+' / '+round.length;
$('.t-sum').textContent='+'+gained+' XP · '+(record?'🏆 New personal best!':'Best: '+Math.max(best,right)+' / '+round.length);
$('.t-again').focus({preventScroll:true});if(window.posthog&&posthog.capture)posthog.capture('tool_round_finished',{tool:id,right:right})}
$('.t-next').addEventListener('click',next);$('.t-again').addEventListener('click',start);
document.addEventListener('keydown',function(e){if(e.target.tagName==='INPUT')return;var bs=box.querySelectorAll('.t-opts button:not(:disabled)');
var n=parseInt(e.key,10);if(n>=1&&n<=bs.length&&!$('.t-play').hidden){bs[n-1].click()}else if(e.key==='Enter'&&!$('.t-next').hidden){e.preventDefault();next()}});
box.classList.add('on');chips();start()})();`;

const style = `<style>.trainer{padding:18px}.trainer .t-top{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-bottom:10px}
.t-chip{display:inline-block;padding:4px 10px;border-radius:999px;background:var(--primary-soft);color:var(--primary);font-weight:900;font-size:14px}
.t-bar{height:10px;border-radius:999px;background:var(--muted);overflow:hidden;margin:6px 0 14px}.t-bar i{display:block;height:100%;width:0;background:var(--gold);transition:width .25s}
.t-q{font-size:clamp(24px,6vw,32px);font-weight:900;text-align:center;margin:12px 0 16px;line-height:1.3}
.t-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:10px}
.t-opts button{font:inherit;font-weight:900;font-size:19px;padding:14px;border-radius:14px;border:2px solid var(--border);border-bottom-width:4px;background:var(--card);color:var(--ink);cursor:pointer}
.t-opts button:hover:not(:disabled){border-color:var(--primary);color:var(--primary)}.t-opts button:disabled{cursor:default;opacity:.55}
.t-opts button.right{opacity:1;border-color:var(--ok);background:var(--ok-soft);color:var(--ok)}.t-opts button.wrong{opacity:1;border-color:var(--bad);background:var(--bad-soft);color:var(--bad)}
.t-fb{font-weight:900;margin:12px 0 4px;min-height:1.4em}.t-fb.ok{color:var(--ok)}.t-fb.no{color:var(--bad)}.t-why{color:var(--soft);margin:0}
.t-end{text-align:center}.t-score{font-size:44px;font-weight:900;color:var(--primary);margin:4px 0}.t-sum{font-weight:800;margin:0 0 6px}
.trainer:not(.on) .t-play,.trainer:not(.on) .t-end{display:none}.trainer.on .t-nojs{display:none}.kbd{font-size:13px;color:var(--faint);text-align:center;margin:10px 0 0}
.answers{columns:2;column-gap:24px;font-size:15px}@media(max-width:520px){.answers{columns:1}}.answers li{break-inside:avoid;margin:4px 0}</style>`;

function page({ title, description, canonical, hero, body, jsonLd }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${canonical}"><link rel="icon" href="${APP}/favicon.ico"><link rel="apple-touch-icon" href="${APP}/apple-touch-icon.png">
<meta name="theme-color" content="#0B2B45">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website"><meta property="og:url" content="${SITE}${canonical}">${shell.ogTags('practice')}
<link rel="stylesheet" href="/grammar/grammar.css"><script src="/grammar/site.js" defer></script>${style}
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
</head><body>${shell.header('practice')}${hero}<main id="main">${body}</main>
${shell.footer}
</body></html>
`;
}

const ORG = { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'GrammarBay', url: `${SITE}/`, logo: `${SITE}${APP}/pwa-512.png`, sameAs: [] };
const crumbs = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${url}` })) });

const TOOLS = [
  {
    slug: 'der-die-das-trainer', name: 'Der, die, das trainer', icon: '🎯', items: nouns, round: 10, course: 'de',
    title: 'Der, die, das trainer – practise German articles free online',
    description: `Free German article trainer: ${nouns.length} everyday nouns, instant feedback, ending rules, XP and a daily streak. No sign-up needed.`,
    lead: 'Pick der, die or das. Every answer shows the plural and – where there is one – the ending rule, so you learn the system, not just single words.',
    explain: `<h2>How to guess the article</h2><p>About two thirds of German nouns follow patterns. The most reliable ones:</p>
<table><thead><tr><th>Ending</th><th>Article</th><th>Examples</th></tr></thead><tbody>
<tr><td>-ung, -heit, -keit, -schaft, -tät, -ion</td><td>die</td><td>die Zeitung, die Freiheit</td></tr>
<tr><td>-chen, -lein, -ment, -um</td><td>das</td><td>das Mädchen, das Museum</td></tr>
<tr><td>-ling, -ismus; days, months, seasons</td><td>der</td><td>der Frühling, der Montag</td></tr>
</tbody></table><p>Compound nouns take the article of their last part: <i>die Tür + der Schlüssel → der Türschlüssel</i>. All plurals take <i>die</i>.</p>`,
    links: [['/articles/der-die-das-rules', '12 rules that predict German gender'], ['/grammar/german/der-die-das', 'Grammar: der, die, das'], ['/grammar/german/plural-forms', 'German plural forms'], ['/articles/german-level-test', 'German level test']],
    faq: [['Is der, die, das random?', 'Partly. Endings such as -ung (die) or -chen (das) are reliable; other nouns must be learned with their article.'], ['Where do the nouns come from?', `They are the ${nouns.length} everyday nouns of the GrammarBay German course vocabulary, with their articles and plurals.`]],
    answers: (it) => `${it.why.split('.')[0]}`,
  },
  {
    slug: 'akkusativ-dativ-trainer', name: 'Accusative or dative trainer', icon: '⚖️', items: fromData(caseTrainer), round: 10, course: 'de',
    title: 'Akkusativ or Dativ? Free German case trainer with explanations',
    description: 'Practise German accusative vs dative online: articles and pronouns after verbs and prepositions, instant explanations, XP and streaks. Free, no account.',
    lead: 'Choose the right article or pronoun. Each answer explains why – the verb, the preposition or the wo/wohin rule.',
    explain: `<h2>The rules in 30 seconds</h2><ul><li><b>Accusative</b>: the direct object (wen? was?) and after <i>durch, für, gegen, ohne, um</i>.</li>
<li><b>Dative</b>: the receiver (wem?), after <i>aus, bei, mit, nach, seit, von, zu</i> and after verbs like <i>helfen, danken, gehören</i>.</li>
<li><b>Two-way prepositions</b> (<i>in, an, auf, über, unter, vor, hinter, neben, zwischen</i>): wohin? → accusative, wo? → dative.</li></ul>`,
    links: [['/articles/german-cases-explained', 'German cases explained'], ['/articles/german-prepositions', 'German prepositions: the complete list'], ['/grammar/german/two-way-prepositions', 'Two-way prepositions'], ['/grammar/german/pronouns-mich-and-mir', 'mich or mir?']],
    faq: [['How do I know if a German verb takes the dative?', 'Most verbs take the accusative. A small group – helfen, danken, gehören, gefallen, antworten, folgen – takes the dative; learn them as a list.'], ['Is it “mit den Bus” or “mit dem Bus”?', 'mit dem Bus – mit always takes the dative.']],
    answers: (it) => `${it.q.replace('___', it.opts[0])}`,
  },
  {
    slug: 'ser-estar-quiz', name: 'Ser or estar quiz', icon: '🇪🇸', items: fromData(serEstar), round: 10, course: 'es',
    title: 'Ser or estar quiz – free Spanish practice with explanations',
    description: 'Free ser vs estar quiz: 25 everyday sentences, instant explanations, adjectives that change meaning, XP and a daily streak. No sign-up needed.',
    lead: 'Choose ser or estar. The explanation tells you which rule applies – identity and origin, or state and location.',
    explain: `<h2>The short rule</h2><p><b>Ser</b> says <i>what</i> something is: identity, profession, origin, characteristics, time, events. <b>Estar</b> says <i>how</i> or <i>where</i> something is: states, location, actions in progress.</p>
<table><thead><tr><th>Adjective</th><th>with ser</th><th>with estar</th></tr></thead><tbody><tr><td>listo</td><td>clever</td><td>ready</td></tr><tr><td>aburrido</td><td>boring</td><td>bored</td></tr><tr><td>rico</td><td>rich</td><td>tasty</td></tr></tbody></table>`,
    links: [['/articles/ser-vs-estar', 'Ser vs. estar explained'], ['/grammar/spanish/ser-or-estar', 'Grammar: ser or estar'], ['/grammar/spanish/ser-and-estar-changes-in-meaning', 'Adjectives that change meaning'], ['/grammar/spanish/hay-or-esta', 'hay or está?']],
    faq: [['Is it “es muerto” or “está muerto”?', 'Está muerto – death is treated as a resulting state.'], ['Which verb is used for events?', 'ser: La fiesta es en mi casa.']],
    answers: (it) => `${it.q.replace('___', it.opts[0])}`,
  },
  {
    slug: 'perfekt-haben-sein-trainer', name: 'Perfekt: haben or sein trainer', icon: '⏪', items: fromData(habenSein), round: 10, course: 'de',
    title: 'Perfekt with haben or sein? Free German trainer with explanations',
    description: 'Practise the German Perfekt online: haben or sein in 25 everyday sentences, with the rule behind every answer, XP and a daily streak. Free, no account.',
    lead: 'Choose haben or sein. Each answer tells you the rule – movement, change of state or one of the exceptions.',
    explain: `<h2>The rule in 30 seconds</h2><ul><li><b>sein</b>: movement from A to B (<i>fahren, gehen, kommen, fliegen</i>) and change of state (<i>aufwachen, einschlafen, wachsen, sterben</i>).</li>
<li><b>sein</b> also for <i>sein, bleiben, werden, passieren</i>.</li><li><b>haben</b>: everything else – including all reflexive verbs and verbs with an accusative object (<i>Ich habe das Auto gefahren</i>).</li></ul>`,
    links: [['/articles/perfekt-haben-or-sein', 'Perfekt with haben or sein – the guide'], ['/articles/praeteritum-or-perfekt', 'Präteritum or Perfekt?'], ['/grammar/german/perfekt-with-sein', 'Grammar: Perfekt with sein'], ['/grammar/german/perfekt-with-haben', 'Grammar: Perfekt with haben']],
    faq: [['Which German verbs take sein in the Perfekt?', 'Verbs of movement from one place to another, verbs of change of state, and sein, bleiben, werden and passieren.'], ['Is it “ich habe gefahren” or “ich bin gefahren”?', 'Ich bin gefahren (movement). With an object it is haben: Ich habe das Auto gefahren.']],
    answers: (it) => `${it.q.replace('___', it.opts[0])}`,
  },
  {
    slug: 'adjective-endings-trainer', name: 'German adjective endings trainer', icon: '🎨', items: fromData(adjectiveEndings), round: 10, course: 'de',
    title: 'German adjective endings trainer – free practice with explanations',
    description: 'Practise German adjective endings online: after der, ein and without article, in all cases, with an explanation for every answer. Free, no sign-up.',
    lead: 'Pick the right adjective ending. The explanation shows which of the three patterns applies – after der, after ein, or without an article.',
    explain: `<h2>Three patterns</h2><ul><li><b>After der/die/das</b>: <b>-e</b> in the nominative singular and in the feminine and neuter accusative (<i>der gute Mann, die gute Frau, das gute Kind</i>), otherwise <b>-en</b> (<i>den guten Mann, mit dem guten Kind, die guten Leute</i>).</li>
<li><b>After ein/kein/mein</b>: like after der, but where ein has no ending the adjective shows the gender: <i>ein guter Mann, ein gutes Kind</i>.</li>
<li><b>No article</b>: the adjective takes the ending of der/die/das: <i>heißer Kaffee, kalte Milch, frisches Brot, mit heißem Tee</i>.</li></ul>`,
    links: [['/articles/german-adjective-endings', 'German adjective endings explained'], ['/grammar/german/adjective-endings-after-der', 'Grammar: endings after der'], ['/grammar/german/adjective-endings-after-ein-and-kein', 'Grammar: endings after ein and kein'], ['/practice/akkusativ-dativ-trainer', 'Accusative or dative trainer']],
    faq: [['Why is it “ein guter Mann” but “der gute Mann”?', 'der already shows the masculine gender, ein does not – so after ein the adjective has to show it with -er.'], ['Which ending is the most common?', '-en: it is used in all dative and genitive forms after an article and in most accusative and plural forms.']],
    answers: (it) => `${it.q.replace('___', it.opts[0])}`,
  },
  {
    slug: 'por-para-quiz', name: 'Por or para quiz', icon: '🔀', items: fromData(porPara), round: 10, course: 'es',
    title: 'Por or para quiz – free Spanish practice with explanations',
    description: 'Free por vs para quiz: 20 everyday sentences with the rule behind every answer – reason, exchange, goal, deadline. XP and a daily streak, no sign-up.',
    lead: 'Choose por or para. The explanation tells you which use it is – por for the reason, the route and the exchange, para for the goal, the recipient and the deadline.',
    explain: `<h2>The short rule</h2><table><thead><tr><th>por</th><th>para</th></tr></thead><tbody><tr><td>reason, cause: <i>gracias por</i></td><td>goal, purpose: <i>para aprender</i></td></tr>
<tr><td>through, along: <i>por el parque</i></td><td>destination: <i>para Madrid</i></td></tr><tr><td>exchange, price: <i>por diez euros</i></td><td>recipient: <i>para ti</i></td></tr>
<tr><td>means: <i>por teléfono</i></td><td>deadline: <i>para el lunes</i></td></tr></tbody></table>`,
    links: [['/articles/por-vs-para', 'Por vs. para explained'], ['/grammar/spanish/por-or-para', 'Grammar: por or para'], ['/practice/ser-estar-quiz', 'Ser or estar quiz'], ['/articles/spanish-subjunctive', 'The Spanish subjunctive']],
    faq: [['Is it “gracias por” or “gracias para”?', 'Gracias por – por gives the reason.'], ['How do I remember por and para?', 'para looks forward (goal, destination, deadline), por looks back or through (cause, route, exchange).']],
    answers: (it) => `${it.q.replace('___', it.opts[0])}`,
  },
  {
    slug: 'present-perfect-past-simple-quiz', name: 'Present perfect or past simple quiz', icon: '🕰️', items: fromData(pastTenses), round: 10, course: 'en',
    title: 'Present perfect or past simple? Free English quiz with explanations',
    description: 'Free English quiz: present perfect or past simple in 20 sentences, with the signal word and the rule behind every answer. XP and a daily streak.',
    lead: 'Choose the right tense. The explanation shows the signal word – yesterday, ago, since, yet, ever – and the rule.',
    explain: `<h2>The short rule</h2><p><b>Past simple</b> when the time is finished or named: <i>yesterday, last week, in 2015, two days ago, When …?</i> <b>Present perfect</b> when the time is not named or still continues: <i>ever, never, already, yet, so far, since, for</i> (until now).</p>`,
    links: [['/articles/present-perfect-vs-simple-past', 'Present perfect or simple past? The guide'], ['/grammar/english/present-perfect-or-simple-past', 'Grammar: present perfect or simple past'], ['/grammar/english/for-since-and-ago', 'for, since and ago'], ['/articles/english-conditionals', 'English conditionals']],
    faq: [['Can I say “I have seen him yesterday”?', 'No. With yesterday, ago and other finished times use the past simple: I saw him yesterday.'], ['Do Americans use the present perfect less?', 'With just, already and yet Americans often use the past simple (I just ate); both are correct.']],
    answers: (it) => `${it.q.replace('___', it.opts[0])}`,
  },
];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'trainer.js'), engine);
fs.mkdirSync(path.join(out, 'embed'), { recursive: true });

for (const tool of TOOLS) {
  const url = `/practice/${tool.slug}`;
  const start = `${APP}/start-course?course=${tool.course}`;
  const items = tool.items.map(({ q, opts, ok, why, fixed }) => ({ q, opts, ok, why, ...(fixed ? { fixed } : {}) }));
  const body = `<div class="lift"><div class="card trainer" id="trainer" data-tool="${tool.slug}" data-round="${tool.round}" aria-live="polite">
<div class="t-top"><span class="t-chip t-count">1 / ${tool.round}</span><span><span class="t-chip t-xp">⭐ 0 XP</span> <span class="t-chip t-streak">🔥 0 days</span></span></div>
<div class="t-play"><div class="t-bar"><i></i></div><p class="t-q"></p><div class="t-opts"></div><p class="t-fb"></p><p class="t-why"></p>
<button type="button" class="btn blue t-next" hidden>Next →</button><p class="kbd">Tip: keys 1–${items[0].opts.length} answer, Enter continues.</p></div>
<div class="t-end" hidden><div class="label">Round finished</div><p class="t-score"></p><p class="t-sum"></p>
<button type="button" class="btn t-again">↻ Play another round</button>
<a class="btn outline cta-main" href="${start}">Continue in the free app – your XP become gems</a><p class="note">Free · no credit card · open the app in this browser and collect 1 gem per 10 XP</p></div>
<p class="t-nojs">The trainer needs JavaScript. All questions with answers are listed below.</p></div></div>
<script type="application/json" id="trainer-data">${JSON.stringify(items).replace(/</g, '\\u003c')}</script><script src="/practice/trainer.js" defer></script>
<p>${esc(tool.lead)}</p>
<article class="prose">${tool.explain.replace(/<table>/g, '<div class="card tablewrap"><table>').replace(/<\/table>/g, '</table></div>')}</article>
<h2><span class="ico">📚</span>Learn more</h2><ul class="related">${tool.links.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('')}</ul>
<h2><span class="ico">❓</span>Frequently asked questions</h2><div class="card">${tool.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
<h2><span class="ico">📝</span>All ${items.length} questions with answers</h2><details class="card"><summary>Show the answer list</summary><ul class="answers">${tool.items.map((it) => `<li>${esc(tool.answers(it))}</li>`).join('')}</ul></details>
<h2><span class="ico">🧩</span>Embed this trainer on your website</h2><div class="card"><p>Teachers and bloggers: copy this code to put the free trainer on your own page or learning platform. It stays free and shows a small link to GrammarBay.</p>
<textarea class="code" id="embed-code" readonly>&lt;iframe src="${SITE}/practice/embed/${tool.slug}" title="${esc(tool.name)} – GrammarBay" width="100%" height="520" style="border:0;border-radius:16px;max-width:640px" loading="lazy"&gt;&lt;/iframe&gt;</textarea>
<button type="button" class="btn inline" data-copy="embed-code">📋 Copy code</button></div>
<a class="btn" href="${start}">🏴‍☠️ Practise in full lessons – free in the GrammarBay app</a>`;
  // Embeddable version: the trainer alone, for iframes on other sites (not indexed; canonical is the full page).
  fs.writeFileSync(path.join(out, 'embed', `${tool.slug}.html`), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(tool.name)} – GrammarBay</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}${url}">
<link rel="stylesheet" href="/grammar/grammar.css">${style}<style>body{background:transparent}main{padding:8px}.trainer{margin:0}.by{text-align:center;font-size:13px;font-weight:700;margin:8px 0 0}</style>
</head><body><main>${body.split('<script type="application/json"')[0].replace('<div class="lift">', '<div>').replace(/href="\//g, `target="_blank" rel="noopener" href="${SITE}/`)}
<script type="application/json" id="trainer-data">${JSON.stringify(items).replace(/</g, '\\u003c')}</script><script src="/practice/trainer.js" defer></script>
<p class="by"><a href="${SITE}${url}" target="_blank" rel="noopener">${esc(tool.name)}</a> · free by <a href="${SITE}/" target="_blank" rel="noopener">GrammarBay</a></p></main></body></html>
`);
  fs.writeFileSync(path.join(out, `${tool.slug}.html`), page({
    title: `${tool.title} | GrammarBay`, description: tool.description, canonical: url,
    hero: shell.hero({ crumbs: '<a href="/practice/">Free tools</a>', title: `${tool.icon} ${esc(tool.name)}`, sub: 'Free · no sign-up · instant feedback' }),
    body,
    jsonLd: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebApplication', name: tool.name, url: `${SITE}${url}`, description: tool.description, applicationCategory: 'EducationalApplication', operatingSystem: 'Any (web browser)',
        isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, publisher: { '@id': `${SITE}/#org` }, dateModified: '' },
      { '@type': 'FAQPage', mainEntity: tool.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      crumbs([['Free tools', '/practice/'], [tool.name, url]]), ORG] },
  }));
}

// Hub: the tools plus the existing free resources.
const extra = [
  ['/articles/german-level-test', '📊', 'German level test', 'Find your level (A1–C1) in 15 questions – also in Russian and Spanish.'],
  ['/verbs/', '🔤', 'Verb conjugation', 'Conjugation tables for the most important verbs in 24 languages.'],
  ['/grammar/', '📚', 'Grammar library', 'Over 2,000 grammar rules in 60+ languages, each with a quick check.'],
  ['/articles/', '📰', 'Guides', 'In-depth guides in English, German, Russian and Spanish.'],
];
fs.writeFileSync(path.join(out, 'index.html'), page({
  title: 'Free grammar tools: German, Spanish and English trainers and quizzes | GrammarBay',
  description: 'Free interactive grammar tools: der/die/das, accusative vs dative, haben or sein, adjective endings, ser vs estar, por vs para, present perfect – no sign-up.',
  canonical: '/practice/',
  hero: shell.hero({ title: 'Free grammar tools', sub: 'Play a round – no account needed', lead: 'Short interactive trainers with instant explanations, XP and a daily streak. When you want more, the full courses are free in the app.' }),
  body: `<div class="grid lift">${TOOLS.map((t) => `<a class="tile feat" href="/practice/${t.slug}"><b>${t.icon} ${esc(t.name)}</b><span>${esc(t.description)}</span></a>`).join('')}</div>
<h2>More free resources</h2><div class="grid">${extra.map(([href, icon, name, text]) => `<a class="tile" href="${href}"><b>${icon} ${esc(name)}</b><span>${esc(text)}</span></a>`).join('')}</div>
<a class="btn" href="${APP}/">🏴‍☠️ Start learning for free</a>`,
  jsonLd: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: 'Free grammar tools', url: `${SITE}/practice/`, hasPart: TOOLS.map((t) => ({ '@type': 'WebApplication', name: t.name, url: `${SITE}/practice/${t.slug}` })) }, ORG] },
}));

// About: who makes GrammarBay and how the content is made.
fs.writeFileSync(path.join(repo, 'about.html'), page({
  title: 'About GrammarBay – how we make our grammar lessons | GrammarBay',
  description: 'GrammarBay is a free-to-start language-learning platform focused on grammar. Who is behind it, how lessons and articles are written and checked, and how to reach us.',
  canonical: '/about',
  hero: shell.hero({ title: 'About GrammarBay', sub: 'Grammar first – explained simply, practised playfully' }),
  body: `<div class="lift card"><p style="margin:0;font-size:18px;font-weight:700">GrammarBay is a language-learning platform that puts grammar first: every rule is explained in plain language, shown in a pattern and examples, and then practised in short exercises – inside a game world of islands, XP and achievements.</p></div>
<article class="prose">
<h2>What GrammarBay offers</h2>
<ul><li><b>Courses</b> from A1 to C2 for German, English, Spanish, French, Italian, Russian, Zurich German and more – with explanations in English, German, Spanish or Russian.</li>
<li><b>A free grammar library</b> with over 2,000 rules in more than 60 languages, <a href="/verbs/">verb tables</a> for 24 languages, <a href="/articles/">guides</a> and <a href="/practice/">practice tools</a>.</li>
<li><b>Game mechanics</b> that keep learners coming back: daily streaks, XP, leagues and an island map.</li></ul>
<h2>How our content is made</h2>
<ul><li><b>Written for learners.</b> Each page answers one question first, then explains the rule, shows examples and the typical mistakes.</li>
<li><b>Checked.</b> Course content is covered by automated checks – for example that every exercise has a valid answer, that translations keep their gaps and that every link points to an existing page. Learners can report mistakes from every lesson.</li>
<li><b>Grounded in sources.</b> Vocabulary frequency lists come from open corpora (for example FrequencyWords, derived from OpenSubtitles, CC BY-SA 4.0). Language levels follow the Common European Framework of Reference (CEFR). Learning-time figures are cited as estimates with their source.</li>
<li><b>Kept up to date.</b> Pages carry their update date in their metadata, and reported mistakes are fixed in the next release.</li></ul>
<h2>Free and paid</h2><p>Starting is free and needs no account: lessons, the grammar library, the tools and the articles are open to everyone. An optional Plus subscription adds extras inside the app.</p>
<h2>Contact and legal</h2><p>Found a mistake or want to work with us (schools, teachers, publishers)? Use the feedback function in the app or the contact details in the <a href="${APP}/imprint">imprint</a>. See also the <a href="${APP}/privacy">privacy policy</a>.</p>
</article><a class="btn" href="${APP}/">🏴‍☠️ Try GrammarBay for free</a>`,
  jsonLd: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'AboutPage', name: 'About GrammarBay', url: `${SITE}/about`, about: { '@id': `${SITE}/#org` }, dateModified: '' },
    { ...ORG, description: 'Language-learning platform focused on grammar, with courses from A1 to C2 and a free grammar library in 60+ languages.' },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'GrammarBay', url: `${SITE}/`, publisher: { '@id': `${SITE}/#org` }, inLanguage: ['en', 'de', 'ru', 'es'] },
    { '@type': 'SoftwareApplication', name: 'GrammarBay', applicationCategory: 'EducationalApplication', operatingSystem: 'Web browser (installable as an app)', url: `${SITE}${APP}/`, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, publisher: { '@id': `${SITE}/#org` } },
  ] },
}));

// Sitemap block.
const sitemapFile = path.join(repo, 'sitemap.xml');
const sitemap = fs.readFileSync(sitemapFile, 'utf8').replace(/\s*<!-- practice:start -->[\s\S]*<!-- practice:end -->/, '');
const urls = ['/practice/', ...TOOLS.map((t) => `/practice/${t.slug}`), '/about'];
const block = `\n  <!-- practice:start -->\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n  <!-- practice:end -->`;
fs.writeFileSync(sitemapFile, sitemap.replace('</urlset>', `${block}\n</urlset>`));
console.log(`Wrote ${TOOLS.length} tools (${nouns.length} nouns), the tools hub and /about.`);
