// Java Web 실습 문제 (219문제) · Spring MVC 교안 2장 (원격 프로그램 실행 ~ 데이터의 변환과 검증)
// n: 번호(기록 저장에 쓰여요. 바꾸지 마세요), ch: 단원(1 원격 프로그램 실행 · 2 HttpServletRequest · 3 클라이언트와 서버 · 4 HTTP 이론 · 5 MVC 패턴 · 6 서블릿과 JSP · 7 @RequestParam·@ModelAttribute · 8 redirect·forward · 9 쿠키 · 10 세션 · 11 변환과 검증 · 12 종합), lv: 1 기초 · 2 응용 · 3 심화
// t: 'mc' 객관식(ans = 정답 보기 번호, 0부터) · 'self' 서술·코드(answer = 모범 답안, kw = 핵심 키워드)
var WMV = window.WMV = window.WMV || {};
WMV.chapters = [
 {
  "no": 1,
  "title": "§1 원격 프로그램의 실행",
  "short": "원격 프로그램 실행",
  "part": "§1"
 },
 {
  "no": 2,
  "title": "§2 HTTP 요청과 응답 - 실습: HttpServletRequest",
  "short": "HttpServletRequest",
  "part": "§2"
 },
 {
  "no": 3,
  "title": "§3 클라이언트와 서버: 포트·WAS·Tomcat",
  "short": "클라이언트와 서버",
  "part": "§3"
 },
 {
  "no": 4,
  "title": "§4 HTTP 요청과 응답 - 이론: 메시지·GET/POST·MIME·Base64",
  "short": "HTTP 이론",
  "part": "§4"
 },
 {
  "no": 5,
  "title": "§5 관심사의 분리와 MVC 패턴",
  "short": "MVC 패턴",
  "part": "§5"
 },
 {
  "no": 6,
  "title": "§6 서블릿과 JSP: 생명주기·scope·EL·JSTL·Filter",
  "short": "서블릿과 JSP",
  "part": "§6"
 },
 {
  "no": 7,
  "title": "§7 @RequestParam과 @ModelAttribute",
  "short": "@RequestParam",
  "part": "§7"
 },
 {
  "no": 8,
  "title": "§8 redirect와 forward",
  "short": "redirect·forward",
  "part": "§8"
 },
 {
  "no": 9,
  "title": "§9 쿠키(Cookie)",
  "short": "쿠키",
  "part": "§9"
 },
 {
  "no": 10,
  "title": "§10 세션(Session)",
  "short": "세션",
  "part": "§10"
 },
 {
  "no": 11,
  "title": "§11 데이터의 변환과 검증",
  "short": "변환과 검증",
  "part": "§11"
 },
 {
  "no": 12,
  "title": "종합: 요청 흐름 따라가기",
  "short": "종합",
  "part": "종합"
 }
];
WMV.problems = [
 {
  "n": 1,
  "ch": 1,
  "lv": 1,
  "t": "mc",
  "q": "로컬 프로그램 <code>Main</code>은 <code>java Main</code>처럼 직접 실행할 수 있어요. 그런데 서버에 있는 <code>Hello</code> 프로그램을 내 브라우저에서 실행하려면 무엇이 필요하다고 교안은 말하나요?",
  "choices": [
   "Hello 클래스를 내 컴퓨터로 내려받아 실행한다",
   "Hello 클래스에 main 메서드를 static으로 하나 더 만든다",
   "프로그램을 등록하고, URL과 프로그램(메서드)을 연결한다",
   "서버의 IP 주소만 알면 별도 작업 없이 실행된다"
  ],
  "ans": 2,
  "exp": "원격 프로그램을 실행하려면 <b>① 프로그램 등록</b>(<code>@Controller</code>)과 <b>② URL과 프로그램을 연결</b>(<code>@RequestMapping</code>)하는 두 가지가 필요해요. 📝 필기: 등록 = 허락받기."
 },
 {
  "n": 2,
  "ch": 1,
  "lv": 1,
  "t": "mc",
  "q": "다음 코드에서 <b>프로그램을 등록</b>하는 역할을 하는 것은?",
  "code": "@Controller\npublic class Hello {\n    @RequestMapping(\"/hello\")\n    public void main() {\n        System.out.println(\"Hello\");\n    }\n}",
  "choices": [
   "<code>package com.fastcampus.ch2;</code>",
   "<code>@RequestMapping(\"/hello\")</code>",
   "<code>System.out.println(\"Hello\");</code>",
   "<code>@Controller</code>"
  ],
  "ans": 3,
  "exp": "<code>@Controller</code>는 이 클래스가 원격으로 호출할 수 있는 프로그램(컨트롤러)이라고 등록하는 애너테이션이에요. URL 연결은 <code>@RequestMapping</code>이 맡아요."
 },
 {
  "n": 3,
  "ch": 1,
  "lv": 1,
  "t": "mc",
  "q": "위 Hello 프로그램을 브라우저에서 실행하는 주소로 알맞은 것은? (서버 IP는 111.222.33.44, 포트 8080, 웹 애플리케이션 이름은 ch2)",
  "choices": [
   "<code>http://111.222.33.44/hello</code>",
   "<code>http://111.222.33.44:8080/ch2/hello</code>",
   "<code>http://111.222.33.44:8080/Hello.java</code>",
   "<code>http://111.222.33.44:8080/ch2/Hello/main</code>"
  ],
  "ans": 1,
  "exp": "주소는 <code>http://IP:포트/웹앱이름(context)/매핑한URL</code> 모양이에요. <code>@RequestMapping(\"/hello\")</code>로 연결했으니 <code>/ch2/hello</code>예요. 클래스 이름이나 메서드 이름이 주소가 되는 게 아니에요."
 },
 {
  "n": 4,
  "ch": 1,
  "lv": 1,
  "t": "mc",
  "q": "URL의 뜻으로 알맞은 것은?",
  "choices": [
   "Uniform Resource Locator — 리소스의 위치",
   "Universal Request Language — 요청 언어",
   "Unique Remote Link — 원격 링크",
   "User Request Location — 사용자 요청 위치"
  ],
  "ans": 0,
  "exp": "📝 필기: URL = <b>U</b>niform <b>R</b>esource <b>L</b>ocator, 즉 <b>리소스(자원)의 위치</b>예요. 리소스는 기본적으로 ‘파일’이라고 생각하면 돼요."
 },
 {
  "n": 5,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "교안 필기에서 리소스를 정적 리소스와 동적 리소스로 나눴어요. <b>동적 리소스</b>의 예로 알맞은 것은?",
  "choices": [
   "실행할 때마다 결과가 달라지는 프로그램(Application), 스트리밍",
   "이미지 파일",
   "CSS 파일",
   "HTML 파일"
  ],
  "ans": 0,
  "exp": "📝 필기: ① <b>정적 리소스</b>는 안 바뀌는 것(이미지, css, js, html 등), ② <b>동적 리소스</b>는 바뀌는 것(Application, 스트리밍(방송) 등)이에요."
 },
 {
  "n": 6,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "교안 필기에 “public 아니어도 됨”이라고 적힌 부분이 있어요. 어떤 뜻일까요?",
  "choices": [
   "클래스 Hello를 public으로 선언하지 않아도 된다는 뜻",
   "main 메서드는 반드시 static이어야 한다는 뜻",
   "@Controller 없이도 URL로 호출된다는 뜻",
   "<code>@RequestMapping</code>이 붙은 메서드는 public이 아니어도 Spring이 호출할 수 있다는 뜻"
  ],
  "ans": 3,
  "exp": "원격 호출되는 메서드(<code>main()</code>)는 외부(Spring)가 Reflection으로 호출하기 때문에 접근 제어자가 public이 아니어도 동작해요. 📝 필기: “public 아니어도 됨”, “원격 호출 가능한 프로그램이야!”"
 },
 {
  "n": 7,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "교안의 원격 프로그램 <code>Hello.main()</code>은 <code>static</code>이 아닌 인스턴스 메서드예요. 그런데도 호출될 수 있는 이유는?",
  "choices": [
   "Java가 인스턴스 메서드도 자동으로 static으로 바꿔 줘서",
   "브라우저가 Hello 객체를 만들어서 서버로 보내 줘서",
   "서버(Tomcat/Spring)가 Hello 객체를 대신 만들어 놓고 그 객체의 메서드를 호출해서",
   "URL에 객체 이름이 들어 있어서"
  ],
  "ans": 2,
  "exp": "📝 필기(p.16): static은 객체 없이 쓰지만, <code>public String main()</code> 같은 인스턴스 메서드는 객체가 필요해요. WAS가 <b>객체 생성을 대신 해 주기</b> 때문에 우리는 메서드만 작성하면 돼요."
 },
 {
  "n": 8,
  "ch": 1,
  "lv": 3,
  "t": "mc",
  "q": "다음 중 원격 프로그램 실행 과정을 바르게 나열한 것은?",
  "choices": [
   "서버가 메서드 실행 → 브라우저가 URL 요청 → 결과를 응답",
   "브라우저가 URL 요청 → 서버가 URL과 연결된 메서드 실행 → 결과를 응답",
   "브라우저가 클래스 파일 다운로드 → 브라우저에서 메서드 실행",
   "브라우저가 URL 요청 → 서버가 main(String[] args)를 새 JVM으로 실행"
  ],
  "ans": 1,
  "exp": "브라우저(클라이언트)가 URL로 <b>요청</b>하면, 서버는 그 URL에 연결된 프로그램(메서드)을 찾아 <b>실행</b>하고 결과를 <b>응답</b>으로 보내요."
 },
 {
  "n": 9,
  "ch": 1,
  "lv": 2,
  "t": "self",
  "q": "<code>/ch2/hello</code>로 요청했을 때 서버 콘솔에 Hello가 찍히는 원격 프로그램 클래스 <code>Hello</code>를 작성하세요. 프로그램 등록과 URL 연결을 각각 주석으로 표시해 주세요.",
  "answer": "@Controller            // 1. 프로그램 등록\npublic class Hello {\n    @RequestMapping(\"/hello\")   // 2. URL과 main()을 연결\n    public void main() {\n        System.out.println(\"Hello\");\n    }\n}",
  "kw": [
   "@Controller",
   "@RequestMapping(\"/hello\")",
   "프로그램 등록",
   "URL 연결"
  ],
  "exp": "웹앱 이름(/ch2)은 Context Path라서 <code>@RequestMapping</code>에는 <code>/hello</code>만 써요."
 },
 {
  "n": 10,
  "ch": 1,
  "lv": 1,
  "t": "self",
  "q": "원격 프로그램을 실행하기 위해 필요한 두 가지를 쓰고, 각각에 쓰는 애너테이션을 적으세요.",
  "answer": "1. 프로그램 등록 — @Controller\n2. URL과 프로그램(메서드)을 연결 — @RequestMapping",
  "kw": [
   "프로그램 등록",
   "@Controller",
   "URL 연결",
   "@RequestMapping"
  ]
 },
 {
  "n": 11,
  "ch": 2,
  "lv": 1,
  "t": "mc",
  "q": "브라우저의 요청 정보를 담아 컨트롤러 메서드에 전달되는 객체의 타입은?",
  "choices": [
   "<code>HttpServletRequest</code>",
   "<code>HttpServletResponse</code>",
   "<code>ServletContext</code>",
   "<code>HttpSession</code>"
  ],
  "ans": 0,
  "exp": "Tomcat이 요청 정보를 <code>HttpServletRequest</code> 객체에 담아 매개변수로 넘겨줘요. 메서드 매개변수에 <code>HttpServletRequest request</code>를 적어 두기만 하면 돼요."
 },
 {
  "n": 12,
  "ch": 2,
  "lv": 1,
  "t": "mc",
  "q": "<code>http://52.78.79.190:8080/ch2/requestInfo?year=2021&month=10&day=1</code> 요청에서 <code>request.getQueryString()</code>의 결과는?",
  "choices": [
   "<code>?year=2021&month=10&day=1</code>",
   "<code>year=2021&month=10&day=1</code>",
   "<code>/ch2/requestInfo</code>",
   "<code>2021</code>"
  ],
  "ans": 1,
  "exp": "쿼리 스트링은 <code>?</code> 뒤의 <code>이름=값</code> 쌍이에요. <code>getQueryString()</code>은 <code>?</code>를 빼고 돌려줘요. 📝 필기: 쿼리스트링 = 전달할 data, 정보 제공."
 },
 {
  "n": 13,
  "ch": 2,
  "lv": 1,
  "t": "mc",
  "q": "<code>http://52.78.79.190:8080/ch2/requestInfo?year=2021&month=10&day=1</code> 요청에서 <code>request.getContextPath()</code>의 결과는?",
  "choices": [
   "<code>/requestInfo</code>",
   "<code>/ch2/requestInfo</code>",
   "<code>/ch2</code>",
   "<code>http://52.78.79.190:8080/ch2</code>"
  ],
  "ans": 2,
  "exp": "Context Path는 웹 애플리케이션의 경로(웹앱 이름) <code>/ch2</code>예요. <code>/requestInfo</code>는 <code>getServletPath()</code>예요."
 },
 {
  "n": 14,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "<code>http://52.78.79.190:8080/ch2/requestInfo?year=2021&month=10&day=1</code> 요청에서 <code>request.getRequestURI()</code>의 결과는?",
  "choices": [
   "<code>http://52.78.79.190:8080/ch2/requestInfo</code>",
   "<code>/ch2/requestInfo?year=2021&month=10&day=1</code>",
   "<code>/requestInfo</code>",
   "<code>/ch2/requestInfo</code>"
  ],
  "ans": 3,
  "exp": "<code>getRequestURI()</code>는 Context Path부터 쿼리 스트링 앞까지 <code>/ch2/requestInfo</code>예요. 스킴·서버·포트까지 붙은 전체 주소는 <code>getRequestURL()</code>이에요."
 },
 {
  "n": 15,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "<code>http://52.78.79.190:8080/ch2/requestInfo?year=2021&month=10&day=1</code> 요청에서 메서드와 결과를 잘못 짝지은 것은?",
  "choices": [
   "<code>getScheme()</code> → <code>http</code>",
   "<code>getServerName()</code> → <code>52.78.79.190</code>",
   "<code>getServerPort()</code> → <code>8080</code>",
   "<code>getServletPath()</code> → <code>/ch2/requestInfo</code>"
  ],
  "ans": 3,
  "exp": "<code>getServletPath()</code>는 Context Path(<code>/ch2</code>) 뒤의 <code>/requestInfo</code>예요. <code>/ch2/requestInfo</code>는 <code>getRequestURI()</code>예요. 📝 필기: 서버 = IP주소, 경로 = getContextPath."
 },
 {
  "n": 16,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "<code>getRequestURL()</code>의 반환 타입은?",
  "choices": [
   "<code>String</code>",
   "<code>java.net.URL</code>",
   "<code>StringBuffer</code>",
   "<code>URI</code>"
  ],
  "ans": 2,
  "exp": "<code>getRequestURI()</code>는 <code>String</code>이지만 <code>getRequestURL()</code>은 <code>StringBuffer</code>를 돌려줘요. 문자열로 쓰려면 <code>toString()</code>을 해요."
 },
 {
  "n": 17,
  "ch": 2,
  "lv": 1,
  "t": "mc",
  "q": "쿼리 스트링 <code>?year=2021&month=10&day=1</code>에서 <code>&</code>의 역할은?",
  "choices": [
   "<code>이름=값</code> 쌍과 쌍을 나눈다(구분자)",
   "이름과 값을 나눈다",
   "값을 URL 인코딩한다",
   "주석을 시작한다"
  ],
  "ans": 0,
  "exp": "<code>=</code>는 이름(name, K)과 값(value, V)을 나누고, <code>&</code>는 쌍과 쌍을 나누는 <b>구분자</b>예요. 📝 필기: K=V & K=V → (year, 2021), (month, 10), (day, 1) 표처럼 정리돼요."
 },
 {
  "n": 18,
  "ch": 2,
  "lv": 1,
  "t": "mc",
  "q": "<code>?year=2021&month=10&day=1</code> 요청에서 <code>request.getParameter(\"month\")</code>의 결과와 타입은?",
  "choices": [
   "<code>10</code>, int",
   "<code>\"10\"</code>, String",
   "<code>\"month=10\"</code>, String",
   "<code>[\"10\"]</code>, String[]"
  ],
  "ans": 1,
  "exp": "<code>getParameter()</code>는 항상 <b>String</b>을 돌려줘요. 숫자로 쓰려면 <code>Integer.parseInt()</code>로 바꿔야 해요."
 },
 {
  "n": 19,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "<code>?year=2021&year=2022&year=2023</code>처럼 같은 이름이 여러 번 올 때, 값을 모두 얻는 코드는?",
  "choices": [
   "<code>String year = request.getParameter(\"year\");</code>",
   "<code>Enumeration e = request.getParameterNames();</code>",
   "<code>String[] yearArr = request.getParameterValues(\"year\");</code>",
   "<code>String q = request.getQueryString();</code>"
  ],
  "ans": 2,
  "exp": "같은 이름의 값이 여러 개면 <code>getParameterValues()</code>로 <code>String[]</code>을 받아요. 📝 필기: ① 변수(getParameter) ② 메서드(getParameterValues)로 꺼내요."
 },
 {
  "n": 20,
  "ch": 2,
  "lv": 3,
  "t": "mc",
  "q": "<code>?year=2021&year=2022&year=2023</code> 요청에서 <code>request.getParameter(\"year\")</code>를 호출하면?",
  "choices": [
   "<code>\"2023\"</code> (마지막 값)",
   "<code>\"2021,2022,2023\"</code>",
   "예외가 발생한다",
   "<code>\"2021\"</code> (첫 번째 값)"
  ],
  "ans": 3,
  "exp": "값이 여러 개여도 <code>getParameter()</code>는 <b>첫 번째 값</b>만 돌려줘요. 모두 필요하면 <code>getParameterValues()</code>를 써요."
 },
 {
  "n": 21,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "요청 파라미터의 <b>이름만</b> 모두 얻으려 할 때 쓰는 메서드와 반환 타입은?",
  "choices": [
   "<code>getParameterMap()</code> — <code>Map</code>",
   "<code>getParameterNames()</code> — <code>Enumeration</code>",
   "<code>getParameterValues()</code> — <code>String[]</code>",
   "<code>getAttributeNames()</code> — <code>Enumeration</code>"
  ],
  "ans": 1,
  "exp": "이름 목록은 <code>getParameterNames()</code>(Enumeration), 이름과 값을 함께 담은 것은 <code>getParameterMap()</code>(Map)이에요."
 },
 {
  "n": 22,
  "ch": 2,
  "lv": 3,
  "t": "mc",
  "q": "<code>request.getParameterMap()</code>이 돌려주는 Map의 값(value) 타입은?",
  "choices": [
   "<code>String[]</code>",
   "<code>String</code>",
   "<code>Object</code>",
   "<code>List&lt;String&gt;</code>"
  ],
  "ans": 0,
  "exp": "한 이름에 값이 여러 개일 수 있어서 <code>Map&lt;String, String[]&gt;</code>이에요. 값이 하나여도 길이 1인 배열로 들어가요."
 },
 {
  "n": 23,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "교안 필기의 흐름 “Web → Servlet → JSP → Spring”에 대한 설명으로 알맞은 것은?",
  "choices": [
   "뒤로 갈수록 기술이 완전히 바뀌어 앞의 것을 몰라도 된다",
   "Spring은 서블릿을 쓰지 않는다",
   "서블릿을 개선한 것이 JSP, JSP·서블릿을 개선한 것이 Spring이라 앞의 기술을 바탕으로 이해해야 한다",
   "JSP는 서블릿보다 먼저 나왔다"
  ],
  "ans": 2,
  "exp": "📝 필기(p.9): Web → Servlet → JSP → Spring 순서로 ‘개선’되어 왔어요. Spring MVC도 내부에서는 서블릿(DispatcherServlet)으로 동작해서, 서블릿을 알면 Spring이 하는 일이 보여요."
 },
 {
  "n": 24,
  "ch": 2,
  "lv": 2,
  "t": "self",
  "q": "<code>/ch2/requestInfo?year=2021&month=10&day=1</code> 요청을 받아 year, month, day 값을 꺼내 콘솔에 <code>2021년 10월 1일</code>처럼 출력하는 컨트롤러 메서드를 작성하세요.",
  "answer": "@Controller\npublic class RequestInfo {\n    @RequestMapping(\"/requestInfo\")\n    public void main(HttpServletRequest request) {\n        String year  = request.getParameter(\"year\");\n        String month = request.getParameter(\"month\");\n        String day   = request.getParameter(\"day\");\n        System.out.println(year + \"년 \" + month + \"월 \" + day + \"일\");\n    }\n}",
  "kw": [
   "HttpServletRequest",
   "getParameter",
   "@RequestMapping(\"/requestInfo\")"
  ]
 },
 {
  "n": 25,
  "ch": 2,
  "lv": 3,
  "t": "self",
  "q": "요청의 모든 파라미터를 <code>이름=값</code> 형태로 한 줄씩 출력하는 코드를 <code>getParameterNames()</code>를 써서 작성하세요. (같은 이름이 여러 번 오는 경우는 생각하지 않아도 돼요.)",
  "answer": "Enumeration<String> enumeration = request.getParameterNames();\nwhile (enumeration.hasMoreElements()) {\n    String name = enumeration.nextElement();\n    System.out.println(name + \"=\" + request.getParameter(name));\n}",
  "kw": [
   "getParameterNames",
   "Enumeration",
   "hasMoreElements",
   "nextElement",
   "getParameter"
  ]
 },
 {
  "n": 26,
  "ch": 3,
  "lv": 1,
  "t": "mc",
  "q": "클라이언트와 서버의 정의로 알맞은 것은?",
  "choices": [
   "클라이언트 = 서비스를 제공하는 애플리케이션, 서버 = 서비스를 요청하는 애플리케이션",
   "클라이언트 = 서비스를 요청하는 애플리케이션, 서버 = 서비스를 제공하는 애플리케이션",
   "클라이언트 = 노트북, 서버 = 데스크톱",
   "클라이언트 = 브라우저만, 서버 = Tomcat만"
  ],
  "ans": 1,
  "exp": "클라이언트와 서버는 컴퓨터 종류가 아니라 <b>역할</b>로 나눠요. 요청하는 쪽이 클라이언트, 서비스를 제공하는 쪽이 서버예요."
 },
 {
  "n": 27,
  "ch": 3,
  "lv": 1,
  "t": "mc",
  "q": "하나의 IP(111.22.33.44) 컴퓨터에 Email·File·Web 서버가 함께 있을 때, 어느 서버로 보낼지를 구분하는 것은?",
  "choices": [
   "포트 번호(port#)",
   "MAC 주소",
   "도메인 이름",
   "URL의 쿼리 스트링"
  ],
  "ans": 0,
  "exp": "같은 컴퓨터(IP) 안에서 서버 프로그램을 구분하는 번호가 <b>포트</b>예요. <code>111.22.33.44:80</code>처럼 IP 뒤에 <code>:포트</code>를 붙여요."
 },
 {
  "n": 28,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "교안 그림의 서버와 포트 번호 짝으로 알맞은 것은?",
  "choices": [
   "Email 80 · File 25 · Web 22",
   "Email 22 · File 80 · Web 25",
   "Email 8080 · File 21 · Web 443",
   "Email 25 · File 22 · Web 80"
  ],
  "ans": 3,
  "exp": "교안은 Email server 25, File server 22, Web server 80을 예로 들어요. 웹 서버의 기본 포트가 80이라 <code>http://도메인</code>에서는 포트를 생략할 수 있어요."
 },
 {
  "n": 29,
  "ch": 3,
  "lv": 1,
  "t": "mc",
  "q": "웹 애플리케이션 서버(WAS)의 정의로 알맞은 것은?",
  "choices": [
   "웹 페이지 디자인을 하는 서버",
   "이메일을 보내는 서버",
   "데이터베이스만 저장하는 서버",
   "웹 애플리케이션을 서비스하는 서버"
  ],
  "ans": 3,
  "exp": "WAS(Web Application Server)는 <b>웹 애플리케이션을 서비스하는 서버</b>예요. 원격 프로그램 호출을 받아 실행하고 결과를 전송해요. 대표적인 예가 Tomcat이에요."
 },
 {
  "n": 30,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "교안 필기(p.16)에 따르면 WAS가 개발자 대신 해 주는 일로 알맞은 것은?",
  "choices": [
   "HTML 디자인",
   "Web App을 관리·서비스하고, 컨트롤러 객체를 대신 생성해 줌",
   "데이터베이스 테이블 설계",
   "브라우저 화면 그리기"
  ],
  "ans": 1,
  "exp": "📝 필기: “WAS: WebApp을 관리, 서비스”, “객체 생성 대신 해줌”. 그래서 <code>new HelloController()</code>를 우리가 쓰지 않아도 인스턴스 메서드가 호출돼요."
 },
 {
  "n": 31,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "Tomcat의 내부 구조에서 <b>가장 바깥</b>부터 안쪽으로 바르게 나열한 것은?",
  "choices": [
   "Server → Service → Engine → Host → Context → 서블릿",
   "Engine → Server → Host → Service → 서블릿",
   "Context → Host → Engine → Service → Server",
   "Service → Server → Context → Host → 서블릿"
  ],
  "ans": 0,
  "exp": "Tomcat(Server) 안에 Service가 있고, Service는 Connector와 Engine(Catalina)을 가져요. Engine 안에 Host(도메인), Host 안에 Context(웹앱, 예: /event), Context 안에 서블릿들이 있어요."
 },
 {
  "n": 32,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "Tomcat 구조에서 HTTP/1.1, HTTP/2, AJP 같은 프로토콜로 요청을 받아들이는 구성 요소는?",
  "choices": [
   "Engine",
   "Host",
   "Connector",
   "Context"
  ],
  "ans": 2,
  "exp": "<b>Connector</b>가 8080 같은 포트로 들어온 요청을 프로토콜별(HTTP1.1, HTTP2, AJP)로 받아 Engine으로 넘겨요."
 },
 {
  "n": 33,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "<code>http://www.fastcampus.co.kr/event/list</code> 요청에서 Tomcat의 <b>Host</b>와 <b>Context</b>에 해당하는 것은?",
  "choices": [
   "Host = <code>www.fastcampus.co.kr</code>, Context = <code>/event</code>",
   "Host = <code>/event</code>, Context = <code>www.fastcampus.co.kr</code>",
   "Host = <code>/list</code>, Context = <code>/event</code>",
   "Host = <code>8080</code>, Context = <code>/list</code>"
  ],
  "ans": 0,
  "exp": "Host는 도메인(<code>www.fastcampus.co.kr</code>), Context는 웹 애플리케이션 경로(<code>/event</code>)예요. 한 Engine에 여러 Host, 한 Host에 여러 Context가 있을 수 있어요."
 },
 {
  "n": 34,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "Tomcat 설정 파일의 위치와 역할을 잘못 짝지은 것은?",
  "choices": [
   "<code>톰캣설치경로/conf/server.xml</code> — Tomcat 서버 설정 파일",
   "<code>톰캣설치경로/conf/web.xml</code> — Tomcat의 모든 web app의 공통 설정",
   "<code>웹앱이름/WEB-INF/web.xml</code> — web app의 개별 설정",
   "<code>웹앱이름/WEB-INF/web.xml</code> — Tomcat의 포트 번호 설정"
  ],
  "ans": 3,
  "exp": "포트(Connector) 같은 서버 설정은 <code>conf/server.xml</code>에 있어요. <code>WEB-INF/web.xml</code>은 그 웹앱만의 개별 설정이에요."
 },
 {
  "n": 35,
  "ch": 3,
  "lv": 3,
  "t": "mc",
  "q": "STS나 IntelliJ 프로젝트에서 웹앱의 개별 설정 파일 <code>web.xml</code>의 위치는?",
  "choices": [
   "<code>프로젝트/src/main/java/web.xml</code>",
   "<code>프로젝트/src/main/webapp/WEB-INF/web.xml</code>",
   "<code>프로젝트/conf/web.xml</code>",
   "<code>프로젝트/src/main/resources/web.xml</code>"
  ],
  "ans": 1,
  "exp": "교안 [참고]: STS·IntelliJ 모두 <code>프로젝트/src/main/webapp/WEB-INF/web.xml</code>이에요."
 },
 {
  "n": 36,
  "ch": 3,
  "lv": 3,
  "t": "mc",
  "q": "교안 필기(p.18)에서 xml과 html을 비교한 설명으로 알맞은 것은?",
  "choices": [
   "xml은 html의 한 종류다",
   "xml은 브라우저 화면을 그리는 언어다",
   "html은 xml 형식으로 볼 수 있고, <code>&lt;img src=\"\" alt=\"\"&gt;</code>는 태그(class)와 속성(필드)처럼 이해할 수 있다",
   "html은 속성을 가질 수 없다"
  ],
  "ans": 2,
  "exp": "📝 필기: xml 안에 html을 그려 두고, <code>&lt;img src=\"\" alt=\"\"&gt;</code>에서 img는 <b>생성자/클래스</b>, src·alt는 <b>속성(iv)</b>처럼 <code>class img { src=; alt=; }</code>로 비유했어요."
 },
 {
  "n": 37,
  "ch": 3,
  "lv": 2,
  "t": "self",
  "q": "같은 IP를 가진 컴퓨터에서 여러 서버 프로그램이 동시에 서비스할 수 있는 이유를 ‘포트’라는 낱말을 써서 설명하세요.",
  "answer": "한 컴퓨터(IP) 안의 서버 프로그램들은 서로 다른 포트 번호로 요청을 기다린다. 클라이언트가 IP:포트 형태로 요청하면 그 포트를 쓰는 서버 프로그램(예: 25 Email, 22 File, 80 Web)이 요청을 받는다.",
  "kw": [
   "포트",
   "IP",
   "서버 프로그램 구분"
  ]
 },
 {
  "n": 38,
  "ch": 3,
  "lv": 3,
  "t": "self",
  "q": "Tomcat에 <code>http://www.fastcampus.co.kr/event/list</code> 요청이 들어왔을 때, 요청이 Tomcat 내부 구성 요소를 거쳐 서블릿까지 가는 경로를 순서대로 쓰세요.",
  "answer": "8080 포트 → Connector(HTTP1.1) → Service → Engine(Catalina) → Host(www.fastcampus.co.kr) → Context(/event) → /list에 매핑된 서블릿",
  "kw": [
   "Connector",
   "Engine",
   "Host",
   "Context",
   "서블릿"
  ]
 },
 {
  "n": 39,
  "ch": 4,
  "lv": 1,
  "t": "mc",
  "q": "프로토콜(protocol)의 뜻으로 알맞은 것은?",
  "choices": [
   "서버를 만드는 프로그래밍 언어",
   "서로 간의 통신을 위한 약속·규칙, 주고받을 데이터의 형식을 정의한 것",
   "인터넷 회선의 속도",
   "브라우저의 종류"
  ],
  "ans": 1,
  "exp": "프로토콜은 통신을 위한 <b>약속·규칙</b>이고, 주고받을 데이터의 <b>형식(format)</b>을 정의한 것이에요. 📝 필기: 야구의 사인(Hit&Run)처럼 서로 정한 format이 있어야 통해요. 통신에는 ① 연결 ② 프로토콜이 필요해요."
 },
 {
  "n": 40,
  "ch": 4,
  "lv": 1,
  "t": "mc",
  "q": "HTTP의 풀네임은?",
  "choices": [
   "Hyper Text Transfer Protocol",
   "High Transfer Text Process",
   "Hyper Terminal Transport Protocol",
   "Host Text Transmission Protocol"
  ],
  "ans": 0,
  "exp": "HTTP = <b>H</b>yper <b>T</b>ext <b>T</b>ransfer <b>P</b>rotocol. 이름에 Text가 들어 있듯 <b>텍스트 기반</b>이에요."
 },
 {
  "n": 41,
  "ch": 4,
  "lv": 1,
  "t": "mc",
  "q": "HTTP의 특징으로 교안에 나오지 <b>않는</b> 것은?",
  "choices": [
   "단순하고 읽기 쉽다 — 텍스트 기반의 프로토콜",
   "상태를 유지하지 않는다(stateless) — 클라이언트 정보를 저장하지 않음",
   "바이너리 기반이라 사람이 읽을 수 없다",
   "확장 가능하다 — 커스텀 헤더 추가 가능"
  ],
  "ans": 2,
  "exp": "HTTP는 <b>텍스트 기반</b>이라 사람이 읽기 쉬워요. 📝 필기: HTTP의 특징 ① TEXT ② stateless ③ Connectionless."
 },
 {
  "n": 42,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "HTTP가 stateless라는 말의 뜻으로 알맞은 것은?",
  "choices": [
   "서버가 꺼져 있다는 뜻",
   "응답에 상태 코드가 없다는 뜻",
   "요청마다 새 IP를 쓴다는 뜻",
   "서버가 클라이언트 정보를 저장하지 않아, 같은 사람이 다시 요청해도 누군지 모른다는 뜻"
  ],
  "ans": 3,
  "exp": "stateless = 상태(클라이언트 정보)를 유지하지 않음. 📝 필기: “여러 건 처리 X, 한 건만 처리. 누군가 요청하면 바로 끝냄!” 그래서 로그인 같은 상태를 유지하려면 쿠키·세션이 필요해요."
 },
 {
  "n": 43,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "교안 필기의 Connectionless 설명으로 알맞은 것은?",
  "choices": [
   "요청할 때마다 서버 컴퓨터가 재부팅된다",
   "인터넷 연결 없이 동작한다",
   "브라우저끼리 직접 연결한다",
   "한 번의 요청·응답이 끝나면 연결을 유지하지 않는 방식이며, 1 connection = 1 resource처럼 다룬다"
  ],
  "ans": 3,
  "exp": "📝 필기: ③ Connectionless — 1 connection = 1 resource. 다만 <code>Connection: keep-alive</code>처럼 “커넥션을 유지”하면 그 커넥션을 계속 사용해요."
 },
 {
  "n": 44,
  "ch": 4,
  "lv": 1,
  "t": "mc",
  "q": "HTTP 응답 메시지의 구성으로 알맞은 것은?",
  "choices": [
   "요청 라인 + 헤더 + 바디",
   "상태 라인 + 헤더 + 빈 줄 + 바디",
   "헤더만 있음",
   "바디 + 상태 라인"
  ],
  "ans": 1,
  "exp": "응답 메시지는 <b>상태 라인</b>(<code>HTTP/1.1 200 OK</code>), <b>헤더</b>(Content-Type 등), 빈 줄, <b>바디</b>(실제 내용, 예: HTML)로 이뤄져요. 📝 필기: 헤더 = 메타정보, 바디 = 실제 내용."
 },
 {
  "n": 45,
  "ch": 4,
  "lv": 1,
  "t": "mc",
  "q": "교안은 HTTP 메시지를 편지(business letter)에 비유했어요. <b>헤더</b>에 해당하는 것은?",
  "choices": [
   "보내는 사람·받는 사람·날짜 같은 편지 윗부분 정보",
   "편지 본문",
   "우표 그림",
   "편지 봉투의 색"
  ],
  "ans": 0,
  "exp": "편지 윗부분(보내는 사람, 받는 사람, 날짜)이 헤더, 본문이 바디예요. 📝 필기: 형식을 정해 둔 편지처럼, 정해진 형식(프로토콜)을 지켜요."
 },
 {
  "n": 46,
  "ch": 4,
  "lv": 1,
  "t": "mc",
  "q": "응답 상태 라인 <code>HTTP/1.1 200 OK</code>에서 <code>200</code>은?",
  "choices": [
   "바디 크기",
   "포트 번호",
   "상태 코드(작업 결과)",
   "응답 시간(ms)"
  ],
  "ans": 2,
  "exp": "<code>200</code>은 <b>상태 코드</b>로 요청 처리 결과를 알려 줘요. 📝 필기: 상태 코드 = 작업 결과. 2xx는 성공이에요."
 },
 {
  "n": 47,
  "ch": 4,
  "lv": 1,
  "t": "mc",
  "q": "상태 코드와 의미를 잘못 짝지은 것은?",
  "choices": [
   "1xx — Informational",
   "2xx — Success",
   "3xx — Redirect",
   "4xx — Server Error"
  ],
  "ans": 3,
  "exp": "4xx는 <b>Client Error</b>, 5xx가 Server Error예요. 📝 필기: 404(Not Found)는 이용자(클라이언트) 쪽 잘못이에요."
 },
 {
  "n": 48,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "존재하지 않는 URL로 요청해서 받은 <code>404</code>와, 서버 코드에서 예외가 나서 받은 <code>500</code>을 바르게 분류한 것은?",
  "choices": [
   "404 Client Error · 500 Server Error",
   "404 Server Error · 500 Client Error",
   "둘 다 Redirect",
   "둘 다 Success"
  ],
  "ans": 0,
  "exp": "4xx는 요청을 잘못 보낸 <b>클라이언트 쪽</b> 문제, 5xx는 서버가 처리하다 실패한 <b>서버 쪽</b> 문제예요."
 },
 {
  "n": 49,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "HTTP 요청 메시지의 첫 줄(요청 라인)으로 알맞은 것은?",
  "choices": [
   "<code>GET /ch2/getYoil?year=2021&month=10&day=1 HTTP/1.1</code>",
   "<code>HTTP/1.1 200 OK</code>",
   "<code>Content-Type: text/html</code>",
   "<code>Host: 111.22.33.44:8080</code>"
  ],
  "ans": 0,
  "exp": "요청 라인은 <b>메서드 + 경로(쿼리 스트링 포함) + HTTP 버전</b>이에요. <code>HTTP/1.1 200 OK</code>는 응답의 상태 라인이고, 나머지는 헤더예요."
 },
 {
  "n": 50,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "GET 방식 요청 메시지에 대한 설명으로 알맞은 것은?",
  "choices": [
   "데이터가 바디에 담기고 요청 라인에는 없다",
   "데이터가 요청 라인의 쿼리 스트링에 담기고, 바디는 없다",
   "헤더가 없다",
   "데이터 크기 제한이 없다"
  ],
  "ans": 1,
  "exp": "GET은 데이터를 <b>URL(쿼리 스트링)</b>에 붙여 보내서 바디가 없어요. 📝 필기: get방식은 data가 url에(소량), 바디가 X."
 },
 {
  "n": 51,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "POST 방식 요청에서 <code>year=2021&month=10&day=1</code> 데이터는 어디에 담기나요?",
  "choices": [
   "요청 라인의 URL 뒤",
   "응답 메시지의 헤더",
   "요청 메시지의 바디",
   "쿠키"
  ],
  "ans": 2,
  "exp": "POST는 데이터를 <b>요청 메시지의 바디</b>에 담아요. 요청 라인은 <code>POST /ch2/getYoil HTTP/1.1</code>처럼 쿼리 스트링이 없어요. 📝 필기: post방식은 data가 여기(바디)에, 파일 첨부도 가능."
 },
 {
  "n": 52,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "GET과 POST를 비교한 것 중 <b>틀린</b> 것은?",
  "choices": [
   "GET은 서버의 리소스를 가져오기 위해, POST는 서버에 데이터를 올리기 위해 설계됐다",
   "GET은 URL에 데이터가 노출되어 보안에 불리하다",
   "POST는 전송 데이터 크기 제한이 없어 대용량에 쓴다",
   "POST는 데이터 공유(URL로 공유)에 유리하다"
  ],
  "ans": 3,
  "exp": "URL만으로 같은 결과를 공유할 수 있는 GET이 <b>데이터 공유에 유리</b>해요(예: 검색어). POST는 보안에 유리하지만 공유에는 불리해요(예: 글쓰기, 로그인, 회원가입)."
 },
 {
  "n": 53,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "다음 중 POST 방식이 더 알맞은 경우는?",
  "choices": [
   "검색 엔진에서 검색어 보내기",
   "로그인(아이디·비밀번호 전송)",
   "게시판 글 목록 3페이지 보기",
   "상품 상세 페이지 링크 공유"
  ],
  "ans": 1,
  "exp": "비밀번호처럼 URL에 노출되면 안 되는 데이터, 큰 데이터는 POST로 보내요. 교안 예: 게시판 글쓰기, 로그인, 회원가입."
 },
 {
  "n": 54,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "HTML <code>&lt;form&gt;</code>에서 <code>method</code>를 쓰지 않으면 어떤 방식으로 전송되나요?",
  "choices": [
   "GET",
   "POST",
   "PUT",
   "전송되지 않는다"
  ],
  "ans": 0,
  "exp": "📝 필기: <code>&lt;form action=\"URL\" method=\"?\"&gt;</code>에서 method를 생략하면 <b>get이 default</b>예요."
 },
 {
  "n": 55,
  "ch": 4,
  "lv": 1,
  "t": "mc",
  "q": "HTTPS를 바르게 설명한 것은?",
  "choices": [
   "HTTP + TCP — 속도를 높인 것",
   "HTTP의 POST 전용 버전",
   "HTTP + TLS — HTTP에 보안(암호화)을 더한 것",
   "HTTP/2의 다른 이름"
  ],
  "ans": 2,
  "exp": "교안: HTTPS = HTTP + TLS. 📝 필기: TLS = 보안. GET도 HTTPS면 전송 내용이 암호화되지만, URL은 브라우저 기록 등에 남을 수 있어요."
 },
 {
  "n": 56,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "텍스트 파일과 바이너리 파일의 차이로 알맞은 것은?",
  "choices": [
   "바이너리 파일은 데이터를 있는 그대로 읽고 쓰고, 텍스트 파일은 숫자를 문자로 변환한 후 쓴다",
   "텍스트 파일은 숫자를 저장할 수 없다",
   "바이너리 파일은 문자를 저장할 수 없다",
   "둘은 저장 방식이 완전히 같다"
  ],
  "ans": 0,
  "exp": "바이너리 파일: 문자와 숫자가 저장된 파일, <b>있는 그대로</b>. 텍스트 파일: 문자만 저장된 파일, <b>숫자 → 문자로 변환</b> 후 저장. 📝 필기: 문자와 숫자(바이너리) vs 문자(텍스트)."
 },
 {
  "n": 57,
  "ch": 4,
  "lv": 3,
  "t": "mc",
  "q": "정수 12를 파일에 쓸 때, 텍스트 파일에 저장되는 바이트로 알맞은 것은? (아스키 '1' = 0x31, '2' = 0x32)",
  "choices": [
   "<code>00 00 00 0C</code>",
   "<code>0C</code>",
   "<code>12</code>",
   "<code>31 32</code>"
  ],
  "ans": 3,
  "exp": "텍스트 파일은 숫자 12를 문자 '1', '2'로 바꿔서 <code>31 32</code>로 저장해요. 바이너리 파일은 int 12를 그대로 <code>00 00 00 0C</code>(4바이트)로 저장해요(교안 p.32, 『C언어의 정석』)."
 },
 {
  "n": 58,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "MIME에 대한 설명으로 알맞은 것은?",
  "choices": [
   "이미지 압축 알고리즘",
   "Multipurpose Internet Mail Extensions — 텍스트 기반 프로토콜로 바이너리 데이터를 보내기 위해 고안, HTTP Content-Type 헤더에 데이터 타입을 명시",
   "HTTP 상태 코드의 한 종류",
   "브라우저 캐시 정책"
  ],
  "ans": 1,
  "exp": "MIME은 원래 이메일(텍스트)로 첨부 파일(바이너리)을 보내려고 만든 규칙이에요. 📝 필기: Email → Web. HTTP에서는 <code>Content-Type</code> 헤더에 <code>타입/서브타입</code>으로 써요(예: txt 파일의 확장자처럼 데이터 정보를 알려 줌)."
 },
 {
  "n": 59,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "MIME 타입 표기가 <b>잘못된</b> 것은?",
  "choices": [
   "<code>text/html</code>",
   "<code>image/webp</code>",
   "<code>html/text</code>",
   "<code>application/pdf</code>"
  ],
  "ans": 2,
  "exp": "MIME 타입은 <code>타입/서브타입</code> 순서예요. HTML 문서는 <code>text/html</code>이에요. 이진 데이터 전체는 <code>application/...</code>(예: <code>application/octet-stream</code>, <code>application/pdf</code>)이에요."
 },
 {
  "n": 60,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "Base64에 대한 설명으로 알맞은 것은?",
  "choices": [
   "텍스트를 암호화하는 보안 알고리즘이다",
   "데이터를 64분의 1로 압축한다",
   "URL에서 한글만 바꾸는 방법이다",
   "바이너리 데이터를 텍스트 데이터로 변환할 때 사용하고, 64개 문자(6bit)로 구성된다"
  ],
  "ans": 3,
  "exp": "Base64는 '0'~'9', 'A'~'Z', 'a'~'z', '+', '/' 모두 64개 문자로 데이터를 표현해요. 64 = 2⁶이라 한 문자가 <b>6bit</b>를 나타내요. 📝 필기: 바이너리를 텍스트로 바꾸기 위한 방법 중 하나."
 },
 {
  "n": 61,
  "ch": 4,
  "lv": 3,
  "t": "mc",
  "q": "Base64로 인코딩하면 데이터 크기는 대략 어떻게 되나요?",
  "choices": [
   "그대로다",
   "절반으로 줄어든다",
   "3바이트가 4문자가 되어 약 4/3배(약 33%) 커진다",
   "2배가 된다"
  ],
  "ans": 2,
  "exp": "8bit × 3 = 24bit를 6bit × 4로 나누므로 <b>3바이트 → 4문자</b>예요. 크기가 약 33% 늘어나는 대신, 어떤 바이너리든 안전한 텍스트로 보낼 수 있어요. 📝 필기: 크기는 커지지만 문자로 표현 가능."
 },
 {
  "n": 62,
  "ch": 4,
  "lv": 3,
  "t": "mc",
  "q": "URL 인코딩과 Base64 인코딩을 비교한 설명으로 알맞은 것은?",
  "choices": [
   "둘은 같은 방식이다",
   "URL 인코딩은 영문·숫자는 그대로 두고 한글·특수문자만 %XX로 바꾸고, Base64는 모든 데이터를 64개 문자로 바꾼다",
   "Base64는 한글만 바꾼다",
   "URL 인코딩은 이미지 전송에만 쓴다"
  ],
  "ans": 1,
  "exp": "URL 인코딩은 URL에 그대로 쓸 수 없는 문자(한글·공백 등)만 <code>%EB%A5%BC</code>처럼 바꾸고, Base64는 바이너리 전체를 텍스트로 바꿔요. 📝 필기: URL은 원래 인코딩·디코딩이 필요하지만 크롬 같은 브라우저가 대신 해 줘요."
 },
 {
  "n": 63,
  "ch": 4,
  "lv": 2,
  "t": "self",
  "q": "아래 GET 요청을 같은 데이터를 보내는 POST 요청 메시지로 바꿔 쓰세요. (Host 헤더만 남기고 다른 헤더는 생략해도 돼요.)",
  "code": "GET /ch2/getYoil?year=2021&month=10&day=1 HTTP/1.1\nHost: 111.22.33.44:8080",
  "answer": "POST /ch2/getYoil HTTP/1.1\nHost: 111.22.33.44:8080\nContent-Type: application/x-www-form-urlencoded\n\nyear=2021&month=10&day=1",
  "kw": [
   "POST /ch2/getYoil HTTP/1.1",
   "쿼리 스트링이 바디로",
   "빈 줄",
   "year=2021&month=10&day=1"
  ],
  "exp": "POST는 요청 라인에서 쿼리 스트링이 빠지고, 헤더 다음 빈 줄 뒤 <b>바디</b>에 데이터가 들어가요."
 },
 {
  "n": 64,
  "ch": 4,
  "lv": 2,
  "t": "self",
  "q": "HTTP 응답 메시지 예시를 쓰고 상태 라인, 헤더, 바디가 어디인지 표시하세요. 바디에는 Hello를 담은 HTML을 쓰세요.",
  "answer": "HTTP/1.1 200 OK                  ← 상태 라인\nContent-Length: 44               ← 헤더\nContent-Type: text/html\nDate: Sat, 20 Oct 2021 19:03:38 GMT\n                                 ← 빈 줄\n<html>                           ← 바디\n<head></head>\n<body>Hello</body>\n</html>",
  "kw": [
   "상태 라인",
   "200 OK",
   "헤더",
   "Content-Type",
   "바디"
  ]
 },
 {
  "n": 65,
  "ch": 4,
  "lv": 3,
  "t": "self",
  "q": "HTTP가 stateless인데도 로그인한 사용자를 알아볼 수 있는 이유를 설명하세요.",
  "answer": "HTTP 자체는 클라이언트 정보를 저장하지 않지만, 서버가 쿠키(예: JSESSIONID)를 보내고 브라우저가 다음 요청마다 그 쿠키를 함께 보내면 서버가 같은 클라이언트임을 식별할 수 있다. 서버는 그 ID로 세션 객체를 찾아 로그인 정보를 유지한다.",
  "kw": [
   "stateless",
   "쿠키",
   "세션",
   "JSESSIONID",
   "식별"
  ]
 },
 {
  "n": 66,
  "ch": 5,
  "lv": 1,
  "t": "mc",
  "q": "교안의 <code>YoilTeller</code> 첫 버전 main 메서드는 한 메서드 안에 여러 일을 하고 있어요. 그 3단계는?",
  "choices": [
   "입력 → 처리 → 출력",
   "요청 → 응답 → 종료",
   "등록 → 연결 → 실행",
   "컴파일 → 로딩 → 실행"
  ],
  "ans": 0,
  "exp": "① 입력(getParameter로 year·month·day 받기) ② 처리(Calendar로 요일 계산) ③ 출력(response로 HTML 쓰기)을 한 메서드가 다 해요. 관심사가 섞여 있는 상태예요."
 },
 {
  "n": 67,
  "ch": 5,
  "lv": 1,
  "t": "mc",
  "q": "관심사의 분리(Separation of Concerns)의 뜻으로 알맞은 것은?",
  "choices": [
   "관심 있는 사람만 코드를 보게 하는 것",
   "클래스를 하나로 합치는 것",
   "주석을 많이 다는 것",
   "서로 다른 관심사(입력·처리·출력, 변하는 것·변하지 않는 것)를 나눠 각자 독립적으로 바꿀 수 있게 하는 것"
  ],
  "ans": 3,
  "exp": "하나의 코드 덩어리에 섞인 관심사를 분리하면, 한쪽을 고칠 때 다른 쪽이 영향을 덜 받아요. 교안은 공통 코드(입력) 분리, 출력(view) 분리 순서로 보여 줘요."
 },
 {
  "n": 68,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "교안의 ‘공통 코드의 분리 — 입력의 분리’에서 Spring이 대신 해 주는 일은?",
  "choices": [
   "요일 계산",
   "HTML 디자인",
   "request에서 파라미터를 꺼내 메서드 매개변수에 자동으로 넣어 주고, 필요하면 타입도 변환해 준다",
   "Calendar 클래스 생성"
  ],
  "ans": 2,
  "exp": "<code>main(int year, int month, int day, ...)</code>처럼 매개변수만 선언하면 Spring이 ① 자동으로 넣어 주고 ② 필요하면 변환해 줘요. 📝 필기: “이건 Spring이 알아서 처리. 개발자는 핵심 처리만” ⇒ 코드가 짧아진다."
 },
 {
  "n": 69,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "다음 두 메서드 중 Spring이 <code>?year=2021&month=10&day=1</code>을 받아 실행할 수 있는 것은?",
  "code": "// (가)\n@RequestMapping(\"/getYoil\")\npublic void main(String year, String month, String day, HttpServletResponse response) { ... }\n\n// (나)\n@RequestMapping(\"/getYoil\")\npublic void main(int year, int month, int day, HttpServletResponse response) { ... }",
  "choices": [
   "(가)만 가능",
   "(나)만 가능",
   "둘 다 가능 — String은 그대로, int는 자동 변환해서 넣어 준다",
   "둘 다 불가능 — HttpServletRequest가 꼭 있어야 한다"
  ],
  "ans": 2,
  "exp": "매개변수 이름과 파라미터 이름이 같으면 Spring이 값을 넣어 줘요. <code>int</code>로 선언하면 \"2021\" → 2021로 <b>타입 변환</b>까지 해 줘요."
 },
 {
  "n": 70,
  "ch": 5,
  "lv": 1,
  "t": "mc",
  "q": "MVC에서 M, V, C가 뜻하는 것을 바르게 짝지은 것은?",
  "choices": [
   "M = Method, V = Variable, C = Class",
   "M = Model(데이터), V = View(화면), C = Controller(처리하는 프로그램)",
   "M = Main, V = Value, C = Code",
   "M = Model(화면), V = View(데이터), C = Controller(DB)"
  ],
  "ans": 1,
  "exp": "📝 필기: Model = Data, View = 보여 주기, Controller = Program. View와 data를 분리하고, data를 어떤 View로 보여 줄지 판단해요."
 },
 {
  "n": 71,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "MVC 패턴에서 Controller와 View는 결과 데이터를 무엇을 통해 주고받나요?",
  "choices": [
   "Model",
   "static 변수",
   "쿠키",
   "URL 쿼리 스트링"
  ],
  "ans": 0,
  "exp": "Controller는 처리 결과를 <b>Model</b>에 저장하고 뷰 이름을 반환해요. View는 Model의 값을 꺼내 화면을 만들어요. 📝 필기: Controller ① Model에 결과 저장 ② View 이름 반환."
 },
 {
  "n": 72,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "MVC 흐름에서 요청을 가장 먼저 받아 ‘입력 & 변환’과 ‘모델 생성’을 하는 것은?",
  "choices": [
   "DispatcherServlet",
   "View(yoil.jsp)",
   "Model",
   "Calendar"
  ],
  "ans": 0,
  "exp": "<b>DispatcherServlet</b>(📝 “DS”, 모든 요청 처리)이 요청을 받아 파라미터를 변환하고 <code>Model</code>을 생성한 뒤 컨트롤러를 호출해요. 📝 필기: <code>Model m = new Model();</code>을 DS가 대신 해 줘요."
 },
 {
  "n": 73,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "MVC 흐름 순서로 알맞은 것은?",
  "choices": [
   "(1)요청 → View → Controller → DispatcherServlet → 응답",
   "(1)요청 → DispatcherServlet(입력·변환, 모델 생성) → (2)Controller 호출(처리, Model에 결과 저장) → (3)뷰 이름 반환 → (4)View가 Model로 화면 생성 → (5)응답",
   "(1)요청 → Controller → DB → 응답",
   "(1)요청 → Model → View → Controller → 응답"
  ],
  "ans": 1,
  "exp": "교안 그림 p.41의 (1)~(5) 순서예요. View(JSP)는 Model에 담긴 결과를 <code>${year}</code>처럼 꺼내 출력해요."
 },
 {
  "n": 74,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "컨트롤러 메서드가 <code>return \"yoil\";</code>을 하면, 교안 설정에서 실제로 쓰이는 뷰 파일은?",
  "choices": [
   "<code>/yoil</code>",
   "<code>/resources/yoil.html</code>",
   "<code>/WEB-INF/views/yoil.jsp</code>",
   "<code>/ch2/yoil.java</code>"
  ],
  "ans": 2,
  "exp": "반환한 뷰 이름 앞뒤에 설정된 접두사(<code>/WEB-INF/views/</code>)와 접미사(<code>.jsp</code>)가 붙어 <code>/WEB-INF/views/yoil.jsp</code>가 돼요."
 },
 {
  "n": 75,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "컨트롤러 메서드의 반환 타입과 뷰 이름 결정 방식을 잘못 짝지은 것은?",
  "choices": [
   "<code>String</code> — 반환한 문자열이 뷰 이름",
   "<code>void</code> — 매핑된 URL의 끝 단어가 뷰 이름",
   "<code>ModelAndView</code> — Model과 뷰 이름을 함께 반환",
   "<code>void</code> — 뷰 이름이 항상 \"index\""
  ],
  "ans": 3,
  "exp": "교안 p.43: [String] 뷰 이름 반환, [void] 맵핑된 url의 끝 단어가 뷰 이름(예: <code>@RequestMapping(\"/yoil\")</code> → yoil.jsp), [ModelAndView] Model과 뷰 이름 반환."
 },
 {
  "n": 76,
  "ch": 5,
  "lv": 3,
  "t": "mc",
  "q": "다음 메서드는 <code>/getYoilMVC3</code>로 요청하면 어떤 뷰를 보여 주나요? (유효성 검사는 통과했다고 해요.)",
  "code": "@RequestMapping(\"/getYoilMVC3\")\npublic ModelAndView main(int year, int month, int day) {\n    ModelAndView mv = new ModelAndView();\n    mv.setViewName(\"yoilError\");\n    if(!isValid(year, month, day))\n        return mv;\n    char yoil = getYoil(year, month, day);\n    mv.addObject(\"year\", year);\n    mv.addObject(\"month\", month);\n    mv.addObject(\"day\", day);\n    mv.addObject(\"yoil\", yoil);\n    mv.setViewName(\"yoil\");\n    return mv;\n}",
  "choices": [
   "yoil",
   "yoilError",
   "getYoilMVC3",
   "뷰가 없어서 에러"
  ],
  "ans": 0,
  "exp": "처음에 <code>setViewName(\"yoilError\")</code>로 기본 뷰를 정했지만, 검사를 통과하면 마지막에 <code>mv.setViewName(\"yoil\")</code>로 바꿔요. 실패하면 바로 <code>return mv;</code>라서 yoilError가 보여요."
 },
 {
  "n": 77,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "<code>Model</code> 대신 <code>ModelAndView</code>를 쓸 때, 결과를 저장하는 메서드는?",
  "choices": [
   "<code>mv.addAttribute()</code>",
   "<code>mv.addObject()</code>",
   "<code>mv.setAttribute()</code>",
   "<code>mv.put()</code>"
  ],
  "ans": 1,
  "exp": "<code>Model</code>은 <code>addAttribute()</code>, <code>ModelAndView</code>는 <code>addObject()</code>로 결과를 저장하고 <code>setViewName()</code>으로 뷰를 정해요."
 },
 {
  "n": 78,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "교안 필기(p.40) ‘변하는 것과 변하지 않는 것의 분리’에서, 출력 코드를 JSP로 분리했을 때의 장점은?",
  "choices": [
   "실행 속도가 무조건 2배가 된다",
   "DB가 필요 없어진다",
   "처리 코드와 출력(화면) 코드를 따로 바꿀 수 있고, 같은 결과를 다른 뷰로 보여 줄 수 있다",
   "Model이 필요 없어진다"
  ],
  "ans": 2,
  "exp": "📝 필기: “분리하면 같은 쓰기 어려움 ⇒ 값은 전달 ⇒ Spring이 자동으로 해준다”, “JSP 파일로 분리”. 처리(Controller)는 그대로 두고 화면(View)만 바꾸거나 여러 개 둘 수 있어요."
 },
 {
  "n": 79,
  "ch": 5,
  "lv": 2,
  "t": "self",
  "q": "<code>/getYoil?year=2021&month=10&day=1</code> 요청을 받아 요일을 계산한 뒤 Model에 year, month, day, yoil을 담고 <code>yoil</code> 뷰를 보여 주는 컨트롤러 메서드를 작성하세요. 요일 계산은 <code>getYoil(year, month, day)</code> 메서드가 있다고 가정해요.",
  "answer": "@RequestMapping(\"/getYoil\")\npublic String main(int year, int month, int day, Model model) {\n    char yoil = getYoil(year, month, day);\n    model.addAttribute(\"year\", year);\n    model.addAttribute(\"month\", month);\n    model.addAttribute(\"day\", day);\n    model.addAttribute(\"yoil\", yoil);\n    return \"yoil\"; // /WEB-INF/views/yoil.jsp\n}",
  "kw": [
   "Model",
   "addAttribute",
   "return \"yoil\"",
   "int year"
  ]
 },
 {
  "n": 80,
  "ch": 5,
  "lv": 3,
  "t": "self",
  "q": "위 문제의 메서드를 <code>ModelAndView</code>를 반환하는 방식으로 바꿔 쓰세요.",
  "answer": "@RequestMapping(\"/getYoil\")\npublic ModelAndView main(int year, int month, int day) {\n    ModelAndView mv = new ModelAndView();\n    char yoil = getYoil(year, month, day);\n    mv.addObject(\"year\", year);\n    mv.addObject(\"month\", month);\n    mv.addObject(\"day\", day);\n    mv.addObject(\"yoil\", yoil);\n    mv.setViewName(\"yoil\");\n    return mv;\n}",
  "kw": [
   "ModelAndView",
   "addObject",
   "setViewName",
   "return mv"
  ]
 },
 {
  "n": 81,
  "ch": 5,
  "lv": 2,
  "t": "self",
  "q": "관심사의 분리 관점에서 교안의 YoilTeller가 어떻게 바뀌었는지 두 단계로 설명하세요.",
  "answer": "1단계(입력의 분리): request.getParameter와 Integer.parseInt로 직접 받던 입력을 메서드 매개변수(int year, int month, int day)로 바꿔 Spring이 자동으로 넣고 변환하게 했다.\n2단계(출력의 분리, MVC): response로 HTML을 직접 쓰던 출력 코드를 JSP(View)로 옮기고, 컨트롤러는 결과를 Model에 담아 뷰 이름만 반환하게 했다.",
  "kw": [
   "입력의 분리",
   "매개변수",
   "출력의 분리",
   "View",
   "Model"
  ]
 },
 {
  "n": 82,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "서블릿을 URL에 연결할 때 쓰는 애너테이션과 상속하는 클래스로 알맞은 것은?",
  "choices": [
   "<code>@Controller</code>, <code>Object</code>",
   "<code>@RequestMapping</code>, <code>Servlet</code>",
   "<code>@WebFilter</code>, <code>HttpServlet</code>",
   "<code>@WebServlet</code>, <code>HttpServlet</code>"
  ],
  "ans": 3,
  "exp": "서블릿은 <code>HttpServlet</code>을 상속하고 <code>@WebServlet(\"/rollDice2\")</code>처럼 URL을 매핑해요. 컨트롤러의 <code>@Controller</code> + <code>@RequestMapping</code>에 해당해요."
 },
 {
  "n": 83,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "서블릿과 Spring 컨트롤러를 비교한 설명으로 <b>틀린</b> 것은?",
  "choices": [
   "서블릿은 <code>@WebServlet</code>, 컨트롤러는 <code>@Controller</code> + <code>@RequestMapping</code>을 쓴다",
   "서블릿은 클래스 하나에 URL을 여러 메서드로 나눠 매핑할 수 있지만 컨트롤러는 클래스당 URL 하나만 가능하다",
   "서블릿은 <code>HttpServlet</code>을 상속하지만 컨트롤러는 상속이 필요 없다",
   "서블릿은 <code>service()</code> 메서드를 오버라이드해 요청을 처리한다"
  ],
  "ans": 1,
  "exp": "반대예요. 서블릿은 클래스 단위로 URL을 매핑해 <code>service()</code> 하나가 처리하고, 컨트롤러는 한 클래스 안의 여러 메서드에 각각 <code>@RequestMapping</code>을 붙일 수 있어요."
 },
 {
  "n": 84,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "서블릿의 생명주기 메서드 중, 요청이 올 때마다 반복적으로 호출되는 것은?",
  "choices": [
   "<code>init()</code>",
   "<code>destroy()</code>",
   "생성자",
   "<code>service()</code>"
  ],
  "ans": 3,
  "exp": "<code>init()</code>은 처음 한 번(초기화), <code>service()</code>는 <b>요청마다</b>(입력·처리·출력), <code>destroy()</code>는 서블릿이 제거(unload)될 때 한 번(뒷정리) 호출돼요."
 },
 {
  "n": 85,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "<code>/hello</code>로 3번 요청한 뒤 서버(웹앱)를 내리면, 콘솔에 찍히는 순서로 알맞은 것은?",
  "code": "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override public void init() { System.out.print(\"init() \"); }\n    @Override public void service(HttpServletRequest req, HttpServletResponse res) { System.out.print(\"service() \"); }\n    @Override public void destroy() { System.out.print(\"destroy()\"); }\n}",
  "choices": [
   "init() service() init() service() init() service() destroy()",
   "service() service() service() init() destroy()",
   "init() service() service() service() destroy()",
   "init() destroy() init() destroy() init() destroy()"
  ],
  "ans": 2,
  "exp": "서블릿 인스턴스는 처음 요청 때 <b>한 번만</b> 만들어져 <code>init()</code>이 한 번 호출되고, 그 뒤 요청마다 같은 인스턴스의 <code>service()</code>가 호출돼요."
 },
 {
  "n": 86,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "요청이 들어왔을 때 서블릿 인스턴스가 이미 있는지 확인하고, 없으면 만들어서 재사용하는 이유를 교안 필기는 어떤 패턴에 비유했나요?",
  "choices": [
   "싱글톤(인스턴스 하나), Flyweight(만든 것을 저장해 두고 재사용)",
   "Strategy, Observer",
   "Builder, Prototype",
   "Memento, Bridge"
  ],
  "ans": 0,
  "exp": "📝 필기: Servlet Context의 children(서블릿 이름 → 서블릿 인스턴스) Map에 저장해 두고 <b>재사용</b>해요. 하나만 만든다는 점에서 <b>싱글톤</b>, 만든 것을 pool에 두고 공유한다는 점에서 <b>Flyweight</b>를 떠올리게 해요."
 },
 {
  "n": 87,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "서블릿 인스턴스는 기본적으로 언제 만들어지나요?",
  "choices": [
   "Tomcat이 시작될 때 모든 서블릿이 미리",
   "요청이 올 때마다 새로",
   "destroy()가 호출된 직후",
   "해당 서블릿에 대한 첫 요청이 왔을 때(늦은 초기화)"
  ],
  "ans": 3,
  "exp": "📝 필기(p.62): “서블릿: 지연된 로딩 기본”. 첫 요청 때 로딩·생성·init()을 해요. 미리 만들고 싶으면 <code>@WebServlet(urlPatterns=..., loadOnStartup=1)</code>처럼 <code>loadOnStartup</code>을 줘요."
 },
 {
  "n": 88,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "JSP(Java Server Pages)를 서블릿과 비교한 교안 필기로 알맞은 것은?",
  "choices": [
   "Servlet: HTML 안에 JAVA, JSP: JAVA 안에 HTML",
   "Servlet: JAVA 안에 HTML, JSP: HTML 안에 JAVA",
   "둘 다 HTML만 쓴다",
   "JSP는 서블릿으로 바뀌지 않는다"
  ],
  "ans": 1,
  "exp": "📝 필기: Servlet은 자바 코드 안에서 <code>out.println(\"&lt;html&gt;\")</code>처럼 HTML을 쓰고, JSP는 HTML 안에 <code>&lt;% %&gt;</code>로 자바를 넣어요. JSP는 자동으로 서블릿으로 변환되고, ① 등록 ② URL 연결도 자동이에요."
 },
 {
  "n": 89,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "JSP에서 <code>&lt;%! ... %&gt;</code>와 <code>&lt;% ... %&gt;</code>의 차이로 알맞은 것은?",
  "choices": [
   "둘 다 같다",
   "<code>&lt;%! %&gt;</code>는 클래스 영역(멤버 선언), <code>&lt;% %&gt;</code>는 메서드 영역(<code>_jspService()</code> 내부)",
   "<code>&lt;%! %&gt;</code>는 주석, <code>&lt;% %&gt;</code>는 출력",
   "<code>&lt;%! %&gt;</code>는 import 전용"
  ],
  "ans": 1,
  "exp": "📝 필기: <code>&lt;%! ~ %&gt;</code> 클래스 영역, <code>&lt;% ~ %&gt;</code> 메서드 영역. 그래서 <code>getRandomInt()</code> 같은 메서드 선언은 <code>&lt;%! %&gt;</code> 안에, 지역 변수와 실행문은 <code>&lt;% %&gt;</code> 안에 써요."
 },
 {
  "n": 90,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "JSP의 <code>&lt;%=idx1%&gt;</code>는 변환된 서블릿 코드에서 무엇이 되나요?",
  "choices": [
   "<code>int idx1;</code>",
   "<code>request.setAttribute(\"idx1\", idx1);</code>",
   "<code>out.print(idx1);</code>",
   "주석"
  ],
  "ans": 2,
  "exp": "<code>&lt;%= 값 %&gt;</code>는 <b>표현식</b>으로, 값을 출력하는 <code>out.print(값)</code>으로 바뀌어요. 그래서 끝에 세미콜론을 쓰지 않아요. HTML 부분은 <code>out.write(\"...\")</code>로 바뀌어요(📝 필기: out.print로 바뀜)."
 },
 {
  "n": 91,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "<code>twoDice.jsp</code>에 처음 요청이 왔을 때 처리 과정으로 알맞은 것은?",
  "choices": [
   "twoDice.jsp → (변환) twoDice_jsp.java → (컴파일) twoDice_jsp.class → 인스턴스 생성 → _jspInit() → _jspService()",
   "twoDice.jsp를 그대로 브라우저로 보냄",
   "twoDice.jsp → twoDice.html 변환 후 응답",
   "twoDice_jsp.class → twoDice.jsp → twoDice_jsp.java"
  ],
  "ans": 0,
  "exp": "JSP는 <b>JspServlet</b>이 처리해요. 인스턴스가 없으면 JSP를 서블릿 소스(*.java)로 <b>변환</b>하고 <b>컴파일</b>해 인스턴스를 만들고 <code>_jspInit()</code>, 요청마다 <code>_jspService()</code>를 호출해요. 📝 필기: JSP(*.jsp) → Servlet(*.java)."
 },
 {
  "n": 92,
  "ch": 6,
  "lv": 3,
  "t": "mc",
  "q": "JSP를 수정한 직후 첫 요청이 평소보다 느린 이유는?",
  "choices": [
   "브라우저 캐시를 지워서",
   "JSP가 바뀌었으므로 다시 서블릿 소스로 변환하고 컴파일한 뒤 인스턴스를 만들어야 해서",
   "DB 연결을 다시 해서",
   "Tomcat이 재부팅되어서"
  ],
  "ans": 1,
  "exp": "JSP는 변환·컴파일된 서블릿 인스턴스를 재사용하는데, 파일이 바뀌면 변환·컴파일을 다시 해야 해서 첫 요청이 느려요. 두 번째 요청부터는 있는 인스턴스로 바로 <code>_jspService()</code>를 호출해요."
 },
 {
  "n": 93,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "JSP의 기본 객체(따로 선언하지 않아도 쓸 수 있는 객체)가 <b>아닌</b> 것은?",
  "choices": [
   "<code>request</code>",
   "<code>session</code>",
   "<code>model</code>",
   "<code>application</code>"
  ],
  "ans": 2,
  "exp": "JSP 기본 객체는 <code>request, response, session, application, config, page, pageContext, out, exception</code>이에요. 변환된 <code>_jspService()</code> 안에 지역 변수로 선언되어 있어서 그냥 쓸 수 있어요. <code>model</code>은 기본 객체가 아니에요."
 },
 {
  "n": 94,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "JSP 기본 객체와 타입을 잘못 짝지은 것은?",
  "choices": [
   "<code>page</code> — <code>javax.servlet.jsp.PageContext</code>",
   "<code>application</code> — <code>javax.servlet.ServletContext</code>",
   "<code>out</code> — <code>javax.servlet.jsp.JspWriter</code>",
   "<code>session</code> — <code>javax.servlet.http.HttpSession</code>"
  ],
  "ans": 0,
  "exp": "<code>page</code>는 JSP 페이지 객체 자신(<code>java.lang.Object</code>, <code>this</code>)이고, <code>PageContext</code> 타입은 <code>pageContext</code>예요."
 },
 {
  "n": 95,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "JSP 기본 객체 <code>exception</code>에 대한 교안 필기로 알맞은 것은?",
  "choices": [
   "모든 JSP에서 항상 쓸 수 있다",
   "에러 페이지에서만 쓸 수 있다",
   "서블릿에서만 쓸 수 있다",
   "예외를 발생시키는 객체다"
  ],
  "ans": 1,
  "exp": "📝 필기: “에러 페이지에서 가능”. <code>&lt;%@ page isErrorPage=\"true\" %&gt;</code>인 페이지에서 발생한 예외 객체를 담아요."
 },
 {
  "n": 96,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "유효 범위(scope)를 <b>넓은 것부터</b> 바르게 나열한 것은?",
  "choices": [
   "page → request → session → application",
   "session → application → page → request",
   "request → page → application → session",
   "application → session → request → page"
  ],
  "ans": 3,
  "exp": "📝 필기: Scope ① application ② session ③ request ④ page. application은 웹앱 전체, session은 한 클라이언트, request는 한 요청, page는 한 JSP 페이지 안이에요."
 },
 {
  "n": 97,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "유효 범위와 설명을 잘못 짝지은 것은?",
  "choices": [
   "pageContext — 1개 JSP 페이지, 해당 JSP 내부에서만 접근 가능",
   "application — 1개 JSP 페이지, 클라이언트마다 1개",
   "request — 1+개 JSP 페이지, 요청이 끝날 때까지(forward로 넘겨도 공유)",
   "session — n개 JSP 페이지, 로그인~로그아웃, 클라이언트마다 1개"
  ],
  "ans": 1,
  "exp": "application은 <b>context 전체</b>예요. Web Application 시작부터 종료까지, context 안 어디서나 접근 가능하고 <b>모든 클라이언트가 공유</b>하는 context마다 1개예요."
 },
 {
  "n": 98,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "로그인한 사용자의 아이디처럼 <b>한 클라이언트의 여러 요청</b>에서 계속 써야 하는 값을 저장하기에 알맞은 저장소는?",
  "choices": [
   "pageContext",
   "request",
   "session",
   "application"
  ],
  "ans": 2,
  "exp": "session은 클라이언트마다 1개라서 로그인~로그아웃 동안 그 사용자 정보를 저장하기 좋아요. application에 저장하면 <b>모든 사용자가 공유</b>해 버려요."
 },
 {
  "n": 99,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "application과 session 저장소를 쓸 때 주의할 점으로 알맞은 것은?",
  "choices": [
   "application은 모든 사용자가 공유하므로 공통 정보만 두고, session은 사용자마다 따로 생겨 서버 메모리를 쓰므로 꼭 필요한 것만 둔다",
   "application에는 사용자 개인 정보를 저장해도 된다",
   "session은 서버 부담이 전혀 없다",
   "request는 여러 요청에서 공유된다"
  ],
  "ans": 0,
  "exp": "application은 context마다 1개를 <b>모든 클라이언트가 공유</b>해요. 개인 정보를 넣으면 다른 사용자도 보게 돼요. session은 클라이언트마다 1개씩 서버에 생기니 많이 담을수록 서버 부담이 커져요. 그래서 가능하면 범위가 좁은 저장소(page·request)를 먼저 고려해요."
 },
 {
  "n": 100,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "4개 저장소(pageContext, request, session, application)에 공통으로 있는 속성 메서드가 <b>아닌</b> 것은?",
  "choices": [
   "<code>setAttribute(String name, Object value)</code>",
   "<code>getAttribute(String name)</code>",
   "<code>removeAttribute(String name)</code>",
   "<code>getParameter(String name)</code>"
  ],
  "ans": 3,
  "exp": "속성(attribute) 메서드는 <code>setAttribute, getAttribute, removeAttribute, getAttributeNames</code>예요. 📝 필기: 저장소는 Map처럼 (name, 값) 쌍. <code>getParameter</code>는 request의 요청 파라미터를 읽는 메서드예요."
 },
 {
  "n": 101,
  "ch": 6,
  "lv": 3,
  "t": "mc",
  "q": "<code>request.setAttribute(\"name\", \"남궁성\")</code> 후 <code>forward</code>로 넘긴 JSP에서는 값을 읽을 수 있지만, <code>redirect</code>로 이동한 JSP에서는 읽을 수 없는 이유는?",
  "choices": [
   "forward는 같은 request 객체를 넘기지만, redirect는 브라우저가 새로 요청해서 새 request 객체가 만들어지기 때문에",
   "redirect는 JSP를 쓸 수 없어서",
   "setAttribute는 forward에서만 동작해서",
   "redirect는 session을 지워서"
  ],
  "ans": 0,
  "exp": "request 저장소는 요청 하나가 끝나면 사라져요. forward는 서버 안에서 같은 요청을 넘기므로 공유되고, redirect는 요청이 2번이라 새 request예요."
 },
 {
  "n": 102,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "<code>@WebServlet</code>의 URL 패턴 4가지를 매칭 우선순위가 높은 것부터 나열한 것은?",
  "choices": [
   "default → extension → path → exact",
   "exact → path → extension → default",
   "path → exact → default → extension",
   "extension → exact → path → default"
  ],
  "ans": 1,
  "exp": "① exact mapping(<code>/login/hello.do</code>) ② path mapping(<code>/login/*</code>) ③ extension mapping(<code>*.do</code>) ④ default mapping(<code>/</code>) 순서로 먼저 맞는 것이 선택돼요."
 },
 {
  "n": 103,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "<code>/login/*</code> (path mapping)에 매칭되지 <b>않는</b> URL은? (context는 /ch2)",
  "choices": [
   "<code>http://localhost/ch2/login/</code>",
   "<code>http://localhost/ch2/login/hello</code>",
   "<code>http://localhost/ch2/hi.do</code>",
   "<code>http://localhost/ch2/login/test/</code>"
  ],
  "ans": 2,
  "exp": "path mapping은 <code>/login/</code>으로 시작하는 모든 경로에 맞아요. <code>/hi.do</code>는 <code>*.do</code>(extension mapping)에 맞아요."
 },
 {
  "n": 104,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "default mapping <code>/</code>의 역할로 알맞은 것은?",
  "choices": [
   "<code>/</code> 주소만 처리한다",
   "항상 가장 먼저 검사된다",
   "JSP만 처리한다",
   "다른 패턴 어디에도 맞지 않는 모든 요청을 처리한다"
  ],
  "ans": 3,
  "exp": "default mapping은 마지막에 남는 모든 요청을 받아요. Tomcat에서는 <code>DefaultServlet</code>이 정적 리소스를 찾고, 없으면 404를 보내요. 📝 필기: “404 Not Found 여기서 해줌.” Spring에서는 DispatcherServlet을 <code>/</code>에 매핑해요."
 },
 {
  "n": 105,
  "ch": 6,
  "lv": 3,
  "t": "mc",
  "q": "Servlet Context가 요청 URL에 맞는 서블릿을 찾는 방법으로 알맞은 것은?",
  "choices": [
   "servletMappings(URL 패턴 → 서블릿 이름)로 이름을 찾고, children(서블릿 이름 → 서블릿)에서 서블릿을 꺼낸다",
   "URL을 클래스 이름으로 바꿔 new 한다",
   "모든 서블릿을 차례로 호출해 본다",
   "web.xml만 읽는다"
  ],
  "ans": 0,
  "exp": "교안 p.63: <code>servletMappings</code>에 <code>/hello → com.fastcampus.ch2.HelloServlet</code>, <code>*.jsp → jsp</code>, <code>/ → default</code>가 있고, <code>children</code>에 서블릿 이름별 인스턴스(HelloServlet, JspServlet, DefaultServlet)가 있어요."
 },
 {
  "n": 106,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "EL(Expression Language)의 기본 모양은?",
  "choices": [
   "<code>&lt;%= 값 %&gt;</code>",
   "<code>${값}</code>",
   "<code>#{{값}}</code>",
   "<code>&lt;c:out&gt;</code>"
  ],
  "ans": 1,
  "exp": "EL은 <code>${ }</code>로 써요. 📝 필기: JSP의 <code>&lt;%= 값 %&gt;</code> → EL <code>${값}</code>, <code>&lt;% %&gt;</code> → JSTL <code>&lt;c:if&gt;</code>, <code>&lt;c:forEach&gt;</code>로 바꿔 JSP를 더 간단하게 써요."
 },
 {
  "n": 107,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "<code>request.setAttribute(\"person\", person)</code>을 했을 때, <code>person.getCar().getColor()</code>와 같은 값을 출력하는 EL은?",
  "choices": [
   "<code>${person.getCar.getColor}</code>",
   "<code>${request.person.car.color}</code>",
   "<code>${param.person.car.color}</code>",
   "<code>${person.car.color}</code>"
  ],
  "ans": 3,
  "exp": "EL에서는 getter를 <b>속성 이름</b>으로 줄여 써요. <code>getCar()</code> → <code>car</code>, <code>getColor()</code> → <code>color</code>. <code>${person.getCar().getColor()}</code>처럼 메서드 호출도 되지만 짧게 쓰는 게 보통이에요."
 },
 {
  "n": 108,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "요청 파라미터 <code>id</code>를 출력하는 EL로 알맞은 것은?",
  "choices": [
   "<code>${id}</code>",
   "<code>${requestScope.id}</code>",
   "<code>${param.id}</code>",
   "<code>${request.id}</code>"
  ],
  "ans": 2,
  "exp": "EL에서 요청 파라미터는 <code>${param.id}</code>예요(= <code>request.getParameter(\"id\")</code>). <code>${id}</code>나 <code>${requestScope.id}</code>는 <b>속성(attribute)</b>을 찾아요."
 },
 {
  "n": 109,
  "ch": 6,
  "lv": 3,
  "t": "mc",
  "q": "EL 식과 출력 결과를 잘못 짝지은 것은?",
  "choices": [
   "<code>${null+1}</code> → <code>null1</code>",
   "<code>${\"1\"+1}</code> → <code>2</code>",
   "<code>${\"1\"+=\"1\"}</code> → <code>11</code>",
   "<code>${\"2\">1}</code> → <code>true</code>"
  ],
  "ans": 0,
  "exp": "EL의 <code>+</code>는 <b>숫자 덧셈만</b> 해요. 문자열 \"1\"은 숫자로 바꿔 계산하고, null은 0으로 다뤄서 <code>${null+1}</code>은 <code>1</code>이에요. 문자열 연결은 <code>+=</code>를 써요."
 },
 {
  "n": 110,
  "ch": 6,
  "lv": 3,
  "t": "mc",
  "q": "EL 식 <code>${null}</code>, <code>${empty null}</code>, <code>${null==0}</code>의 출력을 차례로 쓴 것은?",
  "choices": [
   "<code>null</code>, <code>false</code>, <code>true</code>",
   "(아무것도 안 나옴), <code>true</code>, <code>false</code>",
   "<code>0</code>, <code>true</code>, <code>true</code>",
   "에러, 에러, 에러"
  ],
  "ans": 1,
  "exp": "EL은 null을 화면에 출력하지 않아요(빈 문자열). <code>empty null</code>은 true이고, <code>==</code> 비교에서 한쪽이 null이면 false예요. <code>empty</code>는 빈 컬렉션(<code>new ArrayList()</code>)에도 true예요."
 },
 {
  "n": 111,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "EL에서 <code>name == \"남궁성\"</code>과 같은 뜻의 연산자는?",
  "choices": [
   "<code>name ne \"남궁성\"</code>",
   "<code>name is \"남궁성\"</code>",
   "<code>name === \"남궁성\"</code>",
   "<code>name eq \"남궁성\"</code>"
  ],
  "ans": 3,
  "exp": "EL은 <code>==</code> 대신 <code>eq</code>, <code>!=</code> 대신 <code>ne</code>를 쓸 수 있어요. EL의 <code>==</code>는 문자열 내용을 비교(equals)해서 true가 나와요."
 },
 {
  "n": 112,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "JSTL 핵심 태그를 쓰려면 JSP 위에 무엇을 선언하나요?",
  "choices": [
   "<code>&lt;%@ page import=\"jstl\" %&gt;</code>",
   "<code>&lt;%@ include file=\"jstl.jsp\" %&gt;</code>",
   "<code>&lt;%@ taglib prefix=\"c\" uri=\"http://java.sun.com/jsp/jstl/core\" %&gt;</code>",
   "<code>&lt;jsp:useBean id=\"c\" /&gt;</code>"
  ],
  "ans": 2,
  "exp": "JSTL(JSP Standard Tag Library)은 <code>taglib</code> 지시자로 접두사(prefix)와 uri를 선언해요. 형식화 태그는 <code>prefix=\"fmt\" uri=\"http://java.sun.com/jsp/jstl/fmt\"</code>예요."
 },
 {
  "n": 113,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "다음 JSTL 코드의 출력은?",
  "code": "<c:set var=\"to\" value=\"5\"/>\n<c:forEach var=\"i\" begin=\"1\" end=\"${to}\">${i} </c:forEach>",
  "choices": [
   "<code>0 1 2 3 4</code>",
   "<code>1 2 3 4</code>",
   "<code>1 2 3 4 5</code>",
   "<code>5</code>"
  ],
  "ans": 2,
  "exp": "<code>begin=\"1\" end=\"${to}\"</code>이므로 1부터 5까지 <b>end를 포함</b>해서 반복해요."
 },
 {
  "n": 114,
  "ch": 6,
  "lv": 3,
  "t": "mc",
  "q": "<code>&lt;c:forEach var=\"elem\" items=\"${arr}\" varStatus=\"status\"&gt;</code>에서 첫 번째 반복의 <code>${status.count}</code>와 <code>${status.index}</code>는?",
  "choices": [
   "1, 0",
   "1, 1",
   "0, 0",
   "0, 1"
  ],
  "ans": 0,
  "exp": "<code>count</code>는 1부터 세는 반복 횟수, <code>index</code>는 0부터 시작하는 위치예요. 교안 예제는 <code>${status.count}. arr[${status.index}]=${elem}</code>로 <code>1. arr[0]=10</code>처럼 출력해요."
 },
 {
  "n": 115,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "자바의 if~else if~else에 해당하는 JSTL 태그는?",
  "choices": [
   "<code>&lt;c:if&gt;</code>만 여러 번",
   "<code>&lt;c:choose&gt;</code> + <code>&lt;c:when&gt;</code> + <code>&lt;c:otherwise&gt;</code>",
   "<code>&lt;c:switch&gt;</code>",
   "<code>&lt;c:forEach&gt;</code>"
  ],
  "ans": 1,
  "exp": "<code>&lt;c:if&gt;</code>는 else가 없어서, 여러 갈래는 <code>&lt;c:choose&gt;</code> 안에 <code>&lt;c:when test=\"...\"&gt;</code>들과 <code>&lt;c:otherwise&gt;</code>를 써요."
 },
 {
  "n": 116,
  "ch": 6,
  "lv": 3,
  "t": "mc",
  "q": "<code>msg=${param.msg}</code> 대신 <code>msg=&lt;c:out value=\"${param.msg}\"/&gt;</code>를 쓰는 이유는?",
  "choices": [
   "더 빨라서",
   "null을 출력하려고",
   "EL을 쓸 수 없어서",
   "값에 들어 있는 &lt;, &gt; 같은 HTML 특수 문자를 이스케이프해서, 사용자가 보낸 태그·스크립트가 실행되지 않게 하려고"
  ],
  "ans": 3,
  "exp": "<code>&lt;c:out&gt;</code>은 기본으로 HTML 특수 문자를 <code>&amp;lt;</code> 등으로 바꿔 출력해요. 사용자 입력을 그대로 출력하면 <code>&lt;script&gt;</code>가 실행될 수 있어서(XSS) 안전하게 출력할 때 써요."
 },
 {
  "n": 117,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "Filter의 용도로 알맞은 것은?",
  "choices": [
   "DB 테이블 생성",
   "HTML 디자인",
   "쿠키 암호화만 담당",
   "공통적인 요청 전처리와 응답 후처리(로깅, 인코딩 등)"
  ],
  "ans": 3,
  "exp": "여러 서블릿에 똑같이 들어가는 전처리·후처리 코드를 Filter로 분리해요. 서블릿은 핵심 처리만 하면 돼요."
 },
 {
  "n": 118,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "Filter의 <code>doFilter()</code>에서 <code>chain.doFilter(request, response)</code>가 하는 일은?",
  "choices": [
   "다음 필터를 호출하고, 다음 필터가 없으면 서블릿을 호출한다",
   "필터를 종료한다",
   "응답을 바로 브라우저로 보낸다",
   "request를 복사한다"
  ],
  "ans": 0,
  "exp": "<code>chain.doFilter()</code> 앞이 <b>전처리</b>, 뒤가 <b>후처리</b>예요. 필터가 여러 개면 Filter1 → Filter2 → 서블릿 순으로 들어갔다가 반대로 나와요. 📝 필기: “Chain of Responsibility” 디자인 패턴, 연결 리스트처럼 연결."
 },
 {
  "n": 119,
  "ch": 6,
  "lv": 3,
  "t": "mc",
  "q": "Filter의 <code>doFilter()</code>에서 <code>chain.doFilter()</code>를 호출하지 않으면 어떻게 되나요?",
  "choices": [
   "자동으로 서블릿이 호출된다",
   "다음 필터와 서블릿이 호출되지 않는다",
   "컴파일 에러가 난다",
   "다음 요청 때 두 번 호출된다"
  ],
  "ans": 1,
  "exp": "호출을 넘기지 않으면 체인이 거기서 끊겨 서블릿이 실행되지 않아요. 로그인 확인 필터처럼 일부러 막을 때 이 성질을 써요."
 },
 {
  "n": 120,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "<code>@WebFilter(urlPatterns=\"/*\")</code>의 의미는?",
  "choices": [
   "/ 주소에만 필터 적용",
   "*.jsp에만 적용",
   "모든 요청에 필터 적용",
   "필터를 끈다"
  ],
  "ans": 2,
  "exp": "교안 주석: “필터를 적용할 요청의 패턴 지정 — 모든 요청에 필터 적용”. <code>/*</code>는 모든 경로예요."
 },
 {
  "n": 121,
  "ch": 6,
  "lv": 2,
  "t": "self",
  "q": "요청마다 처리 시간을 재서 <code>[요청 URI] 소요시간=OOms</code>를 출력하는 필터 <code>PerformanceFilter</code>의 <code>doFilter()</code>를 작성하세요.",
  "answer": "public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)\n        throws IOException, ServletException {\n    // 1. 전처리\n    long startTime = System.currentTimeMillis();\n    // 2. 서블릿 또는 다음 필터 호출\n    chain.doFilter(request, response);\n    // 3. 후처리\n    System.out.print(\"[\" + ((HttpServletRequest)request).getRequestURI() + \"]\");\n    System.out.println(\" 소요시간=\" + (System.currentTimeMillis() - startTime) + \"ms\");\n}",
  "kw": [
   "currentTimeMillis",
   "chain.doFilter",
   "전처리",
   "후처리",
   "HttpServletRequest 형변환",
   "getRequestURI"
  ],
  "exp": "<code>ServletRequest</code>에는 <code>getRequestURI()</code>가 없어서 <code>HttpServletRequest</code>로 형변환해요."
 },
 {
  "n": 122,
  "ch": 6,
  "lv": 2,
  "t": "self",
  "q": "<code>/hello</code>에 매핑되고 init·service·destroy가 호출될 때 각각 콘솔에 메시지를 찍는 서블릿 <code>HelloServlet</code>을 작성하세요.",
  "answer": "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    public void init() throws ServletException {\n        System.out.println(\"[HelloServlet] init()\");\n    }\n    @Override\n    public void service(HttpServletRequest request, HttpServletResponse response) {\n        System.out.println(\"[HelloServlet] service()\");\n    }\n    @Override\n    public void destroy() {\n        System.out.println(\"[HelloServlet] destroy()\");\n    }\n}",
  "kw": [
   "@WebServlet(\"/hello\")",
   "extends HttpServlet",
   "init",
   "service",
   "destroy"
  ]
 },
 {
  "n": 123,
  "ch": 6,
  "lv": 3,
  "t": "self",
  "q": "다음 스크립틀릿 코드를 JSTL과 EL로 바꿔 쓰세요.",
  "code": "<%\n    String msg = request.getParameter(\"msg\");\n    if(msg != null) {\n%>\n    msg=<%=msg%>\n<%\n    } else {\n%>\n    메시지가 없습니다.\n<%\n    }\n%>",
  "answer": "<c:if test=\"${param.msg != null}\">\n    msg=${param.msg}\n</c:if>\n<c:if test=\"${param.msg == null}\">\n    메시지가 없습니다.\n</c:if>\n\n또는\n<c:choose>\n    <c:when test=\"${param.msg != null}\">msg=${param.msg}</c:when>\n    <c:otherwise>메시지가 없습니다.</c:otherwise>\n</c:choose>",
  "kw": [
   "c:if",
   "test",
   "${param.msg}",
   "!= null",
   "c:choose"
  ]
 },
 {
  "n": 124,
  "ch": 6,
  "lv": 2,
  "t": "self",
  "q": "JSP 페이지가 처음 요청될 때부터 응답까지 처리 과정을 순서대로 설명하세요.",
  "answer": "1. *.jsp 요청은 JspServlet이 받는다.\n2. 해당 JSP의 서블릿 인스턴스가 없으면 JSP를 서블릿 소스(twoDice_jsp.java)로 변환한다.\n3. 소스를 컴파일해 클래스 파일(twoDice_jsp.class)을 만든다.\n4. 인스턴스를 생성하고 _jspInit()을 호출한다.\n5. _jspService()를 호출해 응답한다. 다음 요청부터는 있는 인스턴스의 _jspService()만 호출한다.",
  "kw": [
   "JspServlet",
   "변환",
   "컴파일",
   "_jspInit",
   "_jspService",
   "인스턴스 재사용"
  ]
 },
 {
  "n": 125,
  "ch": 7,
  "lv": 1,
  "t": "mc",
  "q": "<code>@RequestParam</code>의 역할로 알맞은 것은?",
  "choices": [
   "응답 헤더를 만드는 애너테이션",
   "Model에 값을 저장하는 애너테이션",
   "요청의 파라미터를 연결할 매개변수에 붙이는 애너테이션",
   "URL과 메서드를 연결하는 애너테이션"
  ],
  "ans": 2,
  "exp": "교안 정의: <b>요청의 파라미터를 연결할 매개변수에 붙이는 애너테이션</b>. <code>@RequestParam(name=\"year\") String year</code>처럼 써요."
 },
 {
  "n": 126,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "다음 메서드에 <code>/requestParam2</code>(파라미터 없음)로 요청하면 <code>year</code>는?",
  "code": "@RequestMapping(\"/requestParam2\")\npublic String main2(String year) {\n    System.out.printf(\"[%s]year=[%s]%n\", new Date(), year);\n    return \"yoil\";\n}",
  "choices": [
   "<code>\"\"</code>(빈 문자열)",
   "<code>null</code>",
   "400 Bad Request",
   "500 에러"
  ],
  "ans": 1,
  "exp": "애너테이션이 없는 <code>String year</code>는 <code>@RequestParam(name=\"year\", required=false)</code>와 같아요. 파라미터가 없으면 <code>null</code>, <code>?year</code>처럼 이름만 있으면 빈 문자열 <code>\"\"</code>이에요."
 },
 {
  "n": 127,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "다음 메서드에 <code>/requestParam3</code>(파라미터 없음)으로 요청하면?",
  "code": "@RequestMapping(\"/requestParam3\")\npublic String main3(@RequestParam String year) { ... }",
  "choices": [
   "year=null로 실행된다",
   "year=\"\"로 실행된다",
   "500 에러 — NullPointerException",
   "400 Bad Request — required=true인데 파라미터가 없어서"
  ],
  "ans": 3,
  "exp": "<code>@RequestParam</code>만 붙이면 <code>required=true</code>가 기본값이에요. 필수 파라미터가 없으니 클라이언트 잘못(400)이에요. <code>?year</code>로 요청하면 이름은 있으니 year=\"\"로 실행돼요."
 },
 {
  "n": 128,
  "ch": 7,
  "lv": 3,
  "t": "mc",
  "q": "다음 메서드에 <code>/requestParam8</code>(파라미터 없음)로 요청하면?",
  "code": "@RequestMapping(\"/requestParam8\")\npublic String main8(@RequestParam(required=false) int year) { ... }",
  "choices": [
   "500 에러 — IllegalStateException: null을 int로 바꿀 수 없음",
   "year=0으로 실행된다",
   "400 Bad Request",
   "year=null로 실행된다"
  ],
  "ans": 0,
  "exp": "required=false라 파라미터가 없으면 null을 넣으려 하는데, 기본형 <code>int</code>는 null을 받을 수 없어서 <b>500 IllegalStateException</b>이 나요. 서버 쪽 코드(설계) 문제라 5xx예요."
 },
 {
  "n": 129,
  "ch": 7,
  "lv": 3,
  "t": "mc",
  "q": "위 <code>main8</code>(required=false, int year)에 <code>/requestParam8?year</code>로 요청하면?",
  "choices": [
   "year=0",
   "500 IllegalStateException",
   "400 Bad Request — 빈 문자열을 int로 바꾸다 NumberFormatException",
   "year=null"
  ],
  "ans": 2,
  "exp": "이번엔 값이 <code>\"\"</code>로 들어와서 int로 <b>변환</b>하다 실패해요. 잘못된 값을 보낸 클라이언트 쪽 문제라 <b>400 Bad Request</b>(nested exception: NumberFormatException)예요."
 },
 {
  "n": 130,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "<code>@RequestParam(required=true) int year</code>에 파라미터 없이 요청했을 때의 결과는?",
  "choices": [
   "400 Bad Request — Required int parameter 'year' is not present",
   "500 IllegalStateException",
   "year=0",
   "year=-1"
  ],
  "ans": 0,
  "exp": "필수 파라미터가 없으면 400이에요. 교안 p.72: <code>---&gt;&gt; 400 Bad Request, Required int parameter 'year' is not present</code>."
 },
 {
  "n": 131,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "파라미터가 없거나 빈 값일 때 1을 쓰도록 하는 코드로 알맞은 것은?",
  "choices": [
   "<code>@RequestParam(required=false) int year = 1</code>",
   "<code>@RequestParam(required=false, defaultValue=\"1\") int year</code>",
   "<code>@RequestParam(defaultValue=1) int year</code>",
   "<code>@RequestParam(value=\"1\") int year</code>"
  ],
  "ans": 1,
  "exp": "<code>defaultValue</code>는 문자열로 줘요. 교안 p.73: <code>/requestParam11</code> → year=1, <code>/requestParam11?year</code> → year=1. 필수가 아닌 기본형 매개변수에는 defaultValue를 주는 게 안전해요."
 },
 {
  "n": 132,
  "ch": 7,
  "lv": 1,
  "t": "mc",
  "q": "<code>@ModelAttribute</code>의 역할로 알맞은 것은?",
  "choices": [
   "요청 파라미터 하나를 읽는 애너테이션",
   "뷰 이름을 정하는 애너테이션",
   "세션에 저장하는 애너테이션",
   "적용 대상을 Model의 속성으로 자동 추가해 주는 애너테이션"
  ],
  "ans": 3,
  "exp": "교안 정의: 적용 대상을 <b>Model의 속성으로 자동 추가</b>해 주는 애너테이션. <b>반환 타입</b> 또는 컨트롤러 메서드의 <b>매개변수</b>에 붙일 수 있어요."
 },
 {
  "n": 133,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "<code>public String main(@ModelAttribute MyDate date, Model m)</code>에서 date는 Model에 어떤 이름으로 저장되나요?",
  "choices": [
   "<code>myDate</code>",
   "<code>date</code>",
   "<code>MyDate</code>",
   "저장되지 않는다"
  ],
  "ans": 0,
  "exp": "이름을 안 주면 <b>타입 이름의 첫 글자를 소문자</b>로 바꾼 <code>myDate</code>로 저장돼요. 교안 주석: <code>@ModelAttribute(\"myDate\") MyDate date</code>와 위와 동일. 그래서 <code>m.addAttribute(\"myDate\", date)</code>를 안 써도 돼요."
 },
 {
  "n": 134,
  "ch": 7,
  "lv": 3,
  "t": "mc",
  "q": "다음 코드에서 <code>getYoil</code>에 붙은 <code>@ModelAttribute(\"yoil\")</code>의 효과는?",
  "code": "private @ModelAttribute(\"yoil\") char getYoil(MyDate date) {\n    return getYoil(date.getYear(), date.getMonth(), date.getDay());\n}",
  "choices": [
   "getYoil을 URL로 호출할 수 있게 된다",
   "컨트롤러 메서드보다 먼저 호출되어 반환값이 Model에 \"yoil\"이라는 이름으로 저장된다",
   "yoil을 세션에 저장한다",
   "아무 효과 없다"
  ],
  "ans": 1,
  "exp": "메서드(반환 타입)에 <code>@ModelAttribute</code>를 붙이면 그 컨트롤러의 요청 처리 전에 호출되어 반환값이 Model에 자동으로 추가돼요. 그래서 컨트롤러에서 <code>m.addAttribute(\"yoil\", yoil)</code>을 안 해도 돼요."
 },
 {
  "n": 135,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "<code>/getYoilMVC5?year=2021&month=10&day=1</code> 요청에서 <code>@ModelAttribute MyDate date</code>에 값을 채워 주는 과정의 이름과 단계로 알맞은 것은?",
  "choices": [
   "DispatcherServlet — 1. 로그인 2. 세션 생성",
   "JspServlet — 1. 변환 2. 컴파일",
   "Filter — 1. 전처리 2. 후처리",
   "WebDataBinder — 1. 타입 변환 2. 데이터 검증, 결과는 BindingResult에"
  ],
  "ans": 3,
  "exp": "<b>WebDataBinder</b>가 파라미터 (\"year\",\"2021\") 등을 MyDate의 year·month·day에 바인딩하면서 ① 타입 변환 ② 데이터 검증을 하고, 에러는 <b>BindingResult</b>에 담아요."
 },
 {
  "n": 136,
  "ch": 7,
  "lv": 3,
  "t": "mc",
  "q": "<code>main(@ModelAttribute MyDate date, BindingResult result)</code>처럼 BindingResult를 매개변수로 받으면 무엇이 달라지나요?",
  "choices": [
   "BindingResult는 쓸 수 없다",
   "항상 400 에러가 난다",
   "바인딩 에러가 나도 바로 400 에러가 나지 않고, 컨트롤러가 result로 에러를 확인해 직접 처리할 수 있다",
   "MyDate가 세션에 저장된다"
  ],
  "ans": 2,
  "exp": "BindingResult가 없으면 변환 실패 시 예외로 400이 나지만, 바로 뒤에 BindingResult를 두면 에러가 거기에 담기고 메서드가 실행돼요. <code>result.hasErrors()</code>로 확인해요. BindingResult는 바인딩할 객체 <b>바로 뒤</b>에 와야 해요."
 },
 {
  "n": 137,
  "ch": 7,
  "lv": 2,
  "t": "self",
  "q": "<code>/requestParam11</code>로 요청하든 <code>/requestParam11?year</code>로 요청하든 year가 1이 되도록 매개변수를 선언한 메서드를 작성하세요. year의 타입은 int예요.",
  "answer": "@RequestMapping(\"/requestParam11\")\npublic String main11(@RequestParam(required=false, defaultValue=\"1\") int year) {\n    System.out.printf(\"[%s]year=[%s]%n\", new Date(), year);\n    return \"yoil\";\n}",
  "kw": [
   "@RequestParam",
   "required=false",
   "defaultValue=\"1\"",
   "int year"
  ]
 },
 {
  "n": 138,
  "ch": 7,
  "lv": 3,
  "t": "self",
  "q": "아래 <code>@RequestParam</code> 선언과 요청 URL 결과표를 채우세요. (결과는 year 값 또는 응답 코드)",
  "code": "1) String year\n2) @RequestParam String year\n3) @RequestParam(required=false) int year\n4) @RequestParam(required=true) int year\n5) @RequestParam(required=false, defaultValue=\"1\") int year\n\n요청: (가) 파라미터 없음   (나) ?year",
  "answer": "1) String year (애너테이션 없음): 없음 → null, ?year → \"\"\n2) @RequestParam String year: 없음 → 400, ?year → \"\"\n3) @RequestParam(required=false) int year: 없음 → 500(IllegalStateException), ?year → 400(NumberFormatException)\n4) @RequestParam(required=true) int year: 없음 → 400, ?year → 400\n5) @RequestParam(required=false, defaultValue=\"1\") int year: 없음 → 1, ?year → 1",
  "kw": [
   "null",
   "\"\"",
   "400",
   "500",
   "defaultValue"
  ],
  "exp": "정리: 값이 <b>없어서</b> 필수 위반이면 400, 기본형에 null을 넣으려다 실패하면 500, 변환 실패는 400이에요."
 },
 {
  "n": 139,
  "ch": 7,
  "lv": 2,
  "t": "self",
  "q": "<code>@ModelAttribute</code>를 써서 아래 메서드를 짧게 고쳐 쓰세요. (date를 Model에 직접 넣는 코드를 없애요.)",
  "code": "@RequestMapping(\"/getYoilMVC5\")\npublic String main(MyDate date, Model m) {\n    char yoil = getYoil(date);\n    m.addAttribute(\"myDate\", date);\n    m.addAttribute(\"yoil\", yoil);\n    return \"yoil\";\n}",
  "answer": "@RequestMapping(\"/getYoilMVC5\")\npublic String main(@ModelAttribute MyDate date, Model m) {\n    char yoil = getYoil(date);\n    m.addAttribute(\"yoil\", yoil);\n    return \"yoil\";\n}\n// date는 \"myDate\"라는 이름으로 Model에 자동 저장된다.",
  "kw": [
   "@ModelAttribute",
   "myDate",
   "자동 저장"
  ],
  "exp": "참고로 MyDate 같은 참조형 매개변수는 <code>@ModelAttribute</code>를 생략해도 똑같이 동작해요."
 },
 {
  "n": 140,
  "ch": 8,
  "lv": 1,
  "t": "mc",
  "q": "redirect의 요청·응답 횟수로 알맞은 것은?",
  "choices": [
   "요청 2번, 응답 2번",
   "요청 1번, 응답 1번",
   "요청 1번, 응답 2번",
   "요청 2번, 응답 1번"
  ],
  "ans": 0,
  "exp": "📝 필기: redirect ① 요청 2번 ② 응답 2번. 첫 응답(302)이 “다른 곳으로 다시 요청하라”고 알려 주면 브라우저가 새로 요청해요."
 },
 {
  "n": 141,
  "ch": 8,
  "lv": 1,
  "t": "mc",
  "q": "forward의 요청·응답 횟수로 알맞은 것은?",
  "choices": [
   "요청 2번, 응답 2번",
   "요청 1번, 응답 1번",
   "요청 1번, 응답 2번",
   "요청 2번, 응답 1번"
  ],
  "ans": 1,
  "exp": "📝 필기: forward 요청 1번, 응답 1번. 서버 안에서 다른 JSP/서블릿으로 처리를 넘겨(전달) 그쪽이 응답해요."
 },
 {
  "n": 142,
  "ch": 8,
  "lv": 1,
  "t": "mc",
  "q": "redirect 응답 메시지의 상태 코드와, 다시 요청할 주소를 담는 헤더는?",
  "choices": [
   "200, Content-Type",
   "404, Host",
   "302, Location",
   "500, Referer"
  ],
  "ans": 2,
  "exp": "<code>HTTP/1.1 302</code> + <code>Location: /ch2/login.jsp</code>예요. 바디는 비어 있어요(<code>Content-Length: 0</code>). 브라우저는 Location 주소로 자동으로 다시 요청해요."
 },
 {
  "n": 143,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "write.jsp에 요청했는데 login.jsp로 redirect 되었어요. 브라우저 주소창에 마지막으로 보이는 주소는?",
  "choices": [
   "/ch2/write.jsp",
   "주소창이 비어 있다",
   "/ch2/write.jsp?redirect=login.jsp",
   "/ch2/login.jsp"
  ],
  "ans": 3,
  "exp": "redirect는 브라우저가 Location의 주소로 <b>새로 요청</b>하기 때문에 주소창이 <code>/ch2/login.jsp</code>로 바뀌어요. 📝 필기: 3번째 요청은 ‘자동 요청’."
 },
 {
  "n": 144,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "write.jsp에서 login.jsp로 forward 했을 때 브라우저 주소창의 주소는?",
  "choices": [
   "/ch2/login.jsp로 바뀜",
   "/ch2/write.jsp 그대로",
   "/ch2/forward",
   "주소창이 비어 있다"
  ],
  "ans": 1,
  "exp": "forward는 서버 안에서만 넘기므로 브라우저는 모른 채 <code>/ch2/write.jsp</code>에 대한 응답을 받아요. 주소는 그대로예요."
 },
 {
  "n": 145,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "redirect와 forward의 비교로 <b>틀린</b> 것은?",
  "choices": [
   "forward는 브라우저에게 302 응답을 보낸다",
   "redirect는 새 요청이라 request 객체가 새로 만들어진다",
   "forward는 같은 request 객체를 다음 JSP와 공유한다",
   "redirect는 다른 웹 서버의 주소로도 보낼 수 있다"
  ],
  "ans": 0,
  "exp": "302를 보내는 건 redirect예요. forward는 서버 내부에서 처리를 넘기고, 최종 결과만 한 번 응답해요."
 },
 {
  "n": 146,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "교안 필기의 ‘연결 → 이동’ 방법들로 알맞은 것은?",
  "choices": [
   "DB 조인",
   "import 문",
   "URL 직접 입력, &lt;a&gt; 링크, &lt;form&gt; 전송, redirect & forward",
   "@Autowired"
  ],
  "ans": 2,
  "exp": "📝 필기(p.78): 연결(이동) 방법 — URL 직접 입력(브라우저 주소창), <code>&lt;a&gt;</code>(링크), <code>&lt;form&gt;</code>, redirect & forward. 앞의 셋은 사용자가 하고, redirect·forward는 서버가 이동시켜요."
 },
 {
  "n": 147,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "컨트롤러가 <code>return \"redirect:/register/add\";</code>를 반환하면 이를 처리하는 View는?",
  "choices": [
   "JstlView",
   "InternalResourceView",
   "ModelAndView",
   "RedirectView"
  ],
  "ans": 3,
  "exp": "<code>redirect:</code> 접두사가 붙으면 DispatcherServlet이 <b>RedirectView</b>를 써서 302 응답을 만들어요. 앞에 context path(/ch2)도 붙여 줘서 Location은 <code>/ch2/register/add</code>가 돼요."
 },
 {
  "n": 148,
  "ch": 8,
  "lv": 3,
  "t": "mc",
  "q": "다음 코드에서 사용자 입력이 잘못되어 redirect 할 때, Location 헤더 모양으로 알맞은 것은?",
  "code": "@PostMapping(\"/register/save\")\npublic String save(User user, Model m) throws Exception {\n    if(!isValid(user)) {\n        String msg = URLEncoder.encode(\"id를 잘못입력하셨습니다.\", \"utf-8\");\n        m.addAttribute(\"msg\", msg);\n        return \"redirect:/register/add\";\n    }\n    ...\n}",
  "choices": [
   "<code>Location: /ch2/register/add?msg=id%EB%A5%BC+...</code> (Model의 msg가 쿼리 스트링으로 붙음)",
   "<code>Location: /ch2/register/add</code> (msg는 사라짐)",
   "<code>Location: /register/add#msg</code>",
   "redirect할 때 Model을 쓰면 에러"
  ],
  "ans": 0,
  "exp": "redirect는 새 요청이라 Model이 그대로 전달되지 않아요. 대신 RedirectView가 Model의 값을 <b>쿼리 스트링</b>으로 붙여 줘요(교안 p.80). 한글이라 미리 <code>URLEncoder.encode(..., \"utf-8\")</code>로 인코딩했어요."
 },
 {
  "n": 149,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "컨트롤러가 <code>return \"registerForm\";</code>을 반환했을 때의 처리로 알맞은 것은?",
  "choices": [
   "RedirectView가 302를 보낸다",
   "InternalResourceView가 다시 컨트롤러를 호출한다",
   "브라우저가 registerForm으로 다시 요청한다",
   "JstlView가 <code>/WEB-INF/views/registerForm.jsp</code>로 화면을 만들어 응답한다"
  ],
  "ans": 3,
  "exp": "접두사 없는 뷰 이름은 뷰 리졸버가 <code>/WEB-INF/views/</code> + 이름 + <code>.jsp</code>로 바꾸고 <b>JstlView</b>가 그 JSP로 응답을 만들어요(교안 p.81~83)."
 },
 {
  "n": 150,
  "ch": 8,
  "lv": 3,
  "t": "mc",
  "q": "<code>return \"forward:/register/add\";</code>의 처리 흐름으로 알맞은 것은?",
  "choices": [
   "RedirectView → 302 → 브라우저가 /register/add 재요청",
   "InternalResourceView가 /register/add로 forward → DispatcherServlet → 컨트롤러가 registerForm 반환 → JstlView → registerForm.jsp 응답",
   "JstlView가 /register/add.jsp를 바로 응답",
   "에러: forward:는 쓸 수 없다"
  ],
  "ans": 1,
  "exp": "<code>forward:</code>는 <b>InternalResourceView</b>가 처리해요. 서버 안에서 <code>/register/add</code>로 넘기면 그 URL에 매핑된 컨트롤러가 다시 실행되고, 거기서 반환한 registerForm을 JstlView가 응답해요(교안 p.84~87). 요청·응답은 한 번이에요."
 },
 {
  "n": 151,
  "ch": 8,
  "lv": 3,
  "t": "mc",
  "q": "교안 p.88 forward 예시에서 <code>request.setAttribute(\"data\", userList)</code>를 하는 이유는?",
  "choices": [
   "세션에 저장하려고",
   "redirect 할 때 쿼리 스트링으로 보내려고",
   "forward 된 곳(pdfView 등)에서도 같은 request를 쓰므로 거기서 data를 꺼내 쓸 수 있게 하려고",
   "DB에 저장하려고"
  ],
  "ans": 2,
  "exp": "교안 주석: “request에 저장하면, forward된 곳에서 사용 가능”. type 값에 따라 <code>forward:/pdfView</code>, <code>forward:/csvView</code>, <code>forward:/txtView</code>로 넘겨 같은 데이터를 다른 형식으로 보여 줘요."
 },
 {
  "n": 152,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "글 저장(POST) 후 목록 화면으로 보낼 때 redirect를 쓰는 것이 좋은 이유로 알맞은 것은?",
  "choices": [
   "forward보다 빨라서",
   "redirect는 데이터를 더 많이 보낼 수 있어서",
   "forward는 POST를 지원하지 않아서",
   "forward면 주소가 저장 요청 그대로라 새로고침하면 같은 글이 또 저장될 수 있는데, redirect하면 목록 주소로 새 GET 요청이 되어 이 문제가 사라져서"
  ],
  "ans": 3,
  "exp": "redirect하면 마지막 요청이 목록 조회(GET)가 되어 새로고침해도 저장이 반복되지 않아요. 상태를 바꾸는 요청 뒤에는 redirect, 같은 요청 안에서 처리를 나눌 때는 forward를 써요."
 },
 {
  "n": 153,
  "ch": 8,
  "lv": 2,
  "t": "self",
  "q": "redirect와 forward의 차이를 요청 횟수, 주소창, request 객체 공유 측면에서 설명하세요.",
  "answer": "redirect: 요청 2번·응답 2번. 서버가 302와 Location을 보내면 브라우저가 새로 요청하므로 주소창이 바뀌고, request 객체가 새로 만들어져 공유되지 않는다.\nforward: 요청 1번·응답 1번. 서버 안에서 다른 곳으로 처리를 넘기므로 주소창은 그대로이고, 같은 request 객체를 공유한다.",
  "kw": [
   "요청 2번",
   "302",
   "Location",
   "주소창",
   "request 공유"
  ]
 },
 {
  "n": 154,
  "ch": 8,
  "lv": 2,
  "t": "self",
  "q": "회원 가입 저장(<code>/register/save</code>)에서 user가 유효하지 않으면 메시지 \"id를 잘못입력하셨습니다.\"를 담아 <code>/register/add</code>로 redirect하는 코드를 작성하세요.",
  "answer": "@PostMapping(\"/register/save\")\npublic String save(User user, Model m) throws Exception {\n    if(!isValid(user)) {\n        String msg = URLEncoder.encode(\"id를 잘못입력하셨습니다.\", \"utf-8\");\n        m.addAttribute(\"msg\", msg);\n        return \"redirect:/register/add\";\n    }\n    return \"registerInfo\";\n}",
  "kw": [
   "@PostMapping",
   "URLEncoder.encode",
   "addAttribute(\"msg\"",
   "redirect:/register/add"
  ]
 },
 {
  "n": 155,
  "ch": 9,
  "lv": 1,
  "t": "mc",
  "q": "쿠키(Cookie)의 정의로 알맞은 것은?",
  "choices": [
   "서버에 저장되는 사용자 정보 객체",
   "HTML 태그의 한 종류",
   "이름과 값의 쌍으로 저장된 작은 정보로, 서버가 만들어 보내고 브라우저에 저장된다",
   "HTTP 상태 코드"
  ],
  "ans": 2,
  "exp": "쿠키는 <b>이름=값</b> 쌍의 정보예요. 서버에서 생성해 응답으로 전송하고 브라우저에 저장돼요. 📝 필기: 클라이언트 식별 가능. 웹 서버는 누군지 모르니(stateless) 식별하려고 쿠키를 써요."
 },
 {
  "n": 156,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "쿠키 이름과 값에 대한 규칙으로 알맞은 것은?",
  "choices": [
   "이름에 한글을 그대로 쓸 수 있다",
   "이름은 알파벳과 숫자만, 값은 공백·세미콜론을 제외한 아스키 문자. 한글은 URL 인코딩/디코딩이 필요하다",
   "값에는 세미콜론을 자유롭게 쓸 수 있다",
   "이름과 값 모두 숫자만 된다"
  ],
  "ans": 1,
  "exp": "교안: 쿠키의 이름은 알파벳과 숫자만, 값은 공백과 세미콜론을 제외한 아스키 문자 가능, 한글은 URL 인코딩/디코딩 필요."
 },
 {
  "n": 157,
  "ch": 9,
  "lv": 1,
  "t": "mc",
  "q": "쿠키를 만들어 응답에 담는 코드로 알맞은 것은?",
  "choices": [
   "<code>Cookie cookie = new Cookie(\"id\", \"asdf\"); response.addCookie(cookie);</code>",
   "<code>request.addCookie(new Cookie(\"id\", \"asdf\"));</code>",
   "<code>session.setAttribute(\"id\", \"asdf\");</code>",
   "<code>response.setHeader(\"Cookie\", \"id=asdf\");</code>"
  ],
  "ans": 0,
  "exp": "쿠키는 서버가 만들어 <b>응답</b>에 추가해요(<code>response.addCookie</code>). 그러면 응답 헤더에 <code>Set-Cookie: id=asdf</code>가 들어가요."
 },
 {
  "n": 158,
  "ch": 9,
  "lv": 1,
  "t": "mc",
  "q": "<code>cookie.setMaxAge(60*60*24);</code>의 의미는?",
  "choices": [
   "쿠키를 24번까지 쓸 수 있다",
   "쿠키 크기를 86400바이트로 제한한다",
   "유효 기간을 하루(86400초)로 설정한다",
   "24시간 뒤에 서버가 쿠키를 다시 보낸다"
  ],
  "ans": 2,
  "exp": "<code>setMaxAge()</code>의 단위는 <b>초</b>예요. 60×60×24 = 86400초 = 하루. 유효 기간이 지나면 브라우저가 자동으로 삭제해요."
 },
 {
  "n": 159,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "브라우저가 서버로 요청할 때 쿠키를 자동으로 보내는 조건은?",
  "choices": [
   "항상 모든 쿠키를 보낸다",
   "요청하는 주소의 domain과 path가 쿠키와 일치할 때만",
   "로그인했을 때만",
   "POST 요청일 때만"
  ],
  "ans": 1,
  "exp": "교안: 서버에 요청 시 <b>domain, path가 일치하는 경우에만 자동 전송</b>. 요청 헤더에 <code>Cookie: id=asdf; JSESSIONID=...</code>처럼 실려 가요."
 },
 {
  "n": 160,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "쿠키를 삭제하는 방법으로 알맞은 것은?",
  "code": "Cookie cookie = new Cookie(\"id\", \"\");\ncookie.setMaxAge(0);\nresponse.addCookie(cookie);",
  "choices": [
   "같은 이름의 쿠키를 만들고 <code>setMaxAge(0)</code>으로 설정해 응답에 추가한다",
   "<code>cookie.delete();</code>",
   "<code>request.removeCookie(\"id\");</code>",
   "<code>session.invalidate();</code>"
  ],
  "ans": 0,
  "exp": "서버는 브라우저의 쿠키를 직접 지울 수 없어서, <b>같은 이름</b>의 쿠키를 유효 기간 0으로 보내 브라우저가 지우게 해요."
 },
 {
  "n": 161,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "쿠키 값을 한글 \"남궁성\"으로 바꾸는 올바른 코드는?",
  "choices": [
   "<code>cookie.setValue(\"남궁성\");</code>",
   "<code>cookie.setName(\"남궁성\");</code>",
   "<code>cookie.setValue(new String(\"남궁성\"));</code>",
   "<code>cookie.setValue(URLEncoder.encode(\"남궁성\"));</code>"
  ],
  "ans": 3,
  "exp": "값에는 아스키만 쓸 수 있어서 한글은 <code>URLEncoder.encode()</code>로 인코딩해 넣고, 읽을 때 <code>URLDecoder.decode()</code>로 되돌려요."
 },
 {
  "n": 162,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "요청에 담긴 쿠키를 읽는 코드와 반환 타입으로 알맞은 것은?",
  "choices": [
   "<code>request.getCookie(\"id\")</code> — <code>Cookie</code>",
   "<code>response.getCookies()</code> — <code>Cookie[]</code>",
   "<code>request.getCookies()</code> — <code>Cookie[]</code>",
   "<code>request.getHeader(\"Set-Cookie\")</code> — <code>String</code>"
  ],
  "ans": 2,
  "exp": "📝 필기: 쿠키는 여러 개라서 <b>배열</b>로 읽음. 이름으로 하나만 꺼내는 메서드는 없어서 배열을 돌며 <code>getName()</code>을 비교해요."
 },
 {
  "n": 163,
  "ch": 9,
  "lv": 3,
  "t": "mc",
  "q": "쿠키가 하나도 없는 요청에서 <code>request.getCookies()</code>를 호출하면?",
  "choices": [
   "빈 배열",
   "null",
   "예외",
   "JSESSIONID 하나"
  ],
  "ans": 1,
  "exp": "쿠키가 없으면 <code>null</code>을 돌려줘요. 그래서 <code>for(Cookie c : request.getCookies())</code>를 바로 쓰면 NullPointerException이 날 수 있어 null 확인을 먼저 해요."
 },
 {
  "n": 164,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "‘아이디 기억’ 체크박스를 구현할 때 쿠키를 쓰는 흐름으로 알맞은 것은?",
  "choices": [
   "로그인 성공 시 체크돼 있으면 id 쿠키를 만들어 응답에 추가하고, 체크가 없으면 같은 이름 쿠키를 maxAge 0으로 보내 삭제한다",
   "DB에 체크 여부만 저장한다",
   "session에만 저장한다",
   "application에 저장한다"
  ],
  "ans": 0,
  "exp": "📝 필기(p.90): “아이디 기억하기” 체크박스. 쿠키는 브라우저에 남아서 다음에 로그인 화면을 열 때 <code>${cookie.id.value}</code>처럼 꺼내 아이디 칸을 채울 수 있어요."
 },
 {
  "n": 165,
  "ch": 9,
  "lv": 3,
  "t": "mc",
  "q": "교안 필기 “쿠키에는 하나만 저장 가능”의 뜻으로 알맞은 것은?",
  "choices": [
   "브라우저에는 쿠키를 1개만 저장할 수 있다",
   "쿠키는 한 번만 보낼 수 있다",
   "도메인마다 쿠키는 1개다",
   "쿠키 하나는 이름=값 한 쌍만 담는다(여러 값이 필요하면 쿠키를 여러 개 만든다)"
  ],
  "ans": 3,
  "exp": "<code>new Cookie(\"id\", \"asdf\")</code>처럼 쿠키 하나는 이름과 값 한 쌍이에요. 여러 정보를 저장하려면 이름이 다른 쿠키를 여러 개 추가해요."
 },
 {
  "n": 166,
  "ch": 9,
  "lv": 2,
  "t": "self",
  "q": "아이디 쿠키 <code>id=asdf</code>를 일주일 동안 유지되도록 만들어 응답에 추가하는 코드를 작성하세요.",
  "answer": "Cookie cookie = new Cookie(\"id\", \"asdf\");  // 쿠키 생성\ncookie.setMaxAge(60*60*24*7);             // 유효기간 7일(초)\nresponse.addCookie(cookie);                // 응답에 쿠키 추가",
  "kw": [
   "new Cookie(\"id\", \"asdf\")",
   "setMaxAge(60*60*24*7)",
   "response.addCookie"
  ]
 },
 {
  "n": 167,
  "ch": 9,
  "lv": 2,
  "t": "self",
  "q": "요청에 담긴 모든 쿠키의 이름과 값을 <code>[cookie]name=..., value=...</code> 형식으로 출력하는 코드를 작성하세요. 쿠키가 없을 때도 에러가 나지 않게 하세요.",
  "answer": "Cookie[] cookies = request.getCookies();\nif(cookies != null) {\n    for(Cookie cookie : cookies) {\n        String name  = cookie.getName();\n        String value = cookie.getValue();\n        System.out.printf(\"[cookie]name=%s, value=%s%n\", name, value);\n    }\n}",
  "kw": [
   "getCookies",
   "Cookie[]",
   "null 확인",
   "getName",
   "getValue"
  ]
 },
 {
  "n": 168,
  "ch": 10,
  "lv": 1,
  "t": "mc",
  "q": "세션(Session)의 정의로 알맞은 것은?",
  "choices": [
   "브라우저에 저장되는 이름=값 정보",
   "HTTP 상태 코드의 한 종류",
   "서로 관련된 요청들을 하나로 묶은 것으로, 쿠키를 이용하며 browser마다 개별 저장소(session 객체)를 서버에서 제공한다",
   "DB 연결 하나"
  ],
  "ans": 2,
  "exp": "교안: “a collection of related HTTP transactions made by one browser to one server.” 📝 필기: HTTP Tx = 요청&응답, (요청+응답) × n을 묶은 것. 세션 = 요청과 응답을 여러 개 묶은 것."
 },
 {
  "n": 169,
  "ch": 10,
  "lv": 1,
  "t": "mc",
  "q": "Tomcat이 세션을 식별하려고 브라우저에 보내는 쿠키 이름은?",
  "choices": [
   "JSESSIONID",
   "SESSION",
   "SID",
   "TOMCATID"
  ],
  "ans": 0,
  "exp": "세션이 만들어지면 응답에 <code>Set-Cookie: JSESSIONID=2F460A...; Path=/ch2; HttpOnly</code>가 실려요. 브라우저는 다음 요청부터 이 쿠키를 보내서 같은 세션임을 알려요."
 },
 {
  "n": 170,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "세션을 쓰는데도 쿠키가 필요한 이유는?",
  "choices": [
   "세션 데이터를 쿠키에 모두 저장해서",
   "서버가 어떤 요청이 어떤 세션인지 알려면 브라우저가 세션 ID(JSESSIONID)를 쿠키로 보내야 해서",
   "쿠키가 세션보다 빨라서",
   "HTTP 규칙상 쿠키가 반드시 있어야 해서"
  ],
  "ans": 1,
  "exp": "📝 필기: “식별하려면 ‘쿠키’가 있어야 함!” 데이터는 서버의 세션 객체에 있고, 브라우저는 <b>세션 ID만</b> 쿠키로 들고 다녀요. 📝 필기: 쿠키는 브라우저에, 세션은 서버에."
 },
 {
  "n": 171,
  "ch": 10,
  "lv": 3,
  "t": "mc",
  "q": "브라우저가 쿠키를 거부하면 세션은 어떻게 유지할 수 있나요? (교안 필기)",
  "choices": [
   "유지할 방법이 전혀 없다",
   "IP 주소로 자동 식별된다",
   "POST로만 요청하면 된다",
   "URL 뒤에 세션 ID를 붙여서 보내는 방법(URL 방식)을 쓸 수 있다"
  ],
  "ans": 3,
  "exp": "📝 필기(p.102): “만약 쿠키 거부하면? → 세션 기능을 못 쓰나? ⇒ URL 뒤에 붙여서!”(fat URL 방식). 이렇게 <code>;jsessionid=...</code>를 URL에 붙이는 방식을 URL 재작성(rewriting)이라고 해요."
 },
 {
  "n": 172,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "세션 생성 과정으로 알맞은 것은?",
  "choices": [
   "① 첫 요청 → 서버가 세션 객체 생성(#2F460A) → ② 응답 헤더 Set-Cookie: JSESSIONID=2F460A → ③ 브라우저가 쿠키 저장 → ④ 다음 요청마다 Cookie: JSESSIONID=2F460A 전송",
   "① 브라우저가 세션 생성 → ② 서버에 업로드",
   "① 로그인 → ② DB에 세션 저장 → ③ 응답 없음",
   "① 요청할 때마다 새 세션 생성"
  ],
  "ans": 0,
  "exp": "교안 p.99~102 순서예요. 서버는 요청에 담긴 JSESSIONID로 그 브라우저의 세션 객체를 찾아요."
 },
 {
  "n": 173,
  "ch": 10,
  "lv": 1,
  "t": "mc",
  "q": "요청에 맞는 세션 객체를 얻는 코드는?",
  "choices": [
   "<code>HttpSession session = response.getSession();</code>",
   "<code>HttpSession session = new HttpSession();</code>",
   "<code>Session session = application.getSession();</code>",
   "<code>HttpSession session = request.getSession();</code>"
  ],
  "ans": 3,
  "exp": "📝 필기: ① 내 session 찾기(JSESSIONID로) ② id 저장(<code>session.setAttribute(\"id\",\"asdf\")</code>). <code>getSession()</code>은 세션이 없으면 새로 만들어 줘요."
 },
 {
  "n": 174,
  "ch": 10,
  "lv": 3,
  "t": "mc",
  "q": "<code>request.getSession(false)</code>와 <code>request.getSession()</code>의 차이는?",
  "choices": [
   "같다",
   "getSession(false)는 세션을 종료한다",
   "getSession(false)는 세션이 없으면 새로 만들지 않고 null을 돌려준다",
   "getSession()은 항상 새 세션을 만든다"
  ],
  "ans": 2,
  "exp": "<code>getSession()</code>(= <code>getSession(true)</code>)은 없으면 새로 만들고, <code>getSession(false)</code>는 없으면 <code>null</code>이에요. 로그인 여부만 확인할 때 쓸데없이 세션을 만들지 않으려고 써요."
 },
 {
  "n": 175,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "세션과 관련된 메서드와 설명을 잘못 짝지은 것은?",
  "choices": [
   "<code>invalidate()</code> — 세션을 즉시 종료(수동 종료)",
   "<code>isNew()</code> — 세션에 저장된 속성 개수를 반환",
   "<code>setMaxInactiveInterval(int interval)</code> — 지정된 시간(초) 후에 세션을 종료(예약 종료)",
   "<code>getId()</code> — 세션의 ID를 반환"
  ],
  "ans": 1,
  "exp": "<code>isNew()</code>는 이번 요청에서 <b>새로 생성된 세션인지</b>를 boolean으로 알려 줘요. 속성 이름 목록은 <code>getAttributeNames()</code>예요."
 },
 {
  "n": 176,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "로그아웃을 처리할 때 세션을 즉시 끝내는 코드는?",
  "choices": [
   "<code>session.setMaxInactiveInterval(0);</code>만 가능",
   "<code>session.removeAttribute(\"all\");</code>",
   "<code>session.invalidate();</code>",
   "<code>request.getSession(false);</code>"
  ],
  "ans": 2,
  "exp": "<code>invalidate()</code>는 세션을 즉시 종료하고 저장된 속성도 함께 없애요. 교안: 1. 수동 종료 — <code>session.invalidate()</code>(즉시), <code>session.setMaxInactiveInterval(30*60)</code>(예약 종료, 30분 후)."
 },
 {
  "n": 177,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "web.xml의 다음 설정에서 30의 단위는?",
  "code": "<session-config>\n    <session-timeout>30</session-timeout>\n</session-config>",
  "choices": [
   "분",
   "초",
   "시간",
   "밀리초"
  ],
  "ans": 0,
  "exp": "<code>&lt;session-timeout&gt;</code>은 <b>분</b> 단위예요(30분). 반면 <code>setMaxInactiveInterval()</code>은 <b>초</b> 단위라 30분이면 <code>30*60</code>이에요. 이 시간 동안 요청이 없으면 자동 종료돼요."
 },
 {
  "n": 178,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "세션이 종료된 뒤 같은 브라우저가 이전 JSESSIONID로 요청하면?",
  "choices": [
   "예전 세션이 되살아난다",
   "에러 500",
   "쿠키가 삭제되지 않아 계속 로그인 상태다",
   "서버에 그 세션이 없으므로 새 세션이 만들어지고 새 JSESSIONID가 발급된다"
  ],
  "ans": 3,
  "exp": "교안 p.106: 마지막 응답에서 <code>JSESSIONID=ED1327</code>처럼 새 ID가 발급돼요. 예전 세션에 저장된 로그인 정보는 없어요."
 },
 {
  "n": 179,
  "ch": 10,
  "lv": 1,
  "t": "mc",
  "q": "쿠키와 세션을 비교한 표에서 <b>틀린</b> 것은?",
  "choices": [
   "쿠키는 브라우저에, 세션은 서버에 저장",
   "쿠키는 서버 다중화에 불리, 세션은 서버 다중화에 유리",
   "쿠키는 서버 부담 ✕, 세션은 서버 부담 ○",
   "쿠키는 보안에 불리, 세션은 보안에 유리"
  ],
  "ans": 1,
  "exp": "반대예요. 쿠키는 브라우저가 들고 다녀서 서버가 여러 대여도 문제없지만(<b>서버 다중화에 유리</b>), 세션은 특정 서버 메모리에 있어서 다른 서버로 요청이 가면 세션이 없어요(<b>불리</b>). 📝 필기: LB(load balancing)로 서버 ①②③에 나눠 보내는 그림."
 },
 {
  "n": 180,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "교안 실습: 게시판(Board)을 눌렀을 때의 처리로 알맞은 것은?",
  "choices": [
   "항상 boardList.jsp를 보여 준다",
   "LoginController가 바로 boardList를 보여 준다",
   "BoardController가 로그인 여부를 확인해, 로그인 안 했으면 loginForm으로 보내고, 했으면 boardList.jsp를 보여 준다",
   "index.jsp가 세션을 만든다"
  ],
  "ans": 2,
  "exp": "교안 p.108~109: BoardController에서 ‘로그인?’ 확인 → No면 loginForm.jsp, LoginController에서 id·pwd 일치 → Yes면 게시판(boardList.jsp)으로, No면 다시 loginForm으로 가요."
 },
 {
  "n": 181,
  "ch": 10,
  "lv": 3,
  "t": "mc",
  "q": "index.jsp나 loginForm.jsp에 <code>&lt;%@ page session=\"false\" %&gt;</code>를 쓰는 이유는?",
  "choices": [
   "세션을 즉시 종료하려고",
   "로그인 전 페이지를 볼 때마다 쓸데없이 세션이 새로 만들어지지 않게 하려고(로그인할 때 세션을 시작)",
   "세션 ID를 숨기려고",
   "쿠키를 끄려고"
  ],
  "ans": 1,
  "exp": "JSP는 기본이 <code>session=\"true\"</code>라 페이지만 열어도 세션이 생겨요. 교안 p.110~111: 로그인 전 페이지들을 <code>session=\"false\"</code>로 바꾸면 id·pwd가 일치해 로그인할 때 세션이 시작돼요."
 },
 {
  "n": 182,
  "ch": 10,
  "lv": 3,
  "t": "mc",
  "q": "<code>session=\"false\"</code>인 JSP에 대한 설명으로 알맞은 것은?",
  "choices": [
   "이미 있는 세션도 삭제된다",
   "세션이 있으면 에러가 난다",
   "쿠키도 보내지 않는다",
   "새 세션을 만들지 않고, JSP 기본 객체 session을 쓸 수 없다(이미 있는 세션이 지워지는 것은 아님)"
  ],
  "ans": 3,
  "exp": "<code>session=\"false\"</code>는 그 페이지가 세션을 <b>시작하지 않는다</b>는 뜻이에요. 이미 만들어진 세션이 지워지는 것은 아니에요. 로그인 전 페이지처럼 세션이 필요 없는 페이지에 써요."
 },
 {
  "n": 183,
  "ch": 10,
  "lv": 2,
  "t": "self",
  "q": "로그인 성공 시 세션에 아이디를 저장하고, 로그아웃 시 세션을 종료하는 코드를 각각 작성하세요.",
  "answer": "// 로그인 성공\nHttpSession session = request.getSession();\nsession.setAttribute(\"id\", id);\n\n// 로그아웃\nHttpSession session = request.getSession();\nsession.invalidate();",
  "kw": [
   "getSession",
   "setAttribute(\"id\"",
   "invalidate"
  ]
 },
 {
  "n": 184,
  "ch": 10,
  "lv": 3,
  "t": "self",
  "q": "게시판 컨트롤러에서 로그인하지 않은 사용자는 로그인 화면(<code>/login/login</code>)으로 보내고, 로그인한 사용자에게는 <code>boardList</code> 뷰를 보여 주는 메서드를 작성하세요. 로그인 여부는 세션의 <code>id</code> 속성으로 판단해요.",
  "answer": "@GetMapping(\"/board/list\")\npublic String list(HttpServletRequest request) {\n    if(!loginCheck(request))\n        return \"redirect:/login/login\";\n    return \"boardList\";\n}\n\nprivate boolean loginCheck(HttpServletRequest request) {\n    HttpSession session = request.getSession(false);\n    return session != null && session.getAttribute(\"id\") != null;\n}",
  "kw": [
   "getSession",
   "getAttribute(\"id\")",
   "redirect:/login/login",
   "boardList"
  ],
  "exp": "<code>getSession(false)</code>를 쓰면 확인만 하고 세션을 새로 만들지 않아요. <code>getSession()</code>을 써도 동작은 해요."
 },
 {
  "n": 185,
  "ch": 10,
  "lv": 2,
  "t": "self",
  "q": "쿠키와 세션의 차이를 저장 위치, 서버 부담, 보안, 서버 다중화 측면에서 비교하세요.",
  "answer": "저장 위치: 쿠키는 브라우저, 세션은 서버\n서버 부담: 쿠키는 없음, 세션은 있음(사용자마다 객체)\n보안: 쿠키는 불리(브라우저에서 보이고 바꿀 수 있음), 세션은 유리\n서버 다중화: 쿠키는 유리, 세션은 불리(세션이 있는 서버로만 가야 함)",
  "kw": [
   "브라우저",
   "서버",
   "서버 부담",
   "보안",
   "다중화"
  ]
 },
 {
  "n": 186,
  "ch": 11,
  "lv": 1,
  "t": "mc",
  "q": "WebDataBinder가 요청 파라미터를 객체에 바인딩하면서 하는 두 가지 일은?",
  "choices": [
   "1. 타입 변환 2. 데이터 검증",
   "1. 암호화 2. 압축",
   "1. 로그인 2. 로그아웃",
   "1. 컴파일 2. 실행"
  ],
  "ans": 0,
  "exp": "📝 필기: DataBinder ① 변환(str → int) ② 검증(유효성 검사: ID 검사, PW 검사, email 검사). 결과(에러)는 BindingResult에 담겨요. 📝 필기: “spring의 핵심: Flyweight 패턴”."
 },
 {
  "n": 187,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "요청 파라미터의 값이 컨트롤러에 도착하기 전 원래 타입은?",
  "choices": [
   "int",
   "String(같은 이름이 여러 개면 String[])",
   "Object",
   "Date"
  ],
  "ans": 1,
  "exp": "📝 필기(p.113): name·value는 <b>str</b>, 값이 여러 개면 <b>str[]</b>. 그래서 int, Date 같은 타입으로 바꾸는 ‘변환’이 필요해요."
 },
 {
  "n": 188,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "PropertyEditor에 대한 설명으로 알맞은 것은?",
  "choices": [
   "단방향 변환(타입A → 타입B)만 한다",
   "데이터 검증 전용이다",
   "Spring 5에서 새로 나온 방식이다",
   "양방향 타입 변환(String → 타입, 타입 → String)을 하고, 특정 타입이나 이름의 필드에 적용할 수 있다"
  ],
  "ans": 3,
  "exp": "PropertyEditor는 <b>양방향</b>(String ↔ 타입) 변환기예요. 스프링이 기본 제공하는 디폴트 PropertyEditor와, <code>PropertyEditorSupport</code>를 상속해 만드는 커스텀 PropertyEditor가 있어요. 📝 필기: old style."
 },
 {
  "n": 189,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "특정 컨트롤러 안에서만 날짜 문자열 \"2021/12/31\"을 Date로 바꾸도록 등록하는 방법은?",
  "code": "@InitBinder\npublic void toDate(WebDataBinder binder) {\n    SimpleDateFormat df = new SimpleDateFormat(\"yyyy/MM/dd\");\n    binder.registerCustomEditor(Date.class, new CustomDateEditor(df, false));\n}",
  "choices": [
   "web.xml에 등록",
   "<code>@ModelAttribute</code> 메서드에서 <code>new Date()</code>",
   "컨트롤러에 <code>@InitBinder</code>가 붙은 메서드를 만들고 <code>binder.registerCustomEditor(Date.class, new CustomDateEditor(df, false))</code>",
   "JSP에서 <code>fmt:parseDate</code>"
  ],
  "ans": 2,
  "exp": "<code>@InitBinder</code> 메서드는 그 컨트롤러의 바인딩 직전에 호출되어 WebDataBinder를 설정해요. 모든 컨트롤러에 적용하려면 <code>WebBindingInitializer</code>를 구현해 등록해요."
 },
 {
  "n": 190,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "Converter에 대한 설명으로 알맞은 것은?",
  "choices": [
   "단방향 타입 변환(타입A → 타입B)이며, PropertyEditor의 단점을 개선해 stateless하다",
   "양방향 타입 변환이다",
   "검증 인터페이스다",
   "JSP 태그다"
  ],
  "ans": 0,
  "exp": "<code>Converter&lt;S, T&gt;</code>는 <code>T convert(S source)</code> 하나로 S → T 변환만 해요. 상태가 없어(stateless) 여러 스레드가 하나를 공유해도 안전해요. PropertyEditor는 변환할 값을 내부에 저장해서 stateful이에요."
 },
 {
  "n": 191,
  "ch": 11,
  "lv": 3,
  "t": "mc",
  "q": "다음 Converter의 동작으로 알맞은 것은?",
  "code": "public class StringToStringArrayConverter implements Converter<String, String[]> {\n    @Override\n    public String[] convert(String source) {\n        return source.split(\"#\"); // String -> String[]\n    }\n}",
  "choices": [
   "String[]을 \"#\"으로 이어 String으로 만든다",
   "String을 int로 바꾼다",
   "Date를 String으로 바꾼다",
   "\"soccer#tennis\" 같은 String을 \"#\"으로 나눠 String[]로 바꾼다"
  ],
  "ans": 3,
  "exp": "📝 필기: String → String[]. 회원 가입의 취미(hobby)처럼 <code>soccer#tennis#swimming</code>을 배열로 바꿀 때 써요."
 },
 {
  "n": 192,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "ConversionService에 대한 설명으로 <b>틀린</b> 것은?",
  "choices": [
   "타입 변환 서비스를 제공하고 여러 Converter를 등록할 수 있다",
   "WebDataBinder에 DefaultFormattingConversionService가 기본 등록되어 있다",
   "하나의 ConversionService에는 Converter를 하나만 등록할 수 있다",
   "모든 컨트롤러에 적용하려면 ConfigurableWebBindingInitializer를 설정해서 쓴다"
  ],
  "ans": 2,
  "exp": "ConversionService는 <b>여러 Converter를 등록</b>해서 쓰는 서비스예요. 📝 필기: Converter들이 여기에 등록되어 있는 것. 특정 컨트롤러에서만 쓰려면 <code>@InitBinder</code> 메서드를 작성해요."
 },
 {
  "n": 193,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "Formatter에 대한 설명으로 알맞은 것은?",
  "choices": [
   "양방향 타입 변환(String → 타입, 타입 → String)을 하며, <code>@NumberFormat</code>, <code>@DateTimeFormat</code>으로 바인딩할 필드에 적용한다",
   "단방향 변환만 한다",
   "검증 결과를 담는다",
   "쿠키를 포맷한다"
  ],
  "ans": 0,
  "exp": "<code>Formatter&lt;T&gt;</code>는 <code>Printer&lt;T&gt;</code>(Object → String, <code>print</code>)와 <code>Parser&lt;T&gt;</code>(String → Object, <code>parse</code>)를 합친 것이에요. 📝 필기: old: PropertyEditor, new: Converter·Formatter로 편리하게. 형식화(날짜, 숫자)."
 },
 {
  "n": 194,
  "ch": 11,
  "lv": 1,
  "t": "mc",
  "q": "User 클래스의 birth 필드에 \"yyyy/MM/dd\" 형식 문자열을 Date로 받도록 적용하는 애너테이션은?",
  "choices": [
   "<code>@NumberFormat(pattern=\"yyyy/MM/dd\")</code>",
   "<code>@DateTimeFormat(pattern=\"yyyy/MM/dd\")</code>",
   "<code>@InitBinder(\"yyyy/MM/dd\")</code>",
   "<code>@Valid(\"yyyy/MM/dd\")</code>"
  ],
  "ans": 1,
  "exp": "날짜는 <code>@DateTimeFormat(pattern=\"yyyy/MM/dd\") private Date birth;</code>, 숫자는 <code>@NumberFormat(pattern=\"###,###\") BigDecimal salary;</code>처럼 필드에 붙여요. 📝 필기: 날짜형식 방법②(①은 @InitBinder)."
 },
 {
  "n": 195,
  "ch": 11,
  "lv": 3,
  "t": "mc",
  "q": "변환과 검증을 담당하는 것을 바르게 짝지은 것은? (교안 필기 p.118)",
  "choices": [
   "변환: Converter — convert() · @DateTimeFormat, 검증: Validator — validate() · @Valid",
   "변환: Validator — validate(), 검증: Converter — convert()",
   "변환: BindingResult, 검증: Model",
   "변환: Filter, 검증: Servlet"
  ],
  "ans": 0,
  "exp": "📝 필기: 변환 = Converter(convert()), @DateTimeFormat / 검증 = Validator(validate()), @Valid."
 },
 {
  "n": 196,
  "ch": 11,
  "lv": 1,
  "t": "mc",
  "q": "Validator 인터페이스의 두 메서드로 알맞은 것은?",
  "choices": [
   "<code>convert(S source)</code>, <code>print(T object)</code>",
   "<code>supports(Class&lt;?&gt; clazz)</code>, <code>validate(Object target, Errors errors)</code>",
   "<code>init()</code>, <code>destroy()</code>",
   "<code>hasErrors()</code>, <code>reject()</code>"
  ],
  "ans": 1,
  "exp": "<code>supports()</code>는 이 검증기로 검증 가능한 객체인지 알려 주고, <code>validate()</code>는 target(검증할 객체)을 검사해 에러를 errors(검증 시 발생한 에러 저장소)에 저장해요."
 },
 {
  "n": 197,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "<code>UserValidator.supports()</code>를 다음처럼 쓰면 어떤 클래스를 검증할 수 있나요?",
  "code": "@Override\npublic boolean supports(Class<?> clazz) {\n    return User.class.isAssignableFrom(clazz);\n}",
  "choices": [
   "Object 전체",
   "String만",
   "User의 조상만",
   "User 또는 User의 자손"
  ],
  "ans": 3,
  "exp": "교안 주석: clazz가 User 또는 그 자손인지 확인. <code>isAssignableFrom</code>은 clazz를 User 타입 변수에 담을 수 있는지 묻는 메서드예요. 📝 필기: User 클래스 검증 ‘허용’."
 },
 {
  "n": 198,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "id가 비어 있거나 공백뿐이면 \"required\" 에러를 등록하는 코드로 알맞은 것은?",
  "choices": [
   "<code>errors.reject(\"id\");</code>",
   "<code>errors.hasErrors(\"id\");</code>",
   "<code>ValidationUtils.rejectIfEmptyOrWhitespace(errors, \"id\", \"required\");</code>",
   "<code>result.addError(\"required\");</code>"
  ],
  "ans": 2,
  "exp": "<code>ValidationUtils.rejectIfEmptyOrWhitespace(errors, 필드, 에러코드)</code>는 교안 주석의 <code>if(id==null || \"\".equals(id.trim())) errors.rejectValue(\"id\", \"required\");</code>와 같은 일을 한 줄로 해요."
 },
 {
  "n": 199,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "<code>Errors</code>의 <code>reject()</code>와 <code>rejectValue()</code>의 차이로 알맞은 것은?",
  "choices": [
   "같다",
   "reject는 에러를 지운다",
   "<code>reject(errorCode)</code>는 객체 전체 에러, <code>rejectValue(field, errorCode)</code>는 특정 필드의 에러를 등록한다",
   "rejectValue는 값을 바꾼다"
  ],
  "ans": 2,
  "exp": "필드를 지정하는 <code>rejectValue(\"id\", \"invalidLength\")</code>로 등록하면 <code>&lt;form:errors path=\"id\"/&gt;</code>로 그 필드 옆에 메시지를 보여 줄 수 있어요."
 },
 {
  "n": 200,
  "ch": 11,
  "lv": 3,
  "t": "mc",
  "q": "Validator로 <b>수동</b> 검증하는 코드로 알맞은 것은?",
  "choices": [
   "매개변수에 <code>@Valid</code>만 붙인다",
   "<code>@InitBinder</code>에서 <code>binder.setValidator()</code>",
   "web.xml에 등록",
   "<code>UserValidator userValidator = new UserValidator(); userValidator.validate(user, result);</code> 후 <code>result.hasErrors()</code> 확인"
  ],
  "ans": 3,
  "exp": "교안 p.119: 컨트롤러 메서드 안에서 직접 Validator를 만들고 <code>validate(user, result)</code>를 호출해요. BindingResult가 Errors를 상속해서 그대로 넘길 수 있어요."
 },
 {
  "n": 201,
  "ch": 11,
  "lv": 3,
  "t": "mc",
  "q": "Validator를 <b>자동</b>으로 적용하는 방법으로 알맞은 것은?",
  "choices": [
   "<code>@InitBinder</code> 메서드에서 <code>binder.setValidator(new UserValidator())</code>로 등록하고, 검증할 매개변수에 <code>@Valid</code>를 붙인다",
   "<code>@ModelAttribute</code>만 붙인다",
   "<code>@RequestParam(valid=true)</code>",
   "Filter에서 검증한다"
  ],
  "ans": 0,
  "exp": "WebDataBinder에 Validator를 등록하고 <code>save(Model m, @Valid User user, BindingResult result)</code>처럼 <code>@Valid</code>를 붙이면 바인딩할 때 자동으로 검증돼요. 📝 필기: 이거 있으니까 <code>new UserValidator()</code> 필요 없음."
 },
 {
  "n": 202,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "검증 결과 에러가 있으면 회원 가입 폼을 다시 보여 주는 코드로 알맞은 것은?",
  "choices": [
   "<code>if(result == null) return \"registerForm\";</code>",
   "<code>if(result.hasErrors()) return \"registerForm\";</code>",
   "<code>if(user.hasErrors()) return \"registerForm\";</code>",
   "<code>if(errors.size() &gt; 0) return \"redirect:/\";</code>"
  ],
  "ans": 1,
  "exp": "<code>BindingResult.hasErrors()</code>로 변환·검증 에러가 있는지 확인해요. forward 방식(뷰 이름 반환)으로 다시 보여 주면 입력했던 값과 에러가 그대로 남아요."
 },
 {
  "n": 203,
  "ch": 11,
  "lv": 3,
  "t": "mc",
  "q": "하나의 Validator로 여러 객체를 검증하도록 <b>글로벌 Validator</b>로 등록하는 방법은?",
  "choices": [
   "모든 컨트롤러에 <code>new GlobalValidator()</code>를 쓴다",
   "<code>&lt;annotation-driven validator=\"globalValidator\"/&gt;</code>와 <code>&lt;beans:bean id=\"globalValidator\" class=\"com.fastcampus.ch2.GlobalValidator\"/&gt;</code>를 설정 파일에 쓴다",
   "<code>@GlobalValidator</code> 애너테이션을 붙인다",
   "web.xml에 &lt;validator&gt;를 쓴다"
  ],
  "ans": 1,
  "exp": "교안 p.121: Spring 설정 파일(servlet-context.xml)의 <code>&lt;annotation-driven&gt;</code>에 validator를 지정하고 그 빈을 등록해요."
 },
 {
  "n": 204,
  "ch": 11,
  "lv": 3,
  "t": "mc",
  "q": "글로벌 Validator와 로컬 Validator를 <b>동시에</b> 적용하려면 <code>@InitBinder</code>에서 어떤 메서드를 써야 하나요?",
  "choices": [
   "<code>binder.addValidators(new UserValidator());</code>",
   "<code>binder.setValidator(new UserValidator());</code>",
   "<code>binder.registerCustomEditor(...)</code>",
   "<code>binder.getValidators().clear();</code>"
  ],
  "ans": 0,
  "exp": "<code>setValidator()</code>는 기존(글로벌) Validator를 <b>바꿔 버리고</b>, <code>addValidators()</code>는 <b>추가</b>해요. 그래서 둘 다 쓰려면 addValidators예요(교안 p.121)."
 },
 {
  "n": 205,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "MessageSource에 대한 설명으로 알맞은 것은?",
  "choices": [
   "HTTP 메시지를 보내는 클래스",
   "이메일 전송 인터페이스",
   "다양한 리소스에서 메시지를 읽기 위한 인터페이스로, 프로퍼티 파일을 메시지 소스로 하려면 ResourceBundleMessageSource를 등록한다",
   "로그를 남기는 클래스"
  ],
  "ans": 2,
  "exp": "교안 p.122: <code>basenames</code>에 <code>error_message</code>를 주면 <code>/src/main/resources/error_message.properties</code>를 읽어요. <code>defaultEncoding</code>을 UTF-8로 줘서 한글 메시지를 써요."
 },
 {
  "n": 206,
  "ch": 11,
  "lv": 3,
  "t": "mc",
  "q": "<code>errors.rejectValue(\"pwd\", \"required\")</code>로 등록한 에러의 메시지를 찾을 때, error_message.properties에 다음 두 줄이 있으면 어떤 메시지가 보이나요?",
  "code": "required=필수 항목입니다.\nrequired.user.pwd=사용자 비밀번호는 필수 항목입니다.",
  "choices": [
   "필수 항목입니다.",
   "사용자 비밀번호는 필수 항목입니다.",
   "둘 다 보인다",
   "아무것도 안 보인다"
  ],
  "ans": 1,
  "exp": "Spring은 에러 코드에 객체 이름·필드 이름을 붙인 더 구체적인 코드(<code>required.user.pwd</code>)를 먼저 찾고, 없으면 <code>required</code>를 써요. 그래서 pwd 필드는 구체적인 메시지가 보여요."
 },
 {
  "n": 207,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "검증 메시지를 출력하려고 JSP에서 쓰는 스프링 커스텀 태그로 알맞은 것은?",
  "choices": [
   "<code>&lt;c:errors var=\"id\"/&gt;</code>",
   "<code>&lt;fmt:error id=\"msg\"/&gt;</code>",
   "<code>&lt;%=errors%&gt;</code>",
   "<code>&lt;form:errors path=\"id\" cssClass=\"msg\"/&gt;</code>"
  ],
  "ans": 3,
  "exp": "taglib <code>uri=\"http://www.springframework.org/tags/form\" prefix=\"form\"</code>를 선언하고, <code>&lt;form&gt;</code> 대신 <code>&lt;form:form modelAttribute=\"user\"&gt;</code>, 에러는 <code>&lt;form:errors path=\"id\"/&gt;</code>로 출력해요. <code>path=\"*\"</code>는 모든 필드의 에러예요."
 },
 {
  "n": 208,
  "ch": 11,
  "lv": 3,
  "t": "mc",
  "q": "<code>&lt;form:errors path=\"id\" cssClass=\"msg\"/&gt;</code>가 실제로 만들어 내는 HTML로 알맞은 것은?",
  "choices": [
   "<code>&lt;div class=\"errors\"&gt;id&lt;/div&gt;</code>",
   "<code>&lt;input name=\"id\" class=\"msg\"&gt;</code>",
   "<code>&lt;span id=\"id.errors\" class=\"msg\"&gt;필수 입력 항목입니다.&lt;/span&gt;</code>",
   "아무것도 만들지 않는다"
  ],
  "ans": 2,
  "exp": "교안 p.123 그대로예요. <code>&lt;form:form modelAttribute=\"user\"&gt;</code>는 <code>&lt;form id=\"user\" action=\"/ch2/register/add\" method=\"post\"&gt;</code>로 바뀌어요."
 },
 {
  "n": 209,
  "ch": 11,
  "lv": 2,
  "t": "self",
  "q": "회원 가입 폼의 생일(birth)을 \"yyyy/MM/dd\" 형식으로 받도록 <code>@InitBinder</code> 메서드를 작성하세요.",
  "answer": "@InitBinder\npublic void toDate(WebDataBinder binder) {\n    SimpleDateFormat df = new SimpleDateFormat(\"yyyy/MM/dd\");\n    binder.registerCustomEditor(Date.class, new CustomDateEditor(df, false));\n}",
  "kw": [
   "@InitBinder",
   "WebDataBinder",
   "SimpleDateFormat",
   "registerCustomEditor",
   "CustomDateEditor"
  ],
  "exp": "또는 User의 필드에 <code>@DateTimeFormat(pattern=\"yyyy/MM/dd\")</code>를 붙여도 돼요."
 },
 {
  "n": 210,
  "ch": 11,
  "lv": 3,
  "t": "self",
  "q": "User의 id가 비어 있으면 \"required\", 길이가 5 미만이거나 12 초과면 \"invalidLength\" 에러를 등록하는 <code>UserValidator</code>를 작성하세요. pwd도 비어 있으면 \"required\"예요.",
  "answer": "public class UserValidator implements Validator {\n    @Override\n    public boolean supports(Class<?> clazz) {\n        return User.class.isAssignableFrom(clazz);\n    }\n\n    @Override\n    public void validate(Object target, Errors errors) {\n        User user = (User)target;\n        String id = user.getId();\n\n        ValidationUtils.rejectIfEmptyOrWhitespace(errors, \"id\",  \"required\");\n        ValidationUtils.rejectIfEmptyOrWhitespace(errors, \"pwd\", \"required\");\n\n        if(id == null || id.length() < 5 || id.length() > 12) {\n            errors.rejectValue(\"id\", \"invalidLength\");\n        }\n    }\n}",
  "kw": [
   "implements Validator",
   "supports",
   "isAssignableFrom",
   "validate",
   "rejectIfEmptyOrWhitespace",
   "rejectValue(\"id\", \"invalidLength\")"
  ]
 },
 {
  "n": 211,
  "ch": 11,
  "lv": 3,
  "t": "self",
  "q": "위 UserValidator를 <code>@InitBinder</code>로 등록해 자동 검증하고, 에러가 있으면 <code>registerForm</code>을 다시 보여 주는 <code>/register/add</code> POST 메서드를 작성하세요.",
  "answer": "@InitBinder\npublic void toDate(WebDataBinder binder) {\n    binder.setValidator(new UserValidator()); // validator를 WebDataBinder에 등록\n}\n\n@PostMapping(\"/register/add\")\npublic String save(@Valid User user, BindingResult result, Model m) {\n    if(result.hasErrors()) {   // 에러가 있으면\n        return \"registerForm\";\n    }\n    return \"registerInfo\";\n}",
  "kw": [
   "@InitBinder",
   "setValidator",
   "@Valid",
   "BindingResult",
   "hasErrors",
   "registerForm"
  ],
  "exp": "BindingResult는 검증할 객체(<code>@Valid User user</code>) <b>바로 뒤</b>에 와야 해요. 교안처럼 <code>Model m</code>을 앞에 두는 것은 괜찮아요."
 },
 {
  "n": 212,
  "ch": 11,
  "lv": 2,
  "t": "self",
  "q": "PropertyEditor, Converter, Formatter를 변환 방향과 특징으로 비교하세요.",
  "answer": "PropertyEditor: 양방향(String ↔ 타입), stateful, 오래된 방식. @InitBinder에서 registerCustomEditor로 등록.\nConverter: 단방향(타입A → 타입B), stateless. ConversionService에 여러 개 등록.\nFormatter: 양방향(String ↔ 타입), Printer + Parser. @NumberFormat, @DateTimeFormat으로 필드에 적용.",
  "kw": [
   "양방향",
   "단방향",
   "stateless",
   "ConversionService",
   "@DateTimeFormat"
  ]
 },
 {
  "n": 213,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "<code>/ch2/getYoilMVC?year=2021&month=10&day=1</code> 요청이 처리되는 순서로 알맞은 것은?",
  "choices": [
   "브라우저 → Tomcat(Connector) → DispatcherServlet → 컨트롤러 → 뷰 이름 반환 → JSP(View) → 응답",
   "브라우저 → JSP → 컨트롤러 → DispatcherServlet → 응답",
   "브라우저 → 컨트롤러 → Tomcat → 응답",
   "브라우저 → Filter → JSP → Servlet → 컨트롤러"
  ],
  "ans": 0,
  "exp": "Tomcat이 요청을 받아 <code>/</code>에 매핑된 DispatcherServlet에 넘기고, DispatcherServlet이 파라미터를 변환해 컨트롤러를 호출해요. 컨트롤러가 Model에 결과를 담아 뷰 이름을 반환하면 JSP가 화면을 만들어요."
 },
 {
  "n": 214,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "다음 중 <b>브라우저</b>에 저장되는 것은?",
  "choices": [
   "세션 객체",
   "request 속성",
   "application 속성",
   "쿠키(JSESSIONID 포함)"
  ],
  "ans": 3,
  "exp": "쿠키만 브라우저에 저장돼요. 세션·request·application 속성은 모두 서버 메모리에 있어요."
 },
 {
  "n": 215,
  "ch": 12,
  "lv": 3,
  "t": "mc",
  "q": "상황에 맞는 저장소를 잘못 고른 것은?",
  "choices": [
   "방문자 수처럼 모든 사용자가 함께 보는 값 — application",
   "‘아이디 기억하기’로 다음 방문 때도 채울 아이디 — session",
   "로그인한 사용자의 아이디 — session",
   "컨트롤러에서 JSP로 넘기는 이번 요청의 결과 — request(Model)"
  ],
  "ans": 1,
  "exp": "세션은 종료되면 사라져요. 다음 방문(브라우저를 닫았다 열어도)까지 남기려면 유효 기간을 준 <b>쿠키</b>에 저장해요."
 },
 {
  "n": 216,
  "ch": 12,
  "lv": 3,
  "t": "mc",
  "q": "다음 상황과 응답 상태 코드를 잘못 짝지은 것은?",
  "choices": [
   "존재하지 않는 URL 요청 — 404",
   "<code>@RequestParam int year</code>에 파라미터 없이 요청 — 400",
   "<code>return \"redirect:/list\";</code> — 302",
   "<code>@RequestParam(required=false) int year</code>에 파라미터 없이 요청 — 200"
  ],
  "ans": 3,
  "exp": "required=false지만 기본형 int에 null을 넣을 수 없어 <b>500</b>(IllegalStateException)이에요. 이럴 땐 <code>Integer</code>로 받거나 defaultValue를 줘요."
 },
 {
  "n": 217,
  "ch": 12,
  "lv": 3,
  "t": "mc",
  "q": "교안 필기에 나온 디자인 패턴과 웹 기술의 연결로 알맞지 <b>않은</b> 것은?",
  "choices": [
   "Filter — Chain of Responsibility",
   "JSP → 서블릿 변환 — Observer",
   "서블릿 인스턴스 재사용 — 싱글톤·Flyweight",
   "Spring의 데이터 변환(DataBinder) — Flyweight"
  ],
  "ans": 1,
  "exp": "📝 필기에 나온 연결은 Filter = Chain of Responsibility, 서블릿 생명주기 = 싱글톤·Flyweight(재사용), DataBinder = Flyweight예요. JSP 변환은 Observer와 관련이 없어요."
 },
 {
  "n": 218,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "서블릿 → JSP → Spring으로 오면서 개발자가 직접 쓰지 않아도 되게 된 것을 잘못 고른 것은?",
  "choices": [
   "Spring: 비즈니스 로직(요일 계산 등)",
   "JSP: HTML 출력을 위한 <code>out.println()</code>",
   "JSP: 서블릿 등록과 URL 연결",
   "Spring: <code>request.getParameter()</code>와 형변환"
  ],
  "ans": 0,
  "exp": "요일 계산 같은 <b>핵심 처리</b>는 여전히 개발자가 써요. Spring은 입력·변환·뷰 연결 같은 공통 코드를 대신해 줘요. 📝 필기: “Spring의 역할 ① 자동으로 넣어줌 ② 필요하면 변환한다 ⇒ 코드가 짧아진다”."
 },
 {
  "n": 219,
  "ch": 12,
  "lv": 3,
  "t": "self",
  "q": "로그인 기능 전체 흐름을 설명하세요. (로그인 폼 → 로그인 처리 → 게시판 접근 → 로그아웃) 쿠키, 세션, redirect를 포함해 써 주세요.",
  "answer": "1. 로그인 폼(loginForm.jsp, session=\"false\")에서 id·pwd를 POST로 보낸다.\n2. LoginController가 id·pwd를 확인한다. 틀리면 메시지를 담아 로그인 폼으로 redirect한다.\n3. 맞으면 request.getSession()으로 세션을 만들고 setAttribute(\"id\", id)로 저장한다. 응답에 Set-Cookie: JSESSIONID가 실려 브라우저에 저장된다. ‘아이디 기억’이 체크됐으면 id 쿠키도 만든다.\n4. 게시판으로 redirect한다. 이후 요청마다 브라우저가 JSESSIONID 쿠키를 보내고, BoardController는 세션의 id로 로그인 여부를 확인해 boardList를 보여 준다(없으면 로그인 폼으로).\n5. 로그아웃은 session.invalidate()로 세션을 종료하고 홈으로 redirect한다.",
  "kw": [
   "POST",
   "getSession",
   "setAttribute",
   "JSESSIONID",
   "redirect",
   "invalidate"
  ]
 }
];
