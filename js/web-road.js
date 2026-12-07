/* Java Web 학습 로드맵: §1 → §11 → 종합 순서로 '개념 읽기 → 확인 문제'를 풀고,
 * 확인 문제를 모두 맞혀야 다음 단계가 열려요. 확인 문제는 data/web-road.js의 로드맵 전용 문제예요.
 * 저장 위치: 이 브라우저 localStorage 'webroad:v1' */
(function () {
  'use strict';
  var WMV = window.WMV || {}, WB = window.WB = window.WB || {};
  if (!WMV.chapters || !WMV.problems) return;
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var KEY = 'webroad:v1';
  var R = { passed: [], cur: 1, ans: {} };
  try { var r0 = JSON.parse(localStorage.getItem(KEY) || 'null'); if (r0 && Array.isArray(r0.passed)) { R.passed = r0.passed; R.cur = r0.cur || 1; R.ans = r0.ans2 || {}; } } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ passed: R.passed, cur: R.cur, ans2: R.ans })); } catch (e) {} }

  // 단계별 학습 목표 (교안 2장 순서)
  var GOALS = {
    1: ['원격 프로그램을 실행하려면 ‘등록’과 ‘URL 연결’이 필요하다는 걸 안다', '@Controller와 @RequestMapping의 역할을 구분한다', 'URL·정적/동적 리소스의 뜻을 말할 수 있다'],
    2: ['HttpServletRequest가 무엇을 담는지 안다', 'getContextPath·getRequestURI·getQueryString 등으로 URL을 나눠 읽는다', 'getParameter와 getParameterValues의 차이를 안다'],
    3: ['클라이언트·서버를 역할로 구분하고 포트의 쓰임을 안다', 'WAS가 개발자 대신 하는 일을 말할 수 있다', 'Tomcat 구조(Connector·Engine·Host·Context)와 설정 파일을 구분한다'],
    4: ['HTTP의 특징(텍스트·stateless)과 메시지 구조를 안다', '상태 코드 1xx~5xx와 GET·POST의 차이를 구분한다', 'MIME·Base64·텍스트/바이너리 파일의 차이를 안다'],
    5: ['관심사의 분리로 입력·처리·출력을 나누는 이유를 안다', 'MVC의 흐름(DispatcherServlet → Controller → View)을 따라간다', '컨트롤러 반환 타입(String·void·ModelAndView)별 뷰 결정을 안다'],
    6: ['서블릿 생명주기(init·service·destroy)와 JSP 변환 과정을 안다', '4개 저장소(scope)와 속성 메서드를 구분한다', 'URL 패턴 우선순위, EL·JSTL·Filter의 쓰임을 안다'],
    7: ['@RequestParam의 required·defaultValue와 400/500 결과를 구분한다', '@ModelAttribute가 Model에 값을 자동 추가하는 방식을 안다', 'WebDataBinder와 BindingResult의 역할을 안다'],
    8: ['redirect와 forward의 요청·응답 횟수와 주소창 변화를 구분한다', 'RedirectView·JstlView·InternalResourceView의 쓰임을 안다', '저장 후 redirect를 쓰는 이유를 말할 수 있다'],
    9: ['쿠키가 무엇이고 어디에 저장되는지 안다', '쿠키 생성·삭제(setMaxAge(0))·읽기 코드를 쓸 수 있다', '쿠키가 자동 전송되는 조건(domain·path)을 안다'],
    10: ['세션이 쿠키(JSESSIONID)로 클라이언트를 식별하는 과정을 안다', 'getSession·invalidate·setMaxInactiveInterval을 구분한다', '쿠키와 세션의 장단점을 비교한다'],
    11: ['WebDataBinder의 변환과 검증 흐름을 안다', 'PropertyEditor·Converter·Formatter를 구분한다', 'Validator 수동·자동(@Valid)·글로벌 적용과 에러 메시지 출력을 안다'],
    12: ['요청이 브라우저 → Tomcat → DispatcherServlet → 컨트롤러 → 뷰로 가는 흐름을 정리한다', '상황에 맞는 저장소와 상태 코드를 고른다', '배운 기술을 로그인 흐름 하나로 묶어 본다']
  };
  var STEPS = WMV.chapters.map(function (c) { return c.no; });
  var LAST = STEPS[STEPS.length - 1];

  // 단계별 확인 문제: data/web-road.js(WMV.road)의 로드맵 전용 문제. 실습 문제와 겹치지 않아요
  function quiz(ch) {
    return ((WMV.road || {})[ch] || []).map(function (d, i) { var o = {}; for (var k in d) o[k] = d[k]; o.id = 'r' + ch + '-' + i; return o; });
  }
  function chInfo(ch) { for (var i = 0; i < WMV.chapters.length; i++) if (WMV.chapters[i].no === ch) return WMV.chapters[i]; return { title: '', short: '', part: '' }; }
  function label(ch) { return ch === LAST ? '종합' : ch + '단계'; }
  function passed(ch) { return R.passed.indexOf(ch) >= 0; }
  function open(ch) { return ch === STEPS[0] || passed(ch - 1) || passed(ch); }
  function title(ch) { return chInfo(ch).title.replace(/^§\d+\s*/, '').replace(/^종합:\s*/, ''); }

  // 개념 정리(HTML)에서 이 단원 부분만 잘라 와요. id는 빼서 개념 정리 탭과 겹치지 않게
  function concept(ch) {
    var src = WMV.concepts || '', a, b;
    if (ch === LAST) {
      a = src.indexOf('<h2 id="m-flow"'); b = src.indexOf('<h1 id="m-ch-1"');
    } else {
      a = src.indexOf('<h1 id="m-ch-' + ch + '"'); if (a >= 0) a = src.indexOf('</h1>', a) + 5;
      b = src.indexOf('<h1', a + 1);
    }
    if (a < 0) return '';
    if (b < 0) b = src.length;
    return src.slice(a, b).replace(/\s(id)="[^"]*"/g, '');
  }

  var view = $('#mroad-view');
  if (!view) return;

  function render() {
    if (!open(R.cur)) R.cur = STEPS[0];
    var done = R.passed.length, total = STEPS.length, pct = Math.round(done / total * 100);
    var h = '<div class="road-head stage-head"><div class="eyebrow">Java Web · 학습 로드맵</div>' +
      '<h2>단계별로 따라가는 Spring MVC</h2>' +
      '<p class="road-sub">교안 2장 순서대로 한 단계씩 진행해요. 단계마다 <b>개념 읽기</b> 후 <b>확인 문제</b>를 모두 맞히면 다음 단계가 열려요.</p>' +
      '<div class="road-prog"><div class="road-bar"><i style="width:' + pct + '%"></i></div><span><b>' + done + '</b> / ' + total + '단계 완료</span>' +
      '<button class="btn ghost road-reset" type="button" data-road="reset">처음부터 다시</button></div>' +
      '<p class="road-note">진행 상황은 이 브라우저에 저장돼요. 다른 기기·브라우저로 옮기려면 <a href="#mproblems" data-road="sync">기록 저장·불러오기</a>로 파일이나 코드를 만들어 불러오세요. 실습 문제 기록과 함께 옮겨져요.</p></div>';
    h += '<div class="road-grid"><ol class="road-steps">' + STEPS.map(function (ch) {
      var st = passed(ch) ? 'done' : (open(ch) ? 'open' : 'lock');
      return '<li><button type="button" class="road-step ' + st + (ch === R.cur ? ' cur' : '') + '" data-road-go="' + ch + '"' + (st === 'lock' ? ' aria-disabled="true" title="이전 단계를 통과하면 열려요"' : '') + '>' +
        '<span class="rs-dot" aria-hidden="true">' + (st === 'done' ? '✓' : (st === 'lock' ? '' : (ch === LAST ? '★' : ch))) + '</span>' +
        '<span class="rs-txt"><small>' + label(ch) + (st === 'lock' ? ' · 잠김' : (st === 'done' ? ' · 완료' : '')) + '</small>' + esc(chInfo(ch).short) + '</span></button></li>';
    }).join('') + '</ol><div class="road-main">' + stepHtml(R.cur) + '</div></div>';
    view.innerHTML = h;
  }

  function stepHtml(ch) {
    var qs = quiz(ch), isDone = passed(ch);
    var h = '<article class="road-card">' +
      '<div class="rc-top"><span class="rc-no">' + label(ch) + ' / ' + (STEPS.length - 1) + '단계 + 종합</span>' + (isDone ? '<span class="rc-badge ok">통과</span>' : '<span class="rc-badge">진행 중</span>') + '</div>' +
      '<h3 class="rc-title">' + esc(title(ch)) + '</h3>' +
      '<div class="rc-goal"><b>학습 목표</b><ul>' + (GOALS[ch] || []).map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></div>' +
      '<details class="rc-sec" ' + (isDone ? '' : 'open') + '><summary><span class="rc-n">1</span>개념 읽기</summary><div class="doc rc-doc">' + concept(ch) + '</div></details>' +
      '<section class="rc-sec rc-quiz"><h4><span class="rc-n">2</span>확인 문제 <small>' + qs.length + '문제 · 모두 맞히면 통과</small></h4>' +
      qs.map(function (p, i) {
        var saved = R.ans[p.id];
        return '<div class="rq" data-rq="' + p.id + '"><div class="rq-q"><b class="rq-i">Q' + (i + 1) + '.</b> ' + p.q + (p.code ? '<pre class="code"><code>' + esc(p.code) + '</code></pre>' : '') + '</div>' +
          '<div class="choices">' + p.choices.map(function (c, j) {
            return '<label class="choice"><input type="radio" name="rq-' + p.id + '" value="' + j + '"' + (saved === j ? ' checked' : '') + '><span><b class="cno">' + '①②③④⑤'[j] + '</b> ' + c + '</span></label>';
          }).join('') + '</div><div class="rq-out"></div></div>';
      }).join('') +
      '<div class="rc-actions"><button class="btn primary" type="button" data-road="grade">채점하기</button><span class="rc-msg" aria-live="polite"></span></div>' +
      '</section></article>';
    return h;
  }

  function grade() {
    var qs = quiz(R.cur), ok = 0, miss = 0, blank = 0;
    qs.forEach(function (p) {
      var box = view.querySelector('[data-rq="' + p.id + '"]'), sel = box.querySelector('input:checked'), out = box.querySelector('.rq-out');
      box.querySelectorAll('.choice').forEach(function (l) { l.classList.remove('right', 'wrong'); });
      if (!sel) { blank++; out.innerHTML = '<div class="verdict info"><b>미응답</b><span>보기를 골라 주세요.</span></div>'; return; }
      var v = +sel.value; R.ans[p.id] = v;
      var labels = box.querySelectorAll('.choice');
      if (v === p.ans) { ok++; labels[v].classList.add('right'); out.innerHTML = '<div class="verdict ok"><b>정답</b><span>' + p.exp + '</span></div>'; }
      else { miss++; labels[v].classList.add('wrong'); out.innerHTML = '<div class="verdict bad"><b>오답</b><span>위의 개념 읽기를 다시 보고 다른 보기를 골라 보세요.</span></div>'; }
    });
    var msg = view.querySelector('.rc-msg');
    if (ok === qs.length) {
      if (!passed(R.cur)) R.passed.push(R.cur);
      save();
      var next = STEPS[STEPS.indexOf(R.cur) + 1];
      msg.innerHTML = next ? '<b class="ok-t">모두 맞혔어요! ' + label(R.cur) + ' 통과</b> <button class="btn primary" type="button" data-road-go="' + next + '">다음 단계로 →</button>'
        : '<b class="ok-t">🎉 로드맵 완주! 이제 실습 문제 탭에서 심화 문제와 서술·코드 문제에 도전해 보세요.</b> <a class="btn" href="#mproblems">실습 문제로</a>';
      refreshList();
    } else {
      save();
      msg.innerHTML = blank ? '<b class="bad-t">아직 안 푼 문제가 ' + blank + '개 있어요.</b>' : '<b class="bad-t">' + qs.length + '문제 중 ' + ok + '개 맞혔어요.</b> 틀린 문제는 1. 개념 읽기를 다시 보고 골라 보세요.';
    }
  }
  // 통과 후 왼쪽 단계 목록과 진행 막대만 새로 그림(채점 결과는 그대로)
  function refreshList() {
    var main = view.querySelector('.road-main'), keep = main ? main.innerHTML : '';
    render();
    view.querySelector('.road-main').innerHTML = keep;
  }

  view.addEventListener('click', function (e) {
    var go = e.target.closest('[data-road-go]');
    if (go) {
      var ch = +go.dataset.roadGo;
      if (!open(ch)) return;
      R.cur = ch; save(); render();
      var main = view.querySelector('.road-main'), hd = document.querySelector('.top');
      if (main) { var y = main.getBoundingClientRect().top + window.scrollY - (hd ? hd.offsetHeight : 0) - 12; if (window.scrollY > y) window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }
      return;
    }
    var act = e.target.closest('[data-road]');
    if (!act) return;
    if (act.dataset.road === 'grade') grade();
    if (act.dataset.road === 'sync') { e.preventDefault(); location.hash = 'mproblems'; setTimeout(function () { var b = document.getElementById('mto-sync'); if (b) b.click(); }, 60); }
    if (act.dataset.road === 'reset') {
      if (act.dataset.confirm !== '1') { act.dataset.confirm = '1'; act.textContent = '정말 처음부터? 한 번 더 누르면 초기화'; setTimeout(function () { if (act.isConnected) { act.dataset.confirm = ''; act.textContent = '처음부터 다시'; } }, 4000); return; }
      R = { passed: [], cur: STEPS[0], ans: {} }; save(); render();
    }
  });
  view.addEventListener('change', function (e) {
    if (e.target.name && e.target.name.indexOf('rq-') === 0) {
      var box = e.target.closest('.rq'); box.querySelectorAll('.choice').forEach(function (l) { l.classList.remove('right', 'wrong'); });
      box.querySelector('.rq-out').innerHTML = '';
    }
  });

  // 기록 저장·불러오기(web.js)에서 쓰는 통로: 로드맵 진행 상황을 꺼내고 넣어요
  WB.webRoad = {
    get: function () { return { passed: R.passed.slice(), cur: R.cur, ans2: R.ans }; },
    set: function (o) {
      if (!o || !Array.isArray(o.passed)) return;
      R.passed = o.passed.filter(function (c) { return STEPS.indexOf(c) >= 0; });
      R.cur = STEPS.indexOf(o.cur) >= 0 ? o.cur : STEPS[0];
      R.ans = (o.ans2 && typeof o.ans2 === 'object') ? o.ans2 : {};
      save(); render();
    }
  };

  render();
  var prevOnView = WB.onView;
  WB.onView = function (v) { if (prevOnView) prevOnView(v); if (v === 'mroad') render(); };
})();
