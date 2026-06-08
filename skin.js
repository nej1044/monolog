// ROOT_LOG (Tistory) — theme toggle, reading progress, auto-TOC, code copy
(function () {
  var root = document.documentElement;

  // ---- theme (persist) ----
  try {
    var saved = localStorage.getItem('rootlog-theme');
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
        localStorage.setItem('rootlog-theme', next);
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

  // ---- list banner: 카테고리/태그/아카이브 제목 (URL 기반) ----
  var banner = document.getElementById('listBanner');
  if (banner) {
    var pageId = document.body.id || '';
    var path = location.pathname;
    try {
      path = decodeURIComponent(path);
    } catch (e) {}
    path = path.replace(/\/+$/, '');
    var kind = '',
      title = '',
      m;
    if (pageId === 'tt-body-category') {
      kind = 'CATEGORY';
      m = path.match(/^\/category\/(.+)$/);
      title = m ? m[1].split('/').join(' › ') : '전체 글';
    } else if (pageId === 'tt-body-tag') {
      kind = 'TAG';
      m = path.match(/^\/tag\/([^/]+)/);
      title = m ? '#' + m[1] : '태그';
    } else if (pageId === 'tt-body-archive') {
      kind = 'ARCHIVE';
      m = path.match(/^\/archive\/(.+)$/);
      title = m ? m[1] : '전체 보기';
    }
    if (kind) {
      banner.querySelector('.lb-kind').textContent = kind;
      banner.querySelector('.lb-title').textContent = title;
      banner.hidden = false;
    }
  }

  // ---- code block copy buttons (Tistory <pre> 자동 보강) ----
  document.querySelectorAll('.article-body pre').forEach(function (pre) {
    if (pre.querySelector('.cb-copy')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cb-copy';
    btn.textContent = 'copy';
    btn.style.cssText =
      'position:absolute;top:8px;right:10px;font-family:var(--font-mono);font-size:11px;color:var(--text-3);background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:3px 8px;cursor:pointer';
    pre.style.position = 'relative';
    btn.addEventListener('click', function () {
      var code = pre.querySelector('code') || pre;
      if (navigator.clipboard) navigator.clipboard.writeText(code.innerText);
      btn.textContent = '✓ copied';
      setTimeout(function () {
        btn.textContent = 'copy';
      }, 1400);
    });
    pre.appendChild(btn);
  });
})();
