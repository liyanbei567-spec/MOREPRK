
/* ---------- 导航：滚动固定 ---------- */
(function(){
  var h=document.getElementById('masthead');
  if(!h) return;
  var trigger = 120;
  function onScroll(){
    var y=window.scrollY||0;
    h.classList.toggle('fixed', y > trigger);
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();
  var b=document.querySelector('.burger'), m=document.querySelector('.menu');
  if(b&&m){
    b.addEventListener('click',function(){ m.classList.toggle('open'); });
    m.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){ m.classList.remove('open'); });
    });
  }
})();

/* ---------- 首页 Hero 轮播（按需加载） ---------- */
(function(){
  var slides=document.querySelectorAll('#home1 .hero-slide');
  var dots=document.querySelectorAll('#home1 .hero-dots button');
  if(slides.length<2) return;
  var i=0,timer=null,loaded={0:true};
  function loadSlide(n){
    if(!loaded[n]){
      var bg=slides[n].getAttribute('data-bg');
      if(bg){slides[n].style.backgroundImage='url('+bg+')'; loaded[n]=true;}
    }
  }
  function go(n){
    slides[i].classList.remove('on'); if(dots[i]) dots[i].classList.remove('on');
    i=(n+slides.length)%slides.length;
    loadSlide(i); // 当前页
    var next=(i+1)%slides.length; loadSlide(next); // 预加载下一页
    slides[i].classList.add('on');
    if(dots[i]) dots[i].classList.add('on');
  }
  function play(){ timer=setInterval(function(){go(i+1)},5600); }
  function reset(){ clearInterval(timer); play(); }
  // 预加载第 2 张
  loadSlide(1);
  dots.forEach(function(d,n){ d.addEventListener('click',function(){go(n);reset();}); });
  play();
})();

/* ---------- 首页评价轮播 ---------- */
(function(){
  var items=document.querySelectorAll('#home2 .singletesti');
  var dots=document.querySelectorAll('#home2 .testi-dots button');
  if(items.length<2) return;
  var i=0,timer=null;
  function go(n){
    items[i].classList.remove('on'); if(dots[i]) dots[i].classList.remove('on');
    i=(n+items.length)%items.length;
    items[i].classList.add('on');
    if(dots[i]) dots[i].classList.add('on');
  }
  function play(){ timer=setInterval(function(){go(i+1)},6500); }
  dots.forEach(function(d,n){
    d.addEventListener('click',function(){go(n);clearInterval(timer);play();});
  });
  play();
})();

/* ---------- 项目筛选 ---------- */
(function(){
  var btns=document.querySelectorAll('.filters button');
  if(!btns.length) return;
  var items=document.querySelectorAll('#projlist [data-cat]');
  btns.forEach(function(b){
    b.addEventListener('click',function(){
      btns.forEach(function(x){x.classList.remove('on')});
      b.classList.add('on');
      var f=b.dataset.filter;
      items.forEach(function(it){
        it.style.display = (f==='all'||it.dataset.cat===f) ? '' : 'none';
      });
    });
  });
})();

/* ---------- 图库灯箱 ---------- */
(function(){
  var links=Array.prototype.slice.call(document.querySelectorAll('.gal a[data-full]'));
  if(!links.length) return;
  var lb=document.createElement('div');
  lb.className='lb';
  lb.innerHTML='<button class="lb-x" aria-label="关闭">&times;</button>'+
               '<button class="lb-nav lb-prev" aria-label="上一张">&#8249;</button>'+
               '<img alt="">'+
               '<button class="lb-nav lb-next" aria-label="下一张">&#8250;</button>'+
               '<div class="lb-cnt"></div>';
  document.body.appendChild(lb);
  var img=lb.querySelector('img'), cnt=lb.querySelector('.lb-cnt'), cur=0;
  function show(n){
    cur=(n+links.length)%links.length;
    img.src=links[cur].dataset.full;
    cnt.textContent=(cur+1)+' / '+links.length;
  }
  links.forEach(function(a,n){
    a.addEventListener('click',function(e){e.preventDefault();lb.classList.add('on');show(n);});
  });
  lb.querySelector('.lb-x').addEventListener('click',function(){lb.classList.remove('on')});
  lb.querySelector('.lb-prev').addEventListener('click',function(e){e.stopPropagation();show(cur-1)});
  lb.querySelector('.lb-next').addEventListener('click',function(e){e.stopPropagation();show(cur+1)});
  lb.addEventListener('click',function(e){ if(e.target===lb) lb.classList.remove('on'); });
  document.addEventListener('keydown',function(e){
    if(!lb.classList.contains('on'))return;
    if(e.key==='Escape')lb.classList.remove('on');
    if(e.key==='ArrowLeft')show(cur-1);
    if(e.key==='ArrowRight')show(cur+1);
  });
})();

/* ---------- 滚动显现 ---------- */
(function(){
  var els=document.querySelectorAll('.rv');
  if(!els.length) return;
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return;}
  var io=new IntersectionObserver(function(en){
    en.forEach(function(e){ if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);} });
  },{threshold:.12,rootMargin:'0px 0px -60px 0px'});
  els.forEach(function(e){io.observe(e)});
})();

/* ---------- 表单（静态站演示） ---------- */
(function(){
  var f=document.querySelector('form[data-demo]');
  if(!f)return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var tip=f.querySelector('.tip');
    if(tip){tip.style.display='block';tip.textContent='已收到你的信息，我们会尽快与你联系。（静态站演示：如需真实收件，请接入表单服务或邮箱转发）';}
    f.reset();
  });
})();

/* ---------- 首页视频点击播放 ---------- */
(function(){
  var pv=document.querySelector('.park_video');
  if(!pv)return;
  var vid=pv.querySelector('video');
  var btn=pv.querySelector('.pv-play');
  if(!vid||!btn)return;
  pv.addEventListener('click',function(e){
    if(e.target===btn||e.target.closest('.pv-play')||e.target===pv||e.target===vid){
      if(vid.paused){vid.play();btn.classList.add('playing');}
      else{vid.pause();btn.classList.remove('playing');}
    }
  });
  vid.addEventListener('ended',function(){btn.classList.remove('playing');});
  vid.addEventListener('pause',function(){btn.classList.remove('playing');});
})();
