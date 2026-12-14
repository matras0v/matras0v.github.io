(function(){
'use strict';
var root=document.getElementById('featured');if(!root)return;
var projects=window.MATRASOV_PROJECTS,active=0,timer=0,manualUntil=0,paused=false,hover=false,focus=false,visible=false,dragging=false;
var reduce=matchMedia('(prefers-reduced-motion: reduce)');
var tabs=root.querySelector('.featured-tabs'),stage=root.querySelector('.featured-stage'),status=root.querySelector('.feature-status');
var lang=function(){return MLang.get();};
function projectName(project, locale){return project[locale].name || project.name;}
var words = {
 en: {read:'Read case', open:'Open live site ↗'},
 ru: {read:'Читать кейс', open:'Открыть сайт ↗'}
};
projects.forEach(function(p,i){
 var tab=document.createElement('button');tab.type='button';tab.className='featured-tab';tab.id='feature-tab-'+p.id;tab.setAttribute('role','tab');tab.setAttribute('aria-controls','feature-panel-'+p.id);tab.innerHTML='<span>'+p.name+'</span>';tabs.appendChild(tab);
 var panel=document.createElement('article');panel.className='feature-slide';panel.id='feature-panel-'+p.id;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tab.id);
 panel.innerHTML='<a class="feature-visual" href="work/'+p.route+'/"><picture><source media="(max-width:759px)" width="753" height="1715"><img width="2400" height="1567" alt="'+p.name+'"></picture></a><div class="feature-meta"><div><h3>'+p.name+'</h3><span class="feature-market"></span></div><p class="feature-summary"></p><div class="feature-actions"><a class="btn" href="work/'+p.route+'/"></a><a class="btn btn-ghost" href="'+p.url+'" target="_blank" rel="noopener"></a></div></div>';stage.appendChild(panel);
 tab.addEventListener('click',function(){choose(i,true);});
 tab.addEventListener('keydown',function(e){var next=active;if(e.key==='ArrowRight')next=(i+1)%3;else if(e.key==='ArrowLeft')next=(i+2)%3;else if(e.key==='Home')next=0;else if(e.key==='End')next=2;else return;e.preventDefault();choose(next,true);tabs.children[next].focus();});
});
function media(panel,p){
 var pic=panel.querySelector('picture'),base='assets/frames/'+p.id+'-feature';
 if(pic.dataset.ready)return;
 const source = pic.querySelector('source');
 if(p.id==='shinemate')source.height=1510;
 source.srcset=base+'-small.webp?v=home-20261214';
 pic.querySelector('img').src=base+'.webp?v=home-20261214';
 pic.dataset.ready='true';
}
function render(){var l=lang(),w=words[l];projects.forEach(function(p,i){var panel=stage.children[i],on=i===active,c=p[l],name=projectName(p,l);tabs.children[i].querySelector('span').textContent=name;panel.querySelector('h3').textContent=name;panel.querySelector('img').alt=name;tabs.children[i].setAttribute('aria-selected',String(on));tabs.children[i].tabIndex=on?0:-1;panel.classList.toggle('is-active',on);panel.inert=!on;panel.setAttribute('aria-hidden',String(!on));panel.querySelector('.feature-market').textContent=c.market;panel.querySelector('.feature-summary').textContent=c.summary;var a=panel.querySelectorAll('.feature-actions a');a[0].textContent=w.read;a[0].href='work/'+p.route+'/?lang='+l;a[1].textContent=w.open;panel.querySelector('.feature-visual').href=a[0].href;media(panel,p);});root.style.setProperty('--feature-accent',projects[active].color);status.textContent=projectName(projects[active],l);
 var grime=document.querySelector('[data-grime-cover]');
 var cover='assets/frames/grime'+(l==='ru'?'-ru':'');
 grime.querySelector('source').srcset=cover+'-small.webp';
 grime.querySelector('img').src=cover+'.webp';
}
function schedule(){clearTimeout(timer);root.classList.remove('is-playing');if(paused||hover||focus||dragging||document.hidden||!visible||reduce.matches)return;var delay=Math.max(7000,manualUntil-Date.now());if(delay===7000){void root.offsetWidth;root.classList.add('is-playing');}timer=setTimeout(function(){choose((active+1)%3,false);},delay);}
function choose(i,manual){active=i;if(manual){paused=true;status.setAttribute('aria-live','polite');}render();schedule();}
root.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){hover=true;schedule();}});root.addEventListener('pointerleave',function(){hover=false;schedule();});root.addEventListener('focusin',function(e){focus=true;schedule();});root.addEventListener('focusout',function(){requestAnimationFrame(function(){focus=root.contains(document.activeElement);schedule();});});
var start=null,suppress=false;stage.style.touchAction='pan-y';
stage.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')return;start={x:e.clientX,y:e.clientY};dragging=true;manualUntil=Date.now()+16000;schedule();});
stage.addEventListener('pointerup',function(e){dragging=false;if(!start){schedule();return;}var x=e.clientX-start.x,y=e.clientY-start.y;start=null;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.5){suppress=true;choose((active+(x<0?1:2))%3,true);setTimeout(function(){suppress=false;},300);}else schedule();});stage.addEventListener('pointercancel',function(){start=null;dragging=false;schedule();});stage.addEventListener('click',function(e){if(suppress){e.preventDefault();e.stopPropagation();}},true);
new IntersectionObserver(function(es){visible=es[0].isIntersecting;schedule();},{threshold:.01}).observe(root);
document.addEventListener('visibilitychange',schedule);reduce.addEventListener('change',function(){render();schedule();});MLang.onChange(function(){render();schedule();});render();schedule();
})();