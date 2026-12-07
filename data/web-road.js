// Java Web 학습 로드맵 확인 문제 (단계마다 5문제, 실습 문제와 겹치지 않는 별도 문제)
// 키 = 단계(단원 번호), ans = 정답 보기 번호(0부터). 순서를 바꾸면 저장된 답이 어긋날 수 있어요.
var WMV = window.WMV = window.WMV || {};
WMV.road = {
 "1": [
  {
   "q": "브라우저 주소창에 <code>http://서버IP:8080/ch2/hello</code>를 입력했을 때, <code>Hello.main()</code>이 실제로 실행되는 곳은?",
   "choices": [
    "내 브라우저",
    "내 컴퓨터의 JVM",
    "DNS 서버",
    "서버(Tomcat)"
   ],
   "ans": 3,
   "exp": "원격 프로그램은 <b>서버</b>에서 실행되고, 브라우저는 요청을 보내고 결과만 받아요."
  },
  {
   "q": "<code>@RequestMapping(\"/hello\")</code>를 <code>@RequestMapping(\"/hi\")</code>로 바꾸면, 같은 프로그램을 부르는 주소는?",
   "choices": [
    "<code>/ch2/hello</code> 그대로",
    "<code>/hi/ch2</code>",
    "<code>/ch2/hi</code>",
    "<code>/ch2/Hello/hi</code>"
   ],
   "ans": 2,
   "exp": "URL은 <code>@RequestMapping</code>에 적은 값으로 정해져요. 웹앱 경로 <code>/ch2</code> 뒤에 <code>/hi</code>가 붙어요."
  },
  {
   "q": "원격 프로그램 안의 <code>System.out.println(\"Hello\")</code> 결과는 어디에 보이나요?",
   "choices": [
    "서버 쪽 콘솔(Tomcat 로그)",
    "요청한 브라우저 화면",
    "브라우저 개발자 도구 콘솔",
    "보이지 않는다"
   ],
   "ans": 0,
   "exp": "<code>System.out</code>은 프로그램이 실행된 <b>서버의 콘솔</b>에 찍혀요. 브라우저 화면에 보이게 하려면 응답(response)에 써야 해요."
  },
  {
   "q": "다음 중 <b>정적 리소스</b>는?",
   "choices": [
    "로그인을 처리하는 프로그램",
    "<code>style.css</code> 파일",
    "검색어마다 결과가 달라지는 검색 페이지",
    "실시간 방송"
   ],
   "ans": 1,
   "exp": "정적 리소스는 요청할 때마다 내용이 바뀌지 않는 파일(css, js, 이미지, html)이에요."
  },
  {
   "q": "<code>Hello</code> 클래스에서 <code>@Controller</code>를 지우고 <code>@RequestMapping(\"/hello\")</code>만 남기면?",
   "choices": [
    "그대로 잘 실행된다",
    "main()이 두 번 실행된다",
    "프로그램으로 등록되지 않아 <code>/ch2/hello</code>로 호출할 수 없다(404)",
    "브라우저에서 직접 실행된다"
   ],
   "ans": 2,
   "exp": "URL 연결만 있고 ‘등록’이 없으면 Spring이 이 클래스를 원격 프로그램으로 알지 못해요. 두 가지가 모두 필요해요."
  }
 ],
 "2": [
  {
   "q": "<code>http://localhost:8080/shop/item/view?id=7&amp;color=red</code> 요청에서 웹앱 경로가 <code>/shop</code>일 때 <code>request.getContextPath()</code>는?",
   "choices": [
    "<code>/item/view</code>",
    "<code>/shop</code>",
    "<code>/shop/item/view</code>",
    "<code>localhost:8080</code>"
   ],
   "ans": 1,
   "exp": "Context Path는 웹 애플리케이션 경로예요."
  },
  {
   "q": "같은 요청(<code>http://localhost:8080/shop/item/view?id=7&amp;color=red</code>)에서 <code>request.getQueryString()</code>은?",
   "choices": [
    "<code>id=7&amp;color=red</code>",
    "<code>?id=7&amp;color=red</code>",
    "<code>7, red</code>",
    "<code>/shop/item/view?id=7</code>"
   ],
   "ans": 0,
   "exp": "쿼리 스트링은 <code>?</code> 뒤 부분이고, <code>?</code>는 빼고 돌려줘요."
  },
  {
   "q": "같은 요청에서 <code>request.getParameter(\"size\")</code>처럼 <b>없는 이름</b>을 꺼내면?",
   "choices": [
    "<code>null</code>",
    "<code>\"\"</code>(빈 문자열)",
    "<code>\"0\"</code>",
    "예외가 발생한다"
   ],
   "ans": 0,
   "exp": "보내지 않은 파라미터는 <code>null</code>이에요. 그래서 꺼낸 값을 쓰기 전에 null 확인이 필요해요."
  },
  {
   "q": "<code>?hobby=game&amp;hobby=book&amp;hobby=movie</code> 요청에서 <code>request.getParameterValues(\"hobby\").length</code>는?",
   "choices": [
    "1",
    "2",
    "0",
    "3"
   ],
   "ans": 3,
   "exp": "같은 이름의 값 3개가 모두 배열에 담겨요."
  },
  {
   "q": "<code>?age=20</code> 요청에서 나이에 1을 더하려고 할 때 올바른 코드는?",
   "choices": [
    "<code>int a = request.getParameter(\"age\") + 1;</code>",
    "<code>int a = request.getParameter(\"age\").length() + 1;</code>",
    "<code>int a = Integer.parseInt(request.getParameter(\"age\")) + 1;</code>",
    "<code>int a = (int) request.getParameter(\"age\") + 1;</code>"
   ],
   "ans": 2,
   "exp": "파라미터는 문자열 <code>\"20\"</code>이라 <code>Integer.parseInt()</code>로 숫자로 바꿔야 해요. <code>(int)</code> 형변환은 String에 쓸 수 없어요."
  }
 ],
 "3": [
  {
   "q": "Tomcat이 기본으로 HTTP 요청을 기다리는 포트 번호는?",
   "choices": [
    "80",
    "22",
    "8080",
    "3306"
   ],
   "ans": 2,
   "exp": "Tomcat의 기본 HTTP 포트는 8080이라 주소에 <code>:8080</code>을 붙여요. 80은 웹의 표준 포트예요."
  },
  {
   "q": "<code>111.22.33.44:25</code>와 <code>111.22.33.44:80</code>으로 보낸 요청은 어떻게 다른가요?",
   "choices": [
    "같은 컴퓨터의 같은 프로그램으로 간다",
    "서로 다른 컴퓨터로 간다",
    "25번은 잘못된 주소다",
    "같은 컴퓨터의 서로 다른 서버 프로그램으로 간다"
   ],
   "ans": 3,
   "exp": "IP가 같으니 같은 컴퓨터, 포트가 다르니 다른 서버 프로그램(예: 25 메일, 80 웹)이에요."
  },
  {
   "q": "Tomcat 구조에서 <b>웹 애플리케이션 하나</b>(예: <code>/ch2</code>)에 해당하는 구성 요소는?",
   "choices": [
    "Connector",
    "Context",
    "Engine",
    "Host"
   ],
   "ans": 1,
   "exp": "Context가 웹앱 하나예요. 그 안에 서블릿들이 있어요."
  },
  {
   "q": "한 Tomcat에서 <code>www.a.com</code>과 <code>www.b.com</code> 두 사이트를 서비스할 때, 사이트마다 하나씩 두는 구성 요소는?",
   "choices": [
    "Host",
    "Context",
    "Connector",
    "Service"
   ],
   "ans": 0,
   "exp": "Host는 도메인 단위예요. 각 Host 안에 여러 Context(웹앱)를 둘 수 있어요."
  },
  {
   "q": "Tomcat에 올린 <b>모든</b> 웹앱에 공통으로 적용할 설정을 넣는 파일은?",
   "choices": [
    "<code>웹앱/WEB-INF/web.xml</code>",
    "<code>톰캣/conf/web.xml</code>",
    "<code>톰캣/conf/server.xml</code>",
    "<code>웹앱/index.jsp</code>"
   ],
   "ans": 1,
   "exp": "conf/web.xml은 모든 웹앱 공통, WEB-INF/web.xml은 그 웹앱만, server.xml은 Tomcat 서버 자체(포트 등) 설정이에요."
  }
 ],
 "4": [
  {
   "q": "HTTP 메시지에서 헤더와 바디를 구분하는 것은?",
   "choices": [
    "빈 줄 한 줄",
    "세미콜론(;)",
    "&lt;body&gt; 태그",
    "Content-Length 헤더 이름"
   ],
   "ans": 0,
   "exp": "헤더가 끝나면 <b>빈 줄</b>이 오고, 그 다음부터가 바디예요."
  },
  {
   "q": "서버가 PNG 이미지를 응답할 때 <code>Content-Type</code> 헤더 값으로 알맞은 것은?",
   "choices": [
    "<code>text/png</code>",
    "<code>png/image</code>",
    "<code>application/html</code>",
    "<code>image/png</code>"
   ],
   "ans": 3,
   "exp": "MIME 타입은 <code>타입/서브타입</code> 순서예요. 이미지는 <code>image/…</code>예요."
  },
  {
   "q": "검색 결과 페이지를 북마크해 두었다가 나중에 같은 결과를 다시 보려면, 검색어는 어떤 방식으로 보내는 게 맞나요?",
   "choices": [
    "POST — 검색어가 바디에 있어서",
    "둘 다 북마크로 결과를 다시 볼 수 있다",
    "GET — 검색어가 URL에 남아서",
    "둘 다 불가능하다"
   ],
   "ans": 2,
   "exp": "GET은 데이터가 URL(쿼리 스트링)에 들어 있어서 주소만 저장해도 같은 요청을 다시 보낼 수 있어요."
  },
  {
   "q": "HTTP가 ‘텍스트 기반’이라는 말로 알맞은 것은?",
   "choices": [
    "이미지를 보낼 수 없다",
    "HTML 문서만 보낼 수 있다",
    "암호화되어 있다",
    "요청·응답 메시지(요청 라인, 헤더)를 사람이 읽을 수 있는 글자로 주고받는다"
   ],
   "ans": 3,
   "exp": "메시지 자체가 글자라 읽기 쉬워요. 이미지 같은 바이너리는 Content-Type으로 알려 주고 바디에 담아 보내요."
  },
  {
   "q": "Base64로 인코딩한 결과에 나올 수 <b>없는</b> 문자는?",
   "choices": [
    "<code>A</code>",
    "<code>%</code>",
    "<code>7</code>",
    "<code>+</code>"
   ],
   "ans": 1,
   "exp": "Base64는 0~9, A~Z, a~z, +, / (그리고 끝 채움용 =)만 써요. <code>%</code>는 URL 인코딩에서 쓰는 문자예요."
  }
 ],
 "5": [
  {
   "q": "MVC 흐름에서 <b>DispatcherServlet이 하지 않는</b> 일은?",
   "choices": [
    "요청을 받아 알맞은 컨트롤러를 호출",
    "요일 계산 같은 핵심 처리",
    "요청 값을 매개변수 타입으로 변환",
    "컨트롤러가 돌려준 뷰 이름으로 뷰를 찾아 응답"
   ],
   "ans": 1,
   "exp": "핵심 처리는 컨트롤러(개발자)의 몫이에요. DispatcherServlet은 그 앞뒤의 공통 작업을 해요."
  },
  {
   "q": "<code>@RequestMapping(\"/today\")</code>가 붙은 메서드의 반환 타입이 <code>void</code>면, 보여 줄 뷰 이름은?",
   "choices": [
    "<code>index</code>",
    "<code>void</code>",
    "뷰가 없어서 에러",
    "<code>today</code>"
   ],
   "ans": 3,
   "exp": "void면 매핑된 URL의 끝 단어가 뷰 이름이 돼요."
  },
  {
   "q": "컨트롤러에서 <code>model.addAttribute(\"msg\", \"안녕\")</code>을 했어요. JSP에서 이 값을 출력하는 코드는?",
   "choices": [
    "<code>&#36;{msg}</code>",
    "<code>&#36;{model.msg}</code>",
    "<code>&lt;%=msg%&gt;</code>",
    "<code>&#36;{param.msg}</code>"
   ],
   "ans": 0,
   "exp": "Model에 담은 값은 그 이름으로 바로 꺼내 쓸 수 있어요. <code>param.msg</code>는 요청 파라미터예요."
  },
  {
   "q": "<code>main(int year, int month, int day)</code> 컨트롤러에 <code>?year=2021&amp;month=abc&amp;day=1</code>로 요청하면?",
   "choices": [
    "month=0으로 실행된다",
    "\"abc\"를 int로 바꿀 수 없어 400 Bad Request",
    "month=null로 실행된다",
    "month=\"abc\"로 실행된다"
   ],
   "ans": 1,
   "exp": "Spring이 자동 변환하다 실패하면, 잘못된 값을 보낸 클라이언트 오류(400)로 처리해요."
  },
  {
   "q": "화면 디자인만 바꾸고 싶을 때, MVC로 나눠 둔 코드에서 고칠 곳은?",
   "choices": [
    "컨트롤러",
    "DispatcherServlet",
    "View(JSP)",
    "Model 클래스"
   ],
   "ans": 2,
   "exp": "출력(View)을 분리해 두었기 때문에 JSP만 고치면 되고, 처리 코드는 건드리지 않아도 돼요."
  }
 ],
 "6": [
  {
   "q": "100명이 동시에 <code>/hello</code> 서블릿을 요청하면, 그 서블릿 인스턴스는 몇 개인가요?",
   "choices": [
    "100개",
    "1개",
    "요청마다 만들고 바로 삭제",
    "CPU 코어 수만큼"
   ],
   "ans": 1,
   "exp": "서블릿은 처음 한 번 만든 인스턴스 하나를 모든 요청이 함께 써요(재사용). 그래서 서블릿에 요청별 데이터를 인스턴스 변수로 두면 위험해요."
  },
  {
   "q": "JSP 주석 <code>&lt;%-- 메모 --%&gt;</code>은 브라우저가 받은 HTML(페이지 소스 보기)에 보일까요?",
   "choices": [
    "보인다",
    "주석 기호만 보인다",
    "보이지 않는다(서버에서 처리될 때 빠진다)",
    "JSP 주석은 문법 오류다"
   ],
   "ans": 2,
   "exp": "JSP 주석은 서버에서 변환될 때 사라져요. HTML 주석 <code>&lt;!-- --&gt;</code>은 응답에 그대로 남아 소스 보기로 보여요."
  },
  {
   "q": "세션에 저장한 <code>id</code> 속성을 EL로 콕 집어 꺼내는 코드는?",
   "choices": [
    "<code>&#36;{sessionScope.id}</code>",
    "<code>&#36;{session.id}</code>",
    "<code>&#36;{param.id}</code>",
    "<code>&#36;{cookie.id}</code>"
   ],
   "ans": 0,
   "exp": "저장소를 지정할 때는 <code>pageScope, requestScope, sessionScope, applicationScope</code>를 써요."
  },
  {
   "q": "서블릿 A는 <code>/admin/*</code>, 서블릿 B는 <code>*.do</code>에 매핑되어 있어요. <code>/admin/list.do</code> 요청은 누가 받나요?",
   "choices": [
    "B (확장자가 맞아서)",
    "둘 다 실행된다",
    "default 서블릿",
    "A (path mapping이 extension mapping보다 우선)"
   ],
   "ans": 3,
   "exp": "우선순위는 exact → path → extension → default예요."
  },
  {
   "q": "Filter1 → Filter2 → 서블릿 순서로 연결되어 있을 때, <b>후처리</b> 코드가 실행되는 순서는?",
   "choices": [
    "Filter1 후처리 → Filter2 후처리",
    "후처리는 서블릿 전에 실행된다",
    "Filter2 후처리 → Filter1 후처리",
    "순서는 매번 다르다"
   ],
   "ans": 2,
   "exp": "<code>chain.doFilter()</code>로 안쪽까지 들어갔다가 돌아 나오므로, 안쪽 필터(Filter2)의 후처리가 먼저예요."
  }
 ],
 "7": [
  {
   "q": "<code>@RequestParam(\"id\") String userId</code>는 어떤 요청 파라미터와 연결되나요?",
   "choices": [
    "<code>userId</code>",
    "<code>String</code>",
    "<code>id</code>",
    "둘 다"
   ],
   "ans": 2,
   "exp": "애너테이션에 적은 이름(<code>id</code>)의 파라미터 값이 <code>userId</code> 변수에 들어가요."
  },
  {
   "q": "<code>@RequestParam(defaultValue=\"10\") int size</code>에 <code>?size=20</code>으로 요청하면 size는?",
   "choices": [
    "10",
    "20",
    "30",
    "400 에러"
   ],
   "ans": 1,
   "exp": "defaultValue는 값이 없거나 빈 값일 때만 써요. 값이 오면 그 값을 써요."
  },
  {
   "q": "<code>@RequestParam(required=false) Integer page</code>에 파라미터 없이 요청하면?",
   "choices": [
    "page = 0",
    "400 Bad Request",
    "500 에러",
    "page = null"
   ],
   "ans": 3,
   "exp": "<code>Integer</code>는 참조형이라 null을 담을 수 있어요. 기본형 <code>int</code>였다면 500 에러가 났을 거예요."
  },
  {
   "q": "<code>@ModelAttribute(\"u\") User user</code>로 받은 객체는 Model에 어떤 이름으로 들어가나요?",
   "choices": [
    "<code>user</code>",
    "<code>u</code>",
    "<code>User</code>",
    "들어가지 않는다"
   ],
   "ans": 1,
   "exp": "이름을 지정하면 그 이름(<code>u</code>)으로 저장돼요. 지정하지 않으면 타입 이름 첫 글자 소문자(<code>user</code>)예요."
  },
  {
   "q": "<code>?year=2021</code>이 <code>MyDate</code> 객체의 year에 바인딩되려면 MyDate에 무엇이 있어야 하나요?",
   "choices": [
    "<code>year</code> 필드와 <code>setYear()</code>",
    "<code>getParameter()</code> 메서드",
    "<code>@RequestParam</code> 필드",
    "<code>main()</code> 메서드"
   ],
   "ans": 0,
   "exp": "WebDataBinder는 파라미터 이름과 같은 이름의 setter(<code>setYear</code>)를 찾아 값을 넣어요."
  }
 ],
 "8": [
  {
   "q": "서버가 302 응답을 보냈을 때, 브라우저가 Location 주소로 보내는 두 번째 요청의 방식은 보통?",
   "choices": [
    "GET",
    "POST",
    "PUT",
    "DELETE"
   ],
   "ans": 0,
   "exp": "302를 받은 브라우저는 Location 주소로 새 GET 요청을 보내요. 그래서 POST 저장 후 redirect하면 목록을 GET으로 다시 불러와요."
  },
  {
   "q": "사용자를 다른 회사 사이트(<code>https://www.example.com</code>)로 보내야 할 때 쓸 수 있는 방법은?",
   "choices": [
    "forward",
    "둘 다 가능",
    "둘 다 불가능",
    "redirect"
   ],
   "ans": 3,
   "exp": "forward는 같은 웹앱 안에서만 넘길 수 있어요. 다른 사이트로는 브라우저가 직접 요청하게 하는 redirect를 써요."
  },
  {
   "q": "forward로 처리된 요청을 브라우저 개발자 도구 Network 탭에서 보면 요청이 몇 개로 보이나요?",
   "choices": [
    "2개",
    "3개",
    "1개",
    "0개"
   ],
   "ans": 2,
   "exp": "forward는 서버 안에서만 넘기므로 브라우저는 요청 1개, 응답 1개만 봐요."
  },
  {
   "q": "<code>/list?page=3</code>에서 302로 <code>Location: /ch2/login</code> 응답을 받았어요. 브라우저의 다음 요청 주소는?",
   "choices": [
    "<code>/ch2/login?page=3</code>",
    "<code>/ch2/login</code>",
    "<code>/list?page=3</code>",
    "<code>/ch2/list/login</code>"
   ],
   "ans": 1,
   "exp": "브라우저는 Location에 적힌 주소 그대로 요청해요. 쿼리 스트링은 자동으로 따라가지 않아요."
  },
  {
   "q": "회원 가입 입력이 잘못되었을 때 <b>입력한 값과 에러 메시지를 그대로 둔 채</b> 폼을 다시 보여 주기 좋은 방식은?",
   "choices": [
    "뷰 이름을 반환(forward 방식)",
    "redirect",
    "새 창 열기",
    "쿠키에 저장"
   ],
   "ans": 0,
   "exp": "뷰 이름을 반환하면 같은 요청 안에서 Model과 BindingResult가 유지돼요. redirect는 새 요청이라 사라져요."
  }
 ],
 "9": [
  {
   "q": "<code>setMaxAge()</code>를 호출하지 않고 만든 쿠키는 언제 사라지나요?",
   "choices": [
    "바로 사라진다",
    "브라우저를 닫으면 사라진다",
    "1년 뒤에 사라진다",
    "절대 사라지지 않는다"
   ],
   "ans": 1,
   "exp": "유효기간을 주지 않은 쿠키는 브라우저 메모리에만 있다가 브라우저를 닫으면 사라져요."
  },
  {
   "q": "path가 <code>/ch2/login</code>인 쿠키가 있어요. <code>/ch2/board/list</code>를 요청할 때 이 쿠키는?",
   "choices": [
    "함께 전송된다",
    "삭제된다",
    "전송되지 않는다",
    "값이 바뀐다"
   ],
   "ans": 2,
   "exp": "쿠키는 요청 경로가 쿠키의 path에 포함될 때만 자동 전송돼요."
  },
  {
   "q": "서버에서 쿠키 값을 바꾼 뒤 브라우저에 반영하려면 꼭 필요한 호출은?",
   "choices": [
    "<code>response.addCookie(cookie)</code>",
    "<code>request.addCookie(cookie)</code>",
    "<code>cookie.save()</code>",
    "<code>session.setAttribute(\"cookie\", cookie)</code>"
   ],
   "ans": 0,
   "exp": "쿠키는 응답의 <code>Set-Cookie</code> 헤더로만 브라우저에 전달돼요."
  },
  {
   "q": "<code>Set-Cookie</code> 헤더와 <code>Cookie</code> 헤더는 각각 어느 메시지에 들어가나요?",
   "choices": [
    "둘 다 요청",
    "Set-Cookie는 요청, Cookie는 응답",
    "둘 다 응답",
    "Set-Cookie는 응답, Cookie는 요청"
   ],
   "ans": 3,
   "exp": "서버가 응답에 Set-Cookie로 쿠키를 주고, 브라우저가 다음 요청에 Cookie로 돌려보내요."
  },
  {
   "q": "우리 서버(<code>www.myshop.com</code>)가 브라우저에 저장된 <code>www.naver.com</code>의 쿠키를 받을 수 있나요?",
   "choices": [
    "받을 수 없다(도메인이 다르면 전송되지 않는다)",
    "받을 수 있다",
    "로그인한 경우에만 받을 수 있다",
    "POST 요청이면 받을 수 있다"
   ],
   "ans": 0,
   "exp": "쿠키는 그 쿠키를 만든 도메인으로만 전송돼요."
  }
 ],
 "10": [
  {
   "q": "같은 컴퓨터에서 크롬과 엣지로 같은 사이트에 접속하면 세션은?",
   "choices": [
    "하나를 함께 쓴다",
    "엣지는 세션을 쓸 수 없다",
    "브라우저마다 따로(서로 다른 JSESSIONID)",
    "둘 중 먼저 접속한 쪽만 생긴다"
   ],
   "ans": 2,
   "exp": "세션은 JSESSIONID 쿠키로 구분하는데, 쿠키는 브라우저마다 따로 저장돼요."
  },
  {
   "q": "<code>session.removeAttribute(\"id\")</code>와 <code>session.invalidate()</code>의 차이는?",
   "choices": [
    "같다",
    "removeAttribute가 세션을 종료한다",
    "removeAttribute는 id 속성만 지우고 세션은 유지, invalidate는 세션 자체를 종료",
    "invalidate는 id만 지운다"
   ],
   "ans": 2,
   "exp": "로그아웃처럼 모든 정보를 없앨 때는 invalidate, 특정 값만 지울 때는 removeAttribute예요."
  },
  {
   "q": "<code>session.setMaxInactiveInterval(600)</code>의 의미는?",
   "choices": [
    "600분 뒤 무조건 종료",
    "요청 없이 600초(10분)가 지나면 종료",
    "600번 요청하면 종료",
    "600초마다 세션 ID를 바꾼다"
   ],
   "ans": 1,
   "exp": "단위는 초이고, 마지막 요청 이후 ‘활동이 없는’ 시간이 기준이에요."
  },
  {
   "q": "로그아웃(<code>invalidate</code>) 후 브라우저 뒤로 가기로 게시판 화면을 연 뒤, 글쓰기를 눌렀어요. 로그인 확인을 하는 컨트롤러는 어떻게 판단하나요?",
   "choices": [
    "세션에 id가 없으니 로그인 안 한 상태로 보고 로그인 화면으로 보낸다",
    "예전 세션이 남아 있어 로그인 상태로 본다",
    "에러 500",
    "브라우저가 자동으로 다시 로그인한다"
   ],
   "ans": 0,
   "exp": "뒤로 가기는 브라우저에 남은 화면일 뿐이에요. 새 요청이 오면 서버는 세션을 확인하고, 이미 종료된 세션이라 id가 없어요."
  },
  {
   "q": "<code>Set-Cookie: JSESSIONID=...; HttpOnly</code>에서 <code>HttpOnly</code>의 의미는?",
   "choices": [
    "HTTP로만 전송되고 HTTPS에서는 안 보낸다",
    "쿠키 유효기간이 1시간이다",
    "서버만 저장하고 브라우저는 저장하지 않는다",
    "자바스크립트(document.cookie)로 이 쿠키를 읽을 수 없게 한다"
   ],
   "ans": 3,
   "exp": "HttpOnly 쿠키는 스크립트로 읽을 수 없어서, 세션 ID가 스크립트로 빼돌려지는 것을 막아요."
  }
 ],
 "11": [
  {
   "q": "<code>@DateTimeFormat(pattern=\"yyyy/MM/dd\") Date birth</code>에 <code>2021-12-31</code>을 입력하면?",
   "choices": [
    "자동으로 2021/12/31로 바뀌어 저장",
    "birth = 오늘 날짜",
    "형식이 달라 변환에 실패하고 에러가 BindingResult에 담긴다",
    "birth = null로 문제없이 저장"
   ],
   "ans": 2,
   "exp": "패턴과 다른 형식은 변환할 수 없어요. BindingResult를 받으면 그 안에 타입 변환 에러가 기록돼요."
  },
  {
   "q": "<code>Converter&lt;String, Integer&gt;</code>가 하는 변환은?",
   "choices": [
    "Integer → String",
    "String ↔ Integer 양방향",
    "String → String[]",
    "String → Integer"
   ],
   "ans": 3,
   "exp": "Converter&lt;S, T&gt;는 S를 T로 바꾸는 단방향 변환이에요."
  },
  {
   "q": "Validator에서 ‘이 검증기가 이 객체를 검증할 수 있는지’ 알려 주는 메서드는?",
   "choices": [
    "<code>supports()</code>",
    "<code>validate()</code>",
    "<code>reject()</code>",
    "<code>hasErrors()</code>"
   ],
   "ans": 0,
   "exp": "supports()로 대상을 거르고, validate()에서 실제 검사를 해요."
  },
  {
   "q": "<code>errors.rejectValue(\"email\", \"required\")</code>로 등록한 에러를 JSP에서 email 입력칸 옆에 보여 주는 태그는?",
   "choices": [
    "<code>&lt;c:out value=\"email\"/&gt;</code>",
    "<code>&lt;form:errors path=\"email\"/&gt;</code>",
    "<code>&#36;{errors.email}</code>",
    "<code>&lt;form:input path=\"required\"/&gt;</code>"
   ],
   "ans": 1,
   "exp": "<code>form:errors</code>의 path에 필드 이름을 주면 그 필드의 에러 메시지가 출력돼요."
  },
  {
   "q": "<code>save(@Valid User user)</code>처럼 <b>BindingResult 없이</b> 검증하다 실패하면?",
   "choices": [
    "메서드가 그대로 실행된다",
    "user가 null이 된다",
    "에러가 자동으로 무시된다",
    "예외가 발생해 메서드가 실행되지 않는다(400 에러)"
   ],
   "ans": 3,
   "exp": "검증 결과를 받을 BindingResult가 없으면 Spring이 예외로 처리해요. 직접 처리하려면 바로 뒤에 BindingResult를 둬요."
  }
 ],
 "12": [
  {
   "q": "필터가 있는 웹앱에 <code>/ch2/login</code> 요청이 왔을 때 실행 순서로 알맞은 것은?",
   "choices": [
    "Tomcat → 컨트롤러 → Filter → DispatcherServlet",
    "DispatcherServlet → Tomcat → Filter → 컨트롤러",
    "Filter → JSP → 컨트롤러 → Tomcat",
    "Tomcat → Filter → DispatcherServlet → 컨트롤러"
   ],
   "ans": 3,
   "exp": "필터는 서블릿(DispatcherServlet) 앞에서 실행되고, DispatcherServlet이 컨트롤러를 호출해요."
  },
  {
   "q": "로그인하지 않아도 담을 수 있고 <b>브라우저를 닫았다 열어도</b> 남아 있어야 하는 ‘최근 본 상품’ 목록에 알맞은 저장소는?",
   "choices": [
    "request",
    "session",
    "유효기간을 준 쿠키",
    "application"
   ],
   "ans": 2,
   "exp": "세션은 서버에 있고 종료되면 사라져요. 브라우저에 오래 남기려면 setMaxAge를 준 쿠키예요. application은 모든 사용자가 공유해서 안 돼요."
  },
  {
   "q": "사용자 입력을 그대로 화면에 다시 보여 줄 때 가장 안전한 방법은?",
   "choices": [
    "<code>&lt;c:out value=\"&#36;{param.q}\"/&gt;</code>",
    "<code>&lt;%=request.getParameter(\"q\")%&gt;</code>",
    "<code>&#36;{param.q}</code>",
    "<code>out.print(request.getParameter(\"q\"))</code>"
   ],
   "ans": 0,
   "exp": "<code>c:out</code>은 &lt; &gt; 같은 특수 문자를 바꿔 출력해서, 입력에 섞인 태그·스크립트가 실행되지 않아요."
  },
  {
   "q": "컨트롤러에서 <code>model.addAttribute(\"list\", list)</code>로 담은 값을 JSP가 <code>&#36;{list}</code>로 읽을 수 있는 이유로 알맞은 것은?",
   "choices": [
    "Model이 세션에 저장되어서",
    "Model이 쿠키로 브라우저에 갔다가 돌아와서",
    "JSP가 컨트롤러 메서드를 다시 호출해서",
    "DispatcherServlet이 Model 값을 request 속성으로 옮기고, 같은 request를 JSP로 넘겨서(forward)"
   ],
   "ans": 3,
   "exp": "뷰 이름을 반환하면 Model 값이 request 저장소로 옮겨진 뒤 JSP로 forward돼요. 같은 request라서 EL로 바로 꺼낼 수 있어요."
  },
  {
   "q": "게시판의 여러 컨트롤러에 반복되는 ‘로그인했는지 확인’ 코드를 한 곳으로 모으기에 알맞은 것은?",
   "choices": [
    "모든 JSP에 스크립틀릿으로 넣는다",
    "Filter(또는 그와 같은 전처리)로 분리한다",
    "application 저장소에 넣는다",
    "쿠키에 저장한다"
   ],
   "ans": 1,
   "exp": "여러 요청에 공통인 전처리는 필터로 빼면 컨트롤러는 핵심 처리만 해요. 관심사의 분리와 같은 생각이에요."
  }
 ]
};
