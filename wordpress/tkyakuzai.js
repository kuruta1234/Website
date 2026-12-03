/* =========================================================
   高井病院 薬剤師採用サイト（固定ページ：pharmacist）
   ・.tkyakuzai-site が無いページでは何もしない
   ・要素は document ではなく root（.tkyakuzai-site）から探す
   ・メニューは <details> なので、このファイルが無くても開閉できる
   ========================================================= */
(() => {
  const root = document.querySelector('.tkyakuzai-site');
  if (!root) return; // 薬剤師ページ以外では何もしない

  /* ---------- スマホのメニュー ---------- */
  const menu = root.querySelector('.tkyakuzai-js-menu');
  if (menu) {
    // メニューの中のリンクを押したら閉じる
    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) menu.removeAttribute('open');
    });

    // Esc キーで閉じる
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.hasAttribute('open')) {
        menu.removeAttribute('open');
        const summary = menu.querySelector('summary');
        if (summary) summary.focus();
      }
    });

    // メニューの外を押したら閉じる
    root.addEventListener('click', (e) => {
      if (menu.hasAttribute('open') && !menu.contains(e.target)) menu.removeAttribute('open');
    });

    // PC の幅になったら閉じる
    const mq = window.matchMedia('(min-width: 1024px)');
    mq.addEventListener('change', () => { if (mq.matches) menu.removeAttribute('open'); });
  }

  /* ---------- ページ内リンクをなめらかに（動きを減らす設定の人は除く） ---------- */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.querySelectorAll('a[href^="#tkyakuzai-"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = root.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', link.getAttribute('href'));
    });
  });

  /* ---------- コピーライトの年 ---------- */
  const year = root.querySelector('.tkyakuzai-js-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
