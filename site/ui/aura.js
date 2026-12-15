/* ============================================================
   aura.js · 苹果风设计层的交互部分
   放在 <head> 里同步加载：先给 <html> 打上 aura，样式层立刻生效，
   避免首屏出现「先可见再隐藏」的闪烁。1.8 s 内没完成初始化就自动放行，
   脚本挂掉也不会白屏。
   只保留服务于阅读节奏的动效：滚动揭示、错峰、数字滚动、滚动缩放。
   ============================================================ */
(function () {
  var root = document.documentElement;
  root.classList.add('aura');

  var safeTimer = setTimeout(function () { root.classList.add('aura-safe'); }, 1800);

  var REVEAL = [
    '.hero > *',
    '.duo > *',
    '.gate',
    'section.block > *',
    '.step',
    '.toc > *'
  ];

  function qs() { return location.search || ''; }
  function withQuery(href) {
    if (!href || href.charAt(0) === '#' || href.indexOf('?') >= 0) return href;
    return href + qs();
  }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }
  function reduced() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function reveal() {
    var nodes = [];
    REVEAL.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (n) { nodes.push(n); });
    });
    var seen = new Set();
    var list = nodes.filter(function (n) { if (seen.has(n)) return false; seen.add(n); return true; });

    list.forEach(function (n, i) {
      n.classList.add('aura-rev');
      var group = n.parentNode;
      var idx = 0;
      if (group) {
        var sibs = Array.prototype.filter.call(group.children, function (c) { return c.classList.contains('aura-rev'); });
        idx = sibs.indexOf(n);
        if (idx < 0) idx = i;
      }
      n.style.setProperty('--aura-delay', Math.min(idx * 70, 420) + 'ms');
    });

    var vh = window.innerHeight || document.documentElement.clientHeight;
    var inView = [], below = [];
    list.forEach(function (n) {
      var r = n.getBoundingClientRect();
      (r.top < vh * 0.92 ? inView : below).push(n);
    });

    /* 双保险：rAF 不触发（后台标签页、无头环境）时由定时器兜底放行 */
    var shown = false;
    function show() {
      if (shown) return;
      shown = true;
      inView.forEach(function (n) { n.classList.add('aura-in'); });
    }
    requestAnimationFrame(function () { requestAnimationFrame(show); });
    setTimeout(show, 120);

    if (!('IntersectionObserver' in window)) {
      below.forEach(function (n) { n.classList.add('aura-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('aura-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    below.forEach(function (n) { io.observe(n); });
  }

  function buildNav(page) {
    var links = [];
    if (page === 'index') {
      links = [
        { t: '为什么值得刷', h: '#aura-values' },
        { t: '三步流程', h: '#aura-steps' },
        { t: '使用须知', h: '#aura-legal' }
      ];
    } else if (page === 'guide') {
      links = [
        { t: '准备', h: '#prep' },
        { t: '八步', h: '#steps' },
        { t: '卡住了', h: '#faq' },
        { t: '免责', h: '#legal' }
      ];
    }

    var nav = el('nav', 'aura-nav');
    var inner = el('div', 'aura-nav-in');
    var brand = el('a', 'aura-brand', '<i></i>T2CAN');
    brand.href = withQuery('./index.html');
    inner.appendChild(brand);

    links.forEach(function (l) {
      var a = el('a', 'aura-link');
      a.textContent = l.t;
      a.href = l.h;
      inner.appendChild(a);
    });

    var pill = el('a', 'aura-pill');
    var toIndex = page !== 'index';
    pill.innerHTML = (toIndex ? '去刷写' : '开始刷写') + ' <span class="aura-arrow">→</span>';
    pill.href = toIndex ? withQuery('./index.html') : '#boards';
    inner.appendChild(pill);

    nav.appendChild(inner);
    document.body.appendChild(nav);

    var bar = el('div', 'aura-progress');
    document.body.appendChild(bar);

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY || document.documentElement.scrollTop;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        nav.classList.toggle('on', y > 140);
        bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function tagIndexSections() {
    var blocks = document.querySelectorAll('section.block');
    var ids = ['aura-values', 'aura-steps', 'aura-legal'];
    for (var i = 0; i < blocks.length && i < ids.length; i++) {
      if (!blocks[i].id) blocks[i].id = ids[i];
    }
  }

  function heroCta() {
    var hero = document.querySelector('.hero');
    if (!hero) return;
    if (hero.querySelector('.cta')) return; // 页面已自带行动按钮
    var anchor = hero.querySelector('.tags') || hero.querySelector('.lede');
    if (!anchor) return;

    var row = el('div', 'aura-cta');
    var primary = el('a', 'aura-btn primary', '选择板子，开始刷写');
    primary.href = '#boards';
    var second = el('a', 'aura-btn aura-btn-2', '看图文教程（8 步）<span class="aura-arrow">→</span>');
    second.href = withQuery('./guide.html');
    row.appendChild(primary);
    row.appendChild(second);

    anchor.parentNode.insertBefore(row, anchor.nextSibling);

    var gline = hero.querySelector('.gline');
    if (gline) gline.classList.add('aura-gline-hidden');
  }

  function fab(page) {
    if (page === 'tools') return;
    var a = el('a', 'aura-fab');
    if (page === 'guide') {
      a.innerHTML = '去刷写 <span class="aura-arrow">→</span>';
      a.href = withQuery('./index.html');
    } else {
      a.innerHTML = '看图文教程 <span class="aura-arrow">→</span>';
      a.href = withQuery('./guide.html');
    }
    document.body.appendChild(a);

    var footerCta = document.querySelector('footer .cta');
    var footerVisible = false;
    if (footerCta && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        footerVisible = es[0].isIntersecting;
        a.classList.toggle('on', (window.scrollY || 0) > 520 && !footerVisible);
      }, { threshold: 0.1 }).observe(footerCta);
    }
    window.addEventListener('scroll', function () {
      a.classList.toggle('on', (window.scrollY || 0) > 520 && !footerVisible);
    }, { passive: true });
  }

  function stepBar() {
    var toc = document.querySelector('.toc');
    var hero = document.querySelector('.hero');
    if (!toc || !hero) return;

    var bar = el('div', 'aura-stepbar');
    var inner = el('div', 'aura-stepbar-in');
    var fill = el('i', 'aura-stepbar-fill');
    var chips = [];

    toc.querySelectorAll('a[href^="#"]').forEach(function (src) {
      var a = el('a', 'aura-chip');
      a.href = src.getAttribute('href');
      a.innerHTML = src.innerHTML;
      inner.appendChild(a);
      chips.push({ a: a, id: a.getAttribute('href').slice(1) });
    });

    bar.appendChild(inner);
    bar.appendChild(fill);
    hero.parentNode.insertBefore(bar, hero.nextSibling);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        bar.classList.toggle('on', !es[0].isIntersecting);
      }, { threshold: 0, rootMargin: '-80px 0px 0px 0px' }).observe(hero);
    }

    function setActive(id) {
      chips.forEach(function (c) {
        var on = c.id === id;
        c.a.classList.toggle('active', on);
        if (on && c.a.scrollIntoView) {
          var box = inner.getBoundingClientRect();
          var r = c.a.getBoundingClientRect();
          if (r.left < box.left || r.right > box.right) {
            inner.scrollTo({ left: c.a.offsetLeft - inner.clientWidth / 2 + c.a.clientWidth / 2, behavior: 'smooth' });
          }
        }
      });
    }

    var targets = chips.map(function (c) { return document.getElementById(c.id); }).filter(Boolean);
    if ('IntersectionObserver' in window && targets.length) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) setActive(e.target.id);
        });
      }, { rootMargin: '-30% 0px -55% 0px', threshold: 0 });
      targets.forEach(function (t) { io.observe(t); });
    }

    window.addEventListener('scroll', function () {
      var y = (window.scrollY || 0) + window.innerHeight * 0.3;
      var cur = 0;
      targets.forEach(function (t, i) { if (t.getBoundingClientRect().top + (window.scrollY || 0) <= y) cur = i; });
      if (targets.length > 1) {
        var top = targets[cur].getBoundingClientRect().top + (window.scrollY || 0);
        var next = cur + 1 < targets.length
          ? targets[cur + 1].getBoundingClientRect().top + (window.scrollY || 0)
          : document.documentElement.scrollHeight;
        var p = (y - top) / Math.max(next - top, 1);
        fill.style.transform = 'scaleX(' + Math.max(0, Math.min(1, (cur + p) / targets.length)) + ')';
      }
    }, { passive: true });

    /* 每个步骤末尾补一个「下一步」，按目录顺序找下一项，不依赖 DOM 顺序 */
    chips.forEach(function (c, i) {
      var host = document.getElementById(c.id);
      if (!host || !host.classList.contains('step')) return;
      if (i + 1 >= chips.length) return;
      var nextChip = chips[i + 1];
      var label = nextChip.a.textContent.replace(/^\d+/, '').trim();
      var a = el('a', 'aura-next', '下一步 · ' + label + ' <span class="aura-arrow">→</span>');
      a.href = '#' + nextChip.id;
      host.appendChild(a);
    });
  }

  function countUp() {
    var nodes = document.querySelectorAll('.vp .metric b');
    if (!nodes.length || !('IntersectionObserver' in window)) return;
    if (reduced()) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var node = e.target;
        var raw = node.textContent;
        var m = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
        if (!m) return;
        var target = parseFloat(m[1]);
        var tail = m[2];
        var decimals = (m[1].split('.')[1] || '').length;
        var t0 = performance.now();
        var dur = 1100;
        setTimeout(function () { node.textContent = raw; }, dur + 400);
        (function tick(now) {
          var p = Math.min((now - t0) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          node.textContent = (target * eased).toFixed(decimals) + tail;
          if (p < 1) requestAnimationFrame(tick);
          else node.textContent = raw;
        })(t0);
      });
    }, { threshold: 0.4 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------- 滚动缩放：文字随滚动放大 / 缩小 ----------
     只动 transform，不动 width/height/top/left（避免重排与抖动）。
     · 首屏 h1：往下滚时从 1 缩到 .86 并淡出一点，让位给下面内容。
     · 章节标题与关键数字：进入视口时从 .92 放大到 1，之后保持。
     统一缓动 cubic-bezier(.22,1,.36,1)；遵循「减弱动态效果」。 */
  function scrollScale() {
    if (reduced()) return;

    var heroTitle = document.querySelector('.hero h1');
    var growNodes = Array.prototype.slice.call(
      document.querySelectorAll('.sh h2, .metric b, .step h3, .card-link h2')
    );
    if (!heroTitle && !growNodes.length) return;

    /* 章节标题用 IntersectionObserver 触发一次性放大 */
    if (growNodes.length && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add('aura-grow-in');
          io.unobserve(en.target);
        });
      }, { threshold: 0.55, rootMargin: '0px 0px -8% 0px' });
      growNodes.forEach(function (n) { n.classList.add('aura-grow'); io.observe(n); });
    } else {
      growNodes.forEach(function (n) { n.classList.add('aura-grow', 'aura-grow-in'); });
    }

    if (!heroTitle) return;

    var ticking = false;
    /* body 上有 overflow-x:hidden，浏览器会把 body 当成实际滚动容器，
       此时 window.scrollY 恒为 0，必须从三个来源取真实位置。 */
    function scrollTop() {
      return window.scrollY ||
             document.documentElement.scrollTop ||
             document.body.scrollTop || 0;
    }
    function apply() {
      ticking = false;
      var y = scrollTop();
      var h = window.innerHeight || 800;
      /* 进度 0→1：滚过首屏高度的 70% 走完 */
      var p = Math.max(0, Math.min(1, y / (h * 0.7)));
      /* 缓出：先快后慢，接近 1 时几乎不动 */
      var e = 1 - Math.pow(1 - p, 3);
      var sc = 1 - 0.14 * e;
      var op = 1 - 0.55 * e;
      heroTitle.style.transform = 'scale(' + sc.toFixed(4) + ')';
      /* 首屏 h1 同时是揭示动画的对象，opacity 交给揭示动画，
         只在真正滚动起来（p>0）后才接管，避免两者打架。 */
      if (p > 0) heroTitle.style.opacity = op.toFixed(4);
      heroTitle.style.willChange = p > 0 && p < 1 ? 'transform, opacity' : '';
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(apply);
      setTimeout(apply, 60);   /* rAF 不触发的环境也能更新 */
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    document.body.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    apply();
  }

  onReady(function () {
    var page = 'index';
    if (document.querySelector('.toc')) page = 'guide';
    else if (!document.querySelector('#gatePanel') && !document.querySelector('#boards')) page = 'tools';

    tagIndexSections();
    reveal();
    buildNav(page);
    if (page === 'index') heroCta();
    if (page === 'guide') stepBar();
    fab(page);
    countUp();
    scrollScale();

    /* 不清 safeTimer：1.8 s 后兜底放行，防止任何原因导致的白屏 */
    root.classList.add('aura-ready');
  });
})();
