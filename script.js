/* =========================================
   くすりびより - 薬剤師求人サイト
   ========================================= */
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- スマホメニュー ---------- */
  var menuBtn = document.getElementById('phMenuBtn');
  var nav = document.getElementById('phNav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuBtn.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', open);
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        menuBtn.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- 求人の絞り込み ---------- */
  var filterBtns = document.querySelectorAll('.ph-filter__btn');
  var cards = document.querySelectorAll('.ph-job-card');
  var empty = document.getElementById('phEmpty');

  function filterJobs(type) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = type === 'all' || card.dataset.type === type;
      card.classList.toggle('is-hidden', !match);
      card.classList.remove('is-show');
      if (match) {
        void card.offsetWidth; // アニメーションを再生し直す
        card.classList.add('is-show');
        shown++;
      }
    });
    if (empty) empty.hidden = shown > 0;
    filterBtns.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.filter === type);
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () { filterJobs(btn.dataset.filter); });
  });

  /* ---------- 検索フォーム（職場タイプで絞り込み → 一覧へ） ---------- */
  var searchForm = document.getElementById('phSearch');
  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var type = searchForm.elements.type.value || 'all';
      filterJobs(type);
      document.getElementById('jobs').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ---------- お気に入り（ブラウザに保存） ---------- */
  var FAV_KEY = 'ph-favorites';
  function loadFavs() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) { return []; }
  }
  function saveFavs(list) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch (e) { /* 保存できない環境では無視 */ }
  }
  var favs = loadFavs();

  document.querySelectorAll('.ph-fav').forEach(function (btn) {
    var title = btn.closest('.ph-job-card').querySelector('.ph-job-card__title').textContent;
    function render(on) {
      btn.classList.toggle('is-active', on);
      btn.textContent = on ? '♥' : '♡';
      btn.setAttribute('aria-pressed', on);
    }
    render(favs.indexOf(title) !== -1);

    btn.addEventListener('click', function () {
      var idx = favs.indexOf(title);
      if (idx === -1) { favs.push(title); render(true); showToast('お気に入りに追加しました 💖'); }
      else { favs.splice(idx, 1); render(false); showToast('お気に入りから外しました'); }
      saveFavs(favs);
    });
  });

  /* ---------- トースト通知 ---------- */
  var toast;
  var toastTimer;
  function showToast(msg) {
    if (!toast) {
      toast = document.createElement('div');
      toast.setAttribute('role', 'status');
      toast.style.cssText =
        'position:fixed;left:50%;bottom:30px;transform:translate(-50%,20px);' +
        'background:#4a3f4f;color:#fff;padding:12px 24px;border-radius:999px;' +
        'font-weight:700;font-size:.9rem;z-index:200;opacity:0;transition:.3s;' +
        'font-family:inherit;pointer-events:none;';
      document.querySelector('.ph').appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = '1';
    toast.style.transform = 'translate(-50%,0)';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translate(-50%,20px)';
    }, 2000);
  }

  /* ---------- FAQ アコーディオン ---------- */
  document.querySelectorAll('.ph-faq-item').forEach(function (item) {
    var q = item.querySelector('.ph-faq-item__q');
    var a = item.querySelector('.ph-faq-item__a');
    q.addEventListener('click', function () {
      var open = item.classList.toggle('is-open');
      q.setAttribute('aria-expanded', open);
      a.style.maxHeight = open ? a.scrollHeight + 'px' : '0';
    });
  });

  /* ---------- 数字のカウントアップ ---------- */
  function countUp(el) {
    var target = parseInt(el.dataset.target, 10);
    var duration = 1500;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(target * eased).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- スクロールで表示 ---------- */
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        if (el.classList.contains('ph-count')) countUp(el);
        else el.classList.add('is-visible');
        observer.unobserve(el);
      });
    }, { threshold: 0.2 });

    document.querySelectorAll('.ph-reveal, .ph-count').forEach(function (el, i) {
      if (el.classList.contains('ph-reveal')) el.style.transitionDelay = (i % 4) * 0.1 + 's';
      observer.observe(el);
    });
  } else {
    document.querySelectorAll('.ph-reveal').forEach(function (el) { el.classList.add('is-visible'); });
    document.querySelectorAll('.ph-count').forEach(function (el) {
      el.textContent = parseInt(el.dataset.target, 10).toLocaleString();
    });
  }

  /* ---------- トップへ戻るボタン ---------- */
  var toTop = document.getElementById('phToTop');
  if (toTop) {
    window.addEventListener('scroll', function () {
      toTop.classList.toggle('is-show', window.scrollY > 500);
    }, { passive: true });
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- コピーライトの年 ---------- */
  var year = document.getElementById('phYear');
  if (year) year.textContent = new Date().getFullYear();
});
