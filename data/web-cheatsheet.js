// Java Web 핵심 정리 탭 (HTML) · Spring MVC 교안 2장
var WMV = window.WMV = window.WMV || {};
WMV.cheat = String.raw`
<h1 id="mh-0">Java Web 핵심 정리</h1>
<p>시험·스터디 직전에 훑어보는 용어·코드 모음이에요. 위 검색창에 낱말(예: getParameter, 302, JSESSIONID, setMaxAge, @InitBinder, c:forEach)을 넣으면 맞는 줄만 남아요. 자세한 설명은 <a href="#mvc">개념 정리</a> 탭을 보세요.</p>
<h1 id="mh-ch-1">원격 프로그램·HttpServletRequest</h1>
<h2 id="mh-1">원격 프로그램 실행</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>프로그램 등록</td><td><code>@Controller</code></td><td>📝 원격 호출 가능한 프로그램</td></tr>
<tr><td>URL 연결</td><td><code>@RequestMapping("/hello")</code></td><td>메서드에 붙임</td></tr>
<tr><td>호출 주소</td><td><code>http://IP:8080/ch2/hello</code></td><td>/ch2 = context path</td></tr>
<tr><td>접근 제어자</td><td>매핑 메서드는 public 아니어도 됨</td><td>📝</td></tr>
<tr><td>URL</td><td>Uniform Resource Locator = 리소스 위치</td><td>리소스 = 파일</td></tr>
<tr><td>정적 리소스</td><td>안 바뀜: 이미지, css, js, html</td><td></td></tr>
<tr><td>동적 리소스</td><td>바뀜: 프로그램(Application), 스트리밍</td><td></td></tr>
</tbody>
</table></div>

<h2 id="mh-2">HttpServletRequest 메서드</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>getScheme()</td><td><code>http</code></td><td></td></tr>
<tr><td>getServerName()</td><td><code>52.78.79.190</code></td><td>서버 IP</td></tr>
<tr><td>getServerPort()</td><td><code>8080</code></td><td></td></tr>
<tr><td>getContextPath()</td><td><code>/ch2</code></td><td>웹앱 경로</td></tr>
<tr><td>getServletPath()</td><td><code>/requestInfo</code></td><td></td></tr>
<tr><td>getRequestURI()</td><td><code>/ch2/requestInfo</code></td><td>String</td></tr>
<tr><td>getRequestURL()</td><td><code>http://52.78.79.190:8080/ch2/requestInfo</code></td><td>StringBuffer</td></tr>
<tr><td>getQueryString()</td><td><code>year=2021&amp;month=10&amp;day=1</code></td><td>? 제외</td></tr>
<tr><td>getMethod() / getProtocol()</td><td><code>GET</code> / <code>HTTP/1.1</code></td><td></td></tr>
<tr><td>getParameter("year")</td><td>String 하나, 여러 개면 첫 번째</td><td></td></tr>
<tr><td>getParameterValues("year")</td><td>String[]</td><td>같은 이름 여러 개</td></tr>
<tr><td>getParameterNames()</td><td>Enumeration (이름 목록)</td><td></td></tr>
<tr><td>getParameterMap()</td><td>Map&lt;String, String[]&gt;</td><td></td></tr>
</tbody>
</table></div>

<h1 id="mh-ch-2">클라이언트와 서버·HTTP</h1>
<h2 id="mh-3">서버·WAS·Tomcat</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>클라이언트</td><td>서비스를 요청하는 애플리케이션</td><td></td></tr>
<tr><td>서버</td><td>서비스를 제공하는 애플리케이션</td><td></td></tr>
<tr><td>포트</td><td>같은 IP 안의 서버 프로그램 구분</td><td>Email 25 · File 22 · Web 80 · Tomcat 8080</td></tr>
<tr><td>WAS</td><td>웹 애플리케이션을 서비스하는 서버</td><td>📝 객체 생성 대신 해 줌</td></tr>
<tr><td>Tomcat 구조</td><td>Server &gt; Service &gt; Connector + Engine(Catalina) &gt; Host &gt; Context &gt; 서블릿</td><td></td></tr>
<tr><td>Connector</td><td>HTTP1.1 · HTTP2 · AJP로 요청 수신</td><td></td></tr>
<tr><td>Host / Context</td><td>도메인 / 웹앱(/event)</td><td></td></tr>
<tr><td>conf/server.xml</td><td>Tomcat 서버 설정</td><td>포트 등</td></tr>
<tr><td>conf/web.xml</td><td>모든 web app 공통 설정</td><td></td></tr>
<tr><td>WEB-INF/web.xml</td><td>web app 개별 설정</td><td>src/main/webapp/WEB-INF/web.xml</td></tr>
</tbody>
</table></div>

<h2 id="mh-4">HTTP</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>프로토콜</td><td>통신을 위한 약속·규칙, 데이터 형식 정의</td><td>📝 ① 연결 ② 프로토콜</td></tr>
<tr><td>HTTP</td><td>Hyper Text Transfer Protocol</td><td></td></tr>
<tr><td>HTTP 특징</td><td>텍스트 기반 · stateless · 확장 가능(커스텀 헤더)</td><td>📝 + Connectionless</td></tr>
<tr><td>stateless</td><td>클라이언트 정보를 저장하지 않음</td><td>→ 쿠키·세션</td></tr>
<tr><td>keep-alive</td><td><code>Connection: keep-alive</code> 커넥션 유지</td><td></td></tr>
<tr><td>요청 메시지</td><td>요청 라인 + 헤더 + 빈 줄 + 바디</td><td><code>GET /ch2/hello HTTP/1.1</code></td></tr>
<tr><td>응답 메시지</td><td>상태 라인 + 헤더 + 빈 줄 + 바디</td><td><code>HTTP/1.1 200 OK</code></td></tr>
<tr><td>헤더 / 바디</td><td>메타정보 / 실제 내용</td><td>📝</td></tr>
<tr><td>1xx</td><td>Informational</td><td></td></tr>
<tr><td>2xx</td><td>Success</td><td>200 OK</td></tr>
<tr><td>3xx</td><td>Redirect</td><td>302 + Location</td></tr>
<tr><td>4xx</td><td>Client Error</td><td>400, 404</td></tr>
<tr><td>5xx</td><td>Server Error</td><td>500</td></tr>
<tr><td>GET</td><td>리소스 가져오기, 쿼리 스트링(소용량), URL 노출·보안 취약, 공유 유리</td><td>검색어</td></tr>
<tr><td>POST</td><td>데이터 올리기, 바디(대용량), 보안 유리, 공유 불리</td><td>글쓰기·로그인·회원가입</td></tr>
<tr><td>form method 생략</td><td>get이 default</td><td>📝</td></tr>
<tr><td>HTTPS</td><td>HTTP + TLS</td><td>보안</td></tr>
<tr><td>바이너리 파일</td><td>있는 그대로 읽고 씀</td><td>12 → 00 00 00 0C</td></tr>
<tr><td>텍스트 파일</td><td>숫자를 문자로 변환 후 씀</td><td>12 → 31 32</td></tr>
<tr><td>MIME</td><td>Multipurpose Internet Mail Extensions, Content-Type에 타입 명시</td><td>타입/서브타입</td></tr>
<tr><td>MIME 예</td><td>text/html · text/plain · image/webp · audio/mpeg · video/webm · application/pdf · application/octet-stream</td><td></td></tr>
<tr><td>Base64</td><td>바이너리 → 텍스트, 64개 문자(6bit): 0~9 A~Z a~z + /</td><td>3바이트 → 4문자</td></tr>
</tbody>
</table></div>

<h1 id="mh-ch-3">MVC</h1>
<h2 id="mh-5">MVC·반환 타입</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>관심사의 분리</td><td>입력·처리·출력, 변하는 것·변하지 않는 것을 분리</td><td>Separation of Concerns</td></tr>
<tr><td>입력의 분리</td><td><code>main(int year, int month, int day)</code></td><td>Spring이 넣고 변환</td></tr>
<tr><td>Model</td><td>컨트롤러 → 뷰 데이터 전달</td><td><code>model.addAttribute("year", year)</code></td></tr>
<tr><td>View</td><td>결과를 보여 줌 (JSP)</td><td><code>/WEB-INF/views/yoil.jsp</code></td></tr>
<tr><td>Controller</td><td>처리, Model에 결과 저장, 뷰 이름 반환</td><td></td></tr>
<tr><td>DispatcherServlet</td><td>모든 요청 처리, 입력 &amp; 변환, 모델 생성</td><td>📝 DS</td></tr>
<tr><td>String 반환</td><td>뷰 이름</td><td><code>return "yoil";</code></td></tr>
<tr><td>void 반환</td><td>매핑된 URL의 끝 단어가 뷰 이름</td><td></td></tr>
<tr><td>ModelAndView</td><td><code>addObject()</code>, <code>setViewName()</code></td><td>Model + 뷰 이름</td></tr>
</tbody>
</table></div>

<h1 id="mh-ch-4">서블릿과 JSP</h1>
<h2 id="mh-6">서블릿</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>서블릿</td><td><code>@WebServlet("/hello")</code> + <code>extends HttpServlet</code></td><td></td></tr>
<tr><td>init()</td><td>생성·리로딩 때 1번, 초기화</td><td></td></tr>
<tr><td>service()</td><td>요청마다, 입력·처리·출력</td><td></td></tr>
<tr><td>destroy()</td><td>제거(unload) 때 1번, 뒷정리</td><td></td></tr>
<tr><td>인스턴스</td><td>처음 요청 때 1개 생성해 재사용</td><td>📝 싱글톤·Flyweight, 지연 로딩</td></tr>
<tr><td>loadOnStartup</td><td><code>@WebServlet(urlPatterns=..., loadOnStartup=1)</code></td><td>미리 생성</td></tr>
<tr><td>exact mapping</td><td><code>/login/hello.do</code></td><td>우선순위 1</td></tr>
<tr><td>path mapping</td><td><code>/login/*</code></td><td>2</td></tr>
<tr><td>extension mapping</td><td><code>*.do</code></td><td>3</td></tr>
<tr><td>default mapping</td><td><code>/</code></td><td>4, 📝 404</td></tr>
<tr><td>servletMappings</td><td>URL 패턴 → 서블릿 이름</td><td>Servlet Context</td></tr>
<tr><td>children</td><td>서블릿 이름 → 서블릿 인스턴스</td><td></td></tr>
</tbody>
</table></div>

<h2 id="mh-7">JSP</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>JSP vs Servlet</td><td>JSP: HTML 안에 JAVA / Servlet: JAVA 안에 HTML</td><td>📝</td></tr>
<tr><td>&lt;%! %&gt;</td><td>클래스 영역(선언)</td><td></td></tr>
<tr><td>&lt;% %&gt;</td><td>메서드 영역(_jspService 내부)</td><td></td></tr>
<tr><td>&lt;%= %&gt;</td><td>표현식 → out.print()</td><td></td></tr>
<tr><td>호출 과정</td><td>JspServlet: .jsp →(변환) _jsp.java →(컴파일) .class → 인스턴스 → _jspInit() → _jspService()</td><td></td></tr>
<tr><td>기본 객체</td><td>request · response · session · application · config · page · pageContext · out · exception</td><td></td></tr>
<tr><td>application 타입</td><td>ServletContext</td><td></td></tr>
<tr><td>out 타입</td><td>JspWriter</td><td></td></tr>
<tr><td>page / pageContext</td><td>Object(this) / PageContext</td><td></td></tr>
<tr><td>exception</td><td>에러 페이지에서만</td><td>isErrorPage="true"</td></tr>
<tr><td>page="session"</td><td><code>&lt;%@ page session="false" %&gt;</code> 새 세션 안 만듦</td><td>기본 true</td></tr>
</tbody>
</table></div>

<h2 id="mh-8">scope·attribute</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>pageContext</td><td>1개 JSP 페이지, 그 JSP 안에서만</td><td>페이지당 1개</td></tr>
<tr><td>request</td><td>1+개 JSP, 요청~응답, forward면 공유</td><td>요청마다 1개</td></tr>
<tr><td>session</td><td>n개 JSP, 로그인~로그아웃</td><td>클라이언트마다 1개</td></tr>
<tr><td>application</td><td>context 전체, 모든 클라이언트 공유</td><td>context마다 1개</td></tr>
<tr><td>넓은 순</td><td>application &gt; session &gt; request &gt; page</td><td></td></tr>
<tr><td>속성 메서드</td><td>setAttribute · getAttribute · removeAttribute · getAttributeNames</td><td></td></tr>
</tbody>
</table></div>

<h2 id="mh-9">EL·JSTL</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>EL</td><td><code>&#36;{값}</code></td><td><code>&lt;%= %&gt;</code> 대체</td></tr>
<tr><td>getter</td><td><code>&#36;{person.car.color}</code></td><td>= getCar().getColor()</td></tr>
<tr><td>파라미터</td><td><code>&#36;{param.id}</code></td><td>= request.getParameter("id")</td></tr>
<tr><td>속성</td><td><code>&#36;{name}</code>, <code>&#36;{requestScope.name}</code></td><td>page→request→session→application</td></tr>
<tr><td>+ / +=</td><td><code>&#36;{"1"+1}</code>=2, <code>&#36;{"1"+="1"}</code>=11</td><td>+는 숫자만</td></tr>
<tr><td>null</td><td><code>&#36;{null}</code> 출력 없음, <code>&#36;{null+1}</code>=1</td><td>null은 0</td></tr>
<tr><td>empty</td><td><code>&#36;{empty null}</code>=true, 빈 리스트도 true</td><td></td></tr>
<tr><td>eq / ne</td><td>== / !=</td><td><code>&#36;{null==0}</code>=false</td></tr>
<tr><td>taglib core</td><td><code>&lt;%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %&gt;</code></td><td></td></tr>
<tr><td>taglib fmt</td><td><code>uri="http://java.sun.com/jsp/jstl/fmt"</code></td><td></td></tr>
<tr><td>c:set</td><td><code>&lt;c:set var="to" value="10"/&gt;</code></td><td></td></tr>
<tr><td>c:forEach</td><td><code>begin="1" end="&#36;{to}"</code>(end 포함), <code>items varStatus</code></td><td>count 1부터, index 0부터</td></tr>
<tr><td>c:if</td><td><code>&lt;c:if test="&#36;{not empty arr}"&gt;</code></td><td>else 없음</td></tr>
<tr><td>c:choose</td><td>c:when · c:otherwise</td><td>if-else if-else</td></tr>
<tr><td>c:out</td><td>HTML 특수문자 이스케이프 출력</td><td>XSS 방지</td></tr>
<tr><td>fmt:formatDate</td><td><code>value="&#36;{now}" type="both" pattern="yyyy/MM/dd HH:mm:ss"</code></td><td></td></tr>
</tbody>
</table></div>

<h2 id="mh-10">Filter</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>용도</td><td>공통 요청 전처리·응답 후처리</td><td>로깅, 인코딩</td></tr>
<tr><td>선언</td><td><code>@WebFilter(urlPatterns="/*")</code> + <code>implements Filter</code></td><td></td></tr>
<tr><td>doFilter</td><td><code>doFilter(ServletRequest, ServletResponse, FilterChain chain)</code></td><td></td></tr>
<tr><td>chain.doFilter</td><td>다음 필터 또는 서블릿 호출. 앞 = 전처리, 뒤 = 후처리</td><td>안 부르면 서블릿 실행 X</td></tr>
<tr><td>패턴</td><td>Chain of Responsibility</td><td>📝</td></tr>
</tbody>
</table></div>

<h1 id="mh-ch-5">파라미터 바인딩</h1>
<h2 id="mh-11">@RequestParam·@ModelAttribute</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>@RequestParam</td><td>요청 파라미터를 매개변수에 연결</td><td>name, required(기본 true), defaultValue</td></tr>
<tr><td>String year (없음)</td><td>null / ?year → ""</td><td>required=false</td></tr>
<tr><td>@RequestParam String year (없음)</td><td>400</td><td></td></tr>
<tr><td>required=false int (없음)</td><td>500 IllegalStateException</td><td>null → int 불가</td></tr>
<tr><td>required=false int (?year)</td><td>400 NumberFormatException</td><td></td></tr>
<tr><td>required=true int (없음)</td><td>400 Required int parameter 'year' is not present</td><td></td></tr>
<tr><td>defaultValue="1"</td><td>없음·빈 값 모두 1</td><td></td></tr>
<tr><td>@ModelAttribute</td><td>Model 속성으로 자동 추가</td><td>반환 타입·매개변수</td></tr>
<tr><td>기본 이름</td><td>MyDate → <code>myDate</code></td><td>첫 글자 소문자</td></tr>
<tr><td>메서드에 붙이면</td><td>요청 처리 전에 호출, 반환값을 Model에</td><td><code>@ModelAttribute("yoil") char getYoil(...)</code></td></tr>
<tr><td>WebDataBinder</td><td>1. 타입 변환 2. 데이터 검증 → BindingResult</td><td></td></tr>
<tr><td>BindingResult 위치</td><td>바인딩할 객체 바로 뒤</td><td>hasErrors()</td></tr>
</tbody>
</table></div>

<h1 id="mh-ch-6">redirect·forward·쿠키·세션</h1>
<h2 id="mh-12">redirect·forward</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>redirect</td><td>요청 2 · 응답 2, 주소창 바뀜, request 새로</td><td>302 + Location</td></tr>
<tr><td>forward</td><td>요청 1 · 응답 1, 주소창 그대로, request 공유</td><td>서버 내부 전달</td></tr>
<tr><td>"redirect:/register/add"</td><td>RedirectView</td><td>Model 값은 쿼리 스트링으로</td></tr>
<tr><td>"registerForm"</td><td>JstlView → /WEB-INF/views/registerForm.jsp</td><td></td></tr>
<tr><td>"forward:/register/add"</td><td>InternalResourceView → DispatcherServlet → 컨트롤러</td><td></td></tr>
<tr><td>한글 메시지</td><td><code>URLEncoder.encode("...", "utf-8")</code></td><td></td></tr>
<tr><td>이동 방법</td><td>URL 직접 입력 · &lt;a&gt; · &lt;form&gt; · redirect &amp; forward</td><td>📝</td></tr>
</tbody>
</table></div>

<h2 id="mh-13">쿠키</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>쿠키</td><td>이름=값 쌍, 서버가 생성·브라우저에 저장</td><td>클라이언트 식별</td></tr>
<tr><td>이름/값 규칙</td><td>이름: 알파벳·숫자 / 값: 공백·세미콜론 제외 아스키</td><td>한글은 URL 인코딩</td></tr>
<tr><td>자동 전송</td><td>domain, path가 일치할 때</td><td></td></tr>
<tr><td>생성</td><td><code>new Cookie("id", "asdf")</code> + <code>response.addCookie(cookie)</code></td><td>Set-Cookie 헤더</td></tr>
<tr><td>유효기간</td><td><code>cookie.setMaxAge(60*60*24)</code></td><td>초 단위</td></tr>
<tr><td>삭제</td><td>같은 이름 + <code>setMaxAge(0)</code> + addCookie</td><td></td></tr>
<tr><td>변경</td><td>setValue · setDomain · setPath · setMaxAge</td><td></td></tr>
<tr><td>읽기</td><td><code>Cookie[] cookies = request.getCookies()</code></td><td>없으면 null</td></tr>
<tr><td>getName / getValue</td><td>쿠키 이름 / 값</td><td></td></tr>
</tbody>
</table></div>

<h2 id="mh-14">세션</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>세션</td><td>서로 관련된 요청들을 하나로 묶은 것, 쿠키 이용</td><td>browser마다 서버에 저장소</td></tr>
<tr><td>JSESSIONID</td><td>세션 ID 쿠키</td><td><code>Set-Cookie: JSESSIONID=...; Path=/ch2; HttpOnly</code></td></tr>
<tr><td>세션 얻기</td><td><code>request.getSession()</code></td><td>없으면 생성</td></tr>
<tr><td>getSession(false)</td><td>없으면 null</td><td>확인만</td></tr>
<tr><td>저장</td><td><code>session.setAttribute("id", "asdf")</code></td><td></td></tr>
<tr><td>getId · isNew</td><td>세션 ID · 새 세션인지</td><td></td></tr>
<tr><td>getLastAccessedTime</td><td>최근 요청 받은 시간</td><td></td></tr>
<tr><td>invalidate()</td><td>즉시 종료(수동)</td><td>로그아웃</td></tr>
<tr><td>setMaxInactiveInterval(30*60)</td><td>예약 종료</td><td>초 단위</td></tr>
<tr><td>session-timeout</td><td><code>&lt;session-timeout&gt;30&lt;/session-timeout&gt;</code></td><td>web.xml, 분 단위</td></tr>
<tr><td>쿠키 거부 시</td><td>URL 뒤에 세션 ID를 붙임</td><td>📝 fat URL</td></tr>
<tr><td>쿠키 vs 세션</td><td>브라우저/서버 · 부담✕/○ · 보안 불리/유리 · 다중화 유리/불리</td><td></td></tr>
</tbody>
</table></div>

<h1 id="mh-ch-7">변환과 검증</h1>
<h2 id="mh-15">변환</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>PropertyEditor</td><td>양방향 String ↔ 타입, stateful</td><td>old style</td></tr>
<tr><td>커스텀 PropertyEditor</td><td>PropertyEditorSupport 상속</td><td></td></tr>
<tr><td>@InitBinder</td><td>특정 컨트롤러의 WebDataBinder 설정</td><td></td></tr>
<tr><td>registerCustomEditor</td><td><code>binder.registerCustomEditor(Date.class, new CustomDateEditor(df, false))</code></td><td></td></tr>
<tr><td>WebBindingInitializer</td><td>모든 컨트롤러에 PropertyEditor 등록</td><td></td></tr>
<tr><td>Converter</td><td><code>Converter&lt;S,T&gt;</code> 단방향, <code>T convert(S source)</code>, stateless</td><td></td></tr>
<tr><td>ConversionService</td><td>여러 Converter 등록, 타입 변환 서비스</td><td>DefaultFormattingConversionService 기본</td></tr>
<tr><td>ConfigurableWebBindingInitializer</td><td>모든 컨트롤러에 ConversionService</td><td></td></tr>
<tr><td>Formatter</td><td>양방향, Printer(print) + Parser(parse)</td><td></td></tr>
<tr><td>@DateTimeFormat</td><td><code>@DateTimeFormat(pattern="yyyy/MM/dd") Date birth</code></td><td></td></tr>
<tr><td>@NumberFormat</td><td><code>@NumberFormat(pattern="###,###") BigDecimal salary</code></td><td></td></tr>
</tbody>
</table></div>

<h2 id="mh-16">검증</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>Validator</td><td><code>supports(Class&lt;?&gt; clazz)</code> + <code>validate(Object target, Errors errors)</code></td><td></td></tr>
<tr><td>supports</td><td><code>User.class.isAssignableFrom(clazz)</code></td><td>User 또는 자손</td></tr>
<tr><td>Errors.reject</td><td><code>reject(errorCode)</code> 객체 에러</td><td></td></tr>
<tr><td>Errors.rejectValue</td><td><code>rejectValue(field, errorCode)</code> 필드 에러</td><td></td></tr>
<tr><td>ValidationUtils</td><td><code>rejectIfEmptyOrWhitespace(errors, "id", "required")</code></td><td></td></tr>
<tr><td>수동 검증</td><td><code>new UserValidator().validate(user, result)</code></td><td></td></tr>
<tr><td>자동 검증</td><td><code>binder.setValidator(new UserValidator())</code> + <code>@Valid User user</code></td><td></td></tr>
<tr><td>에러 확인</td><td><code>if(result.hasErrors()) return "registerForm";</code></td><td></td></tr>
<tr><td>글로벌 Validator</td><td><code>&lt;annotation-driven validator="globalValidator"/&gt;</code> + bean</td><td></td></tr>
<tr><td>글로벌 + 로컬</td><td><code>binder.addValidators(...)</code></td><td>setValidator는 덮어씀</td></tr>
<tr><td>MessageSource</td><td>메시지 읽는 인터페이스, ResourceBundleMessageSource</td><td>basenames=error_message</td></tr>
<tr><td>메시지 코드 순서</td><td>required.user.pwd → required.pwd → … → required</td><td></td></tr>
<tr><td>form 태그</td><td><code>&lt;%@ taglib uri="http://www.springframework.org/tags/form" prefix="form" %&gt;</code></td><td></td></tr>
<tr><td>form:form</td><td><code>&lt;form:form modelAttribute="user"&gt;</code></td><td>→ &lt;form id="user" method="post"&gt;</td></tr>
<tr><td>form:errors</td><td><code>&lt;form:errors path="id" cssClass="msg"/&gt;</code></td><td>→ &lt;span id="id.errors" class="msg"&gt;, path="*" 전체</td></tr>
</tbody>
</table></div>

`;
