// Monolog (Tistory) — theme toggle, reading progress, auto-TOC, code copy
(function () {
  var root = document.documentElement;

  // ---- theme (persist) ----
  try {
    var saved = localStorage.getItem('monolog-theme');
    if (saved) root.setAttribute('data-theme', saved);
    else if (
      window.matchMedia &&
      matchMedia('(prefers-color-scheme: dark)').matches
    )
      root.setAttribute('data-theme', 'dark');
  } catch (e) {}
  var toggle = document.getElementById('themeToggle');
  if (toggle)
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('monolog-theme', next);
      } catch (e) {}
    });

  // ---- reading progress (permalink only) ----
  var bar = document.getElementById('progressBar');
  var isPost = document.body.id === 'tt-body-page';
  if (bar && isPost) {
    document.querySelector('.progress-track').style.display = 'block';
    var prog = function () {
      var h = document.documentElement;
      var pct =
        h.scrollHeight - h.clientHeight > 0
          ? (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100
          : 0;
      bar.style.width = pct + '%';
    };
    addEventListener('scroll', prog, { passive: true });
    prog();
  }

  // ---- breadcrumb: 다단계 카테고리(예: Engineering/Mobile)를 단계별 링크로 분리 ----
  var crumbCat = document.querySelector('.breadcrumb .crumb-cat');
  if (crumbCat) {
    var names = crumbCat.textContent
      .split('/')
      .map(function (s) {
        return s.trim();
      })
      .filter(Boolean);
    var href = crumbCat.getAttribute('href') || '';
    var key = '/category/';
    var at = href.indexOf(key);
    if (names.length > 1 && at !== -1) {
      var base = href.slice(0, at + key.length);
      var segs = href
        .slice(at + key.length)
        .replace(/\/+$/, '')
        .split('/');
      if (segs.length === names.length) {
        var parent = crumbCat.parentNode;
        for (var ci = 0; ci < names.length; ci++) {
          if (ci > 0) {
            var sep = document.createElement('span');
            sep.className = 'sep';
            sep.textContent = '/';
            parent.insertBefore(sep, crumbCat);
          }
          var a = document.createElement('a');
          a.href = base + segs.slice(0, ci + 1).join('/');
          a.textContent = names[ci];
          parent.insertBefore(a, crumbCat);
        }
        parent.removeChild(crumbCat);
      }
    }
  }

  // ---- auto TOC from article headings ----
  var body = document.getElementById('articleBody');
  if (body) {
    var hs = body.querySelectorAll('h2, h3');
    if (hs.length >= 2) {
      var ul = document.createElement('ul');
      var links = [];
      hs.forEach(function (h, i) {
        if (!h.id) h.id = 'h-' + i;
        var li = document.createElement('li');
        if (h.tagName === 'H3') li.className = 'lv3';
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        li.appendChild(a);
        ul.appendChild(li);
        links.push(a);
      });
      var card = document.createElement('div');
      card.className = 'toc-card';
      card.innerHTML = '<div class="toc-title">// on this page</div>';
      card.appendChild(ul);

      // 퍼머링크에서는 사이드바가 숨겨지므로, 본문 우측에 별도 컬럼으로 배치
      var layout = document.querySelector('.layout');
      var aside = document.createElement('aside');
      aside.className = 'post-aside';
      aside.appendChild(card);
      if (layout && window.innerWidth > 980) {
        layout.style.gridTemplateColumns = 'minmax(0,1fr) 220px';
        layout.style.justifyContent = '';
        layout.appendChild(aside);
      }

      // scroll spy
      var spy = function () {
        var pos = scrollY + 120,
          cur = hs[0];
        for (var i = 0; i < hs.length; i++)
          if (hs[i].offsetTop <= pos) cur = hs[i];
        links.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + cur.id);
        });
      };
      addEventListener('scroll', spy, { passive: true });
      spy();
    }
  }

  // ---- code blocks: 티스토리 <pre> 를 .code-block(헤더·신호등 점·copy) 구조로 감싸기 ----
  document.querySelectorAll('.article-body pre').forEach(function (pre) {
    if (pre.closest('.code-block')) return; // 이미 처리됨

    // 언어 추출 (code.language-xxx / hljs language-xxx → 라벨로 표시)
    var code = pre.querySelector('code') || pre;
    var lang = '';
    var m = (code.className || '').match(/language-([\w+#-]+)/i);
    if (m) lang = m[1];

    var wrap = document.createElement('div');
    wrap.className = 'code-block';

    var head = document.createElement('div');
    head.className = 'cb-head';
    head.innerHTML =
      '<span class="cb-dots"><span></span><span></span><span></span></span>' +
      (lang ? '<span class="cb-lang">' + lang + '</span>' : '');

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cb-copy';
    btn.textContent = 'copy';
    btn.addEventListener('click', function () {
      var src = pre.querySelector('code') || pre;
      if (navigator.clipboard) navigator.clipboard.writeText(src.innerText);
      btn.textContent = '✓ copied';
      setTimeout(function () {
        btn.textContent = 'copy';
      }, 1400);
    });
    head.appendChild(btn);

    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(head);
    wrap.appendChild(pre); // pre 를 wrap 안으로 이동
  });
})();
