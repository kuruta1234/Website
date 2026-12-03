/* =========================================
   〇〇病院 薬剤部 採用サイト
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

  /* ---------- 募集要項のタブ（新卒／中途） ---------- */
  var tabBtns = document.querySelectorAll('.ph-tabs__btn');
  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      tabBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on);
        var panel = document.getElementById('tab-' + b.dataset.tab);
        panel.hidden = !on;
        panel.classList.toggle('is-active', on);
      });
    });
  });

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
