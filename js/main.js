// Skanki'N BulleT — main.js
(function () {
  'use strict';

  // スマホ用メニュー開閉
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  }
  btn.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });

  // スクロールで要素をフェードイン
  var targets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add('is-visible'); });
  }

  // GALLERY：写真をタップすると拡大表示（×・写真の外側・Escで閉じる）
  // 非対応のブラウザでは、リンクとして写真がそのまま開く
  var gallery = document.getElementById('gallery');
  var box = document.getElementById('lightbox');
  if (gallery && box && typeof box.showModal === 'function') {
    var boxImg = box.querySelector('.lightbox-img');
    gallery.addEventListener('click', function (e) {
      var link = e.target.closest('.gallery-item a');
      if (!link || e.ctrlKey || e.metaKey || e.shiftKey) { return; }
      e.preventDefault();
      boxImg.src = link.href;
      boxImg.alt = link.querySelector('img').alt;
      box.showModal();
    });
    box.addEventListener('click', function (e) {
      if (e.target !== boxImg) { box.close(); }
    });
    box.addEventListener('close', function () { boxImg.removeAttribute('src'); });
  }

  // フッターの年
  document.getElementById('year').textContent = new Date().getFullYear();
})();
