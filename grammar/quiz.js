document.querySelectorAll('.q').forEach(function(q){q.querySelectorAll('.opts button').forEach(function(b){b.addEventListener('click',function(){
q.querySelectorAll('.opts button').forEach(function(o){o.disabled=true;if(o.dataset.ok==='1')o.classList.add('right')});
if(b.dataset.ok!=='1')b.classList.add('wrong');var d=q.querySelector('details');if(d)d.open=true;});});});