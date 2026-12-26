(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phoneMQ = window.matchMedia('(max-width:720px)');
  var TL = [{"y": 2019, "img": "assets/thumb-cover-2019.webp", "t": "Founded as a public charity on October 18. A setup year.", "raised": 1677, "spent": 1677, "prog": 0}, {"y": 2020, "img": "assets/thumb-cover-2020.webp", "t": "Our first gifts from friends and early supporters, while we finished getting set up.", "raised": 2188, "spent": 1218, "prog": 0}, {"y": 2021, "img": "assets/thumb-cover-2021.webp", "t": "Our first camera traps, and our first funding of work on the ground.", "raised": 9504, "spent": 7379, "prog": 6879}, {"y": 2022, "img": "assets/thumb-cover-2022.webp", "t": "1,500 native trees planted with Osa Conservation, bridges for a tree frog new to science, local jobs and family help.", "raised": 17925, "spent": 19364, "prog": 17286}, {"y": 2023, "img": "assets/thumb-cover-2023.webp", "t": "Reforestation continued, local people worked on the frog project, and Waterfall Hunters reached festivals including Tribeca and Banff.", "raised": 5163, "spent": 5416, "prog": 4330}, {"y": 2024, "img": "assets/thumb-trail-2024.webp", "t": "$10,760 in grants for jaguar research and trail work, and $3,961 in help for rural families.", "raised": 17400, "spent": 19019, "prog": 16996}, {"y": 2025, "img": "assets/thumb-wt-cacho-rainbow.webp", "t": "A unique year. A one-time donation of $99,999 was earmarked for Indigenous projects in Brazil with Jiboiana, largely for building a nursery and community building. We also funded jaguar research and trails, bought new camera traps, and paid for legal help that led to a campesino\u2019s pension.", "raised": 112260, "spent": 115207, "prog": 111033}, {"y": 2026, "img": "assets/thumb-trail-2026.webp", "t": "Year to date: trail work by local hands, help for rural families, and the launch of Wild Patterns.", "raised": 14657, "spent": 13656, "prog": 10248}];
  var GIFTS = {"2019": {"setup": true, "total": 1677, "parts": [{"name": "Management and general", "v": 1210}, {"name": "Fundraising", "v": 467}], "costs": [{"v": 238, "text": "about what went to website hosting in our founding year ($238)"}, {"v": 467, "text": "about what went to our logo, business cards and outreach ($467)"}, {"v": 972, "text": "about what went to legal, tax-exemption and registered agent costs (about $972)"}]}, "2020": {"setup": true, "total": 1218, "parts": [{"name": "Management and general", "v": 298}, {"name": "Fundraising", "v": 920}], "costs": [{"v": 298, "text": "about what we spent on management and bookkeeping in 2020 ($298)"}, {"v": 629, "text": "about what we paid in January 2021 for our first camera traps and field equipment ($629)"}, {"v": 920, "text": "about what we spent on outreach and fundraising in 2020 ($920)"}]}, "2021": {"setup": false, "total": 6879, "parts": [{"name": "Partner project we sponsored", "v": 6200}, {"name": "Our first cameras, field equipment and local work", "v": 679}], "costs": [{"v": 50, "text": "about what we paid for a first piece of local conservation work in Costa Rica ($50)"}, {"v": 629, "text": "about what we paid for our first camera traps and field equipment ($629)"}, {"v": 6200, "text": "about what we passed to a partner project we sponsored ($6,200)"}]}, "2022": {"setup": false, "total": 17286, "parts": [{"name": "Our Costa Rica programs: bridges, local jobs, cameras, family help and reforestation", "v": 10286}, {"name": "Partner project we sponsored, grant passed through", "v": 7000}], "costs": [{"v": 880, "text": "about what we paid related to the 2022 reforestation effort ($880)"}, {"v": 1441, "text": "about what we gave in direct help to rural families in 2022 ($1,441)"}, {"v": 1694, "text": "about what we spent on additional camera traps and field equipment in 2022 ($1,694)"}, {"v": 1771, "text": "about what we paid for local conservation jobs in 2022 ($1,771)"}, {"v": 4500, "text": "about what we put toward floating bridges for a tree frog new to science ($4,500)"}]}, "2023": {"setup": false, "total": 4330, "parts": [{"name": "Frog habitat project, hiring local people", "v": 1400}, {"name": "Fuel and trees for reforestation", "v": 1300}, {"name": "Local conservation work", "v": 800}, {"name": "Camera traps and field equipment", "v": 500}, {"name": "Direct help for rural families", "v": 330}], "costs": [{"v": 330, "text": "about what we gave in direct help to rural families in 2023 ($330)"}, {"v": 500, "text": "about what we spent on camera traps and field equipment in 2023 ($500)"}, {"v": 800, "text": "about what we paid for local conservation work in 2023 ($800)"}, {"v": 1300, "text": "about what we paid for fuel and trees to keep reforestation going in 2023 ($1,300)"}, {"v": 1400, "text": "about what we spent on the frog project, hiring local people ($1,400)"}]}, "2024": {"setup": false, "total": 16996, "parts": [{"name": "Grants for jaguar research and trail work", "v": 10760}, {"name": "Direct help for rural families", "v": 3961}, {"name": "Partner project we sponsored", "v": 1583}, {"name": "New camera traps", "v": 692}], "costs": [{"v": 692, "text": "about what we spent on new camera traps in December 2024 ($692)"}, {"v": 3961, "text": "about what we spent on direct help for rural families in 2024 ($3,961)"}, {"v": 10760, "text": "about what we sent in grants for jaguar research and trail work in 2024 ($10,760)"}]}, "2025": {"setup": false, "total": 111033, "parts": [{"name": "Indigenous projects in Brazil with Jiboiana (one-time donation)", "v": 97955}, {"name": "Jaguar research, trail work, local trail worker and equipment shipping", "v": 9020}, {"name": "Wildlife research and community support", "v": 4058}], "costs": [{"v": 936, "text": "about what we paid in November 2025 for the labor lawyer who took on a campesino\u2019s pension case ($936)"}, {"v": 1165, "text": "about what we spent on three new camera traps and shipping research equipment to Costa Rica ($1,165)"}, {"v": 2000, "text": "about what we put into Patterns, now Wild Patterns, in 2025 ($2,000)"}, {"v": 8420, "text": "about what we sent in grants to two conservation partners in Costa Rica for jaguar research and trail work ($8,420)"}]}, "2026": {"setup": false, "total": 10247.7, "parts": [{"name": "Trails and local hiring", "v": 5863.28}, {"name": "Community support for rural families", "v": 1473.47}, {"name": "Wild Patterns", "v": 2910.95}], "costs": [{"v": 200.34, "text": "about what we paid in April for local hiring for trail building, photography and labor ($200)"}, {"v": 936, "text": "about what we paid in November 2025 for the labor lawyer who took on a campesino\u2019s pension case ($936). His pension was approved on April 9, 2026"}, {"v": 955.98, "text": "about what a GoFundMe raised in 2026 for a local campesino injured on a job ($956), which was paid out as relief"}, {"v": 2910.95, "text": "about what we spent on Wild Patterns in 2026 so far ($2,911)"}, {"v": 5863.28, "text": "about what we paid for trail building and local hiring in 2026 so far ($5,863)"}]}};
  var views = Array.prototype.slice.call(document.querySelectorAll('.view'));
  var top = document.getElementById('top');
  var active = null;
  var userPaused = {};

  function viewName(){
    return document.body.dataset.page || 'index';
  }

  function pauseAll(v){
    v.querySelectorAll('video').forEach(function(x){ x.pause(); });
  }

  function show(name, keepScroll){
    views.forEach(function(v){
      var on = v.dataset.view === name;
      if(!on) pauseAll(v);
      v.hidden = !on;
      var st = v.querySelector('.stage');
      if(st) st.classList.toggle('active', on);
    });
    active = views.filter(function(v){ return v.dataset.view === name; })[0];
    document.querySelectorAll('.ynav a').forEach(function(a){
      if(a.dataset.goto === name) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
    });
    var sel = document.querySelector('.ysel select');
    if(sel) sel.value = name;
    
    if(!keepScroll) window.scrollTo(0, 0);
    // reset backgrounds to opening
    var st = active.querySelector('.stage');
    if(st){ st.dataset.current = ''; }
    active.querySelectorAll('[data-count]').forEach(function(c){ delete c.dataset.done; });
    setupCounters(active);
    onScroll();
  }

  var sel = document.querySelector('.ysel select');
  if(sel) sel.addEventListener('change', function(){
    var v = sel.value;
    if(v === viewName()){ window.scrollTo(0,0); return; }
    location.href = (v === 'index' ? 'index.html' : v + '.html');
  });

  // backgrounds follow scroll within the active view
  function setBg(stage, name){
    if(stage.dataset.current === name) return;
    stage.dataset.current = name;
    stage.classList.toggle('lite', name === 'mist' || name === 'img-mist');
    stage.querySelectorAll('.layer').forEach(function(l){ l.classList.toggle('on', l.dataset.bg === name); });
    stage.querySelectorAll('video').forEach(function(v){
      var on = v.dataset.bg === name;
      v.classList.toggle('on', on && !reduce);
      if(on && !reduce && !userPaused[name]){ var p = v.play(); if(p && p.catch) p.catch(function(){}); }
      else v.pause();
    });
    active.querySelectorAll('[data-video-toggle]').forEach(function(b){
      var sec = b.closest('.scene');
      b.hidden = reduce || sec.dataset.bg !== name;
      if(!b.hidden) b.textContent = userPaused[name] ? 'Play clip' : 'Pause clip';
    });
    active.querySelectorAll('.mshot video').forEach(function(v){
      var sh = v.closest('.mshot');
      if(sh.dataset.shot === name && !reduce && !userPaused[name]){ var p = v.play(); if(p && p.catch) p.catch(function(){}); }
      else v.pause();
    });
  }

  function onScroll(){
    if(!active) return;
    var stage = active.querySelector('.stage');
    var story = active.querySelector('.story');
    var scenes = Array.prototype.slice.call(active.querySelectorAll('.scene'));
    var mid = window.innerHeight * 0.55;
    var best = null;
    scenes.forEach(function(s){
      var r = s.getBoundingClientRect();
      if(r.top <= mid && r.bottom >= mid){ best = s; }
    });
    if(stage && best) setBg(stage, best.dataset.bg);
    if(stage && story){
      var storyEnd = story.getBoundingClientRect().bottom;
      var past = storyEnd < window.innerHeight * 0.5;
      stage.style.visibility = past ? 'hidden' : '';
      if(past) pauseAll(active);
    }
    top.classList.toggle('solid', window.scrollY > window.innerHeight * 0.6);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    document.getElementById('progress').style.width = (h > 0 ? (window.scrollY / h * 100) : 0) + '%';
  }
  var ticking = false;
  window.addEventListener('scroll', function(){ if(!ticking){ ticking = true; requestAnimationFrame(function(){ onScroll(); ticking = false; }); } }, {passive:true});
  window.addEventListener('resize', onScroll);

  document.querySelectorAll('[data-video-toggle]').forEach(function(b){
    b.addEventListener('click', function(){
      var sec = b.closest('.scene');
      var name = sec.dataset.bg;
      var view = b.closest('.view');
      var targets = Array.prototype.slice.call(view.querySelectorAll('video[data-bg="' + name + '"]')).concat(Array.prototype.slice.call(sec.querySelectorAll('.mshot video')));
      var anyPlaying = targets.some(function(x){ return !x.paused; });
      if(anyPlaying){ userPaused[name] = true; targets.forEach(function(x){ x.pause(); }); b.textContent = 'Play clip'; }
      else { userPaused[name] = false; targets.forEach(function(x){ var p = x.play(); if(p && p.catch) p.catch(function(){}); }); b.textContent = 'Pause clip'; }
    });
  });

  // phone: framed photo/clip above the text
  function syncShots(){
    document.querySelectorAll('.mshot').forEach(function(sh){
      var name = sh.dataset.shot;
      if(name !== 'jaguar' && name !== 'jundi') return;
      var view = sh.closest('.view');
      var src = view.querySelector('video[data-bg="' + name + '"]');
      if(!src) return;
      if(phoneMQ.matches && !reduce && !sh.querySelector('video')){
        var inline = document.createElement('video');
        inline.muted = true; inline.loop = true; inline.playsInline = true; inline.setAttribute('playsinline','');
        inline.setAttribute('aria-hidden','true');
        inline.poster = src.poster; inline.preload = 'none'; var clip = src.getAttribute('src') || src.dataset.src; if(clip) inline.src = clip;
        sh.appendChild(inline);
      }
    });
  }
  syncShots();
  if(phoneMQ.addEventListener) phoneMQ.addEventListener('change', syncShots);

  // animated numbers
  function fmt(n, el){ return (el.dataset.prefix || '') + Math.round(n).toLocaleString('en-US') + (el.dataset.suffix || ''); }
  var io = (!reduce && 'IntersectionObserver' in window) ? new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting || e.target.dataset.done) return;
      e.target.dataset.done = '1';
      var el = e.target, target = +el.dataset.count, t0 = null, dur = 1400;
      function step(t){ if(!t0) t0 = t; var k = Math.min(1, (t - t0) / dur); var eased = 1 - Math.pow(1 - k, 3); el.textContent = fmt(target * eased, el); if(k < 1) requestAnimationFrame(step); }
      el.textContent = fmt(0, el);
      requestAnimationFrame(step);
    });
  }, {threshold: 0.6}) : null;
  function setupCounters(v){
    if(!io) return;
    v.querySelectorAll('[data-count]').forEach(function(c){ io.observe(c); });
  }

  // gift amounts
  function money(n){ return '$' + (Math.round(n * 100) / 100).toLocaleString('en-US', {maximumFractionDigits: n % 1 ? 2 : 0}); }
  document.querySelectorAll('.gift').forEach(function(sec){
    var y = sec.dataset.year, g = GIFTS[y];
    function render(a){
      a = Math.max(0, +a || 0);
      var head = sec.querySelector('.res-head');
      var ytd = (y === '2026') ? ' so far' : '';
      head.textContent = g.setup
        ? 'A ' + money(a) + ' gift, in the same mix as our ' + y + ' spending while we were getting set up'
        : 'A ' + money(a) + ' gift, in the same mix as ' + y + ' program spending' + ytd;
      var whole = Math.abs(a - Math.round(a)) < 0.001;
      var vals = g.parts.map(function(p){ return a * p.v / g.total; });
      if(whole){
        var rr = vals.map(function(v){ return Math.round(v); });
        var diff = Math.round(a) - rr.reduce(function(s,x){ return s + x; }, 0);
        var big = 0; rr.forEach(function(v,i){ if(v > rr[big]) big = i; });
        rr[big] += diff; vals = rr;
      }
      var h = '';
      g.parts.forEach(function(p, idx){
        var share = p.v / g.total;
        h += '<div class="row"><span>' + p.name + ' <span class="fine">(' + (share*100).toFixed(1) + '%)</span></span><b>' + money(vals[idx]) + '</b><div class="track"><i data-w="' + (share*100).toFixed(1) + '"></i></div></div>';
      });
      var box = sec.querySelector('.alloc');
      box.innerHTML = h;
      requestAnimationFrame(function(){ box.querySelectorAll('.track i').forEach(function(i){ i.style.width = i.dataset.w + '%'; }); });
      var best = null, bestD = Infinity;
      g.costs.forEach(function(c){ var d = Math.abs(Math.log(Math.max(a,1) / c.v)); if(d < bestD){ bestD = d; best = c; } });
      var pct = a / g.total * 100;
      sec.querySelector('.equiv').textContent = 'For scale, the closest real cost in our books is ' + (best ? best.text : '') + '. ' + money(a) + ' is ' + (pct < 0.1 ? 'less than 0.1' : pct.toFixed(1)) + '% of ' + (g.setup ? 'all our ' + y + ' spending.' : 'all our ' + y + ' program spending' + ytd + '.');
    }
    sec.querySelectorAll('.amt').forEach(function(b){
      b.addEventListener('click', function(){
        sec.querySelectorAll('.amt').forEach(function(x){ x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        sec.querySelector('.custom-in').value = '';
        render(b.dataset.amt);
      });
    });
    sec.querySelector('.custom-in').addEventListener('input', function(e){
      var v = parseFloat(e.target.value);
      if(!(v > 0)) return;
      sec.querySelectorAll('.amt').forEach(function(x){ x.setAttribute('aria-pressed', 'false'); });
      render(v);
    });
    render(100);
  });

  // timelines
  function m(n){ return '$' + n.toLocaleString('en-US'); }
  var maxRaised = Math.max.apply(null, TL.map(function(d){ return d.raised; }));
  document.querySelectorAll('.years').forEach(function(sec){
    var pageYear = +sec.dataset.year;
    var tl = sec.querySelector('.timeline');
    var card = sec.querySelector('.yearcard');
    var bars = sec.querySelector('.bars');
    function showYear(y){
      tl.querySelectorAll('button').forEach(function(x){ x.classList.toggle('past', +x.dataset.y < y); });
      var d = TL.filter(function(x){ return x.y === y; })[0];
      tl.querySelectorAll('button').forEach(function(b){ b.setAttribute('aria-selected', b.dataset.y == y ? 'true' : 'false'); });
      bars.querySelectorAll('.b').forEach(function(b){ b.classList.toggle('cur', b.dataset.y == y); });
      var share = d.prog === 0 ? 'Setup year' : Math.round(d.prog / d.spent * 100) + '%';
      var action = (y === pageYear)
        ? '<button class="btn" type="button" data-back>Back to the top of the ' + y + ' report</button>'
        : '<a class="btn" href="' + y + '.html">Open the ' + y + ' report</a>';
      card.innerHTML = '<figure><img src="' + d.img + '" alt=""></figure><div><div class="y">' + d.y + (d.y === 2026 ? ' <span style="font-size:.45em;color:var(--moss)">year to date</span>' : '') + '</div><p style="margin-top:10px;font-size:18px">' + d.t + '</p>' +
        '<div class="ystats"><div><b>' + m(d.raised) + '</b><span>raised</span></div><div><b>' + m(d.prog) + '</b><span>program spending</span></div><div><b>' + share + '</b><span>program share</span></div></div>' +
        '<div class="tl-links">' + action + '</div></div>';
      var bb = card.querySelector('[data-back]');
      if(bb) bb.addEventListener('click', function(){ window.scrollTo({top:0, behavior: reduce ? 'auto' : 'smooth'}); });
    }
    TL.forEach(function(d){
      var b = document.createElement('button');
      b.type = 'button'; b.dataset.y = d.y; b.textContent = d.y; b.setAttribute('role','tab'); b.setAttribute('aria-selected','false');
      b.addEventListener('click', function(){ showYear(d.y); });
      tl.appendChild(b);
      var row = document.createElement('div');
      row.className = 'b'; row.dataset.y = d.y;
      row.innerHTML = '<button type="button" aria-label="Show ' + d.y + '">' + d.y + (d.y === 2026 ? '*' : '') + '</button><div class="t"><i data-w="' + (d.raised / maxRaised * 100).toFixed(1) + '"></i></div><div class="v">' + m(d.raised) + '</div>';
      row.querySelector('button').addEventListener('click', function(){ showYear(d.y); });
      bars.appendChild(row);
    });
    showYear(pageYear);
    function fill(){ bars.querySelectorAll('.t i').forEach(function(i){ i.style.width = i.dataset.w + '%'; }); }
    if(!reduce && 'IntersectionObserver' in window){
      var bo = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ fill(); bo.disconnect(); } }); }, {threshold:0.2});
      bo.observe(bars);
    } else fill();
  });

  show(viewName());
})();

/* Load later backgrounds and clips only as the reader gets close, for slow connections. */
(function(){
  var phone = window.matchMedia('(max-width:720px)').matches;
  function small(u){ return (phone && /\.webp$/.test(u) && !/-m\.webp$/.test(u)) ? u.replace(/\.webp$/, '-m.webp') : u; }
  function loadLayer(l){
    if(!l || l.classList.contains('loaded') || !l.hasAttribute('data-lazybg')) return;
    var m = /--bg:\s*url\(['"]?([^'")]+)/.exec(l.getAttribute('style') || '');
    if(m) l.style.setProperty('--bg', "url('" + small(m[1]) + "')");
    l.classList.add('loaded');
  }
  function loadVideo(v){
    if(!v || v.getAttribute('src') || !v.dataset.src) return;
    v.src = v.dataset.src; v.preload = 'metadata';
  }
  var layers = Array.prototype.slice.call(document.querySelectorAll('.layer[data-lazybg]'));
  if(!('IntersectionObserver' in window)){
    layers.forEach(loadLayer);
    document.querySelectorAll('video[data-src]').forEach(loadVideo);
    return;
  }
  var scenes = Array.prototype.slice.call(document.querySelectorAll('.scene'));
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting) return;
      var i = scenes.indexOf(e.target);
      [scenes[i], scenes[i+1]].forEach(function(sc){
        if(!sc) return;
        var name = sc.dataset.bg;
        document.querySelectorAll('.layer[data-bg="' + name + '"]').forEach(loadLayer);
        document.querySelectorAll('video[data-bg="' + name + '"]').forEach(loadVideo);
      });
      io.unobserve(e.target);
    });
  }, {rootMargin: '120% 0px 120% 0px'});
  scenes.forEach(function(sc){ io.observe(sc); });
  // mobile shot images
  var shots = Array.prototype.slice.call(document.querySelectorAll('.mshot'));
  var so = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting) return;
      e.target.classList.add('shot-near');
      so.unobserve(e.target);
    });
  }, {rootMargin: '100% 0px 100% 0px'});
  shots.forEach(function(s){ so.observe(s); });
})();


// When a report is shown inside growjungles.com, year links change the site URL
// so each report keeps its own address: /AnnualImpactReports and /AnnualImpactReportYYYY.
(function(){
  if(!document.documentElement.classList.contains('embedded')) return;
  function siteUrl(file){
    if(file === 'index.html') return 'https://growjungles.com/AnnualImpactReports';
    var m = /^(20(?:19|2[0-6]))\.html$/.exec(file || '');
    return m ? 'https://growjungles.com/AnnualImpactReport' + m[1] : null;
  }
  function goTop(url){
    try { window.top.location.href = url; } catch(e) { location.href = url; }
  }
  document.addEventListener('click', function(e){
    if(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if(!a || a.target === '_top' || a.target === '_blank') return;
    var url = siteUrl(a.getAttribute('href'));
    if(!url) return;
    e.preventDefault();
    goTop(url);
  });
  var sel = document.querySelector('.ysel select');
  if(sel) sel.addEventListener('change', function(e){
    var v = sel.value;
    var url = siteUrl(v === 'index' ? 'index.html' : v + '.html');
    if(!url) return;
    e.stopImmediatePropagation();
    goTop(url);
  }, true);
})();
