/**
 * Shared look of the public GrammarBay pages (/grammar/**, /verbs/**), taken
 * from the app's design tokens (src/constants/theme.ts) and the landing hero:
 * deep-sea gradient, treasure gold, parchment background, chunky "key" buttons
 * with a darker bottom edge, rounded cards – in light and dark.
 *
 * Writes nothing itself: build-grammar-pages.cjs writes /grammar/grammar.css
 * and /grammar/site.js from here; the verb pages link the same files.
 */
const APP = '/grammarfirst/lingora';
const esc = (text) => String(text ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const style = `:root{color-scheme:light dark;
--bg:#F6F1E6;--card:#FFFDF8;--muted:#EEE6D6;--ink:#1D2430;--soft:#4F5664;--faint:#646B78;--line:#E6DDCB;--border:#D8CDB8;
--primary:#0F5C8A;--primary-soft:#E2EFF7;--action:#0F5C8A;--action-edge:#0A4467;--navy:var(--primary);
--gold:#F2C230;--gold-edge:#C99A12;--gold-ink:#2B2000;--ok:#14704F;--ok-soft:#E4F2EA;--bad:#A8322A;--bad-soft:#F8E7E4;
--sea1:#0B2B45;--sea2:#0F4C75;--sea3:#1B76AD;--shadow:0 10px 30px rgba(11,43,69,.12)}
@media (prefers-color-scheme:dark){:root{--bg:#0B1622;--card:#122233;--muted:#1A2D42;--ink:#F1EFE8;--soft:#C3CAD3;--faint:#A3ADBA;--line:#22384F;--border:#33506D;
--primary:#8FD0F5;--primary-soft:#16324A;--action:#1B76AD;--action-edge:#145B86;--ok:#8AD9B7;--ok-soft:#1E3A33;--bad:#FFABA3;--bad-soft:#3E2224;
--sea1:#061523;--sea2:#0A2A44;--sea3:#12507A;--shadow:0 10px 30px rgba(0,0,0,.35)}}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:64px}
body{margin:0;background:var(--bg);color:var(--ink);font:500 17px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",sans-serif;-webkit-font-smoothing:antialiased}
a{color:var(--primary)}:focus-visible{outline:3px solid var(--gold);outline-offset:2px;border-radius:6px}
.skip{position:absolute;left:8px;top:-80px;background:var(--card);padding:8px 12px;border-radius:10px;z-index:9}.skip:focus{top:8px}
/* Top bar and hero: the app's deep-sea gradient */
.top{background:var(--sea1);color:#fff}.top .in{max-width:1040px;margin:0 auto;padding:10px 16px;display:flex;align-items:center;gap:12px}
.brand{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-weight:900;font-size:21px;letter-spacing:-.4px;margin-right:auto}
.brand img{width:36px;height:36px;border-radius:10px;background:#fff}
.nav{display:flex;gap:4px}.nav a{color:#DCEAF5;text-decoration:none;font-weight:800;font-size:15px;padding:6px 10px;border-radius:999px}
.nav a:hover,.nav a[aria-current]{background:rgba(255,255,255,.12);color:#fff}
.pill{display:inline-block;padding:7px 16px;border-radius:999px;background:#fff;color:#0F4C75;font-weight:900;font-size:15px;text-decoration:none;border-bottom:3px solid #C9D6E2;white-space:nowrap}
.pill:active{transform:translateY(2px);border-bottom-width:1px}
@media (max-width:520px){.nav{display:none}}
.hero{position:relative;background:linear-gradient(180deg,var(--sea1) 0%,var(--sea2) 45%,var(--sea3) 100%);color:#fff;padding:22px 16px 64px;overflow:hidden}
.hero:before{content:"";position:absolute;inset:0;background-image:radial-gradient(circle,rgba(255,255,255,.55) 1px,transparent 1.4px);background-size:46px 38px;opacity:.35;pointer-events:none}
.hero .in{position:relative;max-width:760px;margin:0 auto}.hero.wide .in{max-width:1040px}
.hero h1{margin:6px 0 8px;font-size:clamp(28px,6vw,42px);line-height:1.12;font-weight:900;letter-spacing:-.8px}
.hero h1 .flag{display:inline-block;margin-right:8px}
.hero p.sub{margin:0;color:#F2C230;font-weight:800;font-size:18px}.hero p.lead{margin:6px 0 0;color:#DCEAF5;max-width:600px}
.hero .crumbs,.hero .crumbs a{color:#BFD6E8}
.wave{position:absolute;left:0;right:0;bottom:-1px;height:36px;display:block;width:100%}
.wave path{fill:var(--bg)}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.chip{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;background:rgba(255,255,255,.14);color:#fff;font-size:14px;font-weight:800}
.chip.gold{background:#F2C230;color:#2B2000}
main{max-width:760px;margin:0 auto;padding:0 16px 56px}main.wide{max-width:1040px}
.lift{position:relative;margin-top:-44px}
h1{font-size:30px;line-height:1.2;font-weight:900;letter-spacing:-.5px;margin:20px 0 10px}
h2{font-size:21px;font-weight:900;letter-spacing:-.3px;margin:34px 0 10px;display:flex;align-items:center;gap:8px}
h2 .ico{font-size:19px}
.crumbs{font-size:14px;color:var(--faint);font-weight:600}.crumbs a{color:inherit;text-decoration:underline;text-underline-offset:2px}
main>.crumbs:first-child{margin-top:20px}
/* Cards: rounded surfaces with the app's soft bottom edge */
.card{background:var(--card);border:2px solid var(--line);border-bottom-width:4px;border-radius:18px;padding:16px 18px;margin:12px 0}
.card>:first-child{margin-top:0}.card>:last-child{margin-bottom:0}
.answer{border-color:var(--gold);border-bottom-color:var(--gold-edge);box-shadow:var(--shadow);padding:18px 20px}
.answer p{margin:4px 0 0;font-size:19px;line-height:1.5;font-weight:800}
.label{font-size:12px;font-weight:900;letter-spacing:.08em;color:var(--primary);text-transform:uppercase}
.tip{display:flex;gap:12px;align-items:flex-start;background:var(--primary-soft);border-color:transparent}.tip .ico{font-size:22px;line-height:1.3}
/* Chunky buttons, like the app's Quick start and Log in */
.btn,.cta{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:15px 18px;border-radius:16px;font:inherit;font-weight:900;font-size:18px;text-decoration:none;cursor:pointer;
background:var(--gold);color:var(--gold-ink);border:0;border-bottom:4px solid var(--gold-edge);margin:20px 0 8px;text-align:center}
.btn:hover,.cta:hover{filter:brightness(1.04)}.btn:active,.cta:active{transform:translateY(2px);border-bottom-width:2px;margin-bottom:10px}
.btn.blue{background:var(--action);color:#fff;border-bottom-color:var(--action-edge)}
.btn.outline{background:var(--card);color:var(--primary);border:2px solid var(--primary);border-bottom-width:4px}
.btn.inline{display:inline-flex;width:auto;margin:0;font-size:16px;padding:10px 16px}
.note{font-size:14px;color:var(--faint);text-align:center;margin:0 0 8px}
/* Jump links */
.jump{position:sticky;top:0;z-index:5;display:flex;gap:6px;overflow-x:auto;padding:10px 0;margin:6px 0 0;background:var(--bg);scrollbar-width:none}
.jump::-webkit-scrollbar{display:none}
.jump a{flex:none;padding:6px 12px;border-radius:999px;background:var(--card);border:2px solid var(--line);color:var(--ink);font-weight:800;font-size:14px;text-decoration:none}
.jump a:hover{border-color:var(--primary);color:var(--primary)}
/* Content blocks */
.pattern{background:var(--card);border:2px dashed var(--primary);border-radius:16px;padding:14px 16px;font-weight:800;white-space:pre-line;font-size:18px}
.tablewrap{overflow-x:auto;padding:0}
table{border-collapse:collapse;width:100%;font-size:16px}th,td{padding:9px 14px;text-align:left;border-bottom:1px solid var(--line)}
thead th{background:var(--muted);color:var(--soft);font-size:13px;font-weight:900;letter-spacing:.04em;text-transform:uppercase}
tbody tr:last-child td{border-bottom:0}tbody td:not(:first-child){font-weight:800}
.ex{display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)}.ex:first-child{padding-top:0}.ex:last-child{border:0;padding-bottom:0}
.ex .n{flex:none;width:28px;height:28px;border-radius:50%;background:var(--primary-soft);color:var(--primary);font-weight:900;font-size:14px;display:flex;align-items:center;justify-content:center;margin-top:2px}
.ex b{display:block;font-size:19px;line-height:1.4}.ex span{color:var(--soft)}
.mistake{display:grid;gap:6px;padding:12px 0;border-bottom:1px solid var(--line)}.mistake:first-child{padding-top:0}.mistake:last-child{border:0;padding-bottom:0}
.mistake .row{padding:8px 12px;border-radius:12px}.mistake .no{background:var(--bad-soft)}.mistake .yes{background:var(--ok-soft)}
.bad{color:var(--bad);text-decoration:line-through;font-weight:800}.good{color:var(--ok);font-weight:900}.mistake small{color:var(--soft)}
/* Quick check */
.q{padding:14px 0;border-bottom:1px solid var(--line)}.q:first-child{padding-top:0}.q:last-child{border:0;padding-bottom:0}
.q p{margin:0 0 10px;font-weight:800;font-size:18px}.opts{display:flex;flex-wrap:wrap;gap:8px}
.opts button,.steps button,.again{font:inherit;font-weight:800;padding:10px 16px;border-radius:14px;border:2px solid var(--border);border-bottom-width:4px;background:var(--card);color:var(--ink);cursor:pointer;text-align:left}
.opts button:hover:not(:disabled),.steps button:hover{border-color:var(--primary);color:var(--primary)}
.opts button:active:not(:disabled),.steps button:active,.again:active{transform:translateY(2px);border-bottom-width:2px}
.opts button:disabled{cursor:default;opacity:.55}.opts button.right{opacity:1;border-color:var(--ok);background:var(--ok-soft);color:var(--ok)}
.opts button.wrong{opacity:1;border-color:var(--bad);background:var(--bad-soft);color:var(--bad)}
.fb{margin:10px 0 0;font-weight:800;min-height:0}.fb:empty{display:none}.fb.ok{color:var(--ok)}.fb.no{color:var(--bad)}
details{margin-top:8px;color:var(--soft)}summary{cursor:pointer;color:var(--primary);font-weight:800;font-size:15px}
.js details.reveal{display:none}.js .q.done details.reveal{display:block}
.score{display:none;margin-top:14px;padding:14px 16px;border-radius:14px;background:var(--primary-soft);font-weight:800}.score.on{display:block}
.score .btn{margin:10px 0 0}
/* Decision tree */
.tree.js .node{display:none}.tree.js .node.on{display:block;animation:in .18s ease-out}.tree:not(.js) .node{padding:10px 0;border-bottom:1px solid var(--line)}
@keyframes in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.tq{font-weight:900;font-size:19px;margin:0 0 12px}.steps{display:flex;flex-direction:column;gap:8px}.steps button{width:100%}
.trail{font-size:14px;color:var(--faint);margin:0 0 8px;font-weight:700}.trail:empty{display:none}
.verdict{font-size:28px;font-weight:900;color:var(--primary);margin:2px 0 6px}.tex{font-style:italic;color:var(--soft)}.again{margin-top:10px}
/* Rule lists and tiles */
.tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:14px 0 4px}
.search{flex:1 1 220px;font:inherit;font-weight:600;padding:12px 16px;border-radius:14px;border:2px solid var(--border);background:var(--card);color:var(--ink)}
.search:focus{outline:none;border-color:var(--primary)}
.levels{display:flex;flex-wrap:wrap;gap:6px}.levels button{font:inherit;font-weight:900;font-size:14px;padding:7px 13px;border-radius:999px;border:2px solid var(--border);background:var(--card);color:var(--ink);cursor:pointer}
.levels button[aria-pressed="true"]{background:var(--action);border-color:var(--action);color:#fff}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;margin:12px 0}
.tile{display:flex;flex-direction:column;gap:4px;background:var(--card);border:2px solid var(--line);border-bottom-width:4px;border-radius:18px;padding:14px 16px;color:var(--ink);text-decoration:none;transition:border-color .12s,transform .12s}
.tile:hover{border-color:var(--primary);transform:translateY(-1px)}.tile:active{transform:translateY(2px);border-bottom-width:2px}
.tile b{font-size:17px;font-weight:900;line-height:1.3}.tile span{color:var(--soft);font-size:15px;line-height:1.45}
.tile .top-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tile .flag{font-size:30px;line-height:1}.tile.lang{flex-direction:row;align-items:center;gap:12px}.tile.lang>div{display:flex;flex-direction:column}
.lvl{flex:none;display:inline-block;font-size:12px;font-weight:900;padding:2px 8px;border-radius:8px;background:var(--primary-soft);color:var(--primary)}
.tile.feat{border-color:var(--gold);border-bottom-color:var(--gold-edge)}
.empty{display:none;color:var(--soft);font-weight:700}.empty.on{display:block}
[hidden]{display:none!important}
.related{display:flex;flex-wrap:wrap;gap:8px;padding:0;list-style:none;margin:0}
.related a{display:inline-block;padding:7px 14px;border:2px solid var(--line);border-bottom-width:3px;border-radius:999px;background:var(--card);color:var(--primary);text-decoration:none;font-weight:800;font-size:15px}
.related a:hover{border-color:var(--primary)}
.pager{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin:18px 0}.pager a{text-decoration:none}.pager .next{text-align:right}
.pager small{display:block;color:var(--faint);font-weight:800;font-size:13px}.pager b{color:var(--ink);overflow-wrap:anywhere}
ul.list{padding:0;list-style:none}ul.list li{margin:6px 0}ul.list a{font-weight:800;text-decoration:none}
/* Sticky practise bar on rule pages */
.dock{position:fixed;left:0;right:0;bottom:0;z-index:6;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:linear-gradient(180deg,transparent,var(--bg) 35%);transition:transform .2s}
.dock .btn{max-width:728px;margin:0 auto;box-shadow:var(--shadow)}.dock.away{transform:translateY(120%)}
body.has-dock{padding-bottom:84px}
footer.site{background:var(--sea1);color:#BFD6E8;margin-top:24px}footer.site .in{max-width:1040px;margin:0 auto;padding:28px 16px;display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;font-size:14px}
footer.site a{color:#fff;font-weight:700;text-decoration:none}footer.site .brand{font-size:18px;margin-right:auto}footer.site .brand img{width:28px;height:28px}
.updated{color:var(--faint);font-size:14px;font-weight:700;margin:18px 0 0}.updated:has(time:empty){display:none}
[dir=rtl] .ex,[dir=rtl] .tip{text-align:right}[dir=rtl] ul,[dir=rtl] ol{padding-right:22px;padding-left:0}[dir=rtl] .pager .next{text-align:left}bdi{unicode-bidi:isolate}
.checklist{list-style:none;padding:0;margin:0}.checklist li{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--line)}.checklist li:last-child{border:0}
.checklist input{width:22px;height:22px;margin-top:3px;accent-color:var(--ok);flex:none}.checklist a{font-weight:800;text-decoration:none}.checklist small{display:block;color:var(--soft)}
textarea.code{width:100%;min-height:74px;font:13px/1.4 ui-monospace,Menlo,monospace;padding:10px;border-radius:12px;border:2px solid var(--border);background:var(--muted);color:var(--ink)}
@media print{.top,.dock,.jump,.cta,.btn,.note,footer.site,.wave,.skip,.pager,.opts button:not(.right),.score{display:none!important}
body{background:#fff;color:#000;font-size:12pt}.hero{background:none!important;color:#000;padding:0 0 8px}.hero:before{display:none}.hero h1,.hero p.sub,.hero p.lead,.hero .crumbs,.hero .crumbs a{color:#000}.chip{background:none;color:#000;border:1px solid #999}
.card{border:1px solid #bbb;box-shadow:none;break-inside:avoid}.lift{margin-top:0}main{max-width:none}details.reveal{display:block!important}a{color:#000;text-decoration:none}
main:after{content:"Free grammar and exercises: grammarbay.com";display:block;margin-top:16px;font-size:10pt;color:#555}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;

// One small script for every page; all content stays usable without JavaScript.
const script = `(function(){document.documentElement.classList.add('js');
// Quick check: tap an option, see right/wrong and why; a score after the last question.
document.querySelectorAll('.check').forEach(function(box){var qs=box.querySelectorAll('.q'),right=0,done=0;
qs.forEach(function(q){q.querySelectorAll('.opts button').forEach(function(b){b.addEventListener('click',function(){
var ok=b.dataset.ok==='1';q.querySelectorAll('.opts button').forEach(function(o){o.disabled=true;if(o.dataset.ok==='1')o.classList.add('right')});
if(!ok)b.classList.add('wrong');q.classList.add('done');var fb=q.querySelector('.fb');if(fb){fb.textContent=ok?(box.dataset.yes||'✓ Right!'):(box.dataset.no||'✗ Not quite.');fb.className='fb '+(ok?'ok':'no')}
var d=q.querySelector('details');if(d)d.open=true;done++;if(ok)right++;
if(done===qs.length){var s=box.querySelector('.score');if(s){s.querySelector('.res').textContent=box.dataset.score?box.dataset.score.replace('{r}',right).replace('{n}',qs.length)+(right===qs.length?box.dataset.all:box.dataset.some):right+' of '+qs.length+' right'+(right===qs.length?' – well done! 🎉':' – practise it in the app to make it stick.');s.classList.add('on')}}});});});});
// Decision trees: one step at a time, with the path so far and a way back.
document.querySelectorAll('.tree').forEach(function(t){t.classList.add('js');var trail=t.querySelector('.trail'),path=[];
t.addEventListener('click',function(e){var b=e.target.closest('button[data-go]');if(!b)return;
if(b.classList.contains('again'))path=[];else path.push(b.textContent);if(trail)trail.textContent=path.join(' › ');
t.querySelectorAll('.node').forEach(function(n){n.classList.toggle('on',n.dataset.node===b.dataset.go)});
var on=t.querySelector('.node.on button, .node.on .verdict');if(on&&on.focus){on.setAttribute('tabindex','-1');on.focus({preventScroll:true})}});});
// Filter lists: search box and level buttons.
document.querySelectorAll('[data-filter]').forEach(function(box){var input=box.querySelector('.search'),lv='all',items=box.querySelectorAll('[data-item]'),groups=box.querySelectorAll('[data-group]'),empty=box.querySelector('.empty');
function run(){var q=(input&&input.value||'').trim().toLowerCase(),shown=0;items.forEach(function(i){var hit=(!q||i.dataset.item.indexOf(q)>-1)&&(lv==='all'||i.dataset.level===lv);i.hidden=!hit;if(hit)shown++});
groups.forEach(function(g){g.hidden=!g.querySelector('[data-item]:not([hidden])')});if(empty)empty.classList.toggle('on',!shown)}
if(input)input.addEventListener('input',run);box.querySelectorAll('.levels button').forEach(function(b){b.addEventListener('click',function(){lv=b.dataset.level;
box.querySelectorAll('.levels button').forEach(function(o){o.setAttribute('aria-pressed',String(o===b))});run()})});});
// Checklists: ticks are kept in this browser only.
document.querySelectorAll('[data-checklist]').forEach(function(list){var key='gb_check_'+list.dataset.checklist,saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
var boxes=list.querySelectorAll('input[type=checkbox]'),count=list.querySelector('.done-count');function upd(){var n=0;boxes.forEach(function(b){if(b.checked)n++});if(count)count.textContent=n+' / '+boxes.length}
boxes.forEach(function(b){b.checked=!!saved[b.value];b.addEventListener('change',function(){saved[b.value]=b.checked;try{localStorage.setItem(key,JSON.stringify(saved))}catch(e){}upd()})});upd()});
// Copy buttons (embed codes).
document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var t=document.getElementById(b.dataset.copy);if(!t)return;t.select();try{navigator.clipboard.writeText(t.value)}catch(e){document.execCommand('copy')}b.textContent='✓'})});
// The sticky practise bar steps aside while the main button or the footer is on screen.
var dock=document.querySelector('.dock');if(dock&&'IntersectionObserver' in window){var seen=new Set();var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)seen.add(e.target);else seen.delete(e.target)});dock.classList.toggle('away',seen.size>0)});
document.querySelectorAll('.cta-main, footer.site').forEach(function(el){io.observe(el)})}})();`;

const wave = '<svg class="wave" viewBox="0 0 480 36" preserveAspectRatio="none" aria-hidden="true"><path d="M0 18 Q30 4 60 18 T120 18 T180 18 T240 18 T300 18 T360 18 T420 18 T480 18 L480 36 L0 36 Z"/></svg>';

function header(active) {
  const link = (href, label, key) => `<a href="${href}"${active === key ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<a class="skip" href="#main">Skip to content</a><div class="top"><div class="in"><a class="brand" href="/"><img src="${APP}/pwa-192.png" alt="" width="36" height="36">GrammarBay</a>
<nav class="nav" aria-label="Main">${link('/grammar/', 'Grammar', 'grammar')}${link('/verbs/', 'Verbs', 'verbs')}${link('/articles/', 'Articles', 'articles')}${link('/practice/', 'Practice', 'practice')}</nav><a class="pill" href="${APP}/">Open app</a></div></div>`;
}

/** Deep-sea hero with breadcrumbs, title, optional subtitle, chips and extra HTML. */
function hero({ crumbs = '', title, sub = '', lead = '', chips = [], extra = '', wide = false }) {
  return `<div class="hero${wide ? ' wide' : ''}"><div class="in">${crumbs ? `<div class="crumbs">${crumbs}</div>` : ''}<h1>${title}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}${lead ? `<p class="lead">${lead}</p>` : ''}${
    chips.length ? `<div class="chips">${chips.join('')}</div>` : ''}${extra}</div>${wave}</div>`;
}

const footer = `<footer class="site"><div class="in"><a class="brand" href="/"><img src="${APP}/pwa-192.png" alt="" width="28" height="28">GrammarBay</a>
<a href="/grammar/">Grammar</a><a href="/verbs/">Verb conjugation</a><a href="/articles/">Articles</a><a href="/practice/">Free practice tools</a><a href="/learn-german/">Learn German as a newcomer</a><a href="/about">About</a><a href="${APP}/">GrammarBay app</a><a href="${APP}/privacy">Privacy</a><a href="${APP}/imprint">Imprint</a></div></footer>`;

/** Social preview image per section (1200×630, made by make-og-images.cjs). */
const ogImage = (section) => `https://grammarbay.com/assets/og/${section}.png`;
const ogTags = (section) => `<meta property="og:image" content="${ogImage(section)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">`;
/** "Updated" line; scripts/build-grammarbay-sitemap.py fills in the date from grammarbay-lastmod.json. */
const updated = (label = 'Updated:') => `<p class="updated">${label} <time data-updated datetime=""></time></p>`;

module.exports = { APP, esc, style, script, header, hero, footer, ogImage, ogTags, updated };
