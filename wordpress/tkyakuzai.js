/* =========================================================
   高井病院 薬剤師採用サイト（固定ページ：pharmacist）
   ・.tkyakuzai-site が無いページでは何もしない
   ・要素は document ではなく root（.tkyakuzai-site）から探す
   ・メニューは <details> なので、このファイルが無くても開閉できる
   ========================================================= */
(() => {
  // HTMLより先に読み込まれても動くように、ページの準備ができてから始める
  const init = () => {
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

    /* ---------- メインビジュアルの写真を順番に切り替え ----------
       ・4.5秒ごとに次の写真へ。点を押すとその写真に移る
       ・一時停止ボタンあり。マウスを乗せている間・ボタンにフォーカスがある間も止まる
       ・動きを減らす設定の人には、自動では切り替えない */
    const mv = root.querySelector('.tkyakuzai-js-mv');
    const slides = mv ? Array.from(mv.querySelectorAll('.tkyakuzai-mv__slides > img')) : [];
    const controls = mv ? mv.querySelector('.tkyakuzai-js-mv-controls') : null;
    if (slides.length > 1 && controls) {
      const INTERVAL = 4500;
      const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>';
      const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10-6.5a1 1 0 0 0 0-1.72l-10-6.5A1 1 0 0 0 8 5.5z"/></svg>';
      let current = Math.max(0, slides.findIndex((img) => img.classList.contains('tkyakuzai-is-active')));
      let timer = null;
      let paused = reduce;   // 動きを減らす設定なら、最初から止めておく
      let hold = false;      // マウスやフォーカスで一時的に止めているとき

      const dots = slides.map((img, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'tkyakuzai-mv__dot';
        dot.setAttribute('aria-label', `写真${i + 1}を表示`);
        dot.addEventListener('click', () => { show(i); restart(); });
        controls.appendChild(dot);
        return dot;
      });

      const pauseBtn = document.createElement('button');
      pauseBtn.type = 'button';
      pauseBtn.className = 'tkyakuzai-mv__pause';
      pauseBtn.addEventListener('click', () => { paused = !paused; updatePause(); restart(); });
      controls.appendChild(pauseBtn);

      function show(i) {
        current = (i + slides.length) % slides.length;
        slides.forEach((img, n) => img.classList.toggle('tkyakuzai-is-active', n === current));
        dots.forEach((dot, n) => dot.setAttribute('aria-current', n === current ? 'true' : 'false'));
      }
      function updatePause() {
        pauseBtn.innerHTML = paused ? ICON_PLAY : ICON_PAUSE;
        pauseBtn.setAttribute('aria-label', paused ? '写真の切り替えを再開する' : '写真の切り替えを止める');
      }
      function restart() {
        clearInterval(timer);
        timer = (paused || hold) ? null : setInterval(() => show(current + 1), INTERVAL);
      }

      // マウスを乗せている間だけ止める（スマホのタップでは止めない）
      mv.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hold = true; restart(); } });
      mv.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hold = false; restart(); } });
      // キーボードで点やボタンに移動している間だけ止める（クリック・タップでは止めない）
      mv.addEventListener('focusin', (e) => {
        if (e.target.matches && e.target.matches(':focus-visible')) { hold = true; restart(); }
      });
      mv.addEventListener('focusout', () => { if (hold) { hold = false; restart(); } });
      document.addEventListener('visibilitychange', () => { hold = document.hidden; restart(); });

      show(current);
      updatePause();
      restart();
    }

    /* ---------- コピーライトの年 ---------- */
    const year = root.querySelector('.tkyakuzai-js-year');
    if (year) year.textContent = String(new Date().getFullYear());
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
