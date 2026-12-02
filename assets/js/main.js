(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
var Q=[['Which study method usually leads to better long-term memory?',['Rereading your notes several times','Testing yourself on the material','Highlighting key sentences','Copying notes out neatly'],1,'Testing yourself, or retrieval practice, strengthens memory far more than rereading.'],
['When is it best to space out your practice?',['All in one long session','Spread over several days','Only on the morning of the exam','Only after the exam'],1,'Spacing practice over days gives you time to forget a little, which makes each review more powerful.'],
['A practice question feels hard to answer. That usually means...',['You should stop and reread instead','The question is useless','The effort is helping you learn','You will never remember it'],2,'Effortful recall is often called a desirable difficulty: it feels hard, and that is why it works.'],
['What should you do straight after a practice quiz?',['Throw it away','Check and correct your answers','Start a new topic immediately','Rewrite the questions'],1,'Feedback matters. Correcting mistakes stops errors from sticking.'],
['Mixing different topics in one quiz is called...',['Blocking','Cramming','Interleaving','Skimming'],2,'Interleaving makes you decide which method or idea each question needs, just like a real exam.'],
['Rating how sure you are before answering helps you...',['Spot topics you think you know but do not','Answer faster','Avoid studying','Get extra marks'],0,'Comparing confidence with results reveals your blind spots, so you can focus on them.']];
var qi=0,conf=1,res=[],locked=false;
function show(){var q=Q[qi];$('qz-n').textContent='Question '+(qi+1)+' of '+Q.length;$('qz-pb').style.width=(qi/Q.length*100)+'%';var h=$('qz-q');h.textContent=q[0];h.style.animation='none';h.offsetHeight;h.style.animation='';
 $('qz-o').innerHTML=q[1].map(function(o,i){return '<button type="button" data-i="'+i+'"><b>'+'ABCD'[i]+'</b>'+o+'</button>';}).join('');$('qz-f').textContent='';$('qz-x').disabled=true;locked=false;
 all('#qz-o button').forEach(function(b){b.addEventListener('click',function(){if(locked)return;locked=true;var ok=+b.dataset.i===q[2];b.classList.add(ok?'ok':'no');if(!ok)document.querySelector('#qz-o button[data-i="'+q[2]+'"]').classList.add('ok');all('#qz-o button').forEach(function(x){x.disabled=true;});
  res.push([conf,ok]);$('qz-f').textContent=(ok?'Correct! ':'Not quite. ')+q[3];$('qz-x').disabled=false;$('qz-x').textContent=qi<Q.length-1?'Next question':'See my results';});});}
function results(){$('qz-pb').style.width='100%';var right=res.filter(function(r){return r[1];}).length,lv=[2,1,0].map(function(c){var a=res.filter(function(r){return r[0]===c;});return a.length?[Math.round(a.filter(function(r){return r[1];}).length/a.length*100),a.length]:null;});
 var names=['Sure','Think so','Guessing'];var msg;var sure=lv[0],guess=lv[2];if(sure&&sure[0]<70)msg='Some answers you felt sure about were wrong. Those are your hidden gaps: quiz them again soon.';else if(guess&&guess[0]>=70)msg='You know more than you think. Trust your memory a little more.';else msg='Nicely calibrated: your confidence matched your knowledge well.';
 $('qz-r').innerHTML='<p class="qz-hw">your score</p><h3>'+right+' / '+Q.length+'</h3><div class="qz-bars">'+lv.map(function(l,i){return '<div><i style="height:'+(l?Math.max(6,l[0]):0)+'%"></i><b>'+(l?l[0]+'%':'none')+'</b><span>'+names[i]+'</span></div>';}).join('')+'</div><p class="qz-p" style="margin-top:34px">'+msg+'</p><button type="button" class="qz-btn qz-btn-o" id="qz-again" style="margin-top:14px">Play again</button>';
 $('qz-again').addEventListener('click',function(){qi=0;res=[];show();});}
if($('qz-o')){all('#qz-c button').forEach(function(b){b.addEventListener('click',function(){conf=+b.dataset.c;all('#qz-c button').forEach(function(x){x.classList.toggle('on',x===b);});});});$('qz-x').addEventListener('click',function(){if(qi<Q.length-1){qi++;show();}else results();});show();}
var M=20;function pl(){var d=+$('pl-d').value,t=+$('pl-t').value;$('pl-dv').textContent=d;$('pl-tv').textContent=t;var days={},gaps=[1,2,4,7,12,20],i;
 for(var k=0;k<t;k++){var start=Math.floor(k*Math.max(1,(d*.45))/t)+1,day=start;days[day]=(days[day]||[]).concat(k+1);for(i=0;i<gaps.length;i++){day+=gaps[i];if(day>=d)break;days[day]=(days[day]||[]).concat(k+1);}}
 days[d-1]=(days[d-1]||[]).concat('all');var cal='',n=0;for(i=1;i<=d;i++){var q=days[i];if(i===d)cal+='<div class="qz-day ex" style="animation-delay:'+(i*.006)+'s">EXAM</div>';else if(q){n++;cal+='<div class="qz-day q" style="animation-delay:'+(i*.006)+'s">'+i+'<small>'+(q.indexOf('all')>=0?'mixed':q.length+' topic'+(q.length>1?'s':''))+'</small></div>';}else cal+='<div class="qz-day" style="animation-delay:'+(i*.006)+'s">'+i+'</div>';}
 $('pl-c').innerHTML=cal;$('pl-n').textContent=n;var mins=n*M;$('pl-h').textContent=mins>=60?(Math.round(mins/6)/10)+' h':mins+' min';var reviews=0;Object.keys(days).forEach(function(k){if(days[k].indexOf(1)>=0)reviews++;});$('pl-r').textContent=reviews+1;
 $('pl-x').textContent=d<10?'Short on time: keep quizzes short and mixed, and sleep well before the exam.':'Each topic is first studied, then quizzed again after growing gaps. The day before the exam is a mixed quiz on everything.';}
if($('pl-d')){$('pl-d').addEventListener('input',pl);$('pl-t').addEventListener('input',pl);all('#pl-m button').forEach(function(b){b.addEventListener('click',function(){M=+b.dataset.m;all('#pl-m button').forEach(function(x){x.classList.toggle('on',x===b);});pl();});});pl();}
})();
