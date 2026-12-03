/* 高井病院 薬剤師採用サイト
   メニューは <details> で JS なしでも開閉できる。ここでは使い勝手を少し足すだけ。 */
(function () {
  var menu = document.querySelector('.menu');
  if (menu) {
    // メニュー内のリンクを押したら閉じる
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) menu.removeAttribute('open');
    });
    // Esc キーで閉じる
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.hasAttribute('open')) {
        menu.removeAttribute('open');
        menu.querySelector('summary').focus();
      }
    });
    // 画面幅が PC サイズになったら閉じる
    var mq = window.matchMedia('(min-width: 1024px)');
    var close = function () { if (mq.matches) menu.removeAttribute('open'); };
    if (mq.addEventListener) mq.addEventListener('change', close);
  }

  // 「上へ戻る」ボタン：少しスクロールしたら表示
  var toTop = document.querySelector('.to-top');
  if (toTop) {
    var onScroll = function () { toTop.classList.toggle('is-show', window.scrollY > 600); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // コピーライトの年
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
