(function(){var box=document.getElementById('trainer');if(!box)return;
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
box.classList.add('on');chips();start()})();