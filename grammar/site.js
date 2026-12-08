(function(){document.documentElement.classList.add('js');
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
document.querySelectorAll('.cta-main, footer.site').forEach(function(el){io.observe(el)})}})();