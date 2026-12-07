// Java Web 개념 정리 탭 (HTML) · Spring MVC 교안 2장
var WMV = window.WMV = window.WMV || {};
WMV.concepts = String.raw`
<h1 id="m-0">Java Web 개념 정리: Spring MVC 교안 2장</h1>
<p>Spring MVC 교안 2장의 <strong>원격 프로그램 실행 → HTTP 요청과 응답 → 클라이언트와 서버 → HTTP 이론 → 관심사의 분리와 MVC → 서블릿과 JSP → @RequestParam·@ModelAttribute → redirect·forward → 쿠키 → 세션 → 데이터의 변환과 검증</strong>을 교안 순서대로 정리했어요. 교안 문장을 옮긴 것이 아니라 핵심을 풀어 쓴 요약이고, 교안에 손으로 적힌 수업 필기도 함께 넣었어요. 항목 옆 <strong>p.숫자</strong>는 교안 쪽 번호예요.</p>
<blockquote>
<p>📌 <strong>표시 안내</strong></p>
<ul>
<li>⭐ = 특히 중요한 핵심</li>
<li>💡 = 이해를 돕는 보충 설명·비유</li>
<li>⚠️ = 자주 하는 실수, 헷갈리는 부분</li>
<li>📝 = 교안에 적힌 수업 필기</li>
</ul>
</blockquote>
<hr />
<h2 id="m-flow">0. 전체 흐름 한눈에 보기 ⭐</h2>
<p>교안의 큰 줄기는 <strong>“브라우저에서 서버의 자바 메서드를 어떻게 실행하나?”</strong>예요. 📝 필기처럼 <strong>Web → Servlet → JSP → Spring</strong> 순서로 기술이 ‘개선’되어 왔고, Spring MVC도 속은 서블릿이라 앞 단계를 알면 Spring이 대신 해 주는 일이 보여요.</p>
<div class="tw"><table>
<thead>
<tr><th>단계</th><th>개발자가 하던 일</th><th>대신 해 주게 된 것</th></tr>
</thead>
<tbody>
<tr><td>Servlet</td><td><code>HttpServlet</code> 상속, <code>@WebServlet</code>, <code>service()</code>에서 입력·처리·출력 모두</td><td>—</td></tr>
<tr><td>JSP</td><td>HTML 안에 자바(<code>&lt;% %&gt;</code>)</td><td>서블릿 변환, 등록, URL 연결, <code>out.println</code></td></tr>
<tr><td>Spring MVC</td><td>핵심 처리 + 결과를 Model에 담기</td><td>파라미터 꺼내기·타입 변환(WebDataBinder), 뷰 연결(DispatcherServlet)</td></tr>
</tbody>
</table></div>

<pre><code>브라우저 ──요청(URL)──▶ Tomcat(Connector) ─▶ DispatcherServlet ─▶ @Controller 메서드
   ▲                                                        │ Model에 결과, 뷰 이름 반환
   └──────────────────── 응답(HTML) ◀── View(JSP) ◀─────────┘</code></pre>
<h1 id="m-ch-1">§1. 원격 프로그램의 실행 <small>p.1~5</small></h1>
<h2 id="m-1-1">로컬 실행 vs 원격 실행</h2>
<p>로컬 프로그램은 <code>public static void main(String[] args)</code>를 내 컴퓨터에서 직접 실행해요. 서버에 있는 프로그램은 내가 직접 실행할 수 없어서, 브라우저가 <strong>URL로 요청</strong>하면 서버가 대신 실행하고 결과를 보내 줘요.</p>
<h2 id="m-1-2">원격 프로그램 실행에 필요한 두 가지 ⭐</h2>
<div class="tw"><table>
<thead>
<tr><th>단계</th><th>방법</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td>1. 프로그램 등록</td><td><code>@Controller</code></td><td>원격 호출 가능한 프로그램이라고 알림 (📝 “허락”)</td></tr>
<tr><td>2. URL과 프로그램을 연결</td><td><code>@RequestMapping("/hello")</code></td><td>이 URL이 오면 이 메서드를 실행</td></tr>
</tbody>
</table></div>

<pre><code>package com.fastcampus.ch2;

@Controller            // 1. 프로그램 등록
public class Hello {
    @RequestMapping("/hello")   // 2. URL과 main()을 연결
    public void main() {        // 인스턴스 메서드, public 아니어도 됨
        System.out.println("Hello");
    }
}
// 호출: http://xxx.xxx.xxx.xxx:8080/ch2/hello</code></pre>
<p>💡 주소는 <code>http://IP:포트/웹앱이름(context)/매핑URL</code>이에요. 클래스 이름이나 메서드 이름이 주소가 되는 게 아니라 <code>@RequestMapping</code>에 적은 값이 주소가 돼요.</p>
<p>📝 <strong>수업 필기</strong>: “원격 호출 가능한 프로그램이야!”(@Controller 옆), “public 아니어도 됨”(main 옆). Spring이 Reflection으로 호출하므로 접근 제어자에 묶이지 않아요.</p>

<h2 id="m-1-3">URL과 리소스</h2>
<p>📝 <strong>수업 필기</strong>: URL = <strong>U</strong>niform <strong>R</strong>esource <strong>L</strong>ocator → 리소스의 위치. 리소스 = 기본적으로 파일.</p>

<div class="tw"><table>
<thead>
<tr><th>구분</th><th>특징</th><th>예</th></tr>
</thead>
<tbody>
<tr><td>① 정적 리소스</td><td>안 바뀜</td><td>이미지, css, js, html, 동영상 …</td></tr>
<tr><td>② 동적 리소스</td><td>바뀜(실행할 때마다 결과가 다름)</td><td>Application(프로그램), 스트리밍(방송)</td></tr>
</tbody>
</table></div>

<p>💡 static 메서드 vs 인스턴스 메서드: 원격 프로그램 <code>main()</code>은 static이 아니어도 돼요. 객체는 서버(WAS·Spring)가 대신 만들어 두고 호출해 줘요(§3 WAS 참고).</p>
<h1 id="m-ch-2">§2. HTTP 요청과 응답 - 실습: HttpServletRequest <small>p.6~11</small></h1>
<h2 id="m-2-1">HttpServletRequest</h2>
<p>브라우저가 보낸 요청 정보는 Tomcat이 <code>HttpServletRequest</code> 객체에 담아 줘요. 컨트롤러 메서드의 매개변수로 선언만 하면 받을 수 있어요.</p>
<pre><code>@Controller
public class RequestInfo {
    @RequestMapping("/requestInfo")
    public void main(HttpServletRequest request) {
        System.out.println("request.getMethod()=" + request.getMethod());
        System.out.println("request.getProtocol()=" + request.getProtocol());
        System.out.println("request.getScheme()=" + request.getScheme());
    }
}</code></pre>
<h2 id="m-2-2">URL을 나눠 읽는 메서드 ⭐</h2>
<p>예: <code>http://52.78.79.190:8080/ch2/requestInfo?year=2021&amp;month=10&amp;day=1</code></p>
<div class="tw"><table>
<thead>
<tr><th>메서드</th><th>결과</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td><code>getScheme()</code></td><td><code>http</code></td><td>프로토콜</td></tr>
<tr><td><code>getServerName()</code></td><td><code>52.78.79.190</code></td><td>📝 서버 = IP주소</td></tr>
<tr><td><code>getServerPort()</code></td><td><code>8080</code></td><td></td></tr>
<tr><td><code>getContextPath()</code></td><td><code>/ch2</code></td><td>📝 경로(웹앱 이름)</td></tr>
<tr><td><code>getServletPath()</code></td><td><code>/requestInfo</code></td><td>context 뒤</td></tr>
<tr><td><code>getRequestURI()</code></td><td><code>/ch2/requestInfo</code></td><td>String</td></tr>
<tr><td><code>getRequestURL()</code></td><td><code>http://52.78.79.190:8080/ch2/requestInfo</code></td><td>⚠️ StringBuffer</td></tr>
<tr><td><code>getQueryString()</code></td><td><code>year=2021&amp;month=10&amp;day=1</code></td><td><code>?</code> 제외. 📝 쿼리스트링 = 전달할 data, 정보 제공</td></tr>
</tbody>
</table></div>

<h2 id="m-2-3">요청 파라미터 읽기</h2>
<p>쿼리 스트링은 <code>이름=값</code> 쌍을 <code>&amp;</code>로 이어 붙인 것이에요. 📝 필기: K=V, <code>&amp;</code>는 구분자 → (year,2021), (month,10), (day,1) 표처럼 정리돼요.</p>
<div class="tw"><table>
<thead>
<tr><th>메서드</th><th>반환 타입</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code>getParameter("year")</code></td><td>String</td><td>값 하나. 여러 개면 <strong>첫 번째</strong> 값</td></tr>
<tr><td><code>getParameterValues("year")</code></td><td>String[]</td><td>같은 이름의 값 모두 (<code>?year=2021&amp;year=2022&amp;year=2023</code>)</td></tr>
<tr><td><code>getParameterNames()</code></td><td>Enumeration</td><td>파라미터 이름 목록</td></tr>
<tr><td><code>getParameterMap()</code></td><td>Map&lt;String, String[]&gt;</td><td>이름 → 값 배열</td></tr>
</tbody>
</table></div>

<p>⚠️ 파라미터 값은 항상 <strong>문자열</strong>이에요. 숫자로 쓰려면 <code>Integer.parseInt()</code>가 필요하고, 이 귀찮은 일을 나중에 Spring이 대신 해 줘요(§5, §7).</p>
<p>📝 <strong>수업 필기</strong>: 같은 이름이 여러 개일 때 ① 변수(getParameter) ② 메서드(getParameterValues)로 꺼낸다. 흐름 “Web → Servlet → JSP → Spring” (개선, 개선).</p>

<h1 id="m-ch-3">§3. 클라이언트와 서버 <small>p.11~18</small></h1>
<h2 id="m-3-1">클라이언트와 서버</h2>
<ul><li><strong>클라이언트(client)</strong>: 서비스를 요청하는 애플리케이션</li><li><strong>서버(server)</strong>: 서비스(service)를 제공하는 애플리케이션</li></ul>
<p>💡 컴퓨터 종류가 아니라 <strong>역할</strong>이에요. 서버는 제공하는 서비스에 따라 Email server, File server, Web server 등으로 나뉘어요. 📝 필기: 주고받는 데이터는 ① binary ② Text, Email → Web으로 발전.</p>
<h2 id="m-3-2">서버의 포트 ⭐</h2>
<p>한 컴퓨터(IP 111.22.33.44)에 서버 프로그램이 여러 개 있을 수 있어요. 어느 프로그램에 보낼지는 <strong>포트 번호(port#)</strong>로 구분해요.</p>
<div class="tw"><table>
<thead>
<tr><th>서버</th><th>포트</th><th>요청 주소</th></tr>
</thead>
<tbody>
<tr><td>Email server</td><td>25</td><td>111.22.33.44:25</td></tr>
<tr><td>File server</td><td>22</td><td>111.22.33.44:22</td></tr>
<tr><td>Web server</td><td>80</td><td>111.22.33.44:80 (80은 생략 가능)</td></tr>
</tbody>
</table></div>

<p>💡 Tomcat의 기본 HTTP 포트는 <code>8080</code>이라 교안 주소에 <code>:8080</code>이 붙어 있어요.</p>
<h2 id="m-3-3">웹 애플리케이션 서버(WAS) ⭐</h2>
<p><strong>WAS(Web Application Server)</strong> = 웹 애플리케이션을 서비스하는 서버. 원격 프로그램 호출을 받아 실행하고, 실행 결과를 전송해요.</p>
<p>📝 <strong>수업 필기</strong>: “WAS: WebApp을 관리, 서비스.” static 메서드는 객체 없이 쓰지만 <code>public String main()</code> 같은 인스턴스 메서드는 객체가 필요 → <strong>WAS가 객체 생성을 대신 해 줌</strong>(생성자 대신). 객체들은 (K, V) 저장소에 넣어 두고 꺼내 씀. Web server와 비교.</p>

<h2 id="m-3-4">Tomcat의 내부 구조</h2>
<pre><code>Server(Tomcat)
 └ Service
    ├ Connector  ← 8080 포트로 요청 수신 (HTTP1.1 · HTTP2 · AJP)
    └ Engine(Catalina)
       ├ Host: www.fastcampus.co.kr
       │  ├ Context(/event)  ─ 서블릿 서블릿 서블릿 …
       │  └ Context(/admin)  ─ 서블릿 …
       └ Host: www.fastfive.co.kr
          └ Context(/admin)  ─ 서블릿 …</code></pre>
<p>💡 <code>http://www.fastcampus.co.kr/event/list</code> → Host = <code>www.fastcampus.co.kr</code>, Context = <code>/event</code>, 그 안에서 <code>/list</code>에 매핑된 서블릿이 실행돼요. [참고] tomcat.apache.org/tomcat-9.0-doc/architecture/overview.html</p>
<h2 id="m-3-5">Tomcat 설정 파일 — server.xml, web.xml</h2>
<div class="tw"><table>
<thead>
<tr><th>파일</th><th>역할</th></tr>
</thead>
<tbody>
<tr><td><code>톰캣설치경로/conf/server.xml</code></td><td>Tomcat 서버 설정 파일 (Connector 포트 등)</td></tr>
<tr><td><code>톰캣설치경로/conf/web.xml</code></td><td>Tomcat의 <strong>모든</strong> web app의 공통 설정</td></tr>
<tr><td><code>웹앱이름/WEB-INF/web.xml</code></td><td>web app의 <strong>개별</strong> 설정</td></tr>
</tbody>
</table></div>

<p>[참고] STS·IntelliJ에서는 <code>프로젝트/src/main/webapp/WEB-INF/web.xml</code>.</p>
<p>📝 <strong>수업 필기</strong>: xml 안의 html. <code>&lt;img src="" alt=""&gt;</code>에서 img는 생성자(클래스), src·alt는 속성(iv) → <code>class img { src=; alt=; }</code>처럼 볼 수 있다.</p>

<h1 id="m-ch-4">§4. HTTP 요청과 응답 - 이론 <small>p.19~35</small></h1>
<h2 id="m-4-1">프로토콜(protocol)</h2>
<p>서로 간의 통신을 위한 <strong>약속, 규칙</strong>. 주고받을 데이터에 대한 <strong>형식(format)</strong>을 정의한 것이에요.</p>
<p>📝 <strong>수업 필기</strong>: 통신에는 ① 연결 ② 프로토콜이 필요. 야구 사인(Hit&amp;Run)처럼 정한 format이 있어야 통한다. 편지도 보내는 사람·받는 사람·날짜·본문의 형식이 정해져 있다 → 프로토콜.</p>

<h2 id="m-4-2">HTTP(Hyper Text Transfer Protocol) ⭐</h2>
<div class="tw"><table>
<thead>
<tr><th>특징</th><th>뜻</th></tr>
</thead>
<tbody>
<tr><td>단순하고 읽기 쉽다</td><td><strong>텍스트</strong> 기반의 프로토콜</td></tr>
<tr><td>상태를 유지하지 않는다(stateless)</td><td>클라이언트 정보를 저장하지 않음</td></tr>
<tr><td>확장 가능하다</td><td>커스텀 헤더(header) 추가 가능</td></tr>
</tbody>
</table></div>

<p>📝 <strong>수업 필기</strong>: HTTP의 특징 ① TEXT ② stateless ③ Connectionless. stateless = “여러 건 처리 X, 한 건만 처리. 누군가 요청하면 바로 끝냄!” Connectionless: 1 connection = 1 resource, <code>Connection: keep-alive</code>로 “커넥션을 유지”하면 계속 사용. 세션 = 요청과 응답을 여러 개 묶은 것, 요청+응답 한 쌍 = 트랜잭션.</p>

<h2 id="m-4-3">HTTP 메시지 ⭐</h2>
<p>HTTP 메시지는 편지처럼 <strong>헤더</strong>(📝 메타정보)와 <strong>바디</strong>(📝 실제 내용)로 나뉘고, 그 사이에 빈 줄이 있어요.</p>
<pre><code>[요청 메시지]
GET /ch2/hello HTTP/1.1            ← 요청 라인(request line)
Host: 111.22.33.44:8080            ← 헤더
Connection: keep-alive
Cache-Control: max-age=0
Accept-Encoding: gzip, deflate, br
                                   ← 빈 줄 (GET은 바디 없음)

[응답 메시지]
HTTP/1.1 200 OK                    ← 상태 라인(status line)
Content-Length: 44                 ← 헤더
Content-Type: text/html
Date: Sat, 20 Oct 2021 19:03:38 GMT
                                   ← 빈 줄
&lt;html&gt;                             ← 바디
&lt;head&gt;&lt;/head&gt;
&lt;body&gt;Hello&lt;/body&gt;
&lt;/html&gt;</code></pre>
<h2 id="m-4-4">상태 코드</h2>
<div class="tw"><table>
<thead>
<tr><th>상태 코드</th><th>의미</th><th>예</th></tr>
</thead>
<tbody>
<tr><td>1xx</td><td>Informational</td><td></td></tr>
<tr><td>2xx</td><td>Success</td><td>200 OK</td></tr>
<tr><td>3xx</td><td>Redirect</td><td>302 (redirect)</td></tr>
<tr><td>4xx</td><td>Client Error</td><td>400 Bad Request, 404 Not Found</td></tr>
<tr><td>5xx</td><td>Server Error</td><td>500 Internal Server Error</td></tr>
</tbody>
</table></div>

<p>📝 <strong>수업 필기</strong>: 상태 코드 = 작업 결과. 404는 이용자 쪽 잘못.</p>

<h2 id="m-4-5">GET과 POST ⭐</h2>
<pre><code>GET /ch2/getYoil?year=2021&amp;month=10&amp;day=1 HTTP/1.1   ← 데이터가 요청 라인(URL)에
Host: 111.22.33.44:8080
(바디 없음)

POST /ch2/getYoil HTTP/1.1                            ← URL에 데이터 없음
Host: 111.22.33.44:8080

year=2021&amp;month=10&amp;day=1                              ← 데이터가 바디에</code></pre>
<div class="tw"><table>
<thead>
<tr><th></th><th>GET</th><th>POST</th></tr>
</thead>
<tbody>
<tr><td>설계 목적</td><td>서버의 리소스를 <strong>가져오기</strong> 위해</td><td>서버에 데이터를 <strong>올리기</strong> 위해</td></tr>
<tr><td>데이터 위치</td><td>QUERY STRING(URL)</td><td>요청 메시지의 body</td></tr>
<tr><td>크기</td><td>소용량</td><td>제한 없음(대용량), 파일 첨부 가능</td></tr>
<tr><td>보안</td><td>URL에 노출 → 취약</td><td>유리</td></tr>
<tr><td>공유</td><td>유리</td><td>불리</td></tr>
<tr><td>예</td><td>검색 엔진의 검색어 전송</td><td>게시판 글쓰기, 로그인, 회원가입</td></tr>
</tbody>
</table></div>

<p>📝 <code>&lt;form action="URL" method="?"&gt;</code>에서 method를 생략하면 <strong>get이 default</strong>. HTTPS = HTTP + TLS(📝 보안).</p>
<h2 id="m-4-6">텍스트 파일과 바이너리 파일</h2>
<div class="tw"><table>
<thead>
<tr><th>파일 종류</th><th>쓰기</th><th>읽기</th></tr>
</thead>
<tbody>
<tr><td>바이너리</td><td>문자→문자, 숫자→숫자</td><td>문자→문자, 숫자→숫자</td></tr>
<tr><td>텍스트</td><td>문자→문자, <strong>숫자→문자</strong></td><td>문자→문자, 문자→숫자(직접 변환)</td></tr>
</tbody>
</table></div>

<p>바이너리 파일은 데이터를 <strong>있는 그대로</strong>, 텍스트 파일은 숫자를 <strong>문자로 변환한 후</strong> 써요. 예: int 12 → 바이너리 <code>00 00 00 0C</code>, 텍스트 <code>31 32</code>('1','2'). [출처] C언어의 정석 p.795. 📝 필기: 바이너리 → 텍스트 변환시키기 가능.</p>
<h2 id="m-4-7">MIME과 Base64</h2>
<p><strong>MIME</strong>(Multipurpose Internet Mail Extensions): 텍스트 기반 프로토콜(이메일)에 바이너리 데이터를 보내기 위해 고안. HTTP의 <code>Content-Type</code> 헤더에 데이터 타입을 명시해요. 📝 필기: 확장자(.txt)처럼 파일 정보를 알려 줌.</p>
<div class="tw"><table>
<thead>
<tr><th>타입</th><th>설명</th><th>예시(타입/서브타입)</th></tr>
</thead>
<tbody>
<tr><td>text</td><td>텍스트를 포함하는 모든 문서</td><td>text/plain, text/html, text/css, text/javascript</td></tr>
<tr><td>image</td><td>모든 종류의 이미지</td><td>image/bmp, image/webp</td></tr>
<tr><td>audio</td><td>모든 종류의 오디오 파일</td><td>audio/midi, audio/mpeg, audio/ogg, audio/wav</td></tr>
<tr><td>video</td><td>모든 종류의 비디오 파일</td><td>video/webm, video/ogg</td></tr>
<tr><td>application</td><td>모든 종류의 이진 데이터</td><td>application/octet-stream, application/pdf, application/xml</td></tr>
</tbody>
</table></div>

<p><strong>Base64</strong>: 바이너리 데이터를 텍스트 데이터로 변환할 때 사용. 64진법은 '0'~'9', 'A'~'Z', 'a'~'z', '+', '/' 모두 64개(6bit) 문자로 구성돼요. 3바이트(24bit) → 4문자라 크기가 약 4/3배가 돼요. 📝 필기: 바이너리를 텍스트로 바꾸기 위한 방법 중 하나, 64진법. URL은 원래 인코딩·디코딩이 필요하지만 크롬 같은 브라우저가 대신 해 줌.</p>
<div class="tw"><table>
<thead>
<tr><th></th><th>URL 인코딩</th><th>Base64</th></tr>
</thead>
<tbody>
<tr><td>바꾸는 대상</td><td>URL에 못 쓰는 문자(한글·공백 등)만</td><td>데이터 전체</td></tr>
<tr><td>결과 모양</td><td><code>%EB%A5%BC</code></td><td><code>TWFu</code></td></tr>
<tr><td>용도</td><td>쿼리 스트링, 쿠키 값의 한글</td><td>이미지 등 바이너리를 텍스트로</td></tr>
</tbody>
</table></div>

<h1 id="m-ch-5">§5. 관심사의 분리와 MVC 패턴 <small>p.36~43</small></h1>
<h2 id="m-5-1">관심사의 분리(Separation of Concerns)</h2>
<p>처음 YoilTeller는 메서드 하나가 <strong>1. 입력</strong>(getParameter + parseInt) <strong>2. 처리</strong>(Calendar로 요일 계산) <strong>3. 출력</strong>(response로 HTML 쓰기)을 모두 해요. 관심사가 섞여 있으면 하나를 고칠 때 다른 것까지 건드리게 돼요.</p>
<h2 id="m-5-2">공통 코드의 분리 — 입력의 분리</h2>
<pre><code>// 전: 직접 꺼내고 변환
public void main(HttpServletRequest request, HttpServletResponse response) {
    String year = request.getParameter("year");
    int yyyy = Integer.parseInt(year);
    ...
}
// 후: 매개변수로 선언만 하면 Spring이 넣고 변환해 줌
@RequestMapping("/getYoil")
public void main(int year, int month, int day, HttpServletResponse response) { ... }</code></pre>
<p>📝 <strong>수업 필기</strong>: “이건 Spring이 알아서 처리. 개발자는 핵심만.” Spring의 역할 ① 자동으로 넣어 줌 ② 필요하면 변환한다 ⇒ 코드가 짧아진다.</p>

<h2 id="m-5-3">출력(view)의 분리 — 변하는 것과 변하지 않는 것의 분리</h2>
<p>처리 결과를 화면에 그리는 코드를 JSP로 옮기고, 컨트롤러는 결과 <strong>데이터만</strong> 넘겨요. 📝 필기: Model(Data) · View · Controller(Program). View와 data를 분리하고, data를 어떤 View로 보여 줄지 판단. 분리하면 값을 전달해야 하는데 ⇒ Spring이 자동으로 해 준다. JSP 파일로 분리.</p>
<h2 id="m-5-4">MVC 패턴 ⭐</h2>
<pre><code>(1) 요청 ─▶ DispatcherServlet          (2) 호출 ─▶ Controller
            1. 입력 &amp; 변환                         처리 후 Model에 결과 저장
            2. 모델 생성                 ◀─ (3) 뷰 이름 반환 ("yoil")
              │ (4) Model 전달
              ▼
         View [yoil.jsp]  ─▶ (5) 응답
         &lt;h1&gt;&#36;{year}년 &#36;{month}월 &#36;{day}일은 &#36;{yoil}요일입니다.&lt;/h1&gt;</code></pre>
<pre><code>@RequestMapping("/getYoilMVC")
public String main(int year, int month, int day, Model model) {
    // 1. 유효성 검사
    if(!isValid(year, month, day))
        return "yoilError";   // /WEB-INF/views/yoilError.jsp
    // 2. 처리
    char yoil = getYoil(year, month, day);
    // 3. Model에 작업 결과 저장
    model.addAttribute("year", year);
    model.addAttribute("month", month);
    model.addAttribute("day", day);
    model.addAttribute("yoil", yoil);
    // 4. 작업 결과를 보여줄 View의 이름 반환
    return "yoil";            // /WEB-INF/views/yoil.jsp
}</code></pre>
<p>📝 <strong>수업 필기</strong>: DispatcherServlet = “DS”, 모든 요청 처리. <code>Model m = new Model();</code>을 DS가 대신. Controller ① Model에 결과 저장 ② View 이름 반환. 표처럼 (year, 2016), (month, …)를 담아 View로.</p>

<h2 id="m-5-5">ModelAndView와 컨트롤러 메서드의 반환 타입</h2>
<div class="tw"><table>
<thead>
<tr><th>반환 타입</th><th>뷰 이름 정하는 방법</th><th>Model</th></tr>
</thead>
<tbody>
<tr><td>String</td><td>반환한 문자열이 뷰 이름</td><td>매개변수 <code>Model</code></td></tr>
<tr><td>void</td><td>매핑된 url의 끝 단어가 뷰 이름 (<code>/yoil</code> → yoil.jsp)</td><td>매개변수 <code>Model</code></td></tr>
<tr><td>ModelAndView</td><td><code>mv.setViewName("yoil")</code></td><td><code>mv.addObject("year", year)</code></td></tr>
</tbody>
</table></div>

<pre><code>@RequestMapping("/getYoilMVC3")
public ModelAndView main(int year, int month, int day) {
    ModelAndView mv = new ModelAndView();   // 1. 생성, 기본 뷰 지정
    mv.setViewName("yoilError");
    if(!isValid(year, month, day)) return mv;
    char yoil = getYoil(year, month, day);  // 3. 작업
    mv.addObject("year", year);              // 4. 결과 저장
    mv.addObject("month", month);
    mv.addObject("day", day);
    mv.addObject("yoil", yoil);
    mv.setViewName("yoil");                  // 5. 뷰 이름 지정
    return mv;                               // 6. 반환
}</code></pre>
<h1 id="m-ch-6">§6. 서블릿과 JSP <small>p.44~69</small></h1>
<h2 id="m-6-1">서블릿과 컨트롤러의 비교</h2>
<pre><code>@WebServlet("/rollDice2")                 // 등록 + URL 연결을 한 번에
public class TwoDiceServlet extends HttpServlet {
    @Override
    public void service(HttpServletRequest request, HttpServletResponse response) throws IOException {
        int idx1 = (int)(Math.random()*6)+1;
        ...
    }
}

@Controller
public class TwoDice {
    @RequestMapping("/rollDice")
    public void main(HttpServletResponse response) throws IOException { ... }
}</code></pre>
<div class="tw"><table>
<thead>
<tr><th></th><th>서블릿</th><th>컨트롤러</th></tr>
</thead>
<tbody>
<tr><td>등록·URL</td><td><code>@WebServlet</code></td><td><code>@Controller</code> + <code>@RequestMapping</code></td></tr>
<tr><td>상속</td><td><code>HttpServlet</code> 상속 필수</td><td>필요 없음</td></tr>
<tr><td>매핑 단위</td><td>클래스 하나 = URL 하나</td><td>메서드마다 URL</td></tr>
<tr><td>매개변수</td><td><code>service(request, response)</code> 고정</td><td>필요한 것만 자유롭게</td></tr>
</tbody>
</table></div>

<h2 id="m-6-2">서블릿의 생명주기 ⭐</h2>
<div class="tw"><table>
<thead>
<tr><th>메서드</th><th>호출 시점</th><th>하는 일</th></tr>
</thead>
<tbody>
<tr><td><code>init()</code></td><td>서블릿이 생성 또는 리로딩될 때 단 한 번</td><td>초기화</td></tr>
<tr><td><code>service()</code></td><td>호출될 때마다 반복</td><td>1. 입력 2. 처리 3. 출력</td></tr>
<tr><td><code>destroy()</code></td><td>서블릿이 제거(unload)될 때 단 한 번</td><td>뒷정리</td></tr>
</tbody>
</table></div>

<pre><code>요청 ─▶ 서블릿 인스턴스 존재? ─No─▶ 서블릿 클래스 로딩 &amp; 인스턴스 생성 ─▶ init() ─┐
              │Yes                                                     │
              └────────────────────────────────▶ service() ◀───────────┘ ─▶ 응답
                                                  … destroy() (unload 시)</code></pre>
<p>Servlet Context의 <code>children</code>(서블릿 이름 → 서블릿 인스턴스)에 저장해 두고 재사용해요. 📝 필기: <strong>싱글톤</strong>(인스턴스 1개), <strong>Flyweight</strong>(저장해 두고 재사용). 서블릿은 <strong>지연된 로딩이 기본</strong>(첫 요청 때 생성). 미리 만들려면 <code>@WebServlet(urlPatterns={"/hello", "/hello/*"}, loadOnStartup=1)</code>.</p>
<h2 id="m-6-3">JSP(Java Server Pages)</h2>
<p>📝 <strong>수업 필기</strong>: Servlet: JAVA 안에 HTML / JSP: HTML 안에 JAVA. JSP → Servlet 자동 변환, ① 등록 ② URL 연결도 자동.</p>

<pre><code>&lt;%@ page contentType="text/html;charset=utf-8"%&gt;
&lt;%@ page import="java.util.Random" %&gt;
&lt;%-- &lt;%! 클래스 영역 %&gt; --%&gt;
&lt;%!
    int getRandomInt(int range){
        return new Random().nextInt(range)+1;
    }
%&gt;
&lt;%-- &lt;% 메서드 영역 - service()의 내부 %&gt; --%&gt;
&lt;%
    int idx1 = getRandomInt(6);
    int idx2 = getRandomInt(6);
%&gt;
&lt;html&gt;
&lt;body&gt;
    &lt;img src='resources/img/dice&lt;%=idx1%&gt;.jpg'&gt;
    &lt;img src='resources/img/dice&lt;%=idx2%&gt;.jpg'&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<div class="tw"><table>
<thead>
<tr><th>태그</th><th>의미</th><th>변환 결과</th></tr>
</thead>
<tbody>
<tr><td><code>&lt;%! ~ %&gt;</code></td><td>클래스 영역(선언)</td><td>클래스의 멤버(메서드·iv)</td></tr>
<tr><td><code>&lt;% ~ %&gt;</code></td><td>메서드 영역</td><td><code>_jspService()</code> 안의 코드</td></tr>
<tr><td><code>&lt;%= 값 %&gt;</code></td><td>표현식</td><td><code>out.print(값)</code> (세미콜론 X)</td></tr>
<tr><td>HTML</td><td>—</td><td><code>out.write("...")</code></td></tr>
</tbody>
</table></div>

<h2 id="m-6-4">JSP의 호출 과정</h2>
<pre><code>twoDice.jsp 요청 ─▶ JspServlet ─▶ 서블릿 인스턴스 존재?
   No: twoDice.jsp ─(변환)─▶ twoDice_jsp.java ─(컴파일)─▶ twoDice_jsp.class ─▶ 인스턴스 생성 ─▶ _jspInit()
   Yes: ─────────────────────────────────────────────────────────────────▶ _jspService() ─▶ 응답</code></pre>
<p>💡 JSP를 고치면 첫 요청 때 변환·컴파일을 다시 해서 느리고, 그다음부터는 빨라요. 📝 필기: “3과정(변환·컴파일·생성)으로 됨, 내가 수동으로 안 해도 OK.”</p>
<h2 id="m-6-5">JSP의 기본 객체</h2>
<p>변환된 <code>_jspService()</code>에 지역 변수로 선언되어 있어서 선언 없이 바로 써요.</p>
<div class="tw"><table>
<thead>
<tr><th>기본 객체</th><th>타입</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td>request</td><td>javax.servlet.http.HttpServletRequest</td><td>요청 정보가 담긴 객체</td></tr>
<tr><td>response</td><td>javax.servlet.http.HttpServletResponse</td><td>요청에 응답할 때 쓰는 객체</td></tr>
<tr><td>session</td><td>javax.servlet.http.HttpSession</td><td>HTTP session을 구현한 객체. 세션 정보 저장</td></tr>
<tr><td>application</td><td>javax.servlet.ServletContext</td><td>Web Application 전체에서 공유하는 객체</td></tr>
<tr><td>config</td><td>javax.servlet.ServletConfig</td><td>JSP 페이지에 대한 설정 정보</td></tr>
<tr><td>page</td><td>java.lang.Object</td><td>JSP 페이지 객체 자신(this)</td></tr>
<tr><td>pageContext</td><td>javax.servlet.jsp.PageContext</td><td>JSP 페이지의 context 정보 제공</td></tr>
<tr><td>out</td><td>javax.servlet.jsp.JspWriter</td><td>응답에 포함될 내용을 출력</td></tr>
<tr><td>exception</td><td>java.lang.Throwable</td><td>예외 객체. 📝 에러 페이지에서만 가능</td></tr>
</tbody>
</table></div>

<h2 id="m-6-6">유효 범위(scope)와 속성(attribute) ⭐</h2>
<div class="tw"><table>
<thead>
<tr><th>기본 객체</th><th>유효 범위</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td>pageContext</td><td>1개 JSP 페이지</td><td>JSP 페이지의 시작부터 끝까지. 해당 JSP 내부에서만 접근 가능. 페이지당 1개</td></tr>
<tr><td>request</td><td>1+개 JSP 페이지</td><td>요청의 시작부터 응답까지. forward로 다른 JSP에 넘기면 공유. 요청마다 1개</td></tr>
<tr><td>session</td><td>n개 JSP 페이지</td><td>session의 시작부터 종료까지(로그인~로그아웃). 클라이언트마다 1개</td></tr>
<tr><td>application</td><td>context 전체</td><td>Web Application의 시작부터 종료까지. context 내부 어디서나 접근 가능. 모든 클라이언트가 공유. context마다 1개</td></tr>
</tbody>
</table></div>

<div class="tw"><table>
<thead>
<tr><th>속성 관련 메서드</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code>void setAttribute(String name, Object value)</code></td><td>지정된 값(value)을 지정된 속성 이름(name)으로 저장 📝 쓰기</td></tr>
<tr><td><code>Object getAttribute(String name)</code></td><td>지정된 이름(name)으로 저장된 속성의 값을 반환 📝 읽기</td></tr>
<tr><td><code>void removeAttribute(String name)</code></td><td>지정된 이름(name)의 속성을 삭제 📝 삭제</td></tr>
<tr><td><code>Enumeration getAttributeNames()</code></td><td>기본 객체에 저장된 모든 속성의 이름을 반환</td></tr>
</tbody>
</table></div>

<p>📝 <strong>수업 필기</strong>: 저장소 = Map(name, 값). Scope 넓은 순 ① application ② session ③ request ④ page. forward = “넘겨줌”: request 객체가 다음 JSP로 함께 넘어간다.</p>

<h2 id="m-6-7">URL 패턴</h2>
<p><code>@WebServlet</code>으로 서블릿을 URL에 매핑할 때 쓰는 패턴이고, 위에서부터 우선순위가 높아요.</p>
<div class="tw"><table>
<thead>
<tr><th>종류</th><th>URL pattern</th><th>매칭 URL (context /ch2)</th></tr>
</thead>
<tbody>
<tr><td>1. exact mapping</td><td><code>/login/hello.do</code></td><td>/ch2/login/hello.do</td></tr>
<tr><td>2. path mapping</td><td><code>/login/*</code></td><td>/ch2/login/, /ch2/login/hello, /ch2/login/hello.do, /ch2/login/test/</td></tr>
<tr><td>3. extension mapping</td><td><code>*.do</code></td><td>/ch2/hi.do, /ch2/login/hello.do</td></tr>
<tr><td>4. default mapping</td><td><code>/</code></td><td>위에 안 맞는 모든 URL (📝 404 Not Found 여기서 해 줌)</td></tr>
</tbody>
</table></div>

<div class="tw"><table>
<thead>
<tr><th>servletMappings: URL 패턴</th><th>서블릿 이름</th><th>children: 서블릿 이름 → 인스턴스</th></tr>
</thead>
<tbody>
<tr><td>/hello</td><td>com.fastcampus.ch2.HelloServlet</td><td>HelloServlet</td></tr>
<tr><td>*.jsp</td><td>jsp</td><td>JspServlet</td></tr>
<tr><td>/</td><td>default</td><td>DefaultServlet</td></tr>
</tbody>
</table></div>

<p>📝 <strong>수업 필기</strong>: 웹 서버: 요청이 오면 URL 확인 → 동적 리소스면 프로그램 실행·스트리밍, 정적 리소스면 html·css 같은 파일 전송.</p>

<h2 id="m-6-8">EL(Expression Language)</h2>
<p>📝 <strong>수업 필기</strong>: <code>&lt;%= 값 %&gt;</code> → EL <code>&#36;{값}</code>, <code>&lt;% %&gt;</code> → JSTL <code>&lt;c:if&gt;</code>, <code>&lt;c:forEach&gt;</code>.</p>

<pre><code>&lt;%
    Person person = new Person();
    request.setAttribute("person", person);
    request.setAttribute("name", "남궁성");
    request.setAttribute("list", new java.util.ArrayList());
%&gt;
person.getCar().getColor()=&#36;{person.getCar().getColor()}
person.car.color=&#36;{person.car.color}       ← getter를 속성 이름으로
name=&#36;{requestScope.name}  name=&#36;{name}    ← 속성: page→request→session→application 순서로 찾음
id=&#36;{pageContext.request.getParameter("id")}  id=&#36;{param.id}   ← 요청 파라미터</code></pre>
<div class="tw"><table>
<thead>
<tr><th>EL</th><th>결과</th><th>이유</th></tr>
</thead>
<tbody>
<tr><td><code>&#36;{"1"+1}</code></td><td>2</td><td>+는 숫자 덧셈만</td></tr>
<tr><td><code>&#36;{"1"+="1"}</code></td><td>11</td><td>+=는 문자열 연결</td></tr>
<tr><td><code>&#36;{"2">1}</code></td><td>true</td><td>숫자로 비교</td></tr>
<tr><td><code>&#36;{null}</code></td><td>(출력 없음)</td><td>null은 빈 문자열</td></tr>
<tr><td><code>&#36;{null+1}</code></td><td>1</td><td>null은 0으로</td></tr>
<tr><td><code>&#36;{null+null}</code></td><td>0</td><td></td></tr>
<tr><td><code>&#36;{""+null}</code></td><td>0</td><td>""도 0으로</td></tr>
<tr><td><code>&#36;{""-1}</code></td><td>-1</td><td></td></tr>
<tr><td><code>&#36;{empty null}</code></td><td>true</td><td></td></tr>
<tr><td><code>&#36;{empty list}</code></td><td>true</td><td>빈 컬렉션</td></tr>
<tr><td><code>&#36;{null==0}</code> / <code>&#36;{null eq 0}</code></td><td>false</td><td>한쪽이 null이면 false</td></tr>
<tr><td><code>&#36;{name=="남궁성"}</code> / <code>eq</code></td><td>true</td><td>문자열 내용 비교</td></tr>
<tr><td><code>&#36;{name!="남궁성"}</code> / <code>ne</code></td><td>false</td><td></td></tr>
<tr><td><code>&#36;{name.equals("남궁성")}</code></td><td>true</td><td>메서드 호출도 가능</td></tr>
</tbody>
</table></div>

<h2 id="m-6-9">JSTL(JSP Standard Tag Library)</h2>
<pre><code>&lt;%@ taglib prefix="c"   uri="http://java.sun.com/jsp/jstl/core" %&gt;
&lt;%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %&gt;

&lt;c:set var="to"  value="10"/&gt;
&lt;c:set var="arr" value="10,20,30,40,50,60,70"/&gt;
&lt;c:forEach var="i" begin="1" end="&#36;{to}"&gt;&#36;{i}&lt;/c:forEach&gt;          ← 1~10 (end 포함)
&lt;c:if test="&#36;{not empty arr}"&gt;
    &lt;c:forEach var="elem" items="&#36;{arr}" varStatus="status"&gt;
        &#36;{status.count}. arr[&#36;{status.index}]=&#36;{elem}&lt;BR&gt;         ← count 1부터, index 0부터
    &lt;/c:forEach&gt;
&lt;/c:if&gt;
&lt;c:if test="&#36;{param.msg != null}"&gt;
    msg=&#36;{param.msg}  msg=&lt;c:out value="&#36;{param.msg}"/&gt;           ← c:out은 HTML 특수문자 이스케이프
&lt;/c:if&gt;
&lt;c:choose&gt;
    &lt;c:when test="&#36;{age &gt;= 19}"&gt;성인입니다.&lt;/c:when&gt;
    &lt;c:when test="&#36;{0 &lt;= age &amp;&amp; age &lt; 19}"&gt;성인이 아닙니다.&lt;/c:when&gt;
    &lt;c:otherwise&gt;값이 유효하지 않습니다.&lt;/c:otherwise&gt;
&lt;/c:choose&gt;
&lt;c:set var="now" value="&lt;%=new java.util.Date() %&gt;"/&gt;
Server time is &lt;fmt:formatDate value="&#36;{now}" type="both" pattern="yyyy/MM/dd HH:mm:ss"/&gt;</code></pre>
<p>📝 <strong>수업 필기</strong>: 태그는 직접 추가(만들기)도 가능.</p>

<h2 id="m-6-10">Filter</h2>
<p>공통적인 요청 <strong>전처리</strong>와 응답 <strong>후처리</strong>에 사용(로깅, 인코딩 등). 서블릿마다 반복되던 전·후처리 코드를 필터로 빼면 서블릿은 처리만 해요.</p>
<pre><code>// 필터를 적용할 요청의 패턴 지정 - 모든 요청에 필터 적용
@WebFilter(urlPatterns="/*")
public class PerformanceFilter implements Filter {
    @Override
    public void init(FilterConfig filterConfig) throws ServletException { /* 초기화 작업 */ }

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        // 1. 전처리 작업
        long startTime = System.currentTimeMillis();
        // 2. 서블릿 또는 다음 필터를 호출
        chain.doFilter(request, response);
        // 3. 후처리 작업
        System.out.print("[" + ((HttpServletRequest)request).getRequestURI() + "]");
        System.out.println(" 소요시간=" + (System.currentTimeMillis() - startTime) + "ms");
    }

    @Override
    public void destroy() { /* 정리 작업 */ }
}</code></pre>
<pre><code>Filter1: 1.전처리 → 2.필터 호출 ─▶ Filter2: 1.전처리 → 2.서블릿 호출 ─▶ 서블릿: 2.처리
          3.후처리 ◀───────────────          3.후처리 ◀───────────────</code></pre>
<p>📝 <strong>수업 필기</strong>: “Chain of Responsibility” 디자인 패턴. 연결(링크드 리스트)처럼 필터들이 이어진다.</p>

<h1 id="m-ch-7">§7. @RequestParam과 @ModelAttribute <small>p.70~75</small></h1>
<h2 id="m-7-1">@RequestParam ⭐</h2>
<p>요청의 파라미터를 연결할 매개변수에 붙이는 애너테이션. 속성: <code>name</code>(파라미터 이름), <code>required</code>(필수 여부, 기본 true), <code>defaultValue</code>(값이 없을 때 쓸 값, 문자열).</p>
<div class="tw"><table>
<thead>
<tr><th>선언</th><th>파라미터 없음</th><th><code>?year</code>(빈 값)</th></tr>
</thead>
<tbody>
<tr><td><code>String year</code> (= <code>@RequestParam(name="year", required=false)</code>)</td><td>year=null</td><td>year=""</td></tr>
<tr><td><code>@RequestParam String year</code> (= required=true)</td><td>400 Bad Request</td><td>year=""</td></tr>
<tr><td><code>@RequestParam(required=false) int year</code></td><td><strong>500</strong> IllegalStateException (null을 int로 못 바꿈)</td><td>400 (NumberFormatException)</td></tr>
<tr><td><code>@RequestParam(required=true) int year</code></td><td>400 (Required int parameter 'year' is not present)</td><td>400 (NumberFormatException)</td></tr>
<tr><td><code>@RequestParam(required=false, defaultValue="1") int year</code></td><td>year=1</td><td>year=1</td></tr>
</tbody>
</table></div>

<p>💡 정리: 클라이언트가 필수 값을 안 보냈거나 잘못된 값을 보내면 <strong>4xx</strong>, 서버 코드가 처리할 수 없게 설계된 경우(기본형에 null)는 <strong>5xx</strong>. ⚠️ 필수가 아닌 기본형 매개변수에는 <code>defaultValue</code>를 주거나 <code>Integer</code>를 써요.</p>
<h2 id="m-7-2">@ModelAttribute</h2>
<p>적용 대상을 <strong>Model의 속성으로 자동 추가</strong>해 주는 애너테이션. <strong>반환 타입</strong> 또는 컨트롤러 메서드의 <strong>매개변수</strong>에 적용 가능해요.</p>
<pre><code>// 매개변수: 이름을 안 주면 타입 이름 첫 글자 소문자 "myDate"로 저장
@RequestMapping("/getYoilMVC5")
//  public String main(@ModelAttribute("myDate") MyDate date, Model m) {
public String main(@ModelAttribute MyDate date, Model m) {   // 위와 동일 (참조형이면 생략도 가능)
    char yoil = getYoil(date);
    m.addAttribute("yoil", yoil);
    return "yoil";
}

// 반환 타입: 요청 처리 전에 호출되어 반환값이 Model에 "yoil"로 저장
private @ModelAttribute("yoil") char getYoil(MyDate date) {
    return getYoil(date.getYear(), date.getMonth(), date.getDay());
}</code></pre>
<h2 id="m-7-3">WebDataBinder</h2>
<pre><code>http://localhost/ch2/getYoilMVC5?year=2021&amp;month=10&amp;day=1

 name     value            WebDataBinder              MyDate
"year"   "2021"  ─▶  1. 타입 변환  2. 데이터 검증  ─▶  2021 year
"month"  "10"    ─▶                               ─▶  10   month
"day"    "1"     ─▶                               ─▶  1    day
                      └ BindingResult (에러 저장)</code></pre>
<p><code>public String main(@ModelAttribute MyDate date, BindingResult result)</code>처럼 바인딩할 객체 <strong>바로 뒤</strong>에 BindingResult를 두면, 변환 에러가 나도 예외(400) 대신 result에 담기고 메서드가 실행돼요.</p>
<h1 id="m-ch-8">§8. redirect와 forward <small>p.76~88</small></h1>
<h2 id="m-8-1">처리 과정 비교 ⭐</h2>
<pre><code>[redirect]  요청 2번, 응답 2번
1.요청 /ch2/write.jsp ─▶ write.jsp
2.응답 ◀─ HTTP/1.1 302
          Location: /ch2/login.jsp
          Content-Length: 0
3.요청 /ch2/login.jsp (브라우저가 자동으로) ─▶ login.jsp   ← request 새로 생성
4.응답 ◀─

[forward]  요청 1번, 응답 1번
1.요청 /ch2/write.jsp ─▶ write.jsp ─2.forward(request 그대로)─▶ login.jsp
3.응답 ◀──────────────────────────────────────────────────────┘</code></pre>
<div class="tw"><table>
<thead>
<tr><th></th><th>redirect</th><th>forward</th></tr>
</thead>
<tbody>
<tr><td>요청·응답</td><td>2번·2번</td><td>1번·1번</td></tr>
<tr><td>누가 이동?</td><td>브라우저(302 + Location을 보고 재요청)</td><td>서버 내부에서 전달</td></tr>
<tr><td>주소창</td><td>바뀜</td><td>그대로</td></tr>
<tr><td>request 공유</td><td>✕ (새 request)</td><td>○ (같은 request)</td></tr>
<tr><td>다른 서버로</td><td>가능</td><td>같은 웹앱 안에서만</td></tr>
<tr><td>쓰임</td><td>저장(POST) 후 목록으로, 로그인 후 이동</td><td>처리 결과를 다른 뷰로 넘겨 보여 줄 때</td></tr>
</tbody>
</table></div>

<p>📝 <strong>수업 필기</strong>: redirect ① 요청 2번 ② 응답 2번(3번째 요청은 “자동 요청”), forward 요청 1번·응답 1번. 연결(이동) 방법: URL 직접 입력, &lt;a&gt;, &lt;form&gt;, redirect &amp; forward.</p>

<h2 id="m-8-2">Spring에서의 View 종류</h2>
<div class="tw"><table>
<thead>
<tr><th>컨트롤러 반환값</th><th>처리하는 View</th><th>결과</th></tr>
</thead>
<tbody>
<tr><td><code>"redirect:/register/add"</code></td><td>RedirectView</td><td>302, Location: /ch2/register/add?msg=... (Model 값이 쿼리 스트링으로)</td></tr>
<tr><td><code>"registerForm"</code></td><td>JstlView</td><td>/WEB-INF/views/registerForm.jsp로 응답</td></tr>
<tr><td><code>"forward:/register/add"</code></td><td>InternalResourceView</td><td>/register/add로 forward → DispatcherServlet → 컨트롤러 → registerForm → JstlView</td></tr>
</tbody>
</table></div>

<pre><code>@PostMapping("/register/save")
public String save(User user, Model m) throws Exception {
    if(!isValid(user)) {
        String msg = URLEncoder.encode("id를 잘못입력하셨습니다.", "utf-8");
        m.addAttribute("msg", msg);
        return "redirect:/register/add";   // 또는 "forward:/register/add"
    }
    return "registerInfo";
}

@GetMapping("/register/add")
public String register() {
    return "registerForm";   // /WEB-INF/views/registerForm.jsp
}</code></pre>
<h2 id="m-8-3">forward의 예시</h2>
<pre><code>@RequestMapping("/download")
public String download(HttpServletRequest request,
        @RequestParam(required=false, defaultValue="") String type) {
    List&lt;User&gt; userList = getUserList();
    request.setAttribute("data", userList); // request에 저장하면, forward된 곳에서 사용가능
    if(type.equals("pdf")) {
        return "forward:/pdfView";
    } else if(type.equals("csv")) {
        return "forward:/csvView";
    }
    return "forward:/txtView";
}</code></pre>
<h1 id="m-ch-9">§9. 쿠키(Cookie) <small>p.89~95</small></h1>
<h2 id="m-9-1">쿠키란? ⭐</h2>
<ul><li>이름과 값의 쌍으로 저장된 정보. 이름, 값은 아스키 문자만 가능</li><li>서버에서 생성해서 전송, 브라우저에 저장. 유효기간 이후 자동 삭제. 수동 삭제 가능</li><li>서버에 요청 시 domain, path가 일치하는 경우에만 자동 전송</li></ul>
<p>⚠️ 쿠키의 이름은 알파벳과 숫자만, 값은 공백과 세미콜론을 제외한 아스키 가능. 한글은 URL 인코딩/디코딩 필요.</p>
<pre><code>id=asdf                    ← name=value
Domain: fastcampus.co.kr
path: /ch2/login
Max-Age: 60*60*24          ← 유효기간(초)</code></pre>
<p>📝 <strong>수업 필기</strong>: 웹 서버는 리소스 제공만, 누군지 모른다(stateless). 로그인 안 해도 그래도 식별하려고 → 쿠키. 클라이언트 식별 가능. 쿠키에는 하나만 저장 가능. “아이디 기억하기” 체크박스.</p>

<h2 id="m-9-2">쿠키의 사용</h2>
<pre><code>[응답]  HTTP/1.1 200
        Set-Cookie: id=asdf                ← 📝 response: 서버가 쿠키를 보냄
[요청]  POST /ch2/login/login HTTP/1.1
        Cookie: id=asdf; JSESSIONID=2F460A…  ← 📝 request.getCookies(): 브라우저가 자동 전송</code></pre>
<h2 id="m-9-3">쿠키의 생성·삭제·변경·읽기</h2>
<pre><code>// 생성
Cookie cookie = new Cookie("id", "asdf"); // 쿠키 생성
cookie.setMaxAge(60*60*24);               // 유효기간 설정(초)
response.addCookie(cookie);               // 응답에 쿠키 추가

// 삭제
Cookie cookie = new Cookie("id", "");     // 변경할 쿠키와 같은 이름 쿠키 생성
cookie.setMaxAge(0);                      // 유효기간을 0으로 설정(삭제)
response.addCookie(cookie);

// 변경
Cookie cookie = new Cookie("id", "");
cookie.setValue(URLEncoder.encode("남궁성"));    // 값의 변경
cookie.setDomain("www.fastcampus.co.kr");      // 도메인의 변경
cookie.setPath("/ch2");                         // 경로의 변경
cookie.setMaxAge(60*60*24*7);                   // 유효기간의 변경
response.addCookie(cookie);

// 읽기 - 📝 쿠키는 여러 개라서 배열로 읽음
Cookie[] cookies = request.getCookies();
for(Cookie cookie : cookies) {
    String name  = cookie.getName();
    String value = cookie.getValue();
    System.out.printf("[cookie]name=%s, value=%s%n", name, value);
}</code></pre>
<p>⚠️ 쿠키가 하나도 없으면 <code>getCookies()</code>는 <code>null</code>이라 for문 전에 null 확인이 필요해요. 서버는 브라우저 쿠키를 직접 지울 수 없어서 같은 이름 + <code>setMaxAge(0)</code>으로 덮어써요.</p>
<h1 id="m-ch-10">§10. 세션(Session) <small>p.96~111</small></h1>
<h2 id="m-10-1">세션이란? ⭐</h2>
<ul><li>서로 관련된 요청들을 하나로 묶은 것 — 쿠키를 이용</li><li>browser마다 개별 저장소(session 객체)를 서버에서 제공</li></ul>
<p>“a collection of related HTTP transactions made by one browser to one server.” 📝 필기: HTTP Tx = 요청 &amp; 응답, (요청+응답) × n. 식별하려면 “쿠키”가 있어야 함! → 클라이언트 식별 가능.</p>
<h2 id="m-10-2">세션의 생성 과정</h2>
<pre><code>1. 첫 요청 ─▶ 서버: session #2F460A 생성
2. 응답 ◀─ Set-Cookie: JSESSIONID=2F460A779BD0DD7339FB68220B814B75; Path=/ch2; HttpOnly
3. 브라우저가 JSESSIONID 쿠키 저장
4. 다음 요청 ─▶ Cookie: id=asdf; JSESSIONID=2F460A…  → 서버는 이 ID로 #2F460A 세션을 찾음</code></pre>
<p>📝 <strong>수업 필기</strong>: 만약 쿠키를 거부하면? → 세션 기능을 못 쓰나? ⇒ URL 뒤에 붙여서!(fat URL 방식)</p>

<h2 id="m-10-3">세션 객체 얻기</h2>
<pre><code>HttpSession session = request.getSession();   // ① 내 session 찾기 (없으면 새로 생성)
session.setAttribute("id", "asdf");            // ② id 저장</code></pre>
<p>📝 <strong>수업 필기</strong>: 쿠키는 브라우저에, 세션은 서버에. 브라우저마다 다른 JSESSIONID(2F460A, ED1327)로 각자의 세션을 찾는다. 로그인 시 저장.</p>

<p>💡 <code>getSession(false)</code>는 세션이 없으면 만들지 않고 <code>null</code>을 돌려줘요. 로그인 여부만 확인할 때 써요.</p>
<h2 id="m-10-4">세션과 관련된 메서드</h2>
<div class="tw"><table>
<thead>
<tr><th>메서드</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code>String getId()</code></td><td>세션의 ID를 반환</td></tr>
<tr><td><code>long getLastAccessedTime()</code></td><td>세션 내에서 최근 요청을 받은 시간을 반환</td></tr>
<tr><td><code>boolean isNew()</code></td><td>새로 생성된 세션인지를 반환</td></tr>
<tr><td><code>void invalidate()</code></td><td>세션을 즉시 종료(📝 수동 제거). 세션에 저장된 속성도 제거</td></tr>
<tr><td><code>void setMaxInactiveInterval(int interval)</code></td><td>지정된 시간(초) 후에 세션을 종료(예약 종료)</td></tr>
<tr><td><code>int getMaxInactiveInterval()</code></td><td>예약된 세션 종료 시간을 반환</td></tr>
<tr><td><code>setAttribute / getAttribute / removeAttribute / getAttributeNames</code></td><td>속성 저장·읽기·삭제·이름 목록</td></tr>
</tbody>
</table></div>

<h2 id="m-10-5">세션의 종료</h2>
<pre><code>// 1. 수동 종료
HttpSession session = request.getSession();
session.invalidate();                     // 1. 세션을 즉시 종료
session.setMaxInactiveInterval(30*60);    // 2. 예약 종료(30분 후) - 초 단위

&lt;!-- 2. 자동 종료 - web.xml (분 단위) --&gt;
&lt;session-config&gt;
    &lt;session-timeout&gt;30&lt;/session-timeout&gt;
&lt;/session-config&gt;</code></pre>
<p>⚠️ <code>setMaxInactiveInterval</code>은 <strong>초</strong>, <code>&lt;session-timeout&gt;</code>은 <strong>분</strong>. 종료 후 같은 브라우저가 요청하면 새 세션과 새 JSESSIONID(예: ED1327)가 발급돼요.</p>
<h2 id="m-10-6">쿠키 vs 세션 ⭐</h2>
<div class="tw"><table>
<thead>
<tr><th>쿠키(Cookie)</th><th>세션(HttpSession)</th></tr>
</thead>
<tbody>
<tr><td>브라우저에 저장</td><td>서버에 저장</td></tr>
<tr><td>서버 부담 ✕</td><td>서버 부담 ○</td></tr>
<tr><td>보안에 불리</td><td>보안에 유리</td></tr>
<tr><td>서버 다중화에 유리</td><td>서버 다중화에 불리</td></tr>
</tbody>
</table></div>

<p>📝 <strong>수업 필기</strong>: LB(load balancing)가 요청을 서버 ①②③에 나눠 보내면, 세션은 처음 만든 서버에만 있어서 불리하다.</p>

<h2 id="m-10-7">실습: 로그인과 게시판</h2>
<pre><code>index.jsp ─Board 클릭─▶ BoardController ─로그인?─ No ─▶ loginForm.jsp ─▶ LoginController ─id,pwd 일치?─ No ─▶ loginForm
                                          └ Yes ─▶ boardList.jsp ◀─────────────────────────── Yes ─┘</code></pre>
<p>JSP는 기본이 <code>session="true"</code>라 index.jsp·loginForm.jsp를 열기만 해도 세션이 생겨요. 로그인 전 페이지를 <code>&lt;%@ page session="false" %&gt;</code>로 바꾸면 쓸데없는 세션이 안 생기고, id·pwd가 일치해 <strong>로그인할 때 세션이 시작</strong>돼요(교안 p.110~111). <code>session="false"</code>는 새 세션을 만들지 않을 뿐 이미 있는 세션을 지우지는 않아요.</p>
<h1 id="m-ch-11">§11. 데이터의 변환과 검증 <small>p.112~123</small></h1>
<h2 id="m-11-1">WebDataBinder ⭐</h2>
<p>요청 파라미터(문자열, 📝 str·str[])를 객체 필드에 바인딩하면서 <strong>1. 타입 변환</strong>과 <strong>2. 데이터 검증</strong>을 하고, 결과(에러)를 <strong>BindingResult</strong>에 담아요.</p>
<p>📝 <strong>수업 필기</strong>: spring의 핵심: Flyweight 패턴. DataBinder ① 변환(str → int) ② 검증(유효성 검사: ① ID 검사 ② PW 검사 ③ email 검사). 검증규칙. 날짜형식 방법①(@InitBinder) ②(@DateTimeFormat).</p>

<pre><code>public class User {
    private String id;
    private String pwd;
    private String name;
    private String email;
    @DateTimeFormat(pattern="yyyy/MM/dd")   // 날짜형식 방법②
    private Date birth;
    private String[] hobby;
    private String[] sns;
}

@InitBinder                                 // 날짜형식 방법①
public void toDate(WebDataBinder binder) {
    SimpleDateFormat df = new SimpleDateFormat("yyyy/MM/dd");
    // 스프링이 제공하는 CustomDateEditor를 이용해서 변환. String -&gt; Date
    binder.registerCustomEditor(Date.class, new CustomDateEditor(df, false));
}</code></pre>
<h2 id="m-11-2">PropertyEditor <small>📝 old style</small></h2>
<ul><li><strong>양방향</strong> 타입 변환(String → 타입, 타입 → String). 특정 타입이나 이름의 필드에 적용 가능</li><li>디폴트 PropertyEditor — 스프링이 기본적으로 제공</li><li>커스텀 PropertyEditor — 사용자가 직접 구현. <code>PropertyEditorSupport</code>를 상속하면 편리</li><li>모든 컨트롤러 내에서의 변환 — <code>WebBindingInitializer</code>를 구현 후 등록</li><li>특정 컨트롤러 내에서의 변환 — 컨트롤러에 <code>@InitBinder</code>가 붙은 메서드를 작성</li></ul>
<h2 id="m-11-3">Converter와 ConversionService</h2>
<pre><code>public interface Converter&lt;S, T&gt; {   // 📝 S → T
    T convert(S source);
}

public class StringToStringArrayConverter implements Converter&lt;String, String[]&gt; {
    @Override
    public String[] convert(String source) {
        return source.split("#"); // String -&gt; String[]
    }
}</code></pre>
<ul><li><strong>Converter</strong> — <strong>단방향</strong> 타입 변환(타입A → 타입B). PropertyEditor의 단점을 개선(stateful → <strong>stateless</strong>)</li><li><strong>ConversionService</strong> — 타입 변환 서비스를 제공. 여러 Converter를 등록 가능(📝 Converter들이 여기에 등록되어 있는 것)</li><li>WebDataBinder에 <code>DefaultFormattingConversionService</code>이 기본 등록</li><li>모든 컨트롤러 — <code>ConfigurableWebBindingInitializer</code>를 설정해서 사용 / 특정 컨트롤러 — <code>@InitBinder</code> 메서드</li></ul>
<h2 id="m-11-4">Formatter</h2>
<pre><code>public interface Formatter&lt;T&gt; extends Printer&lt;T&gt;, Parser&lt;T&gt; { }
public interface Printer&lt;T&gt; { String print(T object, Locale locale); }            // Object -&gt; String
public interface Parser&lt;T&gt;  { T parse(String text, Locale locale) throws ParseException; } // String -&gt; Object

@DateTimeFormat(pattern="yyyy/MM/dd")
Date birth;
@NumberFormat(pattern="###,###")
BigDecimal salary;</code></pre>
<p><strong>양방향</strong> 타입 변환(String ↔ 타입). 바인딩할 필드에 <code>@NumberFormat</code>, <code>@DateTimeFormat</code>으로 적용해요. 📝 필기: old: PropertyEditor / new: Converter, Formatter로 편리하게 만들었다(“애너테이션”). 형식화: 날짜, 숫자.</p>
<div class="tw"><table>
<thead>
<tr><th></th><th>PropertyEditor</th><th>Converter</th><th>Formatter</th></tr>
</thead>
<tbody>
<tr><td>방향</td><td>양방향 String ↔ 타입</td><td>단방향 A → B</td><td>양방향 String ↔ 타입</td></tr>
<tr><td>상태</td><td>stateful</td><td>stateless</td><td>stateless</td></tr>
<tr><td>적용</td><td>@InitBinder registerCustomEditor</td><td>ConversionService에 등록</td><td>@DateTimeFormat, @NumberFormat</td></tr>
<tr><td>비고</td><td>old</td><td>new</td><td>new</td></tr>
</tbody>
</table></div>

<h2 id="m-11-5">Validator ⭐</h2>
<p>객체를 검증하기 위한 인터페이스. 객체 검증기(validator) 구현에 사용해요. 📝 필기: 변환 = Converter — convert() — @DateTimeFormat / 검증 = Validator — validate() — @Valid.</p>
<pre><code>public interface Validator {
    // 이 검증기로 검증 가능한 객체인지 알려주는 메서드
    boolean supports(Class&lt;?&gt; clazz);
    // 객체를 검증하는 메서드 - target: 검증할 객체, errors: 검증시 발생한 에러저장소
    void validate(@Nullable Object target, Errors errors);
}

public class UserValidator implements Validator {
    @Override
    public boolean supports(Class&lt;?&gt; clazz) {
        return User.class.isAssignableFrom(clazz); // clazz가 User 또는 그 자손인지 확인
    }
    @Override
    public void validate(Object target, Errors errors) {
        User user = (User)target;
        String id = user.getId();
//      if(id==null || "".equals(id.trim())) {
//          errors.rejectValue("id", "required");
//      }
        ValidationUtils.rejectIfEmptyOrWhitespace(errors, "id",  "required");
        ValidationUtils.rejectIfEmptyOrWhitespace(errors, "pwd", "required");
        if(id==null || id.length() &lt; 5 || id.length() &gt; 12) {
            errors.rejectValue("id", "invalidLength");
        }
    }
}

public interface Errors {
    void reject(String errorCode);                       // 객체 전체 에러
    void rejectValue(String field, String errorCode);    // 필드 에러
}</code></pre>
<h2 id="m-11-6">Validator를 이용한 검증 — 수동 vs 자동</h2>
<pre><code>// 수동: 직접 만들어 호출
@PostMapping("/register/add")
public String save(Model model, User user, BindingResult result) {
    UserValidator userValidator = new UserValidator();
    userValidator.validate(user, result); // validator로 검증
    if(result.hasErrors()) {              // 에러가 있으면,
        return "registerForm";
    }
    ...
}

// 자동: WebDataBinder에 등록 + @Valid
@InitBinder
public void toDate(WebDataBinder binder) {
    ...
    binder.setValidator(new UserValidator()); // validator를 WebDataBinder에 등록
    List&lt;Validator&gt; validators = binder.getValidators();
    System.out.println("validators=" + validators);
}

@PostMapping("/register/add") // 신규 회원 등록
public String save(Model m, @Valid User user, BindingResult result) {
    if(result.hasErrors()) { // 에러가 있으면,
        return "registerForm";
    }
    ...
}</code></pre>
<p>📝 <strong>수업 필기</strong>: 애너테이션 쓰면 자동으로 해 줌. @Valid 이게 있으니까 <code>new UserValidator()</code> 필요 없음.</p>

<h2 id="m-11-7">글로벌 Validator</h2>
<p>하나의 Validator로 여러 객체를 검증할 때 글로벌 Validator로 등록해요.</p>
<pre><code>&lt;!-- 글로벌 Validator로 등록하는 방법 (servlet-context.xml) --&gt;
&lt;annotation-driven validator="globalValidator"/&gt;
&lt;beans:bean id="globalValidator" class="com.fastcampus.ch2.GlobalValidator"/&gt;

// 글로벌 Validator와 로컬 Validator를 동시에 적용하는 방법
@InitBinder
public void toDate(WebDataBinder binder) {
//  binder.setValidator(new UserValidator());  // 글로벌을 덮어씀
    binder.addValidators(new UserValidator()); // 추가 → 둘 다 적용
}</code></pre>
<h2 id="m-11-8">MessageSource와 검증 메시지의 출력</h2>
<p>MessageSource는 다양한 리소스에서 메시지를 읽기 위한 인터페이스예요. 프로퍼티 파일을 메시지 소스로 하는 <code>ResourceBundleMessageSource</code>를 등록해요.</p>
<pre><code>&lt;beans:bean id="messageSource" class="org.springframework.context.support.ResourceBundleMessageSource"&gt;
    &lt;beans:property name="basenames"&gt;
        &lt;beans:list&gt;
            &lt;beans:value&gt;error_message&lt;/beans:value&gt; &lt;!-- /src/main/resources/error_message.properties --&gt;
        &lt;/beans:list&gt;
    &lt;/beans:property&gt;
    &lt;beans:property name="defaultEncoding" value="UTF-8"/&gt;
&lt;/beans:bean&gt;

# error_message.properties
required=필수 항목입니다.
required.user.pwd=사용자 비밀번호는 필수 항목입니다.
invalidLength.id=아이디의 길이는 {1}~{2}사이어야 합니다.</code></pre>
<p>💡 <code>rejectValue("pwd", "required")</code>는 <code>required.user.pwd</code> → <code>required.pwd</code> → … → <code>required</code> 순서로 더 구체적인 코드부터 찾아요.</p>
<pre><code>&lt;%@ taglib uri="http://www.springframework.org/tags/form" prefix="form" %&gt;

&lt;form:form modelAttribute="user"&gt;       →  &lt;form id="user" action="/ch2/register/add" method="post"&gt;
&lt;form:errors path="id" cssClass="msg"/&gt; →  &lt;span id="id.errors" class="msg"&gt;필수 입력 항목입니다.&lt;/span&gt;
&lt;form:errors path="*"/&gt;                 ← 모든 필드의 에러</code></pre>
`;
