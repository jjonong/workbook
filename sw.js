/* 워크북 서비스 워커: 앱 설치와 오프라인 열기를 맡아요.
 *
 * - index.html은 인터넷이 되면 항상 새로 받고(3초 안에 안 오면 저장본), 끊기면 저장본을 보여 줘요.
 * - CSS·JS·데이터는 저장본을 바로 쓰고, 뒤에서 새 파일을 받아 다음 실행 때 반영해요.
 *   주소 끝의 ?v= 버전을 바꾸면 새 주소라서 바로 새 파일을 받아요(README의 "버전 올리기" 그대로).
 * - index.html을 새로 받을 때마다 거기 적힌 파일 목록으로 저장본을 맞추고, 안 쓰는 예전 버전은 지워요.
 *   그래서 평소처럼 index.html의 ?v=만 바꾸면 되고, 이 파일은 고칠 필요가 없어요.
 * - SQL 실행기(sql.js)와 글꼴도 저장해 두어 오프라인에서도 써요. Claude 채점은 인터넷이 필요해요.
 * - 필기·기록은 브라우저 저장소(localStorage)에 있고, 이 파일은 건드리지 않아요.
 */
var SHELL = 'workbook-shell-v1';   // index.html, CSS, JS, 데이터, 아이콘 (이 사이트 파일)
var EXT = 'workbook-ext-v1';       // SQL 실행기, 글꼴 등 외부 파일
var KEEP = [SHELL, EXT];
var BASE = new URL('./', self.registration.scope).href;
var INDEX = BASE;                  // index.html은 이 주소 하나로 저장
var FIXED = ['manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/maskable-192.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'];
var EXT_PRE = ['https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-asm.js'];
var EXT_HOSTS = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];
var NAV_TIMEOUT = 3000;

// index.html이 불러오는 이 사이트 파일 목록(?v= 포함 주소 그대로)
function assetsOf(html) {
  var out = {}, re = /(?:src|href)\s*=\s*["']([^"'#]+)["']/gi, m;
  while ((m = re.exec(html))) {
    var u;
    try { u = new URL(m[1], BASE); } catch (e) { continue; }
    if (u.origin !== self.location.origin || u.href.indexOf(BASE) !== 0) continue;
    if (!/\.(js|css|png|svg|ico|webmanifest|json)$/i.test(u.pathname)) continue;
    out[u.href] = true;
  }
  FIXED.forEach(function (p) { out[new URL(p, BASE).href] = true; });
  return Object.keys(out);
}

// 목록에 있는데 저장 안 된 파일은 받고, 목록에 없는 예전 버전(?v=)은 지워요
function syncShell(html) {
  var want = assetsOf(html);
  return caches.open(SHELL).then(function (c) {
    return c.keys().then(function (keys) {
      var have = {};
      keys.forEach(function (r) { have[r.url] = true; });
      var adds = want.filter(function (u) { return !have[u]; }).map(function (u) {
        return fetch(u, { cache: 'no-cache' }).then(function (res) { if (res.ok) return c.put(u, res); }).catch(function () {});
      });
      var dels = keys.filter(function (r) {
        return r.url !== INDEX && want.indexOf(r.url) < 0 && new URL(r.url).search;
      }).map(function (r) { return c.delete(r); });
      return Promise.all(adds.concat(dels));
    });
  });
}

self.addEventListener('install', function (e) {
  e.waitUntil((async function () {
    var c = await caches.open(SHELL);
    var res = await fetch(INDEX, { cache: 'no-cache' });
    if (!res.ok) throw new Error('index ' + res.status);
    var html = await res.clone().text();
    await c.put(INDEX, res);
    await syncShell(html);
    var x = await caches.open(EXT);
    await Promise.all(EXT_PRE.map(function (u) {
      return fetch(u, { mode: 'cors' }).then(function (r) { if (r.ok) return x.put(u, r); }).catch(function () {});
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (names) {
    return Promise.all(names.filter(function (n) { return n.indexOf('workbook-') === 0 && KEEP.indexOf(n) < 0; })
      .map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

// 화면(index.html): 새로 받고, 늦거나 끊기면 저장본
function navigate(e) {
  var net = fetch(e.request).then(function (res) {
    if (res.ok && res.type === 'basic') {
      var copy = res.clone();
      e.waitUntil(caches.open(SHELL).then(function (c) {
        return copy.clone().text().then(function (html) { return c.put(INDEX, copy).then(function () { return syncShell(html); }); });
      }));
    }
    return res;
  });
  var cached = caches.open(SHELL).then(function (c) { return c.match(INDEX); });
  return new Promise(function (resolve) {
    var done = false;
    function give(r) { if (!done && r) { done = true; resolve(r); } }
    var t = setTimeout(function () { cached.then(give); }, NAV_TIMEOUT);
    net.then(function (r) { clearTimeout(t); give(r); }).catch(function () {
      clearTimeout(t);
      cached.then(function (r) {
        give(r || new Response('<meta charset=utf-8><p style="font:16px sans-serif;padding:24px">인터넷에 연결되면 워크북을 열 수 있어요.</p>',
          { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
      });
    });
  });
}

// 저장본을 바로 주고, 뒤에서 새로 받아 저장
function staleWhileRevalidate(e, cacheName) {
  return caches.open(cacheName).then(function (c) {
    return c.match(e.request).then(function (hit) {
      var net = fetch(e.request).then(function (res) {
        if (res.ok || res.type === 'opaque') c.put(e.request, res.clone());
        return res;
      });
      if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
      return net;
    });
  });
}

// 저장본이 있으면 그대로(버전이 주소에 박힌 외부 파일·글꼴)
function cacheFirst(e, cacheName) {
  return caches.open(cacheName).then(function (c) {
    return c.match(e.request, { ignoreVary: true }).then(function (hit) {
      return hit || fetch(e.request).then(function (res) {
        if (res.ok || res.type === 'opaque') c.put(e.request, res.clone());
        return res;
      });
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin === self.location.origin) {
    if (u.href.indexOf(BASE) !== 0) return;
    if (req.mode === 'navigate') {
      // 워크북 화면(/workbook/ 또는 /workbook/index.html)만 맡고, 다른 파일을 직접 여는 건 그대로 둬요
      if (u.pathname === new URL(BASE).pathname || u.pathname === new URL('index.html', BASE).pathname) e.respondWith(navigate(e));
      return;
    }
    e.respondWith(staleWhileRevalidate(e, SHELL));
    return;
  }
  if (EXT_HOSTS.indexOf(u.hostname) < 0) return;   // Claude 채점 등 나머지는 그대로 인터넷으로
  if (u.hostname === 'fonts.googleapis.com') { e.respondWith(staleWhileRevalidate(e, EXT)); return; }
  e.respondWith(cacheFirst(e, EXT));
});
