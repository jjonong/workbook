// 앱 설치·오프라인 지원: 서비스 워커(sw.js)를 등록해요.
// index.html을 파일로 직접 열었을 때(file://)는 서비스 워커를 쓸 수 없어서 건너뛰어요.
(function () {
  // 앱 창 위쪽 막대 색을 지금 테마(라이트/다크) 윗줄 색에 맞춰요
  function syncBar() {
    var c = getComputedStyle(document.documentElement).getPropertyValue('--surface').trim();
    if (!c) return;
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) { metas[i].setAttribute('content', c); }
  }
  syncBar();
  if (window.MutationObserver) new MutationObserver(syncBar).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (window.matchMedia) { var mq = matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', syncBar); }

  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  });
})();
