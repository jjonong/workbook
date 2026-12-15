// 디자인 패턴 실습 문제 (389문제) · Java 언어로 배우는 디자인 패턴 입문 Part 4 Factory Method · Part 5 Singleton · Part 6 Prototype · Part 7 Builder · Part 8 Abstract Factory · Part 9 Bridge · Part 10 Strategy · Part 11 Composite · Part 15 Facade · Part 16 Mediator · Part 17 Observer · Part 18 Memento · Part 20 Flyweight
// n: 번호(기록 저장에 쓰여요. 바꾸지 마세요), ch: 장(1 Factory Method · 2 Singleton · 3 Prototype · 4 Builder · 5 Abstract Factory · 6 Bridge · 7 Strategy · 8 Composite · 9 Facade · 10 Mediator · 11 Observer · 12 Memento · 13 Flyweight · 14 종합), lv: 1 기초 · 2 응용 · 3 심화
// t: 'mc' 객관식(ans = 정답 보기 번호, 0부터) · 'self' 서술·코드(answer = 모범 답안, kw = 핵심 키워드)
var WGF = window.WGF = window.WGF || {};
WGF.chapters = [
 {
  "no": 1,
  "title": "Part 4 Factory Method: 하위 클래스에서 인스턴스를 만든다",
  "short": "Factory Method",
  "part": "P4"
 },
 {
  "no": 2,
  "title": "Part 5 Singleton: 인스턴스를 단 하나만 만든다",
  "short": "Singleton",
  "part": "P5"
 },
 {
  "no": 3,
  "title": "Part 6 Prototype: 복사해서 인스턴스를 만든다",
  "short": "Prototype",
  "part": "P6"
 },
 {
  "no": 4,
  "title": "Part 7 Builder: 복잡한 인스턴스를 조립한다",
  "short": "Builder",
  "part": "P7"
 },
 {
  "no": 5,
  "title": "Part 8 Abstract Factory: 관련 부품을 조합하여 제품을 만든다",
  "short": "Abstract Factory",
  "part": "P8"
 },
 {
  "no": 6,
  "title": "Part 9 Bridge: 기능 계층과 구현 계층을 나눈다",
  "short": "Bridge",
  "part": "P9"
 },
 {
  "no": 7,
  "title": "Part 10 Strategy: 알고리즘을 모두 바꾼다",
  "short": "Strategy",
  "part": "P10"
 },
 {
  "no": 8,
  "title": "Part 11 Composite: 그릇과 내용물을 동일시한다",
  "short": "Composite",
  "part": "P11"
 },
 {
  "no": 9,
  "title": "Part 15 Facade: 단순한 창구를 만든다",
  "short": "Facade",
  "part": "P15"
 },
 {
  "no": 10,
  "title": "Part 16 Mediator: 중재자를 통해 처리한다",
  "short": "Mediator",
  "part": "P16"
 },
 {
  "no": 11,
  "title": "Part 17 Observer: 상태 변화를 알려 준다",
  "short": "Observer",
  "part": "P17"
 },
 {
  "no": 12,
  "title": "Part 18 Memento: 상태를 저장한다",
  "short": "Memento",
  "part": "P18"
 },
 {
  "no": 13,
  "title": "Part 20 Flyweight: 같은 것은 공유해서 낭비를 없앤다",
  "short": "Flyweight",
  "part": "P20"
 },
 {
  "no": 14,
  "title": "종합: 패턴 비교하기",
  "short": "패턴 비교",
  "part": "종합"
 }
];
WGF.problems = [
 {
  "n": 1,
  "ch": 2,
  "lv": 1,
  "t": "mc",
  "q": "Singleton 패턴이 보장하려는 것으로 가장 알맞은 것은?",
  "choices": [
   "어떤 클래스의 인스턴스를 복사해서 새 인스턴스를 만드는 것",
   "인스턴스를 만들 때마다 서로 다른 클래스를 고를 수 있게 하는 것",
   "같은 내용의 인스턴스를 여러 곳에서 공유해 메모리를 아끼는 것",
   "어떤 클래스의 인스턴스가 반드시 1개만 존재하는 것"
  ],
  "ans": 3,
  "exp": "Singleton은 '지정한 클래스의 인스턴스가 반드시 1개만 존재한다'는 것을 보장하고, 그 사실을 프로그램 상에서 표현하는 패턴이에요. ①은 Prototype, ③은 Flyweight 이야기예요."
 },
 {
  "n": 2,
  "ch": 2,
  "lv": 1,
  "t": "mc",
  "q": "singleton이라는 낱말의 원래 뜻으로 알맞은 것은?",
  "choices": [
   "가장 가벼운 체급",
   "원형·모범",
   "공장",
   "요소가 하나뿐인 집합"
  ],
  "ans": 3,
  "exp": "singleton은 <b>요소가 하나뿐인 집합</b>을 말해요. 인스턴스가 하나뿐이라서 이런 이름이 붙었어요. ‘원형’은 prototype, ‘가장 가벼운 체급’은 flyweight예요."
 },
 {
  "n": 3,
  "ch": 2,
  "lv": 1,
  "t": "mc",
  "q": "교안의 클래스 다이어그램에서 <code>-Singleton</code>, <code>+getInstance</code>처럼 앞에 붙은 기호와 밑줄의 뜻을 바르게 짝지은 것은?",
  "choices": [
   "<code>-</code> = 삭제 예정, <code>+</code> = 추가 예정, 밑줄 = 중요",
   "<code>-</code> = private, <code>+</code> = public, 밑줄 = static",
   "<code>-</code> = private, <code>+</code> = static, 밑줄 = public",
   "<code>-</code> = protected, <code>+</code> = public, 밑줄 = final"
  ],
  "ans": 1,
  "exp": "UML 약속이에요. <code>-</code>는 private, <code>+</code>는 public, <b>밑줄</b>은 static(클래스 필드·클래스 메서드)을 뜻해요. 그래서 <code>-singleton</code>에 밑줄이 있으면 ‘private static 필드’예요."
 },
 {
  "n": 4,
  "ch": 2,
  "lv": 1,
  "t": "mc",
  "q": "Singleton 클래스에서 생성자를 <code>private</code>으로 만드는 이유는?",
  "choices": [
   "클래스 외부에서 <code>new</code>로 인스턴스를 만들지 못하게 하려고",
   "생성자를 더 빨리 실행하려고",
   "하위 클래스에서 생성자를 오버라이드하게 하려고",
   "가비지 컬렉션이 인스턴스를 지우지 못하게 하려고"
  ],
  "ans": 0,
  "exp": "생성자가 private이면 클래스 밖에서 <code>new Singleton()</code>을 쓸 때 컴파일 에러가 나요. 프로그래머가 실수하더라도 인스턴스가 하나만 생성되도록 <b>보장</b>하려는 장치예요."
 },
 {
  "n": 5,
  "ch": 2,
  "lv": 1,
  "t": "mc",
  "q": "교안의 Singleton 클래스에서 유일한 인스턴스를 담는 필드 선언으로 알맞은 것은?",
  "choices": [
   "<code>private Singleton singleton = new Singleton();</code>",
   "<code>public Singleton singleton = new Singleton();</code>",
   "<code>private static Singleton singleton = new Singleton();</code>",
   "<code>public static Singleton singleton;</code>"
  ],
  "ans": 2,
  "exp": "<b>static</b>이어야 클래스에 하나만 존재하고, <b>private</b>이어야 바깥에서 마음대로 바꾸지 못해요. static이 없으면 인스턴스마다 필드가 생기고, 그 필드를 만들려고 또 생성자를 불러 끝없이 생성(StackOverflowError)하게 돼요."
 },
 {
  "n": 6,
  "ch": 2,
  "lv": 1,
  "t": "mc",
  "q": "<code>getInstance()</code> 메서드가 <code>static</code>이어야 하는 이유로 알맞은 것은?",
  "choices": [
   "static이 아니면 다른 스레드에서 호출할 수 없기 때문에",
   "static 메서드만 private 생성자를 호출할 수 있기 때문에",
   "인스턴스를 아직 얻지 못한 상태에서도 클래스 이름으로 호출해야 하기 때문에",
   "static 메서드가 아니면 반환형을 Singleton으로 쓸 수 없기 때문에"
  ],
  "ans": 2,
  "exp": "바깥에서는 <code>new</code>를 못 하니 인스턴스가 없어요. 인스턴스 없이 부를 수 있는 건 static 메서드뿐이라 <code>Singleton.getInstance()</code>처럼 클래스 이름으로 불러요. (② private 생성자는 같은 클래스 안이면 static이든 아니든 부를 수 있어요.)"
 },
 {
  "n": 7,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "다음 코드를 Singleton 클래스 <b>바깥</b>(예: Main 클래스)에 쓰면 어떻게 되나요?",
  "choices": [
   "두 번째 인스턴스가 만들어진다",
   "기존 인스턴스가 반환된다",
   "컴파일 에러가 난다",
   "실행 중에 예외가 발생한다"
  ],
  "ans": 2,
  "exp": "생성자가 private이라서 클래스 밖에서는 보이지 않아요. 그래서 <b>컴파일 단계</b>에서 에러가 나요. 실행해 보기도 전에 실수를 막아 주는 게 Singleton의 장점이에요.",
  "code": "Singleton s = new Singleton();"
 },
 {
  "n": 8,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "Singleton 클래스에서 생성자를 <b>아예 쓰지 않고</b> 필드와 <code>getInstance()</code>만 두면 어떻게 되나요?",
  "choices": [
   "컴파일 에러가 나서 클래스를 쓸 수 없다",
   "생성자가 없으니 아무도 인스턴스를 만들 수 없다",
   "자동으로 private 생성자가 만들어져서 Singleton이 유지된다",
   "컴파일러가 public 기본 생성자를 자동으로 만들어서 바깥에서도 <code>new</code>가 가능해진다"
  ],
  "ans": 3,
  "exp": "자바는 생성자가 하나도 없으면 매개변수 없는 기본 생성자를 자동으로 넣어 줘요. 그래서 내용이 비어 있어도 <code>private Singleton() { }</code>을 <b>직접 써 두는 것 자체가 목적</b>이에요. (수업 필기: ‘왜 비어 있을까? 목적은 private을 붙이는 것 자체’)"
 },
 {
  "n": 9,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "<code>new Singleton()</code>이 실행될 때 일어나는 일을 순서대로 바르게 적은 것은? (수업 필기)",
  "choices": [
   "① getInstance를 호출한다 → ② 생성자를 호출한다",
   "① static 필드를 초기화한다 → ② 메모리를 해제한다",
   "① 메모리에 객체 공간을 만든다 → ② 생성자를 호출한다",
   "① 생성자를 호출한다 → ② 메모리에 객체 공간을 만든다"
  ],
  "ans": 2,
  "exp": "<code>new</code>는 먼저 객체 공간을 만들고 이어서 생성자를 불러요. 그래서 <b>생성자를 호출할 수 없으면 new도 할 수 없어요</b>. 생성자를 private으로 막는 게 곧 바깥의 new를 막는 방법이 되는 이유예요."
 },
 {
  "n": 10,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "다음 프로그램을 실행했을 때 출력 순서로 알맞은 것은? (Singleton은 교안 리스트 5-1과 같고, 생성자에서 \"인스턴스를 생성했습니다.\"를 출력해요.)",
  "choices": [
   "인스턴스를 생성했습니다. → Start. → obj1과 obj2는 같은 인스턴스입니다. → End.",
   "Start. → 인스턴스를 생성했습니다. → obj1과 obj2는 같은 인스턴스입니다. → End.",
   "Start. → 인스턴스를 생성했습니다. → obj1과 obj2는 같은 인스턴스가 아닙니다. → End.",
   "Start. → 인스턴스를 생성했습니다. → 인스턴스를 생성했습니다. → obj1과 obj2는 같은 인스턴스입니다. → End."
  ],
  "ans": 1,
  "exp": "Singleton 클래스는 <b>처음 사용될 때</b>(첫 <code>getInstance()</code> 호출 때) 초기화되고, 이때 static 필드가 초기화되며 생성자가 <b>딱 한 번</b> 실행돼요. 그래서 ‘Start.’ 다음에 한 번만 나오고, 두 참조는 같아요(Java 21로 실행해 확인).",
  "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Start.\");\n        Singleton obj1 = Singleton.getInstance();\n        Singleton obj2 = Singleton.getInstance();\n        if (obj1 == obj2) {\n            System.out.println(\"obj1과 obj2는 같은 인스턴스입니다.\");\n        } else {\n            System.out.println(\"obj1과 obj2는 같은 인스턴스가 아닙니다.\");\n        }\n        System.out.println(\"End.\");\n    }\n}"
 },
 {
  "n": 11,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "Main에서 <code>obj1 == obj2</code>로 비교하는 이유는?",
  "choices": [
   "두 인스턴스의 클래스 이름이 같은지 확인하려고",
   "두 인스턴스의 필드 값이 같은지 확인하려고",
   "equals를 오버라이드하지 않았기 때문에 어쩔 수 없이",
   "두 변수가 같은 인스턴스를 가리키는지(참조가 같은지) 확인하려고"
  ],
  "ans": 3,
  "exp": "<code>==</code>는 참조 비교라서 true면 <b>정말 같은 객체 하나</b>라는 뜻이에요. Singleton이 제대로 동작하는지 확인하는 가장 직접적인 방법이에요."
 },
 {
  "n": 12,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "<code>getInstance</code>라는 메서드 이름에 대한 설명으로 옳은 것은?",
  "choices": [
   "getInstance를 부를 때마다 새 인스턴스를 만들어야 한다",
   "자바 언어 규칙상 Singleton은 반드시 getInstance라는 이름을 써야 한다",
   "getInstance는 java.lang.Object에 정의된 메서드를 오버라이드한 것이다",
   "반드시 이 이름이어야 하는 것은 아니지만, 유일한 인스턴스를 얻을 방법은 꼭 필요하다"
  ],
  "ans": 3,
  "exp": "교안에서 getInstance는 <b>static Factory Method</b>의 일종이라고 설명해요. 이름은 자유지만 유일한 인스턴스를 얻을 통로가 있어야 해요."
 },
 {
  "n": 13,
  "ch": 2,
  "lv": 1,
  "t": "mc",
  "q": "다음 enum으로 만든 Singleton에서 hello 메서드를 호출하는 구문으로 알맞은 것은?",
  "choices": [
   "<code>Singleton.hello();</code>",
   "<code>new Singleton().hello();</code>",
   "<code>Singleton.INSTANCE.hello();</code>",
   "<code>Singleton.getInstance().hello();</code>"
  ],
  "ans": 2,
  "exp": "enum의 요소는 상수로서 인스턴스의 유일성을 보장받아요. 유일한 인스턴스에는 <code>Singleton.INSTANCE</code>로 접근해요. enum은 <code>new</code>로 만들 수 없고, hello는 static이 아니라 ①도 안 돼요.",
  "code": "enum Singleton {\n    INSTANCE;\n    public void hello() {\n        System.out.println(\"hello is called.\");\n    }\n}"
 },
 {
  "n": 14,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "다음 프로그램의 출력으로 알맞은 것은? (줄바꿈은 / 로 표시)",
  "choices": [
   "A / 생성 / 1 / 2 / true",
   "A / 생성 / 생성 / 1 / 1 / false",
   "A / 생성 / 1 / 1 / true",
   "생성 / A / 1 / 2 / true"
  ],
  "ans": 0,
  "exp": "enum 상수는 Counter가 처음 쓰일 때 한 번만 만들어져요. a와 b는 같은 INSTANCE라 count를 함께 써서 1, 2가 나오고 <code>a == b</code>는 true예요(Java 21로 실행해 확인).",
  "code": "enum Counter {\n    INSTANCE;\n    private int count = 0;\n    Counter() { System.out.println(\"생성\"); }\n    public int next() { return ++count; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"A\");\n        Counter a = Counter.INSTANCE;\n        Counter b = Counter.INSTANCE;\n        System.out.println(a.next());\n        System.out.println(b.next());\n        System.out.println(a == b);\n    }\n}"
 },
 {
  "n": 15,
  "ch": 2,
  "lv": 1,
  "t": "mc",
  "q": "Singleton 패턴의 등장인물(역할)에 대한 설명으로 옳은 것은?",
  "choices": [
   "Prototype 역과 ConcretePrototype 역이 등장한다",
   "Singleton 역과 Client 역, Factory 역이 함께 등장한다",
   "Flyweight 역과 FlyweightFactory 역이 등장한다",
   "Singleton 역만 등장하며, 유일한 인스턴스를 얻기 위한 static 메서드를 가진다"
  ],
  "ans": 3,
  "exp": "Singleton 패턴에는 Singleton 역만 등장해요. 이 역은 유일한 인스턴스를 얻는 static 메서드를 갖고, 이 메서드는 <b>항상 같은 인스턴스</b>를 반환해요."
 },
 {
  "n": 16,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "교안 ‘어째서 제한할 필요가 있을까?’에서 말하는 인스턴스 수 제한의 의미로 알맞은 것은?",
  "choices": [
   "제한은 메모리를 아끼기 위한 것일 뿐 버그와는 관계없다",
   "인스턴스 수를 제한하면 무조건 실행 속도가 빨라진다",
   "제한을 둔다는 것은 전제 조건을 늘린다는 뜻이고, 인스턴스가 하나뿐이라는 보장이 있으면 그 전제 아래서 프로그래밍할 수 있다",
   "인스턴스가 여러 개 있으면 컴파일 에러가 나기 때문에 제한한다"
  ],
  "ans": 2,
  "exp": "인스턴스가 여러 개 존재하면 서로 영향을 미쳐 뜻밖의 버그를 만들 수 있어요. ‘하나뿐’이라는 보장이 있으면 그 전제 조건 하에서 안심하고 프로그래밍할 수 있어요."
 },
 {
  "n": 17,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "교안에서 Singleton 패턴이 <b>사용될 수 있는 관련 패턴</b>으로 소개하지 <b>않은</b> 것은?",
  "choices": [
   "Abstract Factory 패턴",
   "Flyweight 패턴",
   "Facade 패턴",
   "Observer 패턴"
  ],
  "ans": 3,
  "exp": "교안의 관련 패턴 목록은 Abstract Factory(8), Builder(7), Facade(15), Flyweight(20), Prototype(6), State(19)예요. 이런 패턴에서는 ‘하나면 충분한’ 역할을 Singleton으로 만들 수 있어요."
 },
 {
  "n": 18,
  "ch": 2,
  "lv": 1,
  "t": "self",
  "q": "프로그램 설정을 담는 <code>Config</code> 클래스를 Singleton 패턴으로 작성하세요. 조건: 인스턴스를 처음부터(클래스 초기화 때) 만들어 두고, <code>getInstance()</code>로 얻으며, 바깥에서 <code>new</code>를 할 수 없어야 해요.",
  "answer": "public class Config {\n    private static Config config = new Config();   // 유일한 인스턴스\n\n    private Config() {                               // 바깥에서 new 금지\n    }\n\n    public static Config getInstance() {             // 유일한 인스턴스를 얻는 통로\n        return config;\n    }\n}",
  "kw": [
   "private static",
   "private Config()",
   "public static Config getInstance",
   "return"
  ],
  "exp": "세 가지가 핵심이에요. ① 유일한 인스턴스를 담는 <b>private static</b> 필드 ② <b>private 생성자</b> ③ 인스턴스를 돌려주는 <b>public static</b> 메서드.",
  "ph": "public class Config { ... } 전체를 써 보세요."
 },
 {
  "n": 19,
  "ch": 2,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 5-1] 다음 <code>TicketMaker</code>는 지금 상태라면 인스턴스를 몇 개라도 만들 수 있어요. Singleton 패턴을 적용해 인스턴스가 하나만 만들어지도록 바꾸세요. <code>getNextTicketNumber()</code>는 호출할 때마다 1000, 1001, 1002, …를 돌려줘야 해요.",
  "answer": "public class TicketMaker {\n    private int ticket = 1000;\n    private static TicketMaker singleton = new TicketMaker();\n\n    private TicketMaker() {\n    }\n\n    public static TicketMaker getInstance() {\n        return singleton;\n    }\n\n    public synchronized int getNextTicketNumber() {\n        return ticket++;\n    }\n}",
  "kw": [
   "private static TicketMaker",
   "private TicketMaker()",
   "getInstance",
   "synchronized"
  ],
  "exp": "Singleton의 세 요소(private static 필드, private 생성자, static getInstance)를 넣으면 돼요. 여러 스레드가 동시에 번호를 받으면 <code>ticket++</code>이 겹쳐 같은 번호가 나올 수 있으니 <code>getNextTicketNumber</code>에 <b>synchronized</b>를 붙이는 게 안전해요.",
  "code": "public class TicketMaker {\n    private int ticket = 1000;\n\n    public int getNextTicketNumber() {\n        return ticket++;\n    }\n}"
 },
 {
  "n": 20,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "Singleton으로 바꾼 TicketMaker를 다음처럼 사용했을 때 출력으로 알맞은 것은? (줄바꿈은 / 로 표시)",
  "choices": [
   "1000 / 1000 / 1001",
   "1000 / 1001 / 1002",
   "1001 / 1002 / 1003",
   "1000 / 1000 / 1000"
  ],
  "ans": 1,
  "exp": "t1과 t2는 <b>같은 인스턴스</b>라서 ticket 필드도 하나예요. 누가 부르든 번호가 이어서 1000, 1001, 1002가 나와요. 후위 증가(<code>ticket++</code>)라 먼저 1000을 돌려준 뒤 증가해요(Java 21로 실행해 확인).",
  "code": "TicketMaker t1 = TicketMaker.getInstance();\nTicketMaker t2 = TicketMaker.getInstance();\nSystem.out.println(t1.getNextTicketNumber());\nSystem.out.println(t2.getNextTicketNumber());\nSystem.out.println(t1.getNextTicketNumber());"
 },
 {
  "n": 21,
  "ch": 2,
  "lv": 3,
  "t": "self",
  "q": "[교안 문제 5-2] 인스턴스 수가 <b>3개로 제한</b>되는 클래스 <code>Triple</code>을 만드세요. 인스턴스에는 \"ALPHA\", \"BETA\", \"GAMMA\"라는 이름이 붙어 있고, <code>getInstance(String name)</code>으로 그 이름의 인스턴스를 얻을 수 있어요.",
  "answer": "import java.util.HashMap;\nimport java.util.Map;\n\npublic class Triple {\n    private static Map<String, Triple> map = new HashMap<>();\n    static {\n        String[] names = { \"ALPHA\", \"BETA\", \"GAMMA\" };\n        for (String name : names) {\n            map.put(name, new Triple(name));\n        }\n    }\n\n    private String name;\n\n    private Triple(String name) {\n        System.out.println(\"인스턴스 \" + name + \"을(를) 생성했습니다.\");\n        this.name = name;\n    }\n\n    public static Triple getInstance(String name) {\n        return map.get(name);\n    }\n\n    @Override\n    public String toString() {\n        return \"[Triple:\" + name + \"]\";\n    }\n}",
  "kw": [
   "private Triple",
   "static",
   "ALPHA",
   "BETA",
   "GAMMA",
   "getInstance(String name)"
  ],
  "exp": "Singleton을 ‘N개’로 넓힌 형태예요. 생성자는 그대로 <b>private</b>으로 막고, 클래스 안에서만 3개를 만들어 static 필드(Map이나 배열)에 보관해요. <code>getInstance(name)</code>은 새로 만들지 않고 보관된 것을 돌려줘요. enum <code>Triple { ALPHA, BETA, GAMMA }</code>으로 만들어도 정답이에요.",
  "ph": "public class Triple { ... } 전체를 써 보세요. Map, 배열, enum 무엇을 써도 좋아요."
 },
 {
  "n": 22,
  "ch": 2,
  "lv": 3,
  "t": "self",
  "q": "[교안 문제 5-3] 다음 Singleton은 <code>getInstance</code>가 여러 스레드에서 호출되면 Singleton 패턴이 되지 않아요. 그 이유를 설명하고, 고치는 방법을 한 가지 이상 쓰세요.",
  "answer": "[이유]\n두 스레드가 거의 동시에 getInstance()를 부르면,\n둘 다 if (singleton == null)을 검사하는 시점에 아직 null이라서\n둘 다 new Singleton()을 실행할 수 있다.\n→ 인스턴스가 2개 이상 만들어지고 \"인스턴스를 생성했습니다.\"가 여러 번 출력된다.\n(검사와 생성 사이에 다른 스레드가 끼어드는 경쟁 상태, race condition)\n\n[고치는 방법]\n① getInstance에 synchronized를 붙인다\n   public static synchronized Singleton getInstance() { ... }\n② 처음부터 만들어 둔다(교안 리스트 5-1 방식)\n   private static Singleton singleton = new Singleton();\n③ (참고) 홀더 클래스나 enum을 쓴다",
  "kw": [
   "여러 스레드",
   "null",
   "동시에",
   "인스턴스가 여러 개",
   "synchronized"
  ],
  "exp": "<code>if (singleton == null)</code> 검사와 <code>new</code> 사이에 다른 스레드가 끼어들 수 있는 게 문제예요. 생성 시점을 늦추는(lazy) 방식은 동기화가 필요하고, 교안의 기본 예제처럼 static 필드에서 바로 만들면 클래스 초기화를 JVM이 한 번만 해 줘서 안전해요.",
  "code": "public class Singleton {\n    private static Singleton singleton = null;\n\n    private Singleton() {\n        System.out.println(\"인스턴스를 생성했습니다.\");\n    }\n\n    public static Singleton getInstance() {\n        if (singleton == null) {\n            singleton = new Singleton();\n        }\n        return singleton;\n    }\n}"
 },
 {
  "n": 23,
  "ch": 2,
  "lv": 3,
  "t": "mc",
  "q": "문제 5-3의 lazy 초기화 Singleton을 여러 스레드에서도 안전하게 만드는 방법으로 <b>알맞지 않은</b> 것은?",
  "choices": [
   "<code>getInstance()</code>에 <code>synchronized</code>를 붙인다",
   "<code>singleton</code> 필드를 <code>public</code>으로 바꾼다",
   "enum으로 Singleton을 만든다",
   "필드 선언에서 바로 <code>new Singleton()</code>으로 초기화한다"
  ],
  "ans": 1,
  "exp": "필드를 public으로 바꾸면 바깥에서 값을 바꿀 수 있게 될 뿐, 동시에 두 번 생성되는 문제는 그대로예요. 나머지는 모두 인스턴스가 하나만 만들어지도록 보장해 줘요."
 },
 {
  "n": 24,
  "ch": 2,
  "lv": 3,
  "t": "mc",
  "q": "다음 ‘홀더(holder)’ 방식 Singleton의 출력으로 알맞은 것은? (줄바꿈은 / 로 표시)",
  "choices": [
   "Holder 생성 / hello / --- / 끝",
   "hello / --- / Holder 생성 / Holder 생성 / 끝",
   "hello / Holder 생성 / --- / 끝",
   "hello / --- / Holder 생성 / 끝"
  ],
  "ans": 3,
  "exp": "<code>Holder.hello()</code>만 부를 때는 안쪽 클래스 <code>Lazy</code>가 아직 쓰이지 않아서 인스턴스가 안 만들어져요. 첫 <code>getInstance()</code>에서 Lazy가 초기화되며 한 번만 생성돼요. 스레드 안전하면서도 필요할 때 만드는 방법이에요(Java 21로 실행해 확인).",
  "code": "class Holder {\n    private Holder() { System.out.println(\"Holder 생성\"); }\n    private static class Lazy {\n        static final Holder INSTANCE = new Holder();\n    }\n    public static Holder getInstance() { return Lazy.INSTANCE; }\n    public static void hello() { System.out.println(\"hello\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Holder.hello();\n        System.out.println(\"---\");\n        Holder.getInstance();\n        Holder.getInstance();\n        System.out.println(\"끝\");\n    }\n}"
 },
 {
  "n": 25,
  "ch": 2,
  "lv": 3,
  "t": "mc",
  "q": "lazy 초기화에서 <code>synchronized</code> 비용을 줄이려고 ‘이중 검사 잠금(double-checked locking)’을 쓸 때, <code>singleton</code> 필드에 꼭 붙여야 하는 키워드는?",
  "choices": [
   "<code>volatile</code>",
   "<code>transient</code>",
   "<code>final</code>",
   "<code>native</code>"
  ],
  "ans": 0,
  "exp": "<code>private static volatile Singleton singleton;</code>처럼 <b>volatile</b>을 붙여야 다른 스레드가 ‘생성 중이라 아직 덜 초기화된 객체’를 보는 일을 막을 수 있어요. final은 나중에 대입할 수 없어 lazy 방식에 못 써요.",
  "code": "public static Singleton getInstance() {\n    if (singleton == null) {\n        synchronized (Singleton.class) {\n            if (singleton == null) {\n                singleton = new Singleton();\n            }\n        }\n    }\n    return singleton;\n}"
 },
 {
  "n": 26,
  "ch": 2,
  "lv": 2,
  "t": "mc",
  "q": "enum으로 Singleton을 만드는 방식의 특징으로 옳은 것은?",
  "choices": [
   "enum Singleton은 반드시 getInstance 메서드를 직접 만들어야 한다",
   "enum 상수는 JVM이 하나만 만들어 주므로 유일성이 언어 차원에서 보장된다",
   "enum Singleton은 메서드를 가질 수 없다",
   "enum은 new로 원하는 만큼 인스턴스를 더 만들 수 있다"
  ],
  "ans": 1,
  "exp": "교안처럼 enum의 요소는 상수로서 유일성이 보장돼요(예: <code>java.time.Month.APRIL</code>). enum은 new로 만들 수 없고, 메서드도 가질 수 있어요. 접근은 <code>Singleton.INSTANCE</code>로 해요."
 },
 {
  "n": 27,
  "ch": 3,
  "lv": 1,
  "t": "mc",
  "q": "Prototype 패턴의 핵심으로 알맞은 것은?",
  "choices": [
   "클래스에서 인스턴스를 만드는 대신 인스턴스를 복사해서 새 인스턴스를 만든다",
   "인스턴스를 만드는 일을 하위 클래스에 맡긴다",
   "클래스의 인스턴스를 하나만 만든다",
   "같은 인스턴스를 여러 곳에서 공유한다"
  ],
  "ans": 0,
  "exp": "prototype은 ‘원형’, ‘모범’이라는 뜻이에요. 원형이 되는 인스턴스를 바탕으로 복사해서 새 인스턴스를 만들어요. 복사기로 서류를 복사하는 것과 비슷해요."
 },
 {
  "n": 28,
  "ch": 3,
  "lv": 1,
  "t": "mc",
  "q": "Java에서 인스턴스를 복제하는 조작을 무엇이라고 부르나요?",
  "choices": [
   "clone",
   "duplicate",
   "new",
   "copyOf"
  ],
  "ans": 0,
  "exp": "Java에서는 복제하는 조작을 <b>clone</b>이라고 하고, <code>clone</code> 메서드와 <code>Cloneable</code> 인터페이스를 사용해요."
 },
 {
  "n": 29,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "교안에서 ‘클래스로부터 인스턴스를 만드는 대신 인스턴스를 복사해서 만드는’ 경우로 든 세 가지에 해당하지 <b>않는</b> 것은?",
  "choices": [
   "클래스로부터 인스턴스 생성이 어려운 경우(예: 마우스로 그린 도형)",
   "인스턴스가 시스템 안에 1개만 존재해야 하는 경우",
   "프레임워크와 생성하는 인스턴스를 분리하고 싶은 경우",
   "종류가 너무 많아 클래스로 정리할 수 없는 경우"
  ],
  "ans": 1,
  "exp": "②는 Singleton의 동기예요. Prototype의 세 경우는 (1) 종류가 너무 많아 클래스로 정리할 수 없을 때 (2) 클래스로부터 생성이 어려울 때 (3) 프레임워크와 생성할 인스턴스를 분리하고 싶을 때예요."
 },
 {
  "n": 30,
  "ch": 3,
  "lv": 1,
  "t": "mc",
  "q": "<code>clone</code> 메서드는 어디에 정의되어 있나요?",
  "choices": [
   "각 클래스가 반드시 직접 정의해야 한다",
   "<code>java.lang.Cloneable</code> 인터페이스",
   "<code>java.util.Arrays</code> 클래스",
   "<code>java.lang.Object</code> 클래스"
  ],
  "ans": 3,
  "exp": "clone은 <code>java.lang.Object</code>에 정의되어 있어요. Object는 모든 클래스의 최상위 클래스라서 모든 클래스가 clone을 상속해요. Cloneable에는 clone이 선언되어 있지 않다는 점이 자주 헷갈려요."
 },
 {
  "n": 31,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "<code>Cloneable</code> 인터페이스가 요구하는(선언한) 메서드는?",
  "choices": [
   "<code>clone()</code> 하나",
   "<code>createCopy()</code>",
   "<code>clone()</code>과 <code>equals()</code>",
   "하나도 없다. ‘clone으로 복제를 허용한다’는 표시로만 쓰는 마커 인터페이스다"
  ],
  "ans": 3,
  "exp": "Cloneable 안에는 메서드가 하나도 없어요. 이렇게 표시만 하는 인터페이스를 <b>마커 인터페이스(marker interface)</b>라고 해요. 이름 때문에 clone이 들어 있을 거라 착각하기 쉬워요."
 },
 {
  "n": 32,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "다음 코드를 실행하면 출력은?",
  "choices": [
   "컴파일 에러",
   "복사 성공",
   "예외: NullPointerException",
   "예외: CloneNotSupportedException"
  ],
  "ans": 3,
  "exp": "<code>Cloneable</code>을 구현하지 않은 클래스의 인스턴스가 clone을 호출하면 <b>CloneNotSupportedException</b>이 발생해요. 정리: Cloneable 구현 → 복사됨, 구현 안 함 → 예외(Java 21로 실행해 확인).",
  "code": "class NoClone {\n    public Object copy() throws CloneNotSupportedException {\n        return clone();\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            new NoClone().copy();\n            System.out.println(\"복사 성공\");\n        } catch (CloneNotSupportedException e) {\n            System.out.println(\"예외: \" + e.getClass().getSimpleName());\n        }\n    }\n}"
 },
 {
  "n": 33,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "교안의 <code>Product</code> 인터페이스가 <code>extends Cloneable</code>로 선언된 이유는?",
  "choices": [
   "Product를 구현한 클래스(MessageBox 등)가 자동으로 Cloneable을 구현하게 되어 clone으로 복제할 수 있게 하려고",
   "Cloneable에 선언된 clone 메서드를 Product에서 다시 쓰려고",
   "Product를 추상 클래스로 만들려고",
   "Manager가 Cloneable 타입만 받도록 하려고"
  ],
  "ans": 0,
  "exp": "복사 대상 클래스는 Cloneable을 <b>직접 구현해도 되고, 상위 클래스나 상위 인터페이스를 통해 구현해도 돼요</b>. Product가 Cloneable을 확장하므로 MessageBox, UnderlinePen에서 clone을 불러도 예외가 나지 않아요.",
  "code": "package framework;\n\npublic interface Product extends Cloneable {\n    public abstract void use(String s);\n    public abstract Product createCopy();\n}"
 },
 {
  "n": 34,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "Prototype 패턴의 역할과 교안 예제 클래스를 바르게 짝지은 것은?",
  "choices": [
   "Prototype = MessageBox, ConcretePrototype = UnderlinePen, Client = Product",
   "Prototype = Product, ConcretePrototype = Manager, Client = MessageBox",
   "Prototype = Manager, ConcretePrototype = Product, Client = Main",
   "Prototype = Product, ConcretePrototype = MessageBox·UnderlinePen, Client = Manager"
  ],
  "ans": 3,
  "exp": "<b>Prototype(원형)</b>은 복사 메서드를 결정하고(Product), <b>ConcretePrototype</b>은 실제로 복사를 구현하며(MessageBox, UnderlinePen), <b>Client</b>는 복사 메서드로 새 인스턴스를 만들어요(Manager)."
 },
 {
  "n": 35,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "<code>Manager</code> 클래스 소스에 <code>MessageBox</code>나 <code>UnderlinePen</code>이라는 클래스 이름이 전혀 나오지 않는다는 점이 중요한 이유는?",
  "choices": [
   "클래스 이름을 쓰면 clone이 동작하지 않기 때문에",
   "Manager가 framework 패키지라서 다른 패키지의 클래스를 쓸 수 없기 때문에",
   "Product·Manager가 그 클래스들과 독립적으로 수정·재사용될 수 있기 때문에",
   "클래스 이름을 쓰면 컴파일 속도가 느려지기 때문에"
  ],
  "ans": 2,
  "exp": "소스 코드 안에 클래스 이름을 쓰면 그 클래스와 밀접한 관계가 생겨 버려요. Manager는 <b>Product라는 인터페이스 이름만</b> 쓰기 때문에, 이 인터페이스가 Manager와 다른 클래스를 잇는 다리가 돼요."
 },
 {
  "n": 36,
  "ch": 3,
  "lv": 1,
  "t": "mc",
  "q": "교안의 <code>Manager</code> 클래스에서 <code>showcase</code> 필드의 역할은?",
  "choices": [
   "‘이름 → 원형 인스턴스’를 <code>Map&lt;String,Product&gt;</code>로 등록해 두는 진열장",
   "복사한 인스턴스를 모두 모아 두는 쓰레기통",
   "출력할 문자열을 모아 두는 버퍼",
   "인스턴스를 하나만 만들도록 보관하는 static 필드"
  ],
  "ans": 0,
  "exp": "<code>register(name, prototype)</code>로 이름과 원형을 등록하고, <code>create(name)</code>에서 꺼내 <code>createCopy()</code>로 복제해 돌려줘요.",
  "code": "public class Manager {\n    private Map<String,Product> showcase = new HashMap<>();\n\n    public void register(String name, Product prototype) {\n        showcase.put(name, prototype);\n    }\n\n    public Product create(String prototypeName) {\n        Product p = showcase.get(prototypeName);\n        return p.createCopy();\n    }\n}"
 },
 {
  "n": 37,
  "ch": 3,
  "lv": 1,
  "t": "mc",
  "q": "<code>new MessageBox('#')</code>로 만든 인스턴스에 <code>use(\"Hi\")</code>를 호출했을 때 출력은? (교안 리스트 6-3의 use와 같아요)",
  "choices": [
   "###<br>#Hi#<br>###",
   "####<br>#Hi#<br>####",
   "#Hi#",
   "Hi<br>##"
  ],
  "ans": 1,
  "exp": "decolen = 1 + 문자열 길이(2) + 1 = <b>4</b>예요. 위아래로 decochar 4개, 가운데는 decochar + s + decochar라서 <code>#Hi#</code>가 나와요(Java 21로 실행해 확인).",
  "code": "public void use(String s) {\n    int decolen = 1 + s.length() + 1;\n    for (int i = 0; i < decolen; i++) System.out.print(decochar);\n    System.out.println();\n    System.out.println(decochar + s + decochar);\n    for (int i = 0; i < decolen; i++) System.out.print(decochar);\n    System.out.println();\n}"
 },
 {
  "n": 38,
  "ch": 3,
  "lv": 1,
  "t": "mc",
  "q": "<code>new UnderlinePen('~')</code>로 만든 인스턴스에 <code>use(\"Java\")</code>를 호출했을 때 출력은?",
  "choices": [
   "Java<br>~~~~",
   "~~~~<br>Java",
   "Java<br>~~~~~~",
   "~Java~"
  ],
  "ans": 0,
  "exp": "UnderlinePen은 문자열을 출력한 다음 줄에 <b>문자열 길이만큼</b> ulchar를 찍어 밑줄을 그어요. \"Java\"는 4글자라 <code>~~~~</code>예요."
 },
 {
  "n": 39,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "교안 Main처럼 <code>\"warning box\"</code>를 등록한 뒤, 다음 코드의 출력은?",
  "choices": [
   "컴파일 에러",
   "CloneNotSupportedException",
   "true",
   "false"
  ],
  "ans": 3,
  "exp": "<code>create</code>는 부를 때마다 원형을 <b>복제한 새 인스턴스</b>를 돌려줘요. 그래서 두 참조는 다른 객체라 false예요. 하나를 공유하는 Flyweight와 대비돼요.",
  "code": "Product p1 = manager.create(\"warning box\");\nProduct p2 = manager.create(\"warning box\");\nSystem.out.println(p1 == p2);"
 },
 {
  "n": 40,
  "ch": 3,
  "lv": 3,
  "t": "mc",
  "q": "다음 프로그램의 출력으로 알맞은 것은? (줄바꿈은 / 로 표시)",
  "choices": [
   "10 99 / 20 99 / false true / 1",
   "10 1 / 20 99 / false true / 1",
   "10 1 / 20 99 / false false / 2",
   "20 99 / 20 99 / true true / 1"
  ],
  "ans": 0,
  "exp": "clone은 <b>얕은 복사</b>라서 필드 값을 그대로 복사해요. int size는 값이 복사되어 따로 놀지만, 배열 items는 <b>참조만</b> 복사되어 a와 b가 같은 배열을 써요. 그래서 b.items[0]을 바꾸면 a에도 보여요. 또 clone은 생성자를 부르지 않아 made는 1이에요(Java 21로 실행해 확인).",
  "code": "class Box implements Cloneable {\n    int size;\n    int[] items;\n    static int made = 0;\n    Box(int size) { this.size = size; this.items = new int[]{1, 2, 3}; made++; }\n    public Box copy() {\n        try { return (Box) clone(); }\n        catch (CloneNotSupportedException e) { throw new RuntimeException(e); }\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Box a = new Box(10);\n        Box b = a.copy();\n        b.size = 20;\n        b.items[0] = 99;\n        System.out.println(a.size + \" \" + a.items[0]);\n        System.out.println(b.size + \" \" + b.items[0]);\n        System.out.println((a == b) + \" \" + (a.items == b.items));\n        System.out.println(Box.made);\n    }\n}"
 },
 {
  "n": 41,
  "ch": 3,
  "lv": 3,
  "t": "mc",
  "q": "다음 프로그램의 출력으로 알맞은 것은? (줄바꿈은 / 로 표시)",
  "choices": [
   "생성자: red / 생성자: red / 생성자: red / 3 / red red blue",
   "생성자: red / 1 / blue blue blue",
   "생성자: red / 1 / red red blue",
   "생성자: red / 3 / red red blue"
  ],
  "ans": 2,
  "exp": "clone은 단지 복사만 하고 <b>생성자를 호출하지 않아요</b>. 그래서 ‘생성자:’는 한 번, ctor는 1이에요. String 필드는 참조가 복사되지만, c.color에 새 문자열을 대입하는 건 c의 필드만 바꾸므로 a, b는 그대로 red예요(Java 21로 실행해 확인).",
  "code": "class Shape implements Cloneable {\n    static int ctor = 0;\n    String color;\n    Shape(String c) { color = c; ctor++; System.out.println(\"생성자: \" + c); }\n    @Override\n    protected Shape clone() throws CloneNotSupportedException {\n        return (Shape) super.clone();\n    }\n}\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Shape a = new Shape(\"red\");\n        Shape b = a.clone();\n        Shape c = b.clone();\n        c.color = \"blue\";\n        System.out.println(Shape.ctor);\n        System.out.println(a.color + \" \" + b.color + \" \" + c.color);\n    }\n}"
 },
 {
  "n": 42,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "‘clone 메서드는 얕은 복사를 한다’는 말의 뜻으로 옳은 것은?",
  "choices": [
   "필드 중 절반만 복사한다",
   "필드 내용을 그대로 복사할 뿐, 필드가 가리키는 인스턴스(예: 배열)의 내용까지 복사하지는 않는다",
   "복사한 인스턴스는 원본과 같은 메모리 주소를 가진다",
   "private 필드는 복사하지 않는다"
  ],
  "ans": 1,
  "exp": "필드 대 필드의 복사(field-for-field copy)를 <b>얕은 복사(shallow copy)</b>라고 해요. 필드에 배열이 있으면 배열에 대한 <b>참조만</b> 복사되고 요소는 하나하나 복사되지 않아요. ③처럼 복사본 자체가 원본과 같은 객체가 되지는 않아요."
 },
 {
  "n": 43,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "clone의 얕은 복사로 부족해 <code>clone</code>을 오버라이드할 때 잊지 말아야 할 것은?",
  "choices": [
   "<code>super.clone()</code>으로 상위 클래스의 clone을 호출하는 것",
   "Cloneable 구현을 빼는 것",
   "생성자를 반드시 호출하는 것",
   "clone을 static으로 바꾸는 것"
  ],
  "ans": 0,
  "exp": "clone을 오버라이드할 때는 <code>super.clone()</code>으로 기본 복사를 받은 뒤, 필요한 필드(배열 등)를 추가로 복사해요. 또 clone은 생성자를 부르지 않으니 특수한 초기화가 필요하면 clone 안에 직접 써야 해요."
 },
 {
  "n": 44,
  "ch": 3,
  "lv": 3,
  "t": "mc",
  "q": "교안 예제에서 <code>clone()</code>을 바로 쓰지 않고 <code>createCopy()</code>라는 메서드로 감싼 이유로 가장 알맞은 것은?",
  "choices": [
   "clone은 private이라서 아무도 호출할 수 없기 때문에",
   "Object의 clone은 protected라서 다른 클래스(Manager)의 요청으로 복제하려면 public 메서드로 감싸야 하기 때문에",
   "createCopy가 clone보다 깊은 복사를 해 주기 때문에",
   "clone은 Cloneable을 구현한 클래스에서만 호출할 수 있기 때문에"
  ],
  "ans": 1,
  "exp": "clone은 자신의 클래스(및 하위 클래스)에서만 호출할 수 있어요(protected). 그래서 다른 클래스가 복사를 요청하려면 createCopy 같은 별도 메서드로 clone을 감싸 줘야 해요. 이 때문에 ‘clone은 사용하기 어렵다’는 말이 나와요."
 },
 {
  "n": 45,
  "ch": 3,
  "lv": 3,
  "t": "mc",
  "q": "교안 보강 ‘clone은 사용하기 어렵다’에서 실제 Java 프로그램으로 복제 클래스를 설계할 때 권하는 방법은?",
  "choices": [
   "clone 메커니즘에 의존하지 않고 복사 생성자나 복사 팩토리를 사용한다",
   "복제가 필요하면 직렬화(Serializable)만 사용한다",
   "모든 클래스에 Cloneable을 붙이고 clone을 public으로 만든다",
   "복제 대신 Singleton으로 인스턴스를 하나만 쓴다"
  ],
  "ans": 0,
  "exp": "여러 종류의 필드를 가진 클래스를 clone으로 복제하는 건 쉽지 않아요(Object.clone이 protected 등). 그래서 복사 생성자(예: <code>MessageBox(MessageBox prototype)</code>)나 복사 팩토리를 쓰는 편이 좋다고 해요. 연습 문제 6-2가 바로 이 방식이에요."
 },
 {
  "n": 46,
  "ch": 3,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 6-1] MessageBox와 UnderlinePen에는 같은 동작을 하는 <code>createCopy</code> 메서드가 두 번 정의되어 있어요. 같은 코드가 여러 곳에 있는 건 관리상 좋지 않으니 이 메서드를 공유하고 싶어요. 어떻게 하면 될까요? 코드로 보여 주세요.",
  "answer": "// Product와 구체 클래스 사이에 추상 클래스를 하나 둔다\npackage framework;\n\npublic abstract class AbstractProduct implements Product {\n    @Override\n    public Product createCopy() {\n        Product p = null;\n        try {\n            p = (Product) clone();\n        } catch (CloneNotSupportedException e) {\n            e.printStackTrace();\n        }\n        return p;\n    }\n}\n\n// 구체 클래스는 상속만 하고 createCopy는 지운다\npublic class MessageBox extends AbstractProduct {\n    private char decochar;\n    public MessageBox(char decochar) { this.decochar = decochar; }\n    @Override\n    public void use(String s) { ... }   // 그대로\n}\n\npublic class UnderlinePen extends AbstractProduct {\n    private char ulchar;\n    public UnderlinePen(char ulchar) { this.ulchar = ulchar; }\n    @Override\n    public void use(String s) { ... }   // 그대로\n}",
  "kw": [
   "abstract class",
   "implements Product",
   "createCopy",
   "extends",
   "clone()"
  ],
  "exp": "공통 동작을 상위 클래스로 올리는 방법이에요. Product를 구현하는 <b>추상 클래스</b>에 createCopy를 한 번만 구현하고, MessageBox·UnderlinePen은 그 추상 클래스를 <b>상속</b>해요. <code>clone()</code>은 실제 인스턴스의 클래스를 그대로 복사하므로 하위 클래스마다 올바른 타입의 복사본이 나와요. (Java 8 이상이라면 Product 인터페이스의 default 메서드로도 만들 수 있지만, clone이 protected라 인터페이스에서는 바로 부를 수 없어 추상 클래스 방식이 자연스러워요.)"
 },
 {
  "n": 47,
  "ch": 3,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 6-2] 예제는 clone으로 복사했지만, <b>복사 생성자</b>로 인스턴스를 복사하는 방법도 있어요. 복사 생성자란 ‘같은 클래스의 인스턴스를 인수로 받아 필드를 복사하는 생성자’예요. MessageBox를 복사 생성자로 복사하도록 고쳐 쓰세요(UnderlinePen도 같은 방식이면 돼요).",
  "answer": "// Product는 더 이상 Cloneable이 필요 없다\npublic interface Product {\n    void use(String s);\n    Product createCopy();\n}\n\npublic class MessageBox implements Product {\n    private char decochar;\n\n    public MessageBox(char decochar) {\n        this.decochar = decochar;\n    }\n\n    // 복사 생성자\n    public MessageBox(MessageBox prototype) {\n        this.decochar = prototype.decochar;\n    }\n\n    @Override\n    public void use(String s) { ... }   // 그대로\n\n    @Override\n    public Product createCopy() {\n        return new MessageBox(this);    // clone 대신 복사 생성자\n    }\n}",
  "kw": [
   "MessageBox(MessageBox prototype)",
   "prototype.decochar",
   "new MessageBox(this)",
   "createCopy"
  ],
  "exp": "복사 생성자를 쓰면 <b>try-catch와 CloneNotSupportedException이 필요 없고</b>, Cloneable 구현도 필요 없어요. 복사 과정이 생성자라서 어떤 필드를 어떻게 복사할지(깊은 복사 등)도 코드로 분명하게 드러나요.",
  "code": "// 복사 생성자\npublic MessageBox(MessageBox prototype) {\n    this.decochar = prototype.decochar;\n}"
 },
 {
  "n": 48,
  "ch": 3,
  "lv": 3,
  "t": "self",
  "q": "다음 Box의 clone은 얕은 복사라서 복사본의 배열을 바꾸면 원본도 바뀌어요. <b>깊은 복사</b>가 되도록 clone을 오버라이드하세요.",
  "answer": "class Box implements Cloneable {\n    int size;\n    int[] items;\n\n    @Override\n    public Box clone() {\n        try {\n            Box copy = (Box) super.clone();   // 기본(얕은) 복사\n            copy.items = items.clone();       // 배열은 따로 복사\n            return copy;\n        } catch (CloneNotSupportedException e) {\n            throw new AssertionError(e);      // Cloneable이라 일어나지 않음\n        }\n    }\n}",
  "kw": [
   "super.clone()",
   "items.clone()",
   "Cloneable",
   "public"
  ],
  "exp": "<code>super.clone()</code>으로 필드를 통째로 복사한 다음, 참조형 필드(배열)는 <b>새로 복사해서 바꿔 끼워야</b> 해요. 배열의 <code>clone()</code>은 public이라 바로 쓸 수 있어요. 반환형을 Box로, 접근 제어자를 public으로 넓혀 바깥에서 쓰기 편하게 했어요.",
  "code": "class Box implements Cloneable {\n    int size;\n    int[] items;\n    // 여기에 clone 오버라이드\n}"
 },
 {
  "n": 49,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "Prototype 패턴과 Flyweight 패턴을 비교한 설명으로 옳은 것은?",
  "choices": [
   "Prototype은 공유하고, Flyweight는 복사한다",
   "Prototype은 현재 인스턴스와 같은 상태의 별도 인스턴스를 만들고, Flyweight는 하나의 인스턴스를 여러 곳에서 공유한다",
   "둘 다 인스턴스를 복사해서 새로 만든다",
   "둘 다 인스턴스를 하나만 만든다"
  ],
  "ans": 1,
  "exp": "교안 Prototype 관련 패턴에 나오는 비교예요. 같은 ‘원본을 이용한다’는 점은 비슷하지만 Prototype은 <b>복사본을 따로</b> 만들고, Flyweight는 <b>같은 것을 함께 써요</b>."
 },
 {
  "n": 50,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "Prototype의 관련 패턴 설명으로 <b>틀린</b> 것은?",
  "choices": [
   "Memento 패턴은 스냅샷과 undo를 위해 현재 인스턴스의 상태를 저장한다",
   "Memento 패턴은 인스턴스를 공유해 메모리를 줄이기 위해 Prototype을 쓴다",
   "Composite·Decorator 패턴을 많이 쓰면 복잡한 구조의 인스턴스가 동적으로 만들어질 때 Prototype이 편리하다",
   "Command 패턴의 명령을 복제하고 싶을 때 Prototype을 쓸 수 있다"
  ],
  "ans": 1,
  "exp": "②는 Flyweight에 대한 설명을 섞어 놓은 틀린 말이에요. Memento는 스냅샷·undo를 위해 현재 상태를 저장하는 패턴이에요."
 },
 {
  "n": 51,
  "ch": 3,
  "lv": 3,
  "t": "mc",
  "q": "교안 ‘클래스 이름은 속박인가’의 요점으로 알맞은 것은?",
  "choices": [
   "클래스 이름은 길수록 재사용하기 좋다",
   "소스 안에 이용할 클래스 이름이 쓰여 있으면 그 클래스와 분리해 재사용할 수 없고, 소스(.java) 없이 .class만으로 재사용할 수 있는지가 포인트다",
   "소스 코드에 클래스 이름을 쓰는 것은 항상 나쁘므로 절대 쓰면 안 된다",
   "소스를 수정해서 클래스 이름을 바꿀 수 있으면 재사용에는 아무 문제가 없다"
  ],
  "ans": 1,
  "exp": "클래스 이름을 쓰는 게 항상 나쁜 건 아니에요. 밀접하게 결합해야 하는 클래스라면 괜찮지만, <b>부품으로 독립시켜야 하는</b> 클래스의 이름이 소스에 박혀 있으면 문제예요. ‘부품으로서의 재사용’에서는 소스 수정을 고려하지 않아요."
 },
 {
  "n": 52,
  "ch": 3,
  "lv": 1,
  "t": "mc",
  "q": "소스 코드에서 <code>java.lang.Cloneable</code>을 <code>import</code> 없이 <code>Cloneable</code>로만 써도 되는 이유는?",
  "choices": [
   "Cloneable은 framework 패키지에 있기 때문에",
   "인터페이스는 import가 필요 없기 때문에",
   "java.lang 패키지는 암묵적으로 import되기 때문에",
   "Cloneable은 예약어이기 때문에"
  ],
  "ans": 2,
  "exp": "<code>java.lang</code> 패키지(String, Object, Cloneable 등)는 자동으로 import돼요."
 },
 {
  "n": 53,
  "ch": 3,
  "lv": 2,
  "t": "mc",
  "q": "교안 Main에서 Manager에 등록한 내용과 결과를 바르게 짝지은 것은?",
  "choices": [
   "\"strong message\" → MessageBox('/'), \"warning box\" → MessageBox('*'), \"slash box\" → UnderlinePen('-')",
   "\"strong message\" → UnderlinePen('-'), \"warning box\" → MessageBox('*'), \"slash box\" → MessageBox('/')",
   "\"strong message\" → MessageBox('*'), \"warning box\" → UnderlinePen('-'), \"slash box\" → MessageBox('/')",
   "세 이름 모두 MessageBox로 등록한다"
  ],
  "ans": 1,
  "exp": "표 6-2 그대로예요. 그래서 p1.use는 밑줄(-----), p2.use는 * 테두리, p3.use는 / 테두리로 \"Hello, world.\"를 출력해요. Main은 <code>new Something()</code> 대신 <b>문자열 이름</b>으로 인스턴스를 만들어요."
 },
 {
  "n": 54,
  "ch": 13,
  "lv": 1,
  "t": "mc",
  "q": "flyweight라는 이름의 뜻과 이 패턴이 말하는 ‘무게’를 바르게 짝지은 것은?",
  "choices": [
   "가벼운 클래스 · 소스 코드 줄 수",
   "가벼운 날개 · 실행 속도",
   "파리 무게 · 파일 크기",
   "복싱에서 가장 가벼운 체급 · 메모리 사용량"
  ],
  "ans": 3,
  "exp": "flyweight는 복싱에서 가장 체중이 가벼운 체급(플라이급)이에요. 객체를 ‘가볍게’ 만드는 패턴이고, 여기서 무게는 <b>메모리 사용량</b>이에요. 메모리를 많이 쓰면 ‘무겁다’, 적게 쓰면 ‘가볍다’고 해요."
 },
 {
  "n": 55,
  "ch": 13,
  "lv": 1,
  "t": "mc",
  "q": "Flyweight 패턴에서 사용하는 기법을 한 줄로 요약한 것은?",
  "choices": [
   "인스턴스를 만들 때마다 파일을 새로 읽는다",
   "인스턴스를 복사해서 만든다",
   "인스턴스를 최대한 공유하고 쓸데없이 new하지 않는다",
   "인스턴스를 하나만 만든다"
  ],
  "ans": 2,
  "exp": "인스턴스가 필요할 때 항상 new하는 것이 아니라, 이미 만들어진 인스턴스를 이용할 수 있다면 <b>그것을 공유해서 사용</b>하는 것이 Flyweight의 핵심이에요."
 },
 {
  "n": 56,
  "ch": 13,
  "lv": 1,
  "t": "mc",
  "q": "교안 예제의 네 클래스와 설명을 바르게 짝지은 것은?",
  "choices": [
   "BigChar: 큰 문자 · BigCharFactory: 큰 문자열 · BigString: 공장 · Main: 테스트",
   "BigChar: 큰 문자 · BigCharFactory: BigChar를 공유하면서 생성 · BigString: BigChar를 모은 큰 문자열 · Main: 테스트",
   "BigChar: 공장 · BigCharFactory: 큰 문자 · BigString: 테스트 · Main: 큰 문자열",
   "BigChar: 큰 문자열 · BigCharFactory: 큰 문자 · BigString: 공장 · Main: 테스트"
  ],
  "ans": 1,
  "exp": "표 20-1 그대로예요. 큰 문자(BigChar)는 메모리를 많이 쓰므로 BigCharFactory가 공유하면서 만들어 주고, BigString은 그걸 모아 큰 문자열을 만들어요."
 },
 {
  "n": 57,
  "ch": 13,
  "lv": 1,
  "t": "mc",
  "q": "Flyweight 패턴의 역할과 교안 예제 클래스를 바르게 짝지은 것은?",
  "choices": [
   "Flyweight = BigString, FlyweightFactory = BigCharFactory, Client = BigChar",
   "Flyweight = BigChar, FlyweightFactory = BigCharFactory, Client = BigString",
   "Flyweight = BigChar, FlyweightFactory = BigString, Client = BigCharFactory",
   "Flyweight = BigCharFactory, FlyweightFactory = BigChar, Client = Main"
  ],
  "ans": 1,
  "exp": "<b>Flyweight</b>는 공유하는 편이 나은 것(BigChar), <b>FlyweightFactory</b>는 Flyweight를 만드는 공장(BigCharFactory, 이걸로 만들면 공유돼요), <b>Client</b>는 공장으로 Flyweight를 만들어 이용하는 쪽(BigString)이에요."
 },
 {
  "n": 58,
  "ch": 13,
  "lv": 1,
  "t": "mc",
  "q": "BigCharFactory에서 이미 만든 BigChar를 관리하는 <code>pool</code> 필드의 선언으로 알맞은 것은?",
  "choices": [
   "<code>private Map&lt;String,BigChar&gt; pool = new HashMap&lt;&gt;();</code>",
   "<code>private List&lt;BigChar&gt; pool = new ArrayList&lt;&gt;();</code>",
   "<code>private static BigChar pool = new BigChar('0');</code>",
   "<code>private BigChar[] pool = new BigChar[10];</code>"
  ],
  "ans": 0,
  "exp": "pool은 ‘문자열(키) → BigChar(값)’ 대응을 관리해요. 원하는 문자의 인스턴스가 이미 있는지 <b>빠르게 판단</b>하려고 <code>java.util.HashMap</code>을 써요. pool이란 수영장 풀처럼 무언가 모여 있는 장소를 말해요."
 },
 {
  "n": 59,
  "ch": 13,
  "lv": 2,
  "t": "mc",
  "q": "다음 <code>getBigChar</code>의 동작 설명으로 옳은 것은?",
  "choices": [
   "pool에 있으면 복사본을 만들어 돌려준다",
   "pool에 그 문자의 BigChar가 없을 때만 new로 만들어 등록하고, 있으면 기존 것을 돌려준다",
   "부를 때마다 새 BigChar를 만들어 pool에 덮어쓴다",
   "pool에 없으면 null을 돌려준다"
  ],
  "ans": 1,
  "exp": "<code>pool.get</code>의 반환값이 null이면 지금까지 만든 적이 없다는 뜻이라 new 후 <code>pool.put</code>으로 등록해요. null이 아니면 이미 만든 인스턴스를 그대로 반환해서 <b>공유</b>해요.",
  "code": "public synchronized BigChar getBigChar(char charname) {\n    BigChar bc = pool.get(String.valueOf(charname));\n    if (bc == null) {\n        bc = new BigChar(charname);\n        pool.put(String.valueOf(charname), bc);\n    }\n    return bc;\n}"
 },
 {
  "n": 60,
  "ch": 13,
  "lv": 2,
  "t": "mc",
  "q": "BigCharFactory 자체를 Singleton 패턴으로 구현한 이유는?",
  "choices": [
   "getBigChar를 static으로 만들기 위해서",
   "BigCharFactory의 인스턴스(즉 pool)는 하나만 존재하면 되기 때문에",
   "BigChar를 하나만 만들기 위해서",
   "BigString이 BigCharFactory를 상속하기 위해서"
  ],
  "ans": 1,
  "exp": "공장이 여러 개면 pool도 여러 개라서 같은 문자의 BigChar가 공장마다 따로 생겨 공유가 깨져요. 그래서 공장은 하나면 되고, <code>getInstance()</code>는 BigCharFactory의 인스턴스(BigChar 인스턴스가 아니에요)를 얻는 메서드예요."
 },
 {
  "n": 61,
  "ch": 13,
  "lv": 2,
  "t": "mc",
  "q": "교안 Flyweight 예제를 바탕으로 다음 코드를 실행했을 때 출력은? (BigChar는 생성자에서 created를 1 늘려요. 줄바꿈은 / 로 표시)",
  "choices": [
   "3 / false / true",
   "7 / false / false",
   "7 / true / false",
   "3 / true / false"
  ],
  "ans": 3,
  "exp": "\"1212123\"에서 서로 다른 문자는 1, 2, 3의 <b>세 개</b>뿐이라 BigChar는 3개만 만들어져요. arr[0]과 arr[2]는 둘 다 '1'이라 같은 인스턴스(true), arr[0]('1')과 arr[1]('2')은 다른 인스턴스(false)예요(Java 21로 실행해 확인). 그림 20-2와 같은 모습이에요.",
  "code": "BigCharFactory f = BigCharFactory.getInstance();\nString s = \"1212123\";\nBigChar[] arr = new BigChar[s.length()];\nfor (int i = 0; i < s.length(); i++) {\n    arr[i] = f.getBigChar(s.charAt(i));\n}\nSystem.out.println(BigChar.created);\nSystem.out.println(arr[0] == arr[2]);\nSystem.out.println(arr[0] == arr[1]);"
 },
 {
  "n": 62,
  "ch": 13,
  "lv": 3,
  "t": "mc",
  "q": "앞 문제의 코드 뒤에 다음을 이어서 실행하면 마지막에 출력되는 <code>BigChar.created</code> 값은?",
  "choices": [
   "7",
   "11",
   "3",
   "5"
  ],
  "ans": 3,
  "exp": "\"1212123\"을 다시 처리해도 pool에 이미 있어서 새로 만들지 않아요. \"4040\"에서는 아직 없던 '4'와 '0' 두 개만 새로 만들어져 3 + 2 = <b>5</b>예요(Java 21로 실행해 확인).",
  "code": "for (int i = 0; i < s.length(); i++) {\n    arr[i] = f.getBigChar(s.charAt(i));\n}\n\"4040\".chars().forEach(ch -> f.getBigChar((char) ch));\nSystem.out.println(BigChar.created);"
 },
 {
  "n": 63,
  "ch": 13,
  "lv": 2,
  "t": "mc",
  "q": "BigString 생성자의 for문을 다음처럼 바꾸면 어떻게 되나요?",
  "choices": [
   "BigChar가 공유되지 않아 같은 문자라도 매번 새 인스턴스가 생긴다",
   "컴파일 에러가 난다",
   "같은 문자를 출력하지 못한다",
   "결과도 메모리 사용량도 전혀 달라지지 않는다"
  ],
  "ans": 0,
  "exp": "<code>new BigChar(...)</code>를 직접 쓰면 공장을 거치지 않아 공유되지 않아요. 화면 결과는 같지만 \"1212123\"이면 BigChar가 7개 생겨 메모리를 더 써요. 공유되게 하려면 <code>factory.getBigChar(...)</code>를 써야 해요.",
  "code": "bigchars = new BigChar[string.length()];\nfor (int i = 0; i < bigchars.length; i++) {\n    bigchars[i] = new BigChar(string.charAt(i));\n}"
 },
 {
  "n": 64,
  "ch": 13,
  "lv": 2,
  "t": "mc",
  "q": "BigChar 생성자가 인수로 <code>'3'</code>을 받았을 때 읽는 파일 이름과, 파일이 없을 때 fontdata에 들어가는 값은?",
  "choices": [
   "\"3.txt\" · \"?\"",
   "\"big3.txt\" · \"3?\"",
   "\"big3.txt\" · null",
   "\"big-3.txt\" · \"3\""
  ],
  "ans": 1,
  "exp": "문자 앞에 \"big\", 뒤에 \".txt\"를 붙여 파일 이름을 만들어요(<code>\"big\" + charname + \".txt\"</code>). 파일이 없어 IOException이 나면 문자 뒤에 \"?\"를 붙인 것을 폰트 데이터로 써요."
 },
 {
  "n": 65,
  "ch": 13,
  "lv": 2,
  "t": "mc",
  "q": "intrinsic한 정보와 extrinsic한 정보에 대한 설명으로 옳은 것은?",
  "choices": [
   "intrinsic = 공유 불가능, extrinsic = 공유 가능",
   "intrinsic = 외부에서 온 정보, extrinsic = 본래 갖춰진 정보",
   "둘 다 Flyweight 역이 반드시 가져야 하는 정보다",
   "intrinsic = 장소나 상황에 의존하지 않아 공유 가능, extrinsic = 장소나 상황에 의존해서 공유 불가능"
  ],
  "ans": 3,
  "exp": "intrinsic은 ‘본래 갖춰진, 본질적인’이라는 뜻으로 어디에 가져가도 변하지 않는 정보예요(공유 가능). extrinsic은 ‘외부에서 온, 비본질적인’이라는 뜻으로 배치 장소·상황에 따라 바뀌는 정보예요(공유 불가능). 표 20-2를 기억하세요."
 },
 {
  "n": 66,
  "ch": 13,
  "lv": 2,
  "t": "mc",
  "q": "교안 예제에서 <b>extrinsic</b>한 정보에 해당하는 것은?",
  "choices": [
   "BigChar의 폰트 데이터(fontdata)",
   "그 BigChar가 BigString의 몇 번째 문자인가",
   "'3'이라는 문자의 # 모양",
   "BigChar가 나타내는 문자(charname)"
  ],
  "ans": 1,
  "exp": "폰트 데이터는 BigString 어디에 나와도 같으니 intrinsic이에요. 반면 ‘몇 번째 문자인가’는 BigChar의 위치에 따라 달라지므로 BigChar가 가질 수 없는 extrinsic 정보예요."
 },
 {
  "n": 67,
  "ch": 13,
  "lv": 3,
  "t": "mc",
  "q": "공유하고 있는 BigChar('3')의 fontdata를 프로그램 실행 중에 바꾸면 어떻게 되나요?",
  "choices": [
   "새 BigChar가 자동으로 복사되어 원래 것은 그대로다",
   "바꾼 BigString 하나의 '3'만 바뀐다",
   "pool에서 자동으로 지워진다",
   "그 BigChar를 쓰는 모든 BigString의 '3' 글꼴이 한꺼번에 바뀐다"
  ],
  "ans": 3,
  "exp": "공유에는 ‘하나를 변경한 것만으로 그것을 사용하는 모든 곳에 영향을 미친다’는 특성이 있어요. 이게 항상 나쁜 건 아니고 문제에 따라 좋을 수도 있어요. 그래서 Flyweight 역이 가질 정보는 <b>정말 여러 곳에서 공유해야 할 것만</b> 고르세요."
 },
 {
  "n": 68,
  "ch": 13,
  "lv": 3,
  "t": "mc",
  "q": "‘색이 있는 큰 문자열’을 만들려고 해요. ‘색’ 정보를 둘 곳에 대한 설명으로 옳은 것은?",
  "choices": [
   "색은 무조건 BigString에 둬야 한다",
   "색은 무조건 BigChar에 둬야 한다",
   "색 정보를 넣으면 Flyweight 패턴을 쓸 수 없다",
   "BigChar에 두면 같은 문자는 반드시 같은 색이 되고, BigString에 두면 같은 BigChar라도 위치마다 다른 색을 줄 수 있다. 어느 쪽이 옳은지는 사용 목적에 달려 있다"
  ],
  "ans": 3,
  "exp": "BigChar에 두면 색도 intrinsic(공유)이 되고, BigString에 두면 extrinsic(위치별)이 돼요. 이 두 방식 중 어느 쪽이 옳다고 단언할 수 없고, 무엇을 공유할지는 설계자가 잘 생각해야 해요."
 },
 {
  "n": 69,
  "ch": 13,
  "lv": 2,
  "t": "mc",
  "q": "‘관리되는 인스턴스는 가비지 컬렉션되지 않는다’는 말이 나오는 이유는?",
  "choices": [
   "pool(HashMap)이 BigChar를 계속 참조하고 있어서 BigString에서 안 쓰더라도 ‘사용 중’으로 간주되기 때문에",
   "synchronized 메서드로 만든 객체는 GC 대상이 아니기 때문에",
   "HashMap에 넣은 객체는 자바가 영원히 지우지 않도록 특별 취급하기 때문에",
   "BigChar가 static 클래스이기 때문에"
  ],
  "ans": 0,
  "exp": "가비지 컬렉터는 다른 곳에서 참조되고 있는 인스턴스를 쓰레기로 판정하지 않아요. pool이 참조를 쥐고 있으니 한 번 만든 BigChar는 계속 메모리에 남아요. 장시간 동작하거나 메모리가 적은 프로그램이라면 이 점을 기억해야 해요."
 },
 {
  "n": 70,
  "ch": 13,
  "lv": 3,
  "t": "mc",
  "q": "pool로 관리되는 BigChar를 가비지 컬렉션 대상으로 만들려면 어떻게 해야 하나요?",
  "choices": [
   "<code>delete bc;</code>로 명시적으로 지운다",
   "<code>bc.finalize()</code>를 직접 부른다",
   "HashMap에서 그 인스턴스를 포함한 엔트리를 삭제해 참조를 없앤다",
   "<code>System.gc()</code>만 부르면 pool에 있어도 지워진다"
  ],
  "ans": 2,
  "exp": "Java에는 new로 만든 인스턴스를 명시적으로 삭제하는 방법이 없어요. 대신 <b>참조를 없앨 수는</b> 있어요. 예를 들어 <code>pool.remove(key)</code>로 엔트리를 지우면 다른 곳에서 안 쓰는 BigChar는 쓰레기가 돼요."
 },
 {
  "n": 71,
  "ch": 13,
  "lv": 2,
  "t": "mc",
  "q": "교안 ‘메모리 이외의 리소스’에서 인스턴스 공유로 줄일 수 있다고 든 리소스가 <b>아닌</b> 것은?",
  "choices": [
   "파일 핸들(파일 디스크립터)",
   "인스턴스를 new로 생성하는 데 걸리는 시간",
   "윈도 핸들",
   "소스 코드의 줄 수"
  ],
  "ans": 3,
  "exp": "인스턴스를 공유하면 생성에 필요한 <b>리소스</b>를 줄일 수 있어요. 메모리뿐 아니라 시간(생성 횟수가 줄어 속도↑), 그리고 OS에 따라 동시에 쓸 수 있는 수가 제한된 파일 핸들·윈도 핸들도 리소스예요."
 },
 {
  "n": 72,
  "ch": 13,
  "lv": 2,
  "t": "mc",
  "q": "교안에서 <b>static Factory Method</b>의 예로 든 메서드를 모두 고른 것은?",
  "choices": [
   "<code>getBigChar</code>, <code>print</code>",
   "<code>BigCharFactory.getInstance</code>, <code>String.valueOf</code>",
   "<code>HashMap.put</code>, <code>HashMap.get</code>",
   "<code>BigString</code> 생성자, <code>BigChar</code> 생성자"
  ],
  "ans": 1,
  "exp": "인스턴스를 얻기 위한 클래스 메서드(static 메서드)예요. getInstance는 유일한 인스턴스를(Singleton), String.valueOf는 특정 문자에 대응하는 문자열 표현을 얻어요."
 },
 {
  "n": 73,
  "ch": 13,
  "lv": 3,
  "t": "mc",
  "q": "다음 코드의 출력으로 알맞은 것은? (줄바꿈은 / 로 표시) 자바 표준 라이브러리 안의 Flyweight를 떠올려 보세요.",
  "choices": [
   "true / false / true / false",
   "true / false / true / true",
   "false / false / true / false",
   "true / true / true / true"
  ],
  "ans": 0,
  "exp": "<code>Integer.valueOf</code>는 -128~127 범위의 Integer를 <b>캐시해 두고 공유</b>해요. 그래서 127은 같은 인스턴스(true), 128은 매번 새로 만들어 false예요. 문자열 리터럴도 상수 풀에서 공유돼 true, <code>new String</code>은 새 인스턴스라 false예요(Java 21로 실행해 확인).",
  "code": "Integer a = Integer.valueOf(127), b = Integer.valueOf(127);\nInteger c = Integer.valueOf(128), d = Integer.valueOf(128);\nSystem.out.println(a == b);\nSystem.out.println(c == d);\nString s1 = \"hi\", s2 = \"hi\", s3 = new String(\"hi\");\nSystem.out.println(s1 == s2);\nSystem.out.println(s1 == s3);"
 },
 {
  "n": 74,
  "ch": 13,
  "lv": 2,
  "t": "mc",
  "q": "Flyweight의 관련 패턴 설명으로 옳은 것은?",
  "choices": [
   "Singleton 역의 인스턴스는 모든 곳에서 공유되므로 intrinsic한 정보만 가진다",
   "Composite 패턴의 Composite 역만 공유할 수 있고 Leaf 역은 공유할 수 없다",
   "FlyweightFactory 역은 절대 Singleton이 되면 안 된다",
   "Proxy 패턴은 인스턴스를 복사해서 처리 속도를 높인다"
  ],
  "ans": 0,
  "exp": "교안: Proxy는 대리인을 두어 처리 속도를 높이고, Flyweight로 Composite의 <b>Leaf 역</b>을 공유할 수 있어요. FlyweightFactory 역은 Singleton이 되는 경우가 있고, Singleton 역은 사용되는 모든 곳에서 공유되므로 intrinsic 정보만 있어요."
 },
 {
  "n": 75,
  "ch": 13,
  "lv": 1,
  "t": "mc",
  "q": "교안 ‘주의’에서 설명한 GoF 책의 역할과의 관계로 옳은 것은?",
  "choices": [
   "이 장의 Flyweight 역은 GoF 책의 ConcreteFlyweight에 해당하고, UnsharedConcreteFlyweight는 예제에 등장하지 않는다",
   "이 장의 Flyweight 역은 GoF 책의 UnsharedConcreteFlyweight에 해당한다",
   "이 장의 Client 역은 GoF 책의 ConcreteFlyweight다",
   "GoF 책에는 Flyweight 패턴이 없다"
  ],
  "ans": 0,
  "exp": "교안은 GoF 책과 조금 다르게 분류했어요. GoF에는 ConcreteFlyweight와 UnsharedConcreteFlyweight가 나오는데, ConcreteFlyweight가 이 장의 Flyweight예요."
 },
 {
  "n": 76,
  "ch": 13,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 20-1] BigString 클래스에 다음 생성자를 추가하세요. <code>shared</code>가 true면 BigChar를 공유하고, false면 공유하지 않아요.",
  "answer": "public class BigString {\n    private BigChar[] bigchars;\n\n    // 기존 생성자: 공유한다\n    public BigString(String string) {\n        this(string, true);\n    }\n\n    // 추가한 생성자\n    public BigString(String string, boolean shared) {\n        bigchars = new BigChar[string.length()];\n        if (shared) {\n            BigCharFactory factory = BigCharFactory.getInstance();\n            for (int i = 0; i < bigchars.length; i++) {\n                bigchars[i] = factory.getBigChar(string.charAt(i));   // 공유\n            }\n        } else {\n            for (int i = 0; i < bigchars.length; i++) {\n                bigchars[i] = new BigChar(string.charAt(i));          // 공유 안 함\n            }\n        }\n    }\n\n    public void print() {\n        for (BigChar bc : bigchars) {\n            bc.print();\n        }\n    }\n}",
  "kw": [
   "boolean shared",
   "factory.getBigChar",
   "new BigChar",
   "if (shared)"
  ],
  "exp": "공유할 때는 공장(<code>getBigChar</code>)을 거치고, 공유하지 않을 때는 <code>new BigChar</code>로 직접 만들어요. 기존 생성자는 <code>this(string, true)</code>로 새 생성자에 맡기면 중복을 줄일 수 있어요.",
  "code": "BigString(String string, boolean shared)"
 },
 {
  "n": 77,
  "ch": 13,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 20-2] 문제 20-1의 BigString으로 BigChar를 공유할 때와 공유하지 않을 때의 <b>메모리 소비량</b>을 비교하는 Main을 작성하세요. 참고: <code>Runtime.getRuntime().gc()</code>로 가비지 컬렉션을 요청한 뒤 <code>totalMemory() - freeMemory()</code>를 재요.",
  "answer": "public class Main {\n    private static BigString[] bsarray = new BigString[1000];\n\n    public static void main(String[] args) {\n        if (args.length == 0) {\n            System.out.println(\"Usage: java Main digits\");\n            System.out.println(\"Example: java Main 1212123\");\n            System.exit(0);\n        }\n        System.out.println(\"공유한 경우:\");\n        testAllocation(args[0], true);\n        System.out.println(\"공유하지 않은 경우:\");\n        testAllocation(args[0], false);\n    }\n\n    public static void testAllocation(String string, boolean shared) {\n        for (int i = 0; i < bsarray.length; i++) {\n            bsarray[i] = new BigString(string, shared);   // 많이 만들어 차이를 키운다\n        }\n        showMemory();\n    }\n\n    public static void showMemory() {\n        Runtime.getRuntime().gc();\n        long used = Runtime.getRuntime().totalMemory() - Runtime.getRuntime().freeMemory();\n        System.out.println(\"사용 메모리 = \" + used);\n    }\n}\n// 결과: 공유한 경우의 사용 메모리가 훨씬 작다\n// (정확한 숫자는 JVM·환경마다 다르다)",
  "kw": [
   "Runtime.getRuntime().gc()",
   "totalMemory",
   "freeMemory",
   "true",
   "false",
   "배열"
  ],
  "exp": "BigString을 <b>여러 개(예: 1000개)</b> 만들어 배열에 붙잡아 둬야(참조를 유지해야) gc 후에도 남아 있어 차이가 드러나요. 공유하면 BigChar는 문자 종류만큼만 생기고, 공유하지 않으면 ‘글자 수 × BigString 개수’만큼 생겨요."
 },
 {
  "n": 78,
  "ch": 13,
  "lv": 3,
  "t": "self",
  "q": "[교안 문제 20-3] BigCharFactory의 <code>getBigChar</code>는 <code>synchronized</code> 메서드예요. synchronized로 만든 경우와 그렇지 않은 경우의 차이는 무엇일까요?",
  "answer": "synchronized가 없으면 여러 스레드가 동시에 getBigChar를 부를 때 문제가 생긴다.\n\n예) 스레드 A, B가 동시에 getBigChar('3')을 호출\n  A: pool.get(\"3\") → null\n  B: pool.get(\"3\") → null   (A가 put하기 전에 끼어듦)\n  A: new BigChar('3') 후 put\n  B: new BigChar('3') 후 put (덮어씀)\n→ 같은 문자의 BigChar가 2개 만들어져 '공유'가 깨지고,\n  A와 B가 서로 다른 인스턴스를 쓰게 된다.\n  게다가 HashMap은 스레드 안전하지 않아서 동시에 put하면 내부 구조가 망가질 수도 있다.\n\nsynchronized를 붙이면 한 번에 한 스레드만 메서드를 실행하므로\n'pool에서 찾기 → 없으면 만들어 등록'이 한 덩어리로 실행되어\n같은 문자의 BigChar는 반드시 하나만 만들어진다.\n(단점: 동시에 부르는 스레드는 기다려야 해서 조금 느려질 수 있다)",
  "kw": [
   "멀티스레드",
   "동시에",
   "null",
   "2개",
   "공유가 깨",
   "한 번에 한 스레드"
  ],
  "exp": "Singleton 문제 5-3과 같은 구조의 문제예요. ‘확인(get) → 없으면 생성(new·put)’ 사이에 다른 스레드가 끼어들 수 있는 게 핵심이에요. 싱글 스레드 프로그램이라면 결과 차이는 없어요."
 },
 {
  "n": 79,
  "ch": 13,
  "lv": 2,
  "t": "mc",
  "q": "Flyweight를 적용하면 좋은 경우로 가장 알맞은 것은?",
  "choices": [
   "객체마다 상태가 모두 다르고 자주 바뀔 때",
   "내용이 같은 무거운 객체가 아주 많이 필요하고, 그 내용이 장소에 따라 변하지 않을 때",
   "원형을 복사해서 조금씩 다른 객체를 만들 때",
   "객체를 딱 하나만 만들어야 할 때"
  ],
  "ans": 1,
  "exp": "같은 것을 여러 번 new하면 메모리가 낭비돼요. 공유할 수 있는(intrinsic) 정보가 크고, 그런 객체가 많이 반복될 때 효과가 커요. 상태가 자주 바뀌는 객체를 공유하면 여러 곳에 영향을 미치니 조심해야 해요."
 },
 {
  "n": 80,
  "ch": 14,
  "lv": 1,
  "t": "mc",
  "q": "GoF 분류에서 세 패턴을 바르게 나눈 것은?",
  "choices": [
   "세 패턴 모두 생성 패턴",
   "Singleton·Prototype = 생성 패턴, Flyweight = 구조 패턴",
   "세 패턴 모두 행위 패턴",
   "Singleton = 구조 패턴, Prototype·Flyweight = 생성 패턴"
  ],
  "ans": 1,
  "exp": "GoF는 패턴을 생성·구조·행위로 나눠요. Singleton과 Prototype은 인스턴스를 <b>어떻게 만들지</b>를 다루는 생성 패턴이고, Flyweight는 객체를 <b>어떻게 나누고 묶어 공유할지</b>를 다루는 구조 패턴이에요."
 },
 {
  "n": 81,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "다음 상황에 가장 알맞은 패턴은?<br>“프로그램 전체에서 쓰는 <b>현재 시스템 설정</b> 객체가 둘 이상 생기면 설정 값이 어긋나는 버그가 생긴다.”",
  "choices": [
   "Prototype",
   "Flyweight",
   "어떤 패턴도 필요 없다",
   "Singleton"
  ],
  "ans": 3,
  "exp": "‘시스템 안에 1개만 존재한다’는 것을 표현하고 보장해야 하는 경우예요. 교안도 컴퓨터 시스템 전체나 현재 시스템 설정을 표현한 클래스를 예로 들어요."
 },
 {
  "n": 82,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "다음 상황에 가장 알맞은 패턴은?<br>“그래픽 편집기에서 사용자가 마우스로 그린 도형과 <b>똑같은 도형</b>을 하나 더 만들고 싶다.”",
  "choices": [
   "Singleton",
   "Flyweight",
   "Prototype",
   "Facade"
  ],
  "ans": 2,
  "exp": "사용자 조작으로 만들어진 인스턴스는 프로그래밍해서 다시 만들기 어려워요. 지금 만든 인스턴스를 저장해 두고 <b>복사</b>하는 Prototype이 알맞아요."
 },
 {
  "n": 83,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "다음 상황에 가장 알맞은 패턴은?<br>“문서 편집기에서 수십만 개의 글자를 화면에 그리는데, 같은 글자의 글꼴 모양 데이터를 글자마다 따로 들고 있어 메모리가 부족하다.”",
  "choices": [
   "Flyweight",
   "Prototype",
   "어떤 패턴도 필요 없다",
   "Singleton"
  ],
  "ans": 0,
  "exp": "글꼴 모양(intrinsic)은 공유하고, 위치나 색 같은 extrinsic 정보는 바깥(문서 쪽)에서 관리하면 돼요. 교안의 BigChar·BigString 예제와 같은 구조예요."
 },
 {
  "n": 84,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "세 패턴에서 ‘인스턴스가 몇 개 생기는가’를 바르게 정리한 것은?",
  "choices": [
   "Singleton: 1개 · Flyweight: 요청마다 새로 · Prototype: 1개",
   "세 패턴 모두 클래스당 1개",
   "Singleton: 클래스당 1개 · Flyweight: 공유 단위(예: 문자 종류)당 1개 · Prototype: 요청할 때마다 새 복사본",
   "Singleton: 요청마다 1개 · Flyweight: 1개 · Prototype: 0개"
  ],
  "ans": 2,
  "exp": "Singleton은 딱 하나, Flyweight는 같은 것끼리 하나를 공유(\"1212123\" → 3개), Prototype은 create를 부를 때마다 새 인스턴스를 복사해 줘요."
 },
 {
  "n": 85,
  "ch": 14,
  "lv": 3,
  "t": "mc",
  "q": "세 패턴에 대한 설명으로 <b>틀린</b> 것은?",
  "choices": [
   "Flyweight의 FlyweightFactory는 Singleton으로 만드는 경우가 많다",
   "Singleton과 Flyweight는 모두 ‘이미 있는 인스턴스를 다시 돌려주는’ 방식이다",
   "Prototype은 복사본이 원본과 같은 인스턴스이므로 복사본을 바꾸면 원본도 반드시 바뀐다",
   "세 패턴 모두 사용하는 쪽이 <code>new 클래스이름()</code>을 직접 쓰지 않고 static 메서드나 공장·관리자를 통해 인스턴스를 얻는다"
  ],
  "ans": 2,
  "exp": "Prototype의 복사본은 <b>별도 인스턴스</b>라서 <code>p1 == p2</code>가 false예요. 다만 clone은 얕은 복사라 배열 같은 참조형 필드를 바꾸면 원본에 영향을 줄 수 있다는 점은 조심해야 해요(‘반드시’가 틀린 부분이에요)."
 },
 {
  "n": 86,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "교안 Flyweight 예제 하나 안에 함께 쓰인 패턴을 모두 고른 것은?",
  "choices": [
   "Flyweight와 Singleton",
   "Flyweight, Singleton, Prototype 모두",
   "Flyweight와 Prototype",
   "Flyweight만"
  ],
  "ans": 0,
  "exp": "BigCharFactory 클래스 다이어그램에 <code>-singleton</code>, <code>getInstance</code>(밑줄=static)가 있어요. 공장은 Singleton으로 하나만 두고, 그 공장이 BigChar를 Flyweight로 공유해요."
 },
 {
  "n": 87,
  "ch": 14,
  "lv": 2,
  "t": "self",
  "q": "스터디 발표용으로 세 패턴을 각각 <b>한 문장</b>으로 설명하고, 교안 예제에서 그 패턴의 핵심이 되는 코드 한 줄을 쓰세요.",
  "answer": "Singleton: 생성자를 private으로 막고 static 메서드로 유일한 인스턴스만 돌려줘서,\n           인스턴스가 하나만 존재함을 보장한다.\n           → private Singleton() { ... }  /  return singleton;\n\nPrototype: 원형 인스턴스를 등록해 두고 복사(clone)해서 새 인스턴스를 만들어,\n           클래스 이름에 묶이지 않고 인스턴스를 생성한다.\n           → p = (Product) clone();  /  return p.createCopy();\n\nFlyweight: 이미 만든 인스턴스를 pool에 두고 같은 것이 필요하면 공유해서,\n           쓸데없는 new를 줄이고 메모리를 아낀다.\n           → if (bc == null) { bc = new BigChar(charname); pool.put(...); }",
  "kw": [
   "하나",
   "private",
   "복사",
   "clone",
   "공유",
   "pool"
  ],
  "exp": "핵심 키워드만 들어가면 표현은 자유예요. ‘하나만(보장) / 복사해서 / 공유해서’의 차이를 말할 수 있으면 돼요."
 },
 {
  "n": 88,
  "ch": 14,
  "lv": 3,
  "t": "self",
  "q": "도형 편집기를 만들어요. <code>Shape</code>(Cloneable, <code>Shape copy()</code> 메서드 보유)를 원형으로 등록·복제하는 <code>ShapeRegistry</code>를 만드세요. 조건: ① ShapeRegistry는 프로그램에 <b>하나만</b> 존재(Singleton) ② <code>register(String name, Shape s)</code>로 원형 등록 ③ <code>create(String name)</code>은 등록된 원형의 <b>복사본</b>을 반환(Prototype).",
  "answer": "import java.util.HashMap;\nimport java.util.Map;\n\npublic class ShapeRegistry {\n    private static ShapeRegistry registry = new ShapeRegistry();   // Singleton\n    private Map<String, Shape> prototypes = new HashMap<>();\n\n    private ShapeRegistry() {\n    }\n\n    public static ShapeRegistry getInstance() {\n        return registry;\n    }\n\n    public void register(String name, Shape shape) {\n        prototypes.put(name, shape);\n    }\n\n    public Shape create(String name) {\n        Shape p = prototypes.get(name);\n        if (p == null) {\n            throw new IllegalArgumentException(\"등록되지 않은 이름: \" + name);\n        }\n        return p.copy();                                            // Prototype\n    }\n}\n\n// 사용 예\n// ShapeRegistry r = ShapeRegistry.getInstance();\n// r.register(\"red circle\", new Circle(\"red\", 10));\n// Shape a = r.create(\"red circle\");\n// Shape b = r.create(\"red circle\");   // a != b (별도 복사본)",
  "kw": [
   "private static ShapeRegistry",
   "private ShapeRegistry()",
   "getInstance",
   "Map<String, Shape>",
   "copy()"
  ],
  "exp": "교안의 Manager(Prototype의 Client)를 Singleton으로 만든 형태예요. 관리자는 하나로 <b>공유</b>하되, 만들어 주는 도형은 매번 <b>복사본</b>이라는 점이 포인트예요. Flyweight처럼 같은 인스턴스를 돌려주면 안 돼요.",
  "code": "public abstract class Shape implements Cloneable {\n    public Shape copy() {\n        try { return (Shape) clone(); }\n        catch (CloneNotSupportedException e) { throw new AssertionError(e); }\n    }\n}"
 },
 {
  "n": 89,
  "ch": 14,
  "lv": 3,
  "t": "mc",
  "q": "다음 중 Flyweight로 공유하면 <b>위험한</b> 정보는?",
  "choices": [
   "체스 말 종류별 이미지",
   "사용자별 장바구니에 담긴 상품 목록",
   "숫자 0~9의 큰 문자 데이터",
   "글자 'A'의 글꼴 모양 데이터"
  ],
  "ans": 1,
  "exp": "장바구니는 사용자(상황)마다 다른 <b>extrinsic</b> 정보라서 공유하면 한 사람의 변경이 다른 사람에게 퍼져요. 나머지는 어디에 쓰여도 변하지 않는 intrinsic 정보라 공유하기 좋아요."
 },
 {
  "n": 90,
  "ch": 11,
  "lv": 1,
  "t": "mc",
  "q": "Observer 패턴에 대한 설명으로 가장 알맞은 것은?",
  "choices": [
   "원형 인스턴스를 복사해서 새 인스턴스를 만든다",
   "같은 인스턴스를 여러 곳에서 공유해 메모리를 아낀다",
   "인스턴스의 상태를 저장해 두었다가 나중에 되돌린다",
   "관찰 대상의 상태가 변하면 관찰자에게 알려 준다"
  ],
  "ans": 3,
  "exp": "observer는 ‘관찰자’라는 뜻이에요. 관찰 대상의 상태가 변화하면 관찰자에게 알리므로, <b>상태 변화에 따른 처리</b>를 기술할 때 효과적이에요. ③은 Memento, ②는 Flyweight, ①은 Prototype이에요."
 },
 {
  "n": 91,
  "ch": 11,
  "lv": 1,
  "t": "mc",
  "q": "교안 예제 프로그램(표 17-1)의 클래스와 설명을 바르게 짝지은 것은?",
  "choices": [
   "Observer: 수를 생성하는 추상 클래스 · NumberGenerator: 관찰자 인터페이스 · DigitObserver: 그래프로 표시",
   "Observer: 동작 테스트용 · NumberGenerator: 랜덤하게 수 생성 · RandomNumberGenerator: 관찰자 인터페이스",
   "Observer: 관찰자 인터페이스 · NumberGenerator: 수를 생성하는 추상 클래스 · RandomNumberGenerator: 랜덤하게 수 생성",
   "Observer: 관찰자 추상 클래스 · NumberGenerator: 관찰자 인터페이스 · GraphObserver: 숫자로 표시"
  ],
  "ans": 2,
  "exp": "Observer는 관찰자를 나타내는 <b>인터페이스</b>, NumberGenerator는 수를 생성하는 객체를 나타내는 <b>추상 클래스</b>, RandomNumberGenerator는 랜덤하게 수를 생성하는 클래스예요. DigitObserver는 숫자로, GraphObserver는 간이 그래프로 수를 표시해요."
 },
 {
  "n": 92,
  "ch": 11,
  "lv": 1,
  "t": "mc",
  "q": "교안의 <code>Observer</code> 인터페이스가 선언하는 메서드는?",
  "choices": [
   "<code>void notify(Observer observer)</code>",
   "<code>void update(NumberGenerator generator)</code>",
   "<code>void update(int number, Observer o)</code>",
   "<code>void addObserver(Observer o)</code>"
  ],
  "ans": 1,
  "exp": "Observer 인터페이스에는 <code>public abstract void update(NumberGenerator generator);</code> 하나만 있어요. update는 NumberGenerator가 ‘내용이 갱신되었어요. 표시하는 쪽도 갱신해 주세요’라고 Observer에 전달하기 위한 메서드예요.",
  "code": "public interface Observer {\n    public abstract void update(NumberGenerator generator);\n}"
 },
 {
  "n": 93,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "교안의 Observer 인터페이스와 <code>java.util.Observer</code>의 관계로 옳은 것은?",
  "choices": [
   "둘은 같은 인터페이스라 어느 쪽을 써도 결과가 완전히 똑같다",
   "교안의 Observer는 java.util.Observer를 import해서 그대로 쓴 것이다",
   "java.util.Observer는 최신 Java에 새로 추가된 권장 인터페이스다",
   "서로 다르며, java.util.Observer는 비추천(deprecated)이다"
  ],
  "ans": 3,
  "exp": "교안의 Observer 인터페이스는 예제용으로 직접 만든 것으로, Java 클래스 라이브러리의 <code>java.util.Observer</code>와는 달라요. java.util.Observer는 <b>비추천(deprecated)</b> 인터페이스라서 새 프로그램에는 사용하지 않아요. 📝 수업 필기에도 ‘deprecated’에 표시가 되어 있어요."
 },
 {
  "n": 94,
  "ch": 11,
  "lv": 1,
  "t": "mc",
  "q": "NumberGenerator의 <code>observers</code> 필드 선언으로 알맞은 것은?",
  "choices": [
   "<code>private List&lt;Observer&gt; observers = new ArrayList&lt;&gt;();</code>",
   "<code>public static Observer[] observers;</code>",
   "<code>private Observer observers = new Observer();</code>",
   "<code>private Map&lt;String,Observer&gt; observers = new HashMap&lt;&gt;();</code>"
  ],
  "ans": 0,
  "exp": "observers는 NumberGenerator를 관찰하는 Observer들을 저장하는 필드예요. 형은 <code>List&lt;Observer&gt;</code>(인터페이스), 실제 객체는 <code>ArrayList</code>(구현 클래스)예요. 📝 수업 필기: ‘구현체(ArrayList) 저장, List’. Observer는 인터페이스라 ③처럼 new할 수 없어요."
 },
 {
  "n": 95,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "NumberGenerator의 <code>notifyObservers</code>가 하는 일로 알맞은 것은?",
  "choices": [
   "새 Observer를 observers 리스트에 추가하고, 추가된 순서대로 번호를 붙인다",
   "난수를 하나 생성해 number 필드에 저장하고, 그 값을 반환한다",
   "observers에 저장된 Observer 하나하나의 update를 호출해 알린다",
   "등록된 Observer를 모두 지우고 리스트를 비워 처음 상태로 되돌린다"
  ],
  "ans": 2,
  "exp": "<code>for (Observer o: observers) { o.update(this); }</code>처럼 저장된 Observer 모두에게 update를 호출해요. 인수로 <code>this</code>(자기 자신, 즉 관찰 대상)를 넘겨서 Observer가 필요한 정보를 꺼내 가게 해요.",
  "code": "public void notifyObservers() {\n    for (Observer o: observers) {\n        o.update(this);\n    }\n}"
 },
 {
  "n": 96,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "NumberGenerator에서 <code>getNumber</code>와 <code>execute</code>가 추상 메서드인 이유는?",
  "choices": [
   "추상 메서드로 두어야 Observer에게 자동으로 통지가 가기 때문에",
   "추상 메서드만 다른 패키지에서 static으로 호출할 수 있어서",
   "수를 만들고 얻는 방법은 하위 클래스가 정해야 하기 때문에",
   "Observer 인터페이스가 두 메서드를 반드시 구현하라고 요구해서"
  ],
  "ans": 2,
  "exp": "NumberGenerator는 관찰자 관리(add·delete·notify)만 맡고, 실제로 <b>수를 생성하는 부분(execute)</b>과 <b>수를 얻는 부분(getNumber)</b>은 하위 클래스에서 구현해야 하는 추상 메서드로 되어 있어요(하위 클래스의 책임)."
 },
 {
  "n": 97,
  "ch": 11,
  "lv": 1,
  "t": "mc",
  "q": "RandomNumberGenerator의 <code>execute</code>가 하는 일로 알맞은 것은?",
  "choices": [
   "0~50 범위의 난수를 하나 생성하고, 생성이 모두 끝난 뒤에 한 번만 통지한다",
   "난수를 20개 생성해 리스트에 모두 저장한 뒤, 그 리스트를 반환한다",
   "1~20 범위의 수를 차례로 생성하고, 관찰자를 하나씩 리스트에 추가한다",
   "0~49 범위의 난수를 20개 만들고, 만들 때마다 관찰자에게 통지한다"
  ],
  "ans": 3,
  "exp": "for문을 20번 돌며 <code>number = random.nextInt(50);</code>로 0 이상 50 미만의 정수를 만들고 바로 <code>notifyObservers();</code>를 호출해요. <code>nextInt(50)</code>은 0 이상, 인수로 지정한 수 <b>미만</b>의 정수를 반환해요.",
  "code": "@Override\npublic void execute() {\n    for (int i = 0; i < 20; i++) {\n        number = random.nextInt(50);\n        notifyObservers();\n    }\n}"
 },
 {
  "n": 98,
  "ch": 11,
  "lv": 1,
  "t": "mc",
  "q": "GraphObserver의 update에 <code>getNumber()</code>가 3인 NumberGenerator가 넘어오면 출력은?",
  "choices": [
   "GraphObserver:333",
   "***",
   "GraphObserver:***",
   "GraphObserver:3"
  ],
  "ans": 2,
  "exp": "GraphObserver는 관찰한 수만큼 <code>*</code>를 찍어 ‘간이 그래프’로 표시해요. 3이면 <code>GraphObserver:***</code>예요. 숫자로 표시하는 건 DigitObserver(<code>DigitObserver:3</code>)예요.",
  "code": "@Override\npublic void update(NumberGenerator generator) {\n    System.out.print(\"GraphObserver:\");\n    int count = generator.getNumber();\n    for (int i = 0; i < count; i++) {\n        System.out.print(\"*\");\n    }\n    System.out.println(\"\");\n}"
 },
 {
  "n": 99,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "DigitObserver와 GraphObserver의 update 안에 있는 <code>Thread.sleep(100)</code>의 역할은?",
  "choices": [
   "InterruptedException이 반드시 발생하도록 한다",
   "NumberGenerator가 다음 수를 만들지 못하게 막는다",
   "표시되는 모습을 잘 알 수 있도록 속도를 느리게 한다",
   "다른 Observer가 먼저 실행되도록 순서를 바꾼다"
  ],
  "ans": 2,
  "exp": "교안: 표시되는 모습을 잘 알 수 있도록 <code>Thread.sleep</code>으로 속도를 느리게 했어요. sleep은 InterruptedException을 던질 수 있어서 try-catch로 감싸요."
 },
 {
  "n": 100,
  "ch": 11,
  "lv": 1,
  "t": "mc",
  "q": "Observer 패턴의 역할과 교안 예제 클래스를 바르게 짝지은 것은?",
  "choices": [
   "Subject = RandomNumberGenerator · ConcreteSubject = NumberGenerator · Observer = GraphObserver · ConcreteObserver = Main",
   "Subject = Observer · ConcreteSubject = DigitObserver · Observer = NumberGenerator · ConcreteObserver = RandomNumberGenerator",
   "Subject = NumberGenerator · ConcreteSubject = RandomNumberGenerator · Observer = Observer · ConcreteObserver = DigitObserver, GraphObserver",
   "Subject = Main · ConcreteSubject = NumberGenerator · Observer = DigitObserver · ConcreteObserver = Observer"
  ],
  "ans": 2,
  "exp": "<b>Subject(관찰 대상)</b>는 Observer를 등록·삭제하는 메서드와 ‘현재 상태를 가져오는’ 메서드를 가져요(NumberGenerator). <b>ConcreteSubject</b>는 상태가 바뀌면 등록된 Observer에 알려요(RandomNumberGenerator). <b>Observer(관찰자)</b>는 update로 전달받고(Observer 인터페이스), <b>ConcreteObserver</b>는 update에서 Subject의 현재 상태를 얻어요(DigitObserver, GraphObserver)."
 },
 {
  "n": 101,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "Observer 패턴의 클래스 다이어그램(그림 17-3)에서 Subject 역이 가진 메서드로 <b>알맞지 않은</b> 것은?",
  "choices": [
   "getSubjectStatus",
   "update",
   "notifyObservers",
   "addObserver"
  ],
  "ans": 1,
  "exp": "Subject는 observers 필드와 addObserver, deleteObserver, notifyObservers, getSubjectStatus를 가져요. <code>update</code>는 Observer 역의 메서드예요(Subject → Observer 방향으로 Notifies)."
 },
 {
  "n": 102,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "다음 프로그램의 출력으로 알맞은 것은? (줄바꿈은 / 로 표시. FixedGenerator는 execute에서 3, 1을 차례로 number에 넣고 그때마다 notifyObservers를 불러요.)",
  "choices": [
   "GraphObserver:*** / GraphObserver:* / DigitObserver:3 / DigitObserver:1",
   "DigitObserver:3 / GraphObserver:*** / DigitObserver:1 / GraphObserver:*",
   "GraphObserver:*** / DigitObserver:3 / GraphObserver:* / DigitObserver:1",
   "DigitObserver:3 / DigitObserver:1 / GraphObserver:*** / GraphObserver:*"
  ],
  "ans": 2,
  "exp": "notifyObservers는 observers 리스트에 <b>먼저 등록한 Observer의 update를 먼저</b> 호출해요. graph를 먼저 add했으니 수가 하나 만들어질 때마다 Graph → Digit 순서로 출력돼요(Java 21로 실행해 확인).",
  "code": "NumberGenerator generator = new FixedGenerator(3, 1);\nObserver digit = new DigitObserver();\nObserver graph = new GraphObserver();\ngenerator.addObserver(graph);\ngenerator.addObserver(digit);\ngenerator.execute();"
 },
 {
  "n": 103,
  "ch": 11,
  "lv": 3,
  "t": "mc",
  "q": "앞 문제에 이어 다음 코드를 실행하면 출력은? (줄바꿈은 / 로 표시)",
  "choices": [
   "DigitObserver:3 / DigitObserver:3 / DigitObserver:1 / DigitObserver:1",
   "GraphObserver:*** / DigitObserver:3 / GraphObserver:* / DigitObserver:1",
   "컴파일 에러가 난다",
   "DigitObserver:3 / DigitObserver:1"
  ],
  "ans": 0,
  "exp": "graph는 지워지고, digit은 <b>이미 등록된 상태에서 한 번 더</b> add돼요. observers는 ArrayList라 같은 객체도 중복으로 들어가므로, 수 하나마다 DigitObserver의 update가 두 번 불려요(Java 21로 실행해 확인).",
  "code": "generator.deleteObserver(graph);\ngenerator.addObserver(digit);\ngenerator.execute();"
 },
 {
  "n": 104,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "교안 ‘Observer의 순서’에서 말하는, ConcreteObserver를 설계할 때 지켜야 할 것은?",
  "choices": [
   "Observer는 반드시 하나만 등록해서 순서 문제가 아예 생기지 않게 한다",
   "DigitObserver의 update가 끝난 뒤에만 GraphObserver가 동작하도록 서로 의존하게 만든다",
   "update가 호출되는 순서가 바뀌어도 문제가 생기지 않도록 각 클래스의 독립성을 유지한다",
   "notifyObservers가 Observer를 무작위 순서로 부르도록 바꾼다"
  ],
  "ans": 2,
  "exp": "예제에서는 먼저 등록한 Observer의 update가 먼저 호출되지만, 일반적으로 ConcreteObserver는 <b>호출 순서가 바뀌어도 문제가 없도록</b> 설계해야 해요. 각 클래스의 독립성이 유지되면 의존성의 혼란은 일어나지 않아요."
 },
 {
  "n": 105,
  "ch": 11,
  "lv": 3,
  "t": "mc",
  "q": "교안 ‘Observer의 행위가 Subject에 영향을 미칠 때’에서 경고하는 상황은?",
  "choices": [
   "update 안에서 Subject의 상태를 바꾸면 통지가 끝없이 반복될 수 있다",
   "update 안에서 getNumber를 부르면 NumberGenerator 인스턴스가 지워진다",
   "Subject가 update를 부르면 Observer의 필드가 모두 자동으로 초기화된다",
   "GUI에서 사용자가 버튼을 누르면 update가 절대 호출되지 않게 된다"
  ],
  "ans": 0,
  "exp": "Subject가 update를 호출하는 계기가 해당 Observer인 경우도 있어요. 조심해서 설계하지 않으면 메서드 호출이 영원히 계속될 수 있어요. 대책: 현재 통지 처리 중인지를 Observer가 판단하거나, 통지 타이밍을 Subject가 고려해요."
 },
 {
  "n": 106,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "update 메서드의 인수 형태 (1)~(3)에 대한 설명으로 옳은 것은?",
  "choices": [
   "(1)~(3)은 어떤 프로그램에서든 항상 똑같이 동작하므로 고를 이유가 없다",
   "(2)처럼 힌트 정보를 넘기면 Subject는 Observer의 처리를 의식할 필요가 없다",
   "(1)처럼 Subject만 넘기면 Observer가 Subject에서 정보를 얻을 방법이 없다",
   "(3)은 한 Observer가 여러 Subject를 관찰하면 어느 쪽 수인지 알 수 없다"
  ],
  "ans": 3,
  "exp": "(1)은 Subject만 넘기고 Observer가 필요할 때 정보를 얻어요. (2)는 <b>힌트 정보</b>를 함께 넘겨 수고를 줄이지만, 그만큼 Subject가 Observer의 처리 내용을 의식하게 돼요. (3)은 Subject까지 생략해서, 하나의 Observer가 여러 Subject를 관찰하면 부적절해요.",
  "code": "void update(NumberGenerator generator);               // (1)\nvoid update(NumberGenerator generator, int number);   // (2)\nvoid update(int number);                              // (3)"
 },
 {
  "n": 107,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "‘관찰’하기보다 ‘전달’받기를 기다린다는 말과 관계있는 Observer 패턴의 다른 이름은?",
  "choices": [
   "Publish-Subscribe 패턴",
   "Model-View 패턴",
   "Chain of Responsibility 패턴",
   "Template Method 패턴"
  ],
  "ans": 0,
  "exp": "Observer 역은 능동적으로 관찰하는 게 아니라 Subject가 ‘알려 주는 것’을 수동적으로 기다려요. 그래서 publish(발행)와 subscribe(구독)라는 표현이 더 실체에 맞을지도 몰라 <b>Publish-Subscribe</b> 패턴으로도 불려요."
 },
 {
  "n": 108,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "MVC 구조와 Observer 패턴의 관계로 옳은 것은?",
  "choices": [
   "Model이 Subject, View가 Observer이고, 보통 Model 하나에 View가 여럿이다",
   "MVC의 세 부분은 서로 독립적이라 Observer 패턴과는 아무 관계가 없다",
   "View가 Subject, Model이 Observer이고, 보통 View 하나에 Model이 여럿이다",
   "Controller가 Subject이고, View는 상태를 저장하는 Memento 역을 맡는다"
  ],
  "ans": 0,
  "exp": "Model은 ‘표시 형식에 의존하지 않는 내부 모델’을 조작하는 부분, View는 Model을 ‘어떻게 보여 줄지’ 관리하는 부분이에요. Model(Subject)이 바뀌면 여러 View(Observer)가 갱신돼요."
 },
 {
  "n": 109,
  "ch": 11,
  "lv": 3,
  "t": "mc",
  "q": "교안 ‘여기에도 교환 가능성이 등장한다’의 요점으로 알맞은 것은?",
  "choices": [
   "구상 클래스를 쉽게 교환하려면 추상 클래스와 인터페이스를 먼저 모두 없애야 한다",
   "Subject는 관찰자가 Observer를 구현했다는 것만 알면 되어, 구상 클래스를 쉽게 바꿀 수 있다",
   "RandomNumberGenerator는 DigitObserver와 GraphObserver의 소스를 모두 알아야 통지할 수 있다",
   "DigitObserver는 자신이 관찰하는 대상이 RandomNumberGenerator라는 것을 꼭 알아야 한다"
  ],
  "ans": 1,
  "exp": "추상 클래스나 인터페이스로 구상 클래스에서 추상 메서드를 분리하고, 인수나 필드는 구상 클래스형이 아니라 추상 클래스·인터페이스형으로 두면 구상 클래스 부분을 쉽게 교환할 수 있어요. 📝 교안에 별표(★)로 표시된 부분이에요."
 },
 {
  "n": 110,
  "ch": 11,
  "lv": 2,
  "t": "mc",
  "q": "Observer 패턴과 Mediator 패턴을 비교한 설명으로 옳은 것은?",
  "choices": [
   "Mediator 패턴 안에서는 Observer 패턴을 함께 사용할 수 없다",
   "Observer는 상태 변화를 여러 관찰자에게 통지하고 동기화하는 것이 주안점이다",
   "Mediator는 상태 변화를 전혀 알리지 않으므로 Observer와 공통점이 하나도 없다",
   "Observer 패턴의 목적은 여러 Colleague 역의 동작을 조정하는 것이다"
  ],
  "ans": 1,
  "exp": "Mediator에서는 Mediator와 Colleague의 통신에 Observer 패턴을 쓰기도 해요. 둘 다 ‘상태 변화를 알린다’는 점은 비슷하지만, Mediator의 통지는 Colleague를 조정하려는 목적의 일부이고, Observer는 <b>통지하고 동기화하는 것</b> 자체가 주안점이에요."
 },
 {
  "n": 111,
  "ch": 11,
  "lv": 3,
  "t": "mc",
  "q": "IncrementalNumberGenerator(문제 17-1 방식)를 다음처럼 쓰면 출력은? (줄바꿈은 / 로 표시. 종료하는 수는 포함하지 않아요.)",
  "choices": [
   "D:10 / D:25 / D:40 / D:55 / end=55",
   "D:25 / D:40 / end=55",
   "D:10 / D:25 / D:40 / end=55",
   "D:10 / D:25 / D:40 / end=40"
  ],
  "ans": 2,
  "exp": "10에서 시작해 15씩 늘리며 50 <b>미만</b>일 동안 통지해요: 10, 25, 40. 40 다음 55가 되어 반복이 끝나므로 마지막 getNumber는 55예요(Java 21로 실행해 확인). 람다 <code>x -&gt; …</code>는 메서드가 하나뿐인 Observer 인터페이스를 짧게 구현한 거예요.",
  "code": "class IncrementalNumberGenerator extends NumberGenerator {\n    private int number, end, inc;\n    public IncrementalNumberGenerator(int start, int end, int inc) {\n        this.number = start; this.end = end; this.inc = inc;\n    }\n    public int getNumber() { return number; }\n    public void execute() {\n        while (number < end) {\n            notifyObservers();\n            number += inc;\n        }\n    }\n}\n// Main\nNumberGenerator g = new IncrementalNumberGenerator(10, 50, 15);\ng.addObserver(x -> System.out.println(\"D:\" + x.getNumber()));\ng.execute();\nSystem.out.println(\"end=\" + g.getNumber());"
 },
 {
  "n": 112,
  "ch": 11,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 17-1] NumberGenerator를 확장해 수가 점점 증가하는 <code>IncrementalNumberGenerator</code>를 만드세요. 생성자 인수는 ① 시작하는 수 ② 종료하는 수(포함하지 않음) ③ 증갓값이에요. <code>new IncrementalNumberGenerator(10, 50, 5)</code>면 10, 15, …, 45가 차례로 관찰자에게 통지돼야 해요.",
  "answer": "public class IncrementalNumberGenerator extends NumberGenerator {\n    private int number;     // 현재 수\n    private int end;        // 종료하는 수(이 수를 포함하지 않음)\n    private int inc;        // 증갓값\n\n    public IncrementalNumberGenerator(int start, int end, int inc) {\n        this.number = start;\n        this.end = end;\n        this.inc = inc;\n    }\n\n    @Override\n    public int getNumber() {\n        return number;\n    }\n\n    @Override\n    public void execute() {\n        while (number < end) {\n            notifyObservers();\n            number += inc;\n        }\n    }\n}",
  "kw": [
   "extends NumberGenerator",
   "getNumber",
   "execute",
   "notifyObservers",
   "< end",
   "+= inc"
  ],
  "exp": "NumberGenerator의 추상 메서드 getNumber와 execute를 구현하면 돼요. 관찰자 관리(add·notify)는 상위 클래스가 이미 해 주니, execute에서는 수를 바꿀 때마다 <code>notifyObservers()</code>만 부르면 돼요. 종료하는 수를 포함하지 않으니 조건은 <code>&lt;</code>예요. Main은 생성 부분만 <code>new IncrementalNumberGenerator(10, 50, 5)</code>로 바꾸면 그대로 동작해요(교환 가능성).",
  "code": "// 리스트 17-7 Main\nNumberGenerator generator = new IncrementalNumberGenerator(10, 50, 5);\nObserver observer1 = new DigitObserver();\nObserver observer2 = new GraphObserver();\ngenerator.addObserver(observer1);\ngenerator.addObserver(observer2);\ngenerator.execute();"
 },
 {
  "n": 113,
  "ch": 11,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 17-2] 예제 프로그램에 추가하는 형태로 새로운 ConcreteObserver 역을 자유롭게 만들고, Main을 바꿔 활용하세요. (예: 수가 짝수인지 홀수인지 표시하는 Observer)",
  "answer": "public class EvenOddObserver implements Observer {\n    @Override\n    public void update(NumberGenerator generator) {\n        int n = generator.getNumber();\n        System.out.println(\"EvenOddObserver:\" + n + (n % 2 == 0 ? \" 짝수\" : \" 홀수\"));\n    }\n}\n\n// Main\nNumberGenerator generator = new RandomNumberGenerator();\ngenerator.addObserver(new DigitObserver());\ngenerator.addObserver(new GraphObserver());\ngenerator.addObserver(new EvenOddObserver());   // 새 ConcreteObserver 추가\ngenerator.execute();",
  "kw": [
   "implements Observer",
   "update(NumberGenerator generator)",
   "getNumber",
   "addObserver"
  ],
  "exp": "Observer 인터페이스를 구현하고 update 안에서 <code>generator.getNumber()</code>로 현재 상태를 얻으면 돼요. NumberGenerator 쪽 코드는 하나도 고치지 않고 <code>addObserver</code>만 추가했다는 게 핵심이에요. 다른 아이디어(최댓값 기록, 합계 표시 등)도 정답이에요."
 },
 {
  "n": 114,
  "ch": 11,
  "lv": 3,
  "t": "self",
  "q": "교안 ‘Observer의 행위가 Subject에 영향을 미칠 때’처럼, Observer가 update 안에서 Subject의 상태를 바꾸는 바람에 통지가 끝없이 반복되는 문제를 막는 방법을 한 가지 이상 쓰세요.",
  "answer": "[문제]\nSubject 상태 변화 → Observer로 통지 → Observer가 Subject의 메서드 호출\n→ 그에 따라 Subject 상태 변화 → Observer로 통지 → … (무한 반복)\n\n[대책 예]\n① Subject가 '지금 통지 중' 플래그를 두고, 통지 중에 생긴 변경은 바로 다시 통지하지 않는다\n   private boolean notifying = false;\n   public void notifyObservers() {\n       if (notifying) return;\n       notifying = true;\n       try { for (Observer o : observers) o.update(this); }\n       finally { notifying = false; }\n   }\n② Observer가 현재 통지 처리 중인지 스스로 판단해, 처리 중이면 Subject를 다시 바꾸지 않는다\n③ 값이 실제로 바뀌었을 때만 통지한다(같은 값이면 notifyObservers를 부르지 않음)",
  "kw": [
   "무한",
   "통지 중",
   "플래그",
   "판단",
   "타이밍"
  ],
  "exp": "교안의 대책은 ‘현재 통지 처리 중인지 아닌지를 Observer가 판단하거나, 통지하는 타이밍을 Subject가 고려하는 것’이에요. 핵심 키워드만 들어가면 표현은 자유예요."
 },
 {
  "n": 115,
  "ch": 11,
  "lv": 1,
  "t": "mc",
  "q": "교안 Main(리스트 17-6)에서 관찰자를 등록하는 메서드와 수 생성을 시작하는 메서드를 차례로 고른 것은?",
  "choices": [
   "notifyObservers · update",
   "addObserver · execute",
   "register · create",
   "update · getNumber"
  ],
  "ans": 1,
  "exp": "<code>generator.addObserver(observer1); generator.addObserver(observer2);</code>로 관찰자 2개를 등록한 뒤 <code>generator.execute();</code>로 수를 생성해요. 관찰자는 DigitObserver와 GraphObserver의 인스턴스예요."
 },
 {
  "n": 116,
  "ch": 12,
  "lv": 1,
  "t": "mc",
  "q": "Memento 패턴에 대한 설명으로 가장 알맞은 것은?",
  "choices": [
   "캡슐화의 파괴에 빠지지 않고 인스턴스의 상태를 저장하고 복원한다",
   "같은 상태의 인스턴스를 복사해서 별도의 인스턴스를 만든다",
   "관찰 대상의 상태가 변하면 등록된 관찰자 모두에게 알린다",
   "인스턴스가 하나만 존재하도록 생성자를 private으로 막는다"
  ],
  "ans": 0,
  "exp": "인스턴스의 상태를 나타내는 역할을 도입해, <b>캡슐화의 파괴에 빠지지 않고</b> 저장과 복원을 하는 것이 Memento 패턴이에요. 어느 시점의 인스턴스 상태를 확실하게 기록해 두고, 나중에 그 시점의 상태로 되돌려 줘요."
 },
 {
  "n": 117,
  "ch": 12,
  "lv": 1,
  "t": "mc",
  "q": "memento라는 낱말의 뜻으로 알맞은 것은?",
  "choices": [
   "원형·모범·견본",
   "관찰자·감시자·구독자",
   "기념품·유품·추억거리",
   "가장 가벼운 체급"
  ],
  "ans": 2,
  "exp": "memento는 ‘기념품’, ‘유품’, ‘추억거리’라는 뜻이에요. 서랍 속에서 찾은 추억의 사진을 보면 그 시절로 돌아간 것 같은 기분이 드는 것처럼, 저장해 둔 시점으로 인스턴스를 되돌려요."
 },
 {
  "n": 118,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "교안이 말하는 ‘캡슐화의 파괴’란?",
  "choices": [
   "내부 정보에 함부로 접근을 허락해, 내부 구조에 의존하는 코드가 흩어지는 것",
   "Memento 인스턴스를 너무 많이 만들어 메모리와 디스크가 부족해지는 것",
   "클래스를 여러 패키지로 나누는 바람에 import 문이 복잡해지는 것",
   "필드를 모두 private으로 막아서 아무도 상태를 저장하지 못하게 되는 것"
  ],
  "ans": 0,
  "exp": "인스턴스를 복원하려면 내부 정보에 자유롭게 접근할 수 있어야 해요. 그런데 부주의하게 접근을 허락하면 그 클래스의 내부 구조에 의존하는 코드가 프로그램 곳곳에 흩어져 <b>클래스를 수정하기가 곤란</b>해져요. 이것을 캡슐화의 파괴라고 해요."
 },
 {
  "n": 119,
  "ch": 12,
  "lv": 1,
  "t": "mc",
  "q": "교안에서 Memento 패턴으로 할 수 있는 일로 든 것이 <b>아닌</b> 것은?",
  "choices": [
   "인스턴스 공유(share)",
   "실행 취소(undo)",
   "작업 이력 작성(history)",
   "다시 실행(redo)"
  ],
  "ans": 0,
  "exp": "교안은 실행 취소(undo), 다시 실행(redo), 작업 이력 작성(history), 현재 상태 저장(snapshot)을 들어요. 인스턴스 공유는 Flyweight 이야기예요."
 },
 {
  "n": 120,
  "ch": 12,
  "lv": 1,
  "t": "mc",
  "q": "교안 예제 ‘과일 모으기 주사위 게임’의 규칙으로 옳지 <b>않은</b> 것은?",
  "choices": [
   "나쁜 수가 나오면 돈이 줄어든다",
   "좋은 수가 나오면 주인공의 돈이 늘어난다",
   "돈이 없어져도 과일이 남아 있으면 게임을 계속한다",
   "특히 좋은 수가 나오면 주인공은 과일을 받는다"
  ],
  "ans": 2,
  "exp": "게임은 자동으로 진행되고, 주사위 수가 다음 상태를 결정해요. 좋은 수 → 돈 증가, 나쁜 수 → 돈 감소, 특히 좋은 수 → 과일, 그리고 <b>돈이 없어지면 종료</b>해요."
 },
 {
  "n": 121,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "Gamer의 bet에서 주사위 눈에 따른 변화로 옳은 것은?",
  "choices": [
   "6의 눈 → 소지금 +100 · 1의 눈 → 과일을 받음 · 2의 눈 → 소지금 0 · 그 밖 → 변동 없음",
   "모든 눈에서 소지금이 눈의 수 × 100만큼 늘어난다",
   "1의 눈 → 소지금 절반 · 2의 눈 → 소지금 +100 · 6의 눈 → 과일을 잃음 · 그 밖 → 과일을 받음",
   "1의 눈 → 소지금 +100 · 2의 눈 → 소지금 절반 · 6의 눈 → 과일을 받음 · 그 밖 → 변동 없음"
  ],
  "ans": 3,
  "exp": "<code>int dice = random.nextInt(6) + 1;</code>로 1~6을 만들어요. 1이면 <code>money += 100</code>, 2면 <code>money /= 2</code>, 6이면 <code>getFruit()</code>으로 과일을 받아요. 나머지는 ‘변동 사항이 없습니다.’예요."
 },
 {
  "n": 122,
  "ch": 12,
  "lv": 1,
  "t": "mc",
  "q": "교안 예제의 클래스 배치로 옳은 것은?",
  "choices": [
   "세 클래스 모두 game 패키지에 있다",
   "Main이 game 패키지에 있고, Memento와 Gamer는 이름 없는 패키지에 있다",
   "Memento와 Gamer는 game 패키지, Main은 이름 없는 패키지에 있다",
   "Memento만 game 패키지에 있고, Gamer와 Main은 이름 없는 패키지에 있다"
  ],
  "ans": 2,
  "exp": "Memento 클래스와 Gamer 클래스는 공통 패키지 <code>game</code>에 넣었어요. Main은 이름 없는 패키지에 있어서 game 패키지 밖이에요. 이 배치가 접근 제어의 핵심이에요."
 },
 {
  "n": 123,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "Memento 클래스의 필드와 메서드 중 <code>public</code>이 붙은 것은?",
  "choices": [
   "getMoney 하나뿐이다",
   "생성자 Memento와 getMoney",
   "addFruit와 getFruits",
   "money, fruits 필드와 모든 메서드"
  ],
  "ans": 0,
  "exp": "money, fruits는 private, 생성자 Memento·addFruit·getFruits는 접근 제한자가 없는 default, <b>getMoney만 public</b>이에요. 그래서 game 패키지 밖의 Main은 getMoney만 쓸 수 있어요(표 18-3)."
 },
 {
  "n": 124,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "game 패키지 밖에 있는 Main에서 다음 코드를 쓰면 어떻게 되나요?",
  "choices": [
   "컴파일 에러가 난다",
   "소지금이 100인 Memento가 정상적으로 만들어진다",
   "실행 중에 IllegalAccessException이 발생한다",
   "Gamer 인스턴스의 소지금이 100원으로 바뀐다"
  ],
  "ans": 0,
  "exp": "Memento의 생성자에는 public이 없어서 같은 패키지(game) 안에서만 쓸 수 있어요. Main에서 쓰면 ‘Memento(int) is not public in Memento; cannot be accessed from outside package’ 에러가 나요(Java 21로 컴파일해 확인). Main은 Memento가 필요하면 Gamer의 createMemento에 부탁해야 해요.",
  "code": "import game.Memento;\n\npublic class Main {\n    public static void main(String[] args) {\n        Memento m = new Memento(100);\n    }\n}"
 },
 {
  "n": 125,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "자바의 네 가지 접근 제한자(표 18-2)를 바르게 설명한 것은?",
  "choices": [
   "public: 모든 클래스 · protected: 그 패키지 및 하위 클래스 · default(없음): 그 패키지에서만 · private: 그 클래스에서만",
   "public: 모든 클래스 · protected: 그 클래스에서만 · default(없음): 모든 클래스 · private: 그 패키지에서만",
   "public: 하위 클래스에서만 · protected: 그 패키지에서만 · default(없음): 그 클래스에서만 · private: 모든 클래스",
   "public: 그 패키지에서만 · protected: 모든 클래스 · default(없음): 그 클래스에서만 · private: 하위 클래스에서만"
  ],
  "ans": 0,
  "exp": "public은 어디서나, protected는 같은 패키지와 하위 클래스, 아무것도 안 붙인 default는 <b>같은 패키지에서만</b>, private은 그 클래스 안에서만 접근할 수 있어요."
 },
 {
  "n": 126,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "Memento의 <code>getFruits()</code>가 <code>return new ArrayList&lt;&gt;(fruits);</code>처럼 새 리스트를 만들어 반환하는 이유로 가장 알맞은 것은?",
  "choices": [
   "ArrayList는 return문 뒤에 변수 이름을 직접 쓸 수 없어서",
   "받은 쪽이 리스트를 바꿔도 저장된 목록이 그대로이게 하려고",
   "fruits 필드가 private이라 그대로는 반환할 수 없기 때문에",
   "새 리스트를 만들어야 과일이 가나다순으로 정렬되기 때문에"
  ],
  "ans": 1,
  "exp": "fruits 자체를 돌려주면 받은 쪽(Gamer)이 그 리스트에 과일을 추가할 때 Memento 안의 기록까지 바뀌어요. 복사본을 돌려주면 저장해 둔 스냅샷이 보호돼서 몇 번이고 같은 상태로 복원할 수 있어요. (③ private 필드도 같은 클래스의 메서드에서는 그대로 반환할 수 있어요.)"
 },
 {
  "n": 127,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "Gamer의 createMemento에서 과일에 대해 하는 일은?",
  "choices": [
   "과일은 하나도 저장하지 않고 소지금만 저장한다",
   "‘맛있는 ’으로 시작하는 과일만 Memento에 저장한다",
   "과일을 저장한 뒤 Gamer의 과일 목록을 비운다",
   "가진 과일을 모두 저장한다"
  ],
  "ans": 1,
  "exp": "<code>if (f.startsWith(\"맛있는 \")) { m.addFruit(f); }</code>처럼 ‘맛있는’ 것만 저장해요. 그래서 복원하면 맛있지 않은 과일은 사라져요.",
  "code": "public Memento createMemento() {\n    Memento m = new Memento(money);\n    for (String f: fruits) {\n        if (f.startsWith(\"맛있는 \")) {\n            m.addFruit(f);\n        }\n    }\n    return m;\n}"
 },
 {
  "n": 128,
  "ch": 12,
  "lv": 3,
  "t": "mc",
  "q": "다음 프로그램의 출력으로 알맞은 것은? (줄바꿈은 / 로 표시. 테스트를 위해 bet에 주사위 눈과 받을 과일을 직접 넣도록 바꾼 Gamer예요.)",
  "choices": [
   "[money = 200, fruits = [맛있는 사과, 바나나, 맛있는 포도]] / [money = 100, fruits = [맛있는 사과]] / [money = 100, fruits = [맛있는 사과, 맛있는 오렌지]]",
   "[money = 200, fruits = [맛있는 사과, 바나나, 맛있는 포도]] / [money = 100, fruits = [맛있는 사과, 바나나]] / [money = 100, fruits = [맛있는 사과, 바나나]]",
   "[money = 200, fruits = [맛있는 사과, 맛있는 포도]] / [money = 200, fruits = [맛있는 사과]] / [money = 100, fruits = [맛있는 사과]]",
   "[money = 200, fruits = [맛있는 사과, 바나나, 맛있는 포도]] / [money = 100, fruits = [맛있는 사과]] / [money = 100, fruits = [맛있는 사과]]"
  ],
  "ans": 3,
  "exp": "스냅샷을 찍을 때 ‘맛있는’ 과일만 저장되므로 바나나는 빠져요. 복원하면 돈 100, [맛있는 사과]. getFruits가 <b>복사본</b>을 돌려주므로, 복원 뒤 오렌지를 받아도 Memento 속 목록은 그대로라 다시 복원하면 또 [맛있는 사과]예요(Java 21로 실행해 확인).",
  "code": "Gamer gamer = new Gamer(100);\ngamer.bet(6, \"맛있는 사과\");      // 6의 눈: 과일을 받는다\ngamer.bet(6, \"바나나\");\nMemento m = gamer.createMemento();\ngamer.bet(1, null);               // 1의 눈: 소지금 +100\ngamer.bet(6, \"맛있는 포도\");\nSystem.out.println(gamer);\ngamer.restoreMemento(m);\nSystem.out.println(gamer);\ngamer.bet(6, \"맛있는 오렌지\");\ngamer.restoreMemento(m);\nSystem.out.println(gamer);"
 },
 {
  "n": 129,
  "ch": 12,
  "lv": 3,
  "t": "mc",
  "q": "교안 Main의 Memento 취급 규칙을 따르는 다음 코드의 출력은? (줄바꿈은 / 로 표시. 주사위 눈 1은 +100, 2는 절반이에요.)",
  "choices": [
   "200 저장 / 300 저장 / 150 / 75 복원 / 175 / 최종 175",
   "200 저장 / 300 저장 / 150 / 75 복원 / 400 저장 / 최종 400",
   "200 / 300 / 150 / 75 / 175 / 최종 175",
   "200 저장 / 300 저장 / 150 복원 / 400 저장 / 500 저장 / 최종 500"
  ],
  "ans": 1,
  "exp": "많이 늘면(현재 &gt; 저장된 돈) 저장, 저장된 돈의 절반 <b>미만</b>으로 줄면 복원해요. 100→200(저장)→300(저장)→150(150 &lt; 150이 아니라 그대로)→75(복원해서 300)→400(저장)이에요(Java 21로 실행해 확인).",
  "code": "Gamer gamer = new Gamer(100);\nMemento memento = gamer.createMemento();\nint[] dice = {1, 1, 2, 2, 1};\nfor (int d : dice) {\n    gamer.bet(d, null);\n    if (gamer.getMoney() > memento.getMoney()) {\n        System.out.println(gamer.getMoney() + \" 저장\");\n        memento = gamer.createMemento();\n    } else if (gamer.getMoney() < memento.getMoney() / 2) {\n        System.out.println(gamer.getMoney() + \" 복원\");\n        gamer.restoreMemento(memento);\n    } else {\n        System.out.println(gamer.getMoney());\n    }\n}\nSystem.out.println(\"최종 \" + gamer.getMoney());"
 },
 {
  "n": 130,
  "ch": 12,
  "lv": 1,
  "t": "mc",
  "q": "Memento 패턴의 역할과 교안 예제 클래스를 바르게 짝지은 것은?",
  "choices": [
   "Originator = Memento · Memento = Main · Caretaker = Gamer",
   "Originator = Gamer · Memento = Main · Caretaker = Memento",
   "Originator = Main · Memento = Gamer · Caretaker = Memento",
   "Originator = Gamer · Memento = Memento · Caretaker = Main"
  ],
  "ans": 3,
  "exp": "<b>Originator(작성자)</b>는 Memento를 만들고 Memento로 상태를 되돌려요(Gamer). <b>Memento(기념품)</b>는 Originator의 내부 정보를 정리해요(Memento). <b>Caretaker(관리인)</b>는 언제 저장·복원할지 정하고 Memento를 보관해요(Main)."
 },
 {
  "n": 131,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "Memento 역이 가진 두 종류의 인터페이스(API)에 대한 설명으로 옳은 것은?",
  "choices": [
   "narrow interface만 있으면 Caretaker가 Memento의 내부 상태를 모두 바꿀 수 있다",
   "wide interface와 narrow interface는 이름만 다를 뿐, 공개되는 범위는 똑같다",
   "wide는 복원에 필요한 정보를 모두 얻는 API로 Originator만 쓰고, narrow는 Caretaker에 보여 준다",
   "wide는 Caretaker만 쓰는 API이고, narrow는 Originator만 쓰는 API라서 서로 바꿔 쓸 수 없다"
  ],
  "ans": 2,
  "exp": "넓은 인터페이스(wide)는 내부 상태를 드러내므로 Originator만 써요. 좁은 인터페이스(narrow)는 할 수 있는 일에 한계가 있어 내부 상태가 외부에 공개되는 걸 막아요. 이 둘을 구별해 <b>캡슐화의 파괴를 막아요</b>."
 },
 {
  "n": 132,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "교안 예제의 Memento 메서드를 wide와 narrow로 바르게 나눈 것은?",
  "choices": [
   "narrow: getMoney · wide: 생성자 Memento, addFruit, getFruits",
   "narrow: 생성자 Memento · wide: getMoney, addFruit, getFruits",
   "narrow: addFruit · wide: getMoney, getFruits, 생성자 Memento",
   "narrow: getMoney, getFruits · wide: 생성자 Memento, addFruit"
  ],
  "ans": 0,
  "exp": "리스트 18-1의 주석 그대로예요. 소지금을 얻는 getMoney만 narrow interface(public), 생성자·addFruit·getFruits는 wide interface(default)예요."
 },
 {
  "n": 133,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "public이 붙은 getMoney를 ‘좁은’ 인터페이스라고 부르는 까닭은?",
  "choices": [
   "getMoney가 같은 game 패키지 안에서만 보이는 메서드이기 때문에",
   "getMoney는 다른 메서드보다 이름과 몸통 코드가 짧기 때문에",
   "할 수 있는 일이 소지금을 얻는 것뿐이라 조작 범위가 적기 때문에",
   "getMoney의 반환형이 int라서 담을 수 있는 값의 범위가 작기 때문에"
  ],
  "ans": 2,
  "exp": "public이 붙어 있는데 ‘좁다’고 하니 이상하게 들리지만, 여기서 ‘좁다’는 <b>할 수 있는 일이 적다</b>는 뜻이에요. Memento에서 public인 것은 getMoney 하나뿐이고, 할 수 있는 일은 소지금을 얻는 것뿐이에요."
 },
 {
  "n": 134,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "Caretaker 역(Main)이 Memento에 대해 할 수 있는 일로 옳은 것은?",
  "choices": [
   "addFruit로 과일을 추가해 Gamer의 상태를 미리 바꿔 둘 수 있다",
   "getMoney로 소지금을 얻고, Memento 인스턴스를 변수 등에 저장해 두는 것뿐이다",
   "getFruits로 과일 목록을 얻어 마음대로 고칠 수 있다",
   "new Memento(100)으로 원하는 상태의 Memento를 직접 만들 수 있다"
  ],
  "ans": 1,
  "exp": "Main은 game 패키지 밖이라 public인 getMoney밖에 못 써요. 만들어 준 Memento를 <b>한 덩어리의 블랙박스로 통째로 보관</b>해 두기만 해요. Memento는 Caretaker에 대해 정보를 은폐하고 있어요."
 },
 {
  "n": 135,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "Memento 패턴의 클래스 다이어그램(그림 18-4)에 대한 설명으로 옳은 것은?",
  "choices": [
   "Caretaker가 Memento를 Creates하고, Originator는 Memento를 보관만 한다",
   "Originator–Memento는 같은 package에서 넓게, Caretaker–Memento는 좁게 연결된다",
   "Caretaker–Memento가 같은 package에 있고, 넓은 인터페이스로 연결된다",
   "Memento는 Caretaker와만 연결되고, Originator와는 아무 관계도 없다"
  ],
  "ans": 1,
  "exp": "Caretaker → Originator로 Requests, Originator → Memento로 Creates예요. Originator와 Memento는 매우 친밀한 관계(같은 package, wide), Caretaker는 Memento를 보관만 해요(narrow)."
 },
 {
  "n": 136,
  "ch": 12,
  "lv": 3,
  "t": "mc",
  "q": "교안 ‘Caretaker 역할과 Originator 역할을 나누는 이유’로 가장 알맞은 것은?",
  "choices": [
   "여러 단계 undo나 파일 저장으로 바꿔도 Originator는 고치지 않아도 된다",
   "두 역할을 한 클래스에 합치면 언어 규칙상 컴파일 에러가 나기 때문이다",
   "Originator 혼자서는 자기 상태를 담은 Memento를 만들 수 없기 때문이다",
   "Caretaker가 Memento의 내부 정보를 직접 읽고 고쳐야 하기 때문이다"
  ],
  "ans": 0,
  "exp": "Caretaker는 <b>언제</b> 스냅샷을 찍을지·undo할지 정하고 Memento를 저장해요. Originator는 Memento를 <b>만들고</b> 주어진 Memento로 자신을 되돌려요. 이렇게 나누면 ‘여러 단계 실행 취소’나 ‘현재 상태를 파일에 저장’처럼 바꿀 때 Originator는 그대로 둘 수 있어요."
 },
 {
  "n": 137,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "교안 ‘Memento를 몇 개 가질까?’와 ‘Memento의 유효기한은?’에 대한 설명으로 옳은 것은?",
  "choices": [
   "Memento는 언어 규칙상 한 프로그램에 하나만 가질 수 있고 배열에 넣을 수 없다",
   "파일로 저장한 Memento는 프로그램 버전이 바뀌어도 언제나 그대로 쓸 수 있다",
   "메모리에만 보관하는 Memento는 일정 시간이 지나면 JVM이 자동으로 지운다",
   "여러 개 가지면 여러 시점을 저장할 수 있고, 파일 저장은 버전 업 뒤 안 맞을 수 있다"
  ],
  "ans": 3,
  "exp": "예제의 Main은 Memento를 하나만 가졌지만, 여러 개 가지면 여러 시점으로 돌아갈 수 있어요. 메모리에서만 보관하면 큰 문제가 없지만, 파일로 영속 저장하면 버전 업 후 예전 Memento와 맞지 않을 우려가 있어요(유효기한)."
 },
 {
  "n": 138,
  "ch": 12,
  "lv": 2,
  "t": "mc",
  "q": "Memento의 관련 패턴 설명으로 옳은 것은?",
  "choices": [
   "Command 패턴으로 명령을 처리할 때는 Memento 패턴을 함께 쓸 수 없다",
   "Memento는 인스턴스의 내용을 모두 복사하고, Prototype은 필요한 정보만 저장한다",
   "Memento에서는 클래스가 ‘상태’를 나타내고, State에서는 인스턴스가 나타낸다",
   "Memento는 복원에 필요한 정보만, Prototype은 인스턴스의 내용을 모두 복사한다"
  ],
  "ans": 3,
  "exp": "Prototype과의 차이가 핵심이에요. 또 Memento에서는 <b>인스턴스</b>가 ‘상태’를 나타내고, State 패턴에서는 <b>클래스</b>가 ‘상태’를 나타내요. Command 패턴으로 명령을 처리할 때 Memento로 undo·redo를 할 수 있어요."
 },
 {
  "n": 139,
  "ch": 12,
  "lv": 3,
  "t": "mc",
  "q": "<code>java.io.Serializable</code> 직렬화로 Memento를 파일에 저장하는 것에 대한 교안의 주의로 옳은 것은?",
  "choices": [
   "직렬화를 쓰면 프로그램 버전이 바뀌어도 유효기한 문제가 없다",
   "신뢰할 수 없는 데이터를 복원하면 보안상 큰 문제가 될 수 있다",
   "직렬화한 파일은 사람이 읽을 수 없으므로 보안 문제가 전혀 없다",
   "직렬화는 Memento를 파일에 저장하는 유일한 방법이라 꼭 써야 한다"
  ],
  "ans": 1,
  "exp": "Java의 인스턴스를 파일에 보존하는 방법으로 직렬화가 자주 쓰이지만, 신뢰할 수 없는 데이터를 복원할 때 보안상 큰 문제가 될 수 있어요. 『Effective Java』에는 ‘새로운 시스템에서 Java 직렬화를 사용할 이유는 없다’라고까지 적혀 있어요."
 },
 {
  "n": 140,
  "ch": 12,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 18-1] Caretaker 역은 좁은 인터페이스(API)를 통해서만 Memento 역을 조작할 수 있어요. Caretaker 역이 Memento 역을 자유롭게 조작할 수 있다면 어떤 단점이 있을까요?",
  "answer": "- Caretaker가 Memento의 내부 정보(소지금, 과일 등)를 마음대로 바꿀 수 있게 되어,\n  Originator가 만든 '그 시점의 상태'가 망가질 수 있다. 엉뚱한 상태로 복원될 위험이 생긴다.\n- Caretaker의 코드가 Memento(=Originator)의 내부 구조에 의존하게 된다(캡슐화의 파괴).\n  그러면 Originator나 Memento의 내부 구조(필드 등)를 바꿀 때 Caretaker까지 고쳐야 한다.\n- 결국 Caretaker와 Originator의 역할 분담이 무너져, 각자 독립적으로 수정·재사용하기 어려워진다.",
  "kw": [
   "캡슐화",
   "내부",
   "의존",
   "수정",
   "역할 분담"
  ],
  "exp": "핵심은 ‘캡슐화의 파괴’예요. 내부를 아는 코드가 흩어지면 Originator를 바꿀 때 Caretaker도 바꿔야 해요. 좁은 인터페이스는 이걸 막기 위한 장치예요."
 },
 {
  "n": 141,
  "ch": 12,
  "lv": 3,
  "t": "self",
  "q": "[교안 문제 18-2] 예제에서는 소지금과 과일만이 상태를 결정하는 정보였어요. 그러나 저장해야 할 정보가 많으면 Memento 인스턴스를 저장하려고 큰 메모리 공간과 디스크 공간이 필요해요. 이 문제를 해결할 방법을 생각해 보세요.",
  "answer": "[아이디어] 전체 상태를 매번 통째로 저장하지 않고, '직전 상태와 달라진 부분(차분, 증분)'만 Memento에 저장한다.\n- 예) 처음 한 번만 전체 상태를 저장하고, 이후에는 바뀐 필드·추가된 과일만 기록한다.\n- 복원할 때는 기준 상태에 차분을 차례로 적용(또는 거꾸로 되돌림)한다.\n- 실행 취소처럼 '바로 전으로 되돌리기'가 목적이라면, 바꾸기 전 값만 기록해도 된다.\n\n[그 밖의 방법]\n- 꼭 필요한 정보만 저장하고 다시 계산할 수 있는 값은 저장하지 않는다.\n- 오래된 Memento는 버리거나 개수에 상한을 둔다.\n- 압축해서 저장한다.",
  "kw": [
   "차분",
   "증분",
   "달라진 부분",
   "필요한 정보만"
  ],
  "exp": "GoF 책에서도 소개하는 방법이에요. 상태가 크면 <b>변화한 부분(증분)만</b> 저장하는 Memento를 생각할 수 있어요. 대신 복원 순서가 중요해지고 복원 처리가 조금 복잡해져요."
 },
 {
  "n": 142,
  "ch": 12,
  "lv": 3,
  "t": "self",
  "q": "[교안 문제 18-3] Memento 클래스에 <code>int number;</code> 필드를 추가해요. 다음 제어를 하려면 어떻게 구현하면 될까요?<br>· Memento 클래스는 number의 값을 얻거나 변경할 수 있다<br>· Gamer 클래스는 number의 값을 얻을 수 있지만 변경할 수는 없다<br>· Main 클래스는 number의 값을 얻을 수도 변경할 수도 없다",
  "answer": "package game;\n\npublic class Memento {\n    private int number;          // ① private → Memento 클래스만 직접 읽고 쓸 수 있다\n\n    // ② 접근 제한자 없음(default) → 같은 game 패키지의 Gamer만 얻을 수 있다\n    int getNumber() {\n        return number;\n    }\n\n    // 값을 바꾸는 setter는 만들지 않는다(만들더라도 private으로)\n    // → Gamer는 변경할 수 없고, Main(game 패키지 밖)은 getNumber도 보이지 않는다\n}",
  "kw": [
   "private int number",
   "default",
   "getNumber",
   "setter",
   "game 패키지"
  ],
  "exp": "필드는 <b>private</b>(Memento만 읽고 씀), 읽기 메서드는 <b>default</b>(같은 패키지의 Gamer만 읽음), 쓰기 메서드는 두지 않거나 private으로 해요. Main은 game 패키지 밖이라 default 메서드가 보이지 않아요. 접근 제한자로 ‘누구에게 보여 줄지’를 표현하는 연습이에요."
 },
 {
  "n": 143,
  "ch": 12,
  "lv": 3,
  "t": "self",
  "q": "[교안 문제 18-4] Memento를 파일에 저장해 봅시다. Memento의 클래스 메서드로 다음 두 가지를 구현하세요. 직렬화(Serializable)는 쓰지 말고, Memento가 가진 정보를 줄 바꿈으로 구분한 문자열로 저장해요.<br>· <code>boolean saveToFile(String filename, Memento memento)</code>: 성공하면 true, 실패하면 false<br>· <code>Memento loadFromFile(String filename)</code>: 읽기에 실패하면 null",
  "answer": "package game;\n\nimport java.io.IOException;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.util.ArrayList;\nimport java.util.List;\n\npublic class Memento {\n    // ... 기존 필드·메서드 ...\n\n    // 1행: 소지금, 2행부터: 과일 하나씩\n    public static boolean saveToFile(String filename, Memento memento) {\n        List<String> lines = new ArrayList<>();\n        lines.add(String.valueOf(memento.money));\n        lines.addAll(memento.fruits);\n        try {\n            Files.write(Path.of(filename), lines);\n            return true;\n        } catch (IOException e) {\n            return false;\n        }\n    }\n\n    public static Memento loadFromFile(String filename) {\n        try {\n            List<String> lines = Files.readAllLines(Path.of(filename));\n            Memento memento = new Memento(Integer.parseInt(lines.get(0)));\n            for (int i = 1; i < lines.size(); i++) {\n                memento.addFruit(lines.get(i));\n            }\n            return memento;\n        } catch (IOException | NumberFormatException | IndexOutOfBoundsException e) {\n            return null;\n        }\n    }\n}\n\n// Main: 시작할 때 game.dat이 있으면 불러오고, 없으면 100원부터\nMemento memento = Memento.loadFromFile(\"game.dat\");\nGamer gamer = new Gamer(100);\nif (memento != null) gamer.restoreMemento(memento);\nelse memento = gamer.createMemento();\n// ... 소지금이 '상당히' 늘었을 때\nmemento = gamer.createMemento();\nMemento.saveToFile(\"game.dat\", memento);",
  "kw": [
   "static",
   "saveToFile",
   "loadFromFile",
   "Files",
   "null",
   "줄 바꿈"
  ],
  "exp": "Memento의 static 메서드라서 private 필드(money, fruits)와 default 생성자를 직접 쓸 수 있어요. Main은 파일 이름만 넘기므로 내부 형식을 몰라도 돼요. 읽기에 실패하면 null을 돌려주고 Main은 100원부터 시작해요. Gamer에 restoreMemento가 public이라 Main에서 바로 복원할 수 있어요."
 },
 {
  "n": 144,
  "ch": 12,
  "lv": 1,
  "t": "mc",
  "q": "Main(Caretaker)에서 Memento 인스턴스가 필요할 때 하는 방법으로 옳은 것은?",
  "choices": [
   "Gamer의 createMemento를 호출해 만들어 달라고 부탁한다",
   "Gamer의 restoreMemento를 호출하면 새 Memento가 반환된다",
   "Memento의 addFruit로 빈 Memento에 과일을 직접 채운다",
   "new Memento(gamer.getMoney())로 Main에서 직접 만든다"
  ],
  "ans": 0,
  "exp": "Main에는 Memento의 생성자가 보이지 않아요. 그래서 <code>gamer.createMemento()</code>로 Originator에게 부탁하는 수밖에 없어요. restoreMemento는 반대로 Memento로 상태를 되돌리는 메서드예요."
 },
 {
  "n": 145,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "다음 상황에 가장 알맞은 패턴은?<br>“그림판에서 사용자가 실수하면 Ctrl+Z로 몇 단계든 이전 상태로 되돌리고 싶다. 단, 그림 객체의 내부 필드를 바깥에 공개하고 싶지는 않다.”",
  "choices": [
   "Observer",
   "Singleton",
   "Prototype",
   "Memento"
  ],
  "ans": 3,
  "exp": "실행 취소(undo)를 위해 상태를 저장·복원하되 캡슐화를 지키는 게 Memento예요. Caretaker가 Memento를 여러 개(스택 등) 가지면 여러 단계 undo가 돼요. Prototype도 복사는 하지만 ‘내용을 모두 복사한 별도 인스턴스’를 만드는 것이 목적이에요."
 },
 {
  "n": 146,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "다음 상황에 가장 알맞은 패턴은?<br>“주가 데이터가 바뀔 때마다 표, 꺾은선 그래프, 알림 창이 모두 함께 갱신되어야 한다. 앞으로 표시 방법은 더 늘어날 수 있다.”",
  "choices": [
   "Observer",
   "Prototype",
   "Memento",
   "Flyweight"
  ],
  "ans": 0,
  "exp": "하나의 Subject(주가 데이터)에 여러 Observer(표, 그래프, 알림)가 등록되어 상태 변화를 통지받는 구조예요. 새 표시 방법은 Observer를 구현해 addObserver만 하면 되므로 Subject는 고칠 필요가 없어요. MVC의 Model–View 관계와 같아요."
 },
 {
  "n": 147,
  "ch": 14,
  "lv": 3,
  "t": "mc",
  "q": "‘상태’를 다루는 방식에 대한 비교로 <b>틀린</b> 것은?",
  "choices": [
   "Prototype은 현재 인스턴스와 같은 상태의 별도 인스턴스를 만든다",
   "Observer는 Subject를 능동적으로 계속 살펴보며 변화를 찾아낸다",
   "Memento는 어느 시점의 상태를 기록했다가 나중에 그 상태로 되돌린다",
   "Flyweight는 장소·상황에 의존하지 않는 intrinsic한 상태만 공유한다"
  ],
  "ans": 1,
  "exp": "Observer는 이름과 달리 능동적으로 ‘관찰’하지 않고, Subject가 알려 주기를 <b>수동적으로 기다려요</b>. 그래서 Publish-Subscribe 패턴이라고도 불러요."
 },
 {
  "n": 148,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "교안 다섯 패턴의 등장인물을 바르게 짝지은 것은?",
  "choices": [
   "Observer: Singleton 하나뿐 / Memento: Subject·ConcreteSubject",
   "Observer: Originator·Memento·Caretaker / Memento: Subject·Observer",
   "Memento: Prototype·ConcretePrototype·Client / Observer: Flyweight·FlyweightFactory·Client",
   "Observer: Subject·ConcreteSubject·Observer·ConcreteObserver / Memento: Originator·Memento·Caretaker"
  ],
  "ans": 3,
  "exp": "Singleton(Singleton), Prototype(Prototype·ConcretePrototype·Client), Observer(Subject·ConcreteSubject·Observer·ConcreteObserver), Memento(Originator·Memento·Caretaker), Flyweight(Flyweight·FlyweightFactory·Client)예요."
 },
 {
  "n": 149,
  "ch": 1,
  "lv": 1,
  "t": "mc",
  "q": "Factory Method 패턴을 가장 잘 설명한 것은?",
  "choices": [
   "생성자를 private으로 막아 인스턴스를 하나만 만든 것",
   "인스턴스 생성 공장을 Template Method로 구성한 것",
   "만든 인스턴스를 pool에 두고 같은 것을 공유하는 것",
   "원형 인스턴스를 복사해서 새 인스턴스를 만드는 것"
  ],
  "ans": 1,
  "exp": "factory는 ‘공장’이라는 뜻이에요. <b>인스턴스를 생성하는 공장을 Template Method 패턴으로 구성한 것</b>이 Factory Method 패턴이에요. Template Method(Part 3)를 인스턴스 생성 장면에 적용한 거예요."
 },
 {
  "n": 150,
  "ch": 1,
  "lv": 1,
  "t": "mc",
  "q": "Factory Method 패턴에서 상위 클래스와 하위 클래스가 맡는 일로 옳은 것은?",
  "choices": [
   "상위와 하위가 각자 독립적으로 인스턴스를 만들고 결과를 합친다",
   "상위가 구체적인 클래스 이름까지 정하고, 하위는 그대로 물려받기만 한다",
   "상위는 생성 방법(뼈대)만 정하고, 구체적인 클래스 이름은 하위가 정한다",
   "하위가 생성 순서를 정하고, 상위는 만들어진 인스턴스를 보관만 한다"
  ],
  "ans": 2,
  "exp": "인스턴스 생성 방법은 상위 클래스에서 결정하되, <b>구체적인 클래스 이름까지는 결정하지 않아요</b>. 구체적인 살은 모두 하위 클래스에서 붙여요. 그래서 인스턴스 생성을 위한 뼈대(프레임워크)와 실제 인스턴스를 만드는 클래스를 나누어 생각할 수 있어요."
 },
 {
  "n": 151,
  "ch": 1,
  "lv": 1,
  "t": "mc",
  "q": "교안 예제의 패키지와 클래스를 바르게 짝지은 것은?",
  "choices": [
   "framework: Product, IDCard · idcard: Factory, IDCardFactory · 이름 없음: Main",
   "framework: Product, Factory · idcard: IDCard, IDCardFactory · 이름 없음: Main",
   "framework: IDCard, IDCardFactory · idcard: Product, Factory · 이름 없음: Main",
   "framework: Factory, Main · idcard: Product, IDCard, IDCardFactory"
  ],
  "ans": 1,
  "exp": "<b>인스턴스를 생성하는 프레임워크 쪽</b>(framework 패키지)은 Product, Factory이고, <b>구체적인 내용을 구현하는 쪽</b>(idcard 패키지)은 IDCard, IDCardFactory예요. Main은 동작 테스트용이에요. 📝 교안에도 이렇게 적혀 있어요."
 },
 {
  "n": 152,
  "ch": 1,
  "lv": 1,
  "t": "mc",
  "q": "framework 패키지의 <code>Product</code> 클래스에 대한 설명으로 옳은 것은?",
  "choices": [
   "IDCard의 owner 필드와 getOwner를 미리 갖춘 구체 클래스다",
   "추상 메서드 use만 선언된 추상 클래스로, ‘use할 수 있는 것’을 제품으로 규정한다",
   "인스턴스를 하나만 만들 수 있도록 private 생성자를 가진 클래스다",
   "create, createProduct, registerProduct를 모두 구현한 클래스다"
  ],
  "ans": 1,
  "exp": "<code>public abstract class Product { public abstract void use(); }</code>예요. 구체적인 use의 구현은 모두 하위 클래스에 맡기고, 이 프레임워크에서는 ‘무엇이든 use할 수 있는(사용할 수 있는) 것’을 제품으로 규정해요."
 },
 {
  "n": 153,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "다음 Factory 클래스에서 <b>템플릿 메서드</b> 역할을 하는 것은?",
  "choices": [
   "createProduct",
   "registerProduct",
   "use",
   "create"
  ],
  "ans": 3,
  "exp": "<code>create</code>가 ‘createProduct로 제품을 만들고 registerProduct로 등록한다’는 <b>절차(뼈대)</b>를 정해 둔 템플릿 메서드예요. createProduct와 registerProduct는 하위 클래스가 구현하는 추상 메서드예요. 교안 관련 패턴: 예제의 create 메서드가 템플릿 메서드로 되어 있어요.",
  "code": "public abstract class Factory {\n    public final Product create(String owner) {\n        Product p = createProduct(owner);\n        registerProduct(p);\n        return p;\n    }\n    protected abstract Product createProduct(String owner);\n    protected abstract void registerProduct(Product product);\n}"
 },
 {
  "n": 154,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "Factory의 <code>create</code>에 <code>final</code>이 붙어 있어요. IDCardFactory에서 create를 오버라이드하면 어떻게 되나요?",
  "choices": [
   "IDCardFactory의 create가 대신 호출된다",
   "실행할 때 예외가 발생한다",
   "상위와 하위의 create가 차례로 둘 다 호출된다",
   "컴파일 에러가 난다"
  ],
  "ans": 3,
  "exp": "final 메서드는 하위 클래스에서 오버라이드할 수 없어요(‘create(String) in … cannot override create(String) in Factory’, Java 21로 컴파일해 확인). 덕분에 ‘만들고 → 등록한다’는 <b>생성 절차가 하위 클래스 때문에 바뀌지 않도록</b> 보장돼요."
 },
 {
  "n": 155,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "Factory의 createProduct와 registerProduct가 <code>protected</code>인 이유로 가장 알맞은 것은?",
  "choices": [
   "protected여야 abstract로 선언할 수 있기 때문에",
   "같은 패키지에서만 하위 클래스를 만들게 하려고",
   "protected 메서드는 자동으로 final이 되기 때문에",
   "하위에서 구현하되, 바깥은 create만 쓰게 하려고"
  ],
  "ans": 3,
  "exp": "protected는 하위 클래스(다른 패키지의 IDCardFactory 포함)에서 구현·호출할 수 있지만, 상속 관계가 없는 다른 패키지의 Main에서는 부를 수 없어요(‘createProduct(String) has protected access in Factory’, Java 21로 확인). 그래서 바깥은 정해진 절차인 <code>create</code>만 쓰게 돼요."
 },
 {
  "n": 156,
  "ch": 1,
  "lv": 1,
  "t": "mc",
  "q": "IDCard 클래스의 <code>use</code>를 호출하면 출력되는 것은? (owner는 \"Kane\")",
  "choices": [
   "[IDCard:Kane]을 등록했습니다.",
   "[IDCard:Kane]을 사용합니다.",
   "Kane의 카드를 만듭니다.",
   "Kane을 사용합니다."
  ],
  "ans": 1,
  "exp": "use는 <code>System.out.println(this + \"을 사용합니다.\");</code>예요. <code>this</code>를 문자열과 더하면 toString()이 불려서 <code>[IDCard:Kane]</code>이 돼요. ③은 생성자, ①은 IDCardFactory의 registerProduct가 출력하는 문장이에요."
 },
 {
  "n": 157,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "IDCardFactory의 두 메서드가 하는 일을 바르게 짝지은 것은?",
  "choices": [
   "createProduct: 만든 제품을 등록한다 · registerProduct: IDCard를 new로 만든다",
   "createProduct: IDCard를 new로 만든다 · registerProduct: 만든 제품을 등록한다",
   "createProduct: 제품을 사용(use)한다 · registerProduct: 제품의 소유자를 바꾼다",
   "createProduct: 공장 인스턴스를 만든다 · registerProduct: 공장을 등록해 둔다"
  ],
  "ans": 1,
  "exp": "createProduct는 IDCard 인스턴스를 생성해 실제로 ‘제품을 만들고’, registerProduct는 만들어진 제품을 등록해요. 원래라면 데이터베이스나 웹서비스에 등록하겠지만 예제에서는 ‘~을 등록했습니다.’라는 메시지만 출력해요."
 },
 {
  "n": 158,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "다음 코드의 출력 순서로 알맞은 것은? (줄바꿈은 / 로 표시)",
  "choices": [
   "Youngjin Kim의 카드를 만듭니다. / Heungmin Son의 카드를 만듭니다. / [IDCard:Youngjin Kim]을 등록했습니다. / [IDCard:Heungmin Son]을 등록했습니다. / [IDCard:Youngjin Kim]을 사용합니다. / [IDCard:Heungmin Son]을 사용합니다.",
   "Youngjin Kim의 카드를 만듭니다. / [IDCard:Youngjin Kim]을 등록했습니다. / Heungmin Son의 카드를 만듭니다. / [IDCard:Heungmin Son]을 등록했습니다. / [IDCard:Youngjin Kim]을 사용합니다. / [IDCard:Heungmin Son]을 사용합니다.",
   "[IDCard:Youngjin Kim]을 등록했습니다. / Youngjin Kim의 카드를 만듭니다. / [IDCard:Heungmin Son]을 등록했습니다. / Heungmin Son의 카드를 만듭니다. / [IDCard:Youngjin Kim]을 사용합니다. / [IDCard:Heungmin Son]을 사용합니다.",
   "Youngjin Kim의 카드를 만듭니다. / [IDCard:Youngjin Kim]을 사용합니다. / [IDCard:Youngjin Kim]을 등록했습니다. / Heungmin Son의 카드를 만듭니다. / [IDCard:Heungmin Son]을 사용합니다. / [IDCard:Heungmin Son]을 등록했습니다."
  ],
  "ans": 1,
  "exp": "create 한 번에 ‘만든다(생성자 출력) → 등록한다’가 차례로 일어나고, use는 create가 모두 끝난 뒤에 불려요(Java 21로 실행해 확인).",
  "code": "Factory factory = new IDCardFactory();\nProduct card1 = factory.create(\"Youngjin Kim\");\nProduct card2 = factory.create(\"Heungmin Son\");\ncard1.use();\ncard2.use();"
 },
 {
  "n": 159,
  "ch": 1,
  "lv": 1,
  "t": "mc",
  "q": "Factory Method 패턴의 역할과 교안 예제 클래스를 바르게 짝지은 것은?",
  "choices": [
   "Product = Main · Creator = Factory · ConcreteProduct = IDCard · ConcreteCreator = Product",
   "Product = Factory · Creator = Product · ConcreteProduct = IDCardFactory · ConcreteCreator = IDCard",
   "Product = IDCard · Creator = IDCardFactory · ConcreteProduct = Product · ConcreteCreator = Factory",
   "Product = Product · Creator = Factory · ConcreteProduct = IDCard · ConcreteCreator = IDCardFactory"
  ],
  "ans": 3,
  "exp": "프레임워크 쪽의 <b>Product</b>(제품)·<b>Creator</b>(작성자)와, 구체적인 내용 쪽의 <b>ConcreteProduct</b>(구체적인 제품)·<b>ConcreteCreator</b>(구체적인 작성자)예요. 상위의 Creator–Product 관계가 하위의 ConcreteCreator–ConcreteProduct 관계와 <b>병행</b>해요."
 },
 {
  "n": 160,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "Creator 역(Factory)이 알고 있는 것으로 옳은 것은?",
  "choices": [
   "실제로 생성될 ConcreteProduct가 IDCard라는 것까지",
   "IDCardFactory의 소스 코드와 내부 필드 전부",
   "Product와, 생성 메서드를 부르면 Product가 생긴다는 것",
   "Main이 어떤 이름으로 카드를 만들지 미리 전부"
  ],
  "ans": 2,
  "exp": "Creator는 실제로 생성할 ConcreteProduct에 대해서는 <b>아는 바가 없어요</b>. new로 실제 인스턴스를 만드는 대신 인스턴스 생성 메서드를 호출함으로써 <b>구체적인 클래스 이름에 의한 속박에서 상위 클래스를 자유롭게</b> 해요."
 },
 {
  "n": 161,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "TV(Television)와 TV 공장(TelevisionFactory)을 같은 프레임워크로 새로 만들 때 필요한 일로 옳은 것은?",
  "choices": [
   "idcard 패키지를 지우고 그 자리에 TV 클래스를 넣는다",
   "framework의 Factory에 Television용 if문을 추가한다",
   "framework의 Product에 TV 전용 메서드를 추가한다",
   "framework를 import한 새 패키지에 하위 클래스를 만든다"
  ],
  "ans": 3,
  "exp": "framework 패키지 안에서는 idcard 패키지를 import하지 않았고, IDCard·IDCardFactory라는 이름도 쓰지 않아요. 그래서 새 제품과 공장을 만들어도 <b>framework 패키지를 수정할 필요가 전혀 없어요</b>. 이것을 ‘framework 패키지는 idcard 패키지에 <b>의존하지 않는다</b>’고 표현해요."
 },
 {
  "n": 162,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "createProduct를 <b>추상 메서드</b>로 기술했을 때의 특징은?",
  "choices": [
   "하위가 꼭 구현해야 하고, 빠뜨리면 컴파일 때 검출된다",
   "Product 클래스를 더 이상 추상 클래스로 둘 수 없게 된다",
   "하위가 구현하지 않으면 상위의 기본 구현이 대신 쓰인다",
   "실행 중에 구현이 없으면 예외 대신 null이 반환된다"
  ],
  "ans": 0,
  "exp": "추상 메서드로 기술하면 하위 클래스에서는 반드시 이 메서드를 구현해야 하고, 구현하지 않으면 컴파일할 때 검출돼요. 예제는 이 방법을 썼어요."
 },
 {
  "n": 163,
  "ch": 1,
  "lv": 3,
  "t": "mc",
  "q": "createProduct에 <b>디폴트 구현</b>을 준비해 두는 방법의 제약으로 옳은 것은?",
  "choices": [
   "하위 클래스에서 createProduct를 오버라이드할 수 없다",
   "Product를 직접 new하므로 추상 클래스로 둘 수 없다",
   "디폴트 구현은 반드시 static 메서드로 만들어야 한다",
   "디폴트 구현을 두면 Factory 클래스를 상속할 수 없다"
  ],
  "ans": 1,
  "exp": "하위 클래스에서 구현하지 않으면 디폴트 구현이 쓰여요. 단, 이 경우 Product 클래스에 대해 <b>직접 new를 실행</b>하므로 Product를 추상 클래스로 둘 수 없어요(추상 클래스는 new할 수 없으니까요).",
  "code": "class Factory {\n    public Product createProduct(String name) {\n        return new Product(name);\n    }\n    ...\n}"
 },
 {
  "n": 164,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "교안 ‘패턴 이용과 개발자 간의 의사소통’에서 권하는 것은?",
  "choices": [
   "패턴을 쓴 클래스는 하나의 파일에 모두 모아 둔다",
   "쓴 패턴의 이름과 의도를 주석·문서로 전달한다",
   "패턴은 코드를 복잡하게 하니 실무에서는 피한다",
   "추상 메서드 없이 모든 처리를 상위 클래스에 적는다"
  ],
  "ans": 1,
  "exp": "Template Method·Factory Method는 하나의 클래스만 읽어서는 동작을 이해하기 어려워요(상위의 뼈대 → 추상 메서드 → 하위의 구현을 차례로 봐야 해요). 그래서 설계자가 의도한 패턴을 잘 전달하지 않으면 처음 의도에서 벗어난 수정이 가해질 수 있어요."
 },
 {
  "n": 165,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "GoF의 Factory Method 패턴과 <b>static Factory Method</b>의 관계로 옳은 것은?",
  "choices": [
   "static Factory Method는 하위 클래스가 꼭 오버라이드한다",
   "static Factory Method가 GoF 패턴의 공식 이름이다",
   "static Factory Method는 Java API에서 거의 쓰지 않는 기법이다",
   "서로 다르지만, 생성용 static 메서드도 흔히 그렇게 부른다"
  ],
  "ans": 3,
  "exp": "인스턴스 생성을 위한 클래스 메서드(static 메서드) 전반을 Factory Method라고 부르는 경우가 있어요. GoF의 Factory Method 패턴과는 다르지만 Java에서 아주 자주 쓰이는 기법이고, Java API 레퍼런스에서도 <b>static Factory Method</b>라고 표현해요."
 },
 {
  "n": 166,
  "ch": 1,
  "lv": 1,
  "t": "mc",
  "q": "교안에서 static Factory Method의 예로 든 것이 <b>아닌</b> 것은?",
  "choices": [
   "<code>new ArrayList&lt;&gt;()</code>",
   "<code>String.valueOf('A')</code>",
   "<code>List.of(\"Alice\", \"Bob\")</code>",
   "<code>Instant.now()</code>"
  ],
  "ans": 0,
  "exp": "<code>new</code>로 생성자를 직접 부르는 건 static Factory Method가 아니에요. 교안의 예: <code>SecureRandom.getInstance</code>, <code>List.of</code>, <code>Arrays.asList</code>, <code>String.valueOf</code>, <code>Instant.now</code>. 이름은 create, newInstance, getInstance 등이 자주 쓰이지만 다른 이름도 있어요."
 },
 {
  "n": 167,
  "ch": 1,
  "lv": 3,
  "t": "mc",
  "q": "다음 코드의 출력으로 알맞은 것은? (줄바꿈은 / 로 표시)",
  "choices": [
   "[Z, B] / [Z, B, C] / of set: UnsupportedOperationException",
   "[Z, B] / asList add: UnsupportedOperationException / of set: UnsupportedOperationException",
   "[Z, B] / asList add: UnsupportedOperationException / [Z, B]",
   "[A, B] / asList add: UnsupportedOperationException / [Z, B]"
  ],
  "ans": 1,
  "exp": "<code>Arrays.asList</code>가 만든 리스트는 크기가 고정이라 set은 되지만 add는 안 돼요. <code>List.of</code>가 만든 리스트는 아예 <b>변경 불가</b>라서 set도 안 돼요. 같은 static Factory Method라도 만들어 주는 인스턴스의 성질이 달라서, API 레퍼런스를 꼭 읽어야 해요(Java 21로 실행해 확인).",
  "code": "List<String> a = Arrays.asList(\"A\", \"B\");\na.set(0, \"Z\");\nSystem.out.println(a);\ntry { a.add(\"C\"); }\ncatch (UnsupportedOperationException e) { System.out.println(\"asList add: \" + e.getClass().getSimpleName()); }\nList<String> b = List.of(\"A\", \"B\");\ntry { b.set(0, \"Z\"); }\ncatch (UnsupportedOperationException e) { System.out.println(\"of set: \" + e.getClass().getSimpleName()); }"
 },
 {
  "n": 168,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "Factory Method의 관련 패턴 설명으로 옳은 것은?",
  "choices": [
   "Iterator의 iterator 메서드와는 관계가 없다",
   "Creator 역은 대부분 Singleton으로 만들 수 있다",
   "Product 역에는 Composite를 적용할 수 없다",
   "Template Method와는 관계없는 독립된 패턴이다"
  ],
  "ans": 1,
  "exp": "프로그램 안에서 Creator 인스턴스가 여러 개 존재할 필요가 별로 없기 때문이에요. 또 Factory Method는 Template Method의 전형적인 응용이고, Product 역에 Composite를 적용할 수 있으며, Iterator 패턴의 iterator 메서드가 Iterator 인스턴스를 만들 때 Factory Method를 쓸 수 있어요."
 },
 {
  "n": 169,
  "ch": 1,
  "lv": 2,
  "t": "mc",
  "q": "교안 ‘이 장에서 학습한 내용’의 ‘백설공주’ 비유가 말하려는 것은?",
  "choices": [
   "디자인 패턴은 대부분 클래스 하나로 완성되는 일인극이다",
   "클래스 이름은 동화 속 등장인물처럼 짓는 것이 좋다",
   "클래스 하나가 아니라 클래스들의 상호 관계를 봐야 한다",
   "상위 클래스 하나만 읽으면 전체 동작을 알 수 있다"
  ],
  "ans": 2,
  "exp": "하나의 패턴 안에서 여러 클래스와 인터페이스가 각자 역할을 맡아 관련되어 동작해요. 백설공주 혼자 무대에 서 있는 것만으로는 백설공주 연극이 되지 않는 것과 같아요. (다음 장의 Singleton은 ‘일인극’에 가까운 패턴이에요.)"
 },
 {
  "n": 170,
  "ch": 1,
  "lv": 1,
  "t": "mc",
  "q": "교안 주의에서 공개용 패키지 이름을 지을 때 추천하는 규칙은?",
  "choices": [
   "패키지 이름은 모두 대문자로 짓는다",
   "짧을수록 좋으니 한 글자로 짓는다",
   "도메인 이름을 뒤집어 앞에 붙인다",
   "패키지 이름에 클래스 이름을 붙인다"
  ],
  "ans": 2,
  "exp": "예를 들어 example.com이라는 도메인이면 <code>com.example</code>로 시작하는 패키지 이름을 만들어요. 예제는 설명을 간단히 하려고 이 규칙을 따르지 않았어요(framework, idcard). 📝 수업 필기에 ‘ex?’라고 물음표가 있던 부분이에요."
 },
 {
  "n": 171,
  "ch": 1,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 4-1] 예제 프로그램에서 IDCard 클래스의 생성자는 <code>public</code>으로 되어 있지 않아요. 이는 무엇을 나타내는 것일까요?",
  "answer": "IDCard의 생성자는 접근 제한자가 없으므로(default) 같은 idcard 패키지 안에서만 호출할 수 있다.\n즉 idcard 패키지 밖(Main 등)에서는 new IDCard(\"…\")로 직접 만들 수 없다.\n(Main에서 쓰면 컴파일 에러: IDCard(String) is not public in IDCard; cannot be accessed from outside package)\n\n→ IDCard 인스턴스는 같은 패키지의 IDCardFactory를 통해서만, 즉\n  factory.create(\"…\")로만 만들어야 한다는 뜻이다.\n  이렇게 하면 '만들면 반드시 등록된다(createProduct → registerProduct)'는\n  Factory의 절차를 거치지 않고 카드를 만드는 일을 막을 수 있다.",
  "kw": [
   "default",
   "같은 패키지",
   "idcard",
   "IDCardFactory",
   "create",
   "new"
  ],
  "exp": "‘IDCard는 IDCardFactory로만 만들라’는 설계 의도를 접근 제한자로 표현한 거예요. Memento의 생성자를 public으로 두지 않은 것과 같은 생각이에요.",
  "code": "public class IDCard extends Product {\n    ...\n    IDCard(String owner) {\n        ...\n    }\n    ...\n}"
 },
 {
  "n": 172,
  "ch": 1,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 4-2] 예제 프로그램의 IDCard 클래스에 카드 일련번호를 매기고, IDCardFactory 클래스가 일련번호와 소지자의 대응표를 갖도록 수정하세요.",
  "answer": "// IDCard: 일련번호 필드 추가\npublic class IDCard extends Product {\n    private String owner;\n    private int serial;\n\n    IDCard(String owner, int serial) {\n        System.out.println(owner + \"(\" + serial + \")의 카드를 만듭니다.\");\n        this.owner = owner;\n        this.serial = serial;\n    }\n\n    @Override\n    public void use() {\n        System.out.println(this + \"을 사용합니다.\");\n    }\n\n    @Override\n    public String toString() {\n        return \"[IDCard:\" + owner + \"(\" + serial + \")]\";\n    }\n\n    public String getOwner() { return owner; }\n    public int getSerial() { return serial; }\n}\n\n// IDCardFactory: 번호를 매기고 대응표를 가진다\npublic class IDCardFactory extends Factory {\n    private Map<Integer, String> owners = new HashMap<>();\n    private int serial = 100;\n\n    @Override\n    protected synchronized Product createProduct(String owner) {\n        return new IDCard(owner, serial++);\n    }\n\n    @Override\n    protected void registerProduct(Product product) {\n        IDCard card = (IDCard) product;\n        owners.put(card.getSerial(), card.getOwner());\n    }\n\n    public Map<Integer, String> getOwners() {\n        return owners;\n    }\n}\n// 실행 예: Kim(100), Son(101) → getOwners() = {100=Kim, 101=Son}",
  "kw": [
   "serial",
   "createProduct",
   "registerProduct",
   "Map",
   "put"
  ],
  "exp": "번호를 매기는 일은 <b>createProduct</b>, 대응표에 넣는 일은 <b>registerProduct</b>에 두면 Factory의 절차(만들고 → 등록)와 딱 맞아요. framework 패키지는 하나도 고치지 않았다는 점이 핵심이에요(Java 21로 실행해 확인). 여러 스레드가 동시에 만들 수 있으니 번호를 늘리는 곳에 synchronized를 붙이면 더 안전해요."
 },
 {
  "n": 173,
  "ch": 1,
  "lv": 3,
  "t": "mc",
  "q": "[교안 문제 4-3] 하위 클래스가 생성자에 반드시 ‘제품명’을 인수로 받도록 강제하려고 다음처럼 Product를 정의했더니 컴파일 에러가 났어요. 이유는?",
  "choices": [
   "생성자의 인수는 String이 아니라 Object여야 하기 때문이다",
   "추상 클래스에는 생성자를 아예 정의할 수 없기 때문이다",
   "use 메서드가 abstract라서 생성자와 함께 쓸 수 없기 때문이다",
   "생성자는 상속·오버라이드되지 않아 abstract를 붙일 수 없다"
  ],
  "ans": 3,
  "exp": "abstract는 ‘하위 클래스가 오버라이드해서 구현하라’는 뜻인데, 생성자는 상속·오버라이드되지 않아요. 그래서 ‘modifier abstract not allowed here’ 에러가 나요(Java 21로 확인). 추상 클래스도 일반 생성자는 가질 수 있어요. 제품명을 강제하려면 <code>public Product(String name)</code>처럼 <b>인수 있는 일반 생성자만</b> 두면, 하위 클래스가 <code>super(name)</code>을 부를 수밖에 없어요.",
  "code": "public abstract class Product {\n    public abstract Product(String name);\n    public abstract void use();\n}"
 },
 {
  "n": 174,
  "ch": 1,
  "lv": 3,
  "t": "self",
  "q": "Factory Method 프레임워크(framework 패키지의 Product, Factory)를 그대로 써서, 쿠폰을 만드는 <code>Coupon</code>과 <code>CouponFactory</code>를 coupon 패키지에 만드세요. 조건: ① Coupon은 쿠폰 코드(String)를 가지고, use하면 \"쿠폰 코드를 사용합니다.\"를 출력 ② CouponFactory는 만든 쿠폰의 수를 세어 <code>getCount()</code>로 알려 줌 ③ framework 패키지는 고치지 않음",
  "answer": "package coupon;\n\nimport framework.Product;\n\npublic class Coupon extends Product {\n    private String code;\n\n    Coupon(String code) {          // 같은 패키지(CouponFactory)에서만 생성\n        this.code = code;\n    }\n\n    @Override\n    public void use() {\n        System.out.println(code + \" 쿠폰을 사용합니다.\");\n    }\n}\n\npackage coupon;\n\nimport framework.Factory;\nimport framework.Product;\n\npublic class CouponFactory extends Factory {\n    private int count = 0;\n\n    @Override\n    protected Product createProduct(String code) {\n        return new Coupon(code);\n    }\n\n    @Override\n    protected void registerProduct(Product product) {\n        count++;\n    }\n\n    public int getCount() {\n        return count;\n    }\n}\n\n// Main\nFactory factory = new CouponFactory();\nProduct c = factory.create(\"WELCOME10\");\nc.use();",
  "kw": [
   "extends Product",
   "extends Factory",
   "createProduct",
   "registerProduct",
   "use"
  ],
  "exp": "IDCard 예제와 똑같은 모양이에요. 새 패키지에서 framework를 import해 Product·Factory를 상속하고, 추상 메서드만 구현하면 돼요. Main은 <code>factory.create(...)</code>만 쓰니 생성 절차도 그대로예요."
 },
 {
  "n": 175,
  "ch": 4,
  "lv": 1,
  "t": "mc",
  "q": "Builder 패턴을 가장 잘 설명한 것은?",
  "choices": [
   "같은 인스턴스를 여러 곳에서 공유해 메모리 사용량을 줄인다",
   "구조를 가진 복잡한 인스턴스를 부분부터 단계를 밟아 조립해 간다",
   "어느 시점의 인스턴스 상태를 저장해 두었다가 나중에 되돌린다",
   "인스턴스를 만드는 공장을 Template Method 패턴으로 구성한다"
  ],
  "ans": 1,
  "exp": "빌딩을 지을 때 지반을 다지고, 뼈대를 만들고, 아래에서 위로 조금씩 만들어 가듯이, 복잡한 구조물은 단숨에 완성하기 어려워요. 전체를 구성하는 각 부분을 만들고 <b>단계를 밟아 가며</b> 만드는 것이 Builder 패턴이에요."
 },
 {
  "n": 176,
  "ch": 4,
  "lv": 1,
  "t": "mc",
  "q": "교안 예제에서 Builder 패턴으로 만드는 ‘문서’의 구조로 옳은 것은?",
  "choices": [
   "문자열 한 개와 그림 몇 개를 포함한다",
   "제목 없이 항목만 몇 개 포함한다",
   "타이틀 몇 개, 문자열 한 개, 표 몇 개를 포함한다",
   "타이틀 한 개, 문자열 몇 개, 항목 몇 개를 포함한다"
  ],
  "ans": 3,
  "exp": "예제의 문서는 <b>타이틀을 한 개</b>, <b>문자열을 몇 개</b>, <b>항목을 몇 개</b> 포함해요. Director의 construct가 이 순서로 Builder의 메서드를 불러 문서를 만들어요."
 },
 {
  "n": 177,
  "ch": 4,
  "lv": 1,
  "t": "mc",
  "q": "교안 예제(표 7-1)의 클래스와 설명을 바르게 짝지은 것은?",
  "choices": [
   "Builder: 하나의 문서를 만드는 클래스 · Director: 문서를 구성하는 메서드를 규정한 추상 클래스",
   "Builder: 동작 테스트용 클래스 · Director: 문서를 파일에 저장하는 클래스",
   "Builder: 문서를 구성하는 메서드를 규정한 추상 클래스 · Director: 하나의 문서를 만드는 클래스",
   "Builder: HTML 파일로 문서를 만드는 클래스 · Director: 텍스트로 문서를 만드는 클래스"
  ],
  "ans": 2,
  "exp": "Builder는 문서를 구성하기 위한 메서드를 규정한 <b>추상 클래스</b>, Director는 그 메서드로 <b>하나의 문서를 만드는</b> 클래스예요. TextBuilder는 텍스트(일반 문자열), HTMLBuilder는 HTML 파일로 문서를 만들고, Main은 동작 테스트용이에요."
 },
 {
  "n": 178,
  "ch": 4,
  "lv": 1,
  "t": "mc",
  "q": "Builder 추상 클래스(리스트 7-1)에 선언된 메서드가 <b>아닌</b> 것은?",
  "choices": [
   "close",
   "makeTitle",
   "makeItems",
   "construct"
  ],
  "ans": 3,
  "exp": "Builder에는 makeTitle, makeString, makeItems, close가 있어요. 각각 제목, 문자열, 항목을 문서 안에 구축하고, close는 문서를 완성해요. <code>construct</code>는 Director의 메서드예요(construct = ‘구축하다’).",
  "code": "public abstract class Builder {\n    public abstract void makeTitle(String title);\n    public abstract void makeString(String str);\n    public abstract void makeItems(String[] items);\n    public abstract void close();\n}"
 },
 {
  "n": 179,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "Director 생성자의 인수는 Builder형이에요. 실제로 전달되는 것은?",
  "choices": [
   "TextBuilder 등 Builder 하위 클래스의 인스턴스",
   "Builder 클래스가 저장된 소스 파일의 이름",
   "new Builder()로 만든 Builder 자체의 인스턴스",
   "construct 메서드가 미리 만든 문서 문자열"
  ],
  "ans": 0,
  "exp": "Builder는 추상 클래스라서 인스턴스를 만들 수 없어요. 그래서 실제로는 하위 클래스의 인스턴스가 전달되고, <b>어떤 하위 클래스를 주느냐에 따라</b> Director가 만들 구체적인 문서 형식이 정해져요."
 },
 {
  "n": 180,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "Director의 construct 메서드가 사용하는 것은?",
  "choices": [
   "TextBuilder의 getTextResult와 HTMLBuilder의 getHTMLResult",
   "Builder에서 선언된 메서드뿐이다",
   "Main 클래스의 usage 메서드",
   "StringBuilder의 append를 직접 호출한다"
  ],
  "ans": 1,
  "exp": "construct는 builder.makeTitle → makeString → makeItems → … → close를 차례로 불러요. 쓰는 건 <b>Builder에서 선언된 메서드뿐</b>이에요. 그래서 Director는 실제로 동작하는 것이 TextBuilder인지 HTMLBuilder인지 의식하지 않아요."
 },
 {
  "n": 181,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "Builder의 메서드 호출을 출력하는 LogBuilder를 Director에 넘겼어요. 다음 construct를 실행하면 출력은? (줄바꿈은 / 로 표시)",
  "choices": [
   "T:Menu / S:Drink / I:2 / C",
   "T:Menu / S:Drink / C",
   "T:Menu / I:2 / S:Drink / C",
   "C / I:2 / S:Drink / T:Menu"
  ],
  "ans": 0,
  "exp": "Director가 정한 순서 그대로 Builder의 메서드가 불려요. 문서를 <b>어떤 순서로</b> 조립할지는 Director가, 각 부분을 <b>어떻게</b> 표현할지는 ConcreteBuilder가 정해요(Java 21로 실행해 확인).",
  "code": "class LogBuilder extends Builder {\n    public void makeTitle(String t) { System.out.println(\"T:\" + t); }\n    public void makeString(String s) { System.out.println(\"S:\" + s); }\n    public void makeItems(String[] items) { System.out.println(\"I:\" + items.length); }\n    public void close() { System.out.println(\"C\"); }\n}\n// Director의 construct\nbuilder.makeTitle(\"Menu\");\nbuilder.makeString(\"Drink\");\nbuilder.makeItems(new String[]{\"Tea\", \"Coffee\"});\nbuilder.close();"
 },
 {
  "n": 182,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "앞 문제와 같은 construct에 <b>TextBuilder</b>를 넘기고 getTextResult()를 출력하면 결과는? (빈 줄은 ∅, 줄바꿈은 / 로 표시)",
  "choices": [
   "==… / Menu / ∅ / Drink / ∅ / - Tea / - Coffee / ∅ / ==…",
   "&lt;h1&gt;Menu&lt;/h1&gt; / &lt;p&gt;Drink&lt;/p&gt; / &lt;li&gt;Tea&lt;/li&gt; / &lt;li&gt;Coffee&lt;/li&gt;",
   "==… / [Menu] / ■Drink /  ·Tea /  ·Coffee / ==… / ∅ / ∅ / ∅",
   "==… / [Menu] / ∅ / ■Drink / ∅ /  ·Tea /  ·Coffee / ∅ / ==…"
  ],
  "ans": 3,
  "exp": "makeTitle은 ‘=’ 줄 다음에 <code>[제목]</code>과 빈 줄, makeString은 <code>■문자열</code>과 빈 줄, makeItems는 항목마다 <code> ·항목</code>을 쓰고 마지막에 빈 줄, close는 ‘=’ 줄을 덧붙여요(Java 21로 실행해 확인). ②는 HTMLBuilder 쪽 모양이에요."
 },
 {
  "n": 183,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "HTMLBuilder에서 <code>getHTMLResult()</code>가 돌려주는 것과, Director로 예제 문서를 만든 뒤의 값은?",
  "choices": [
   "HTML 문서 전체 문자열 · \"<!DOCTYPE html>…\"",
   "만든 HTML 파일의 파일 이름 · \"Greeting.html\"",
   "문서의 제목 · \"Greeting\"",
   "만든 HTML 파일의 파일 이름 · \"untitled.html\""
  ],
  "ans": 1,
  "exp": "HTMLBuilder는 makeTitle에서 <code>filename = title + \".html\";</code>로 파일 이름을 정하고(초깃값은 \"untitled.html\"), close에서 FileWriter로 파일을 써요. 작성한 결과는 HTML 파일의 <b>파일 이름</b>으로 돌려줘요. 그래서 Main은 ‘HTML파일 Greeting.html이 작성되었습니다.’를 출력해요(Java 21로 확인)."
 },
 {
  "n": 184,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "TextBuilder와 HTMLBuilder가 결과를 돌려주는 메서드에 대한 설명으로 옳은 것은?",
  "choices": [
   "둘 다 Builder에 선언된 getResult()를 오버라이드했다",
   "둘 다 close()의 반환값으로 결과를 돌려준다",
   "각자 다른 메서드이며, Builder에는 선언되어 있지 않다",
   "Director의 construct가 결과를 직접 반환해 준다"
  ],
  "ans": 2,
  "exp": "결과의 형태가 ConcreteBuilder마다 달라서(텍스트 문자열, 파일 이름) 각자 고유한 메서드를 가져요. 그래서 Main은 Director에 넘긴 <b>그 ConcreteBuilder 변수</b>(textbuilder, htmlbuilder)로 결과를 받아요. 이것이 Builder 역과 ConcreteBuilder 역의 getResult 차이예요."
 },
 {
  "n": 185,
  "ch": 4,
  "lv": 1,
  "t": "mc",
  "q": "Main(리스트 7-5)에서 <code>java Main text</code>로 실행했을 때 일어나는 일로 옳은 것은?",
  "choices": [
   "TextBuilder를 Director에 넘겨 construct한다",
   "HTMLBuilder를 Director에 넘겨 HTML 파일을 만든다",
   "usage()로 사용 방법만 화면에 출력하고 끝낸다",
   "Main이 TextBuilder의 메서드를 하나씩 직접 부른다"
  ],
  "ans": 0,
  "exp": "커맨드 라인에서 text를 지정하면 TextBuilder를, html을 지정하면 HTMLBuilder를 Director 생성자에 전달해요. 인수 개수가 1이 아니거나 다른 값이면 usage()를 출력하고 종료해요."
 },
 {
  "n": 186,
  "ch": 4,
  "lv": 1,
  "t": "mc",
  "q": "Builder 패턴의 역할과 교안 예제 클래스를 바르게 짝지은 것은?",
  "choices": [
   "Builder = Director · ConcreteBuilder = Builder · Director = Main · Client = TextBuilder",
   "Builder = Main · ConcreteBuilder = Director · Director = Builder · Client = HTMLBuilder",
   "Builder = TextBuilder · ConcreteBuilder = HTMLBuilder · Director = Main · Client = Director",
   "Builder = Builder · ConcreteBuilder = TextBuilder, HTMLBuilder · Director = Director · Client = Main"
  ],
  "ans": 3,
  "exp": "<b>Builder</b>(건축가)는 인스턴스의 각 부분을 만드는 인터페이스(API)를 정하고, <b>ConcreteBuilder</b>(구체적인 건축가)는 그것을 구현하며 최종 결과를 얻는 메서드를 가져요. <b>Director</b>(감독관)는 Builder의 API로 인스턴스를 만들고, <b>Client</b>(의뢰인)는 Builder 패턴을 이용해요."
 },
 {
  "n": 187,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "Director 역에 대한 설명으로 옳은 것은?",
  "choices": [
   "ConcreteBuilder에 의존하지 않고 Builder의 메서드만 쓴다",
   "Builder의 하위 클래스로서 문서의 각 부분을 직접 만들어 낸다",
   "ConcreteBuilder마다 다른 if문을 두어 처리 방식을 바꿔 준다",
   "최종 결과를 얻는 getResult 메서드를 자기가 직접 구현한다"
  ],
  "ans": 0,
  "exp": "Director는 ConcreteBuilder가 무엇이든 잘 작동하도록 <b>Builder의 메서드만</b> 사용해요. 그래서 TextBuilder를 주든 HTMLBuilder를 주든 그대로 동작해요."
 },
 {
  "n": 188,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "GoF 책과 교안의 Client 역에 대한 설명으로 옳은 것은?",
  "choices": [
   "GoF 책에는 포함되지 않지만, 교안에서는 Main이 맡는다",
   "GoF 책에서는 Client 역이 Director 역을 대신 맡는다",
   "교안 예제에는 Client 역을 맡는 클래스가 하나도 없다",
   "Client 역은 반드시 Builder 역을 상속해서 만든다"
  ],
  "ans": 0,
  "exp": "교안: Client(의뢰인) 역은 Builder 패턴을 이용해요(GoF 책에서는 Client 역이 Builder 패턴 안에 포함되지 않아요). 예제에서는 Main 클래스가 이 역할을 맡았어요."
 },
 {
  "n": 189,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "Builder 패턴의 시퀀스 다이어그램(그림 7-7)의 흐름으로 옳은 것은?",
  "choices": [
   "Director: new → Client: buildPart → Director: getResult로 출력",
   "ConcreteBuilder: new Director → Director: Client 호출 → 반환",
   "Client: new·construct → Director: buildPart → Client: getResult",
   "Client: buildPart 직접 호출 → construct로 마무리 → 출력"
  ],
  "ans": 2,
  "exp": "Client는 ConcreteBuilder를 만들어 Director에게 주고 construct만 불러요. 부분 조립(buildPart)은 Director가 하고, 다 만들어진 결과는 Client가 ConcreteBuilder의 getResult로 받아요."
 },
 {
  "n": 190,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "Builder 패턴과 Template Method 패턴의 차이로 옳은 것은?",
  "choices": [
   "Builder는 하위가 상위를, TM은 Director가 Builder를 제어한다",
   "Builder는 인스턴스를 만들지 않고 TM만 인스턴스를 만든다",
   "Builder는 Director가 Builder를, TM은 상위가 하위를 제어한다",
   "두 패턴 모두 상위 클래스가 하위 클래스를 제어하므로 같다"
  ],
  "ans": 2,
  "exp": "둘 다 ‘처리 순서(뼈대)’와 ‘구체적인 처리’를 나누지만, Template Method는 <b>상속</b>(상위 → 하위)으로, Builder는 <b>위임</b>(Director가 가진 builder 필드에게 맡김)으로 제어해요."
 },
 {
  "n": 191,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "Builder의 관련 패턴 설명으로 <b>틀린</b> 것은?",
  "choices": [
   "Facade 패턴의 Facade 역은 Builder 역을 상속해서 만들어야 한다",
   "Builder 패턴으로 만들어진 생성물은 Composite 패턴이 되는 경우가 있다",
   "Director 역은 Builder의 복잡한 메서드를 조합해 간단한 API(construct)를 외부에 제공한다",
   "Builder와 Abstract Factory는 모두 복잡한 인스턴스를 생성한다"
  ],
  "ans": 0,
  "exp": "Facade와의 관계는 ‘비슷한 역할’이지 상속이 아니에요. Director가 Builder의 복잡한 메서드를 조합해 construct라는 간단한 API를 주는 것처럼, Facade 역은 내부 모듈을 조합해 간단한 API를 외부에 제공해요."
 },
 {
  "n": 192,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "교안 ‘누가 무엇을 알고 있는가?’의 내용으로 옳은 것은?",
  "choices": [
   "Main은 Builder 메서드를, Director는 실제 Builder 하위 클래스를 모른다",
   "Director는 Main이 어떤 커맨드 라인 인수를 받았는지 알고 있다",
   "Main은 Builder 메서드를 직접 부르고, Director는 TextBuilder만 안다",
   "Builder는 자신을 쓰는 Director의 construct 호출 순서를 알고 있다"
  ],
  "ans": 0,
  "exp": "Main은 Director의 construct만 호출해요. Director는 Builder의 메서드로 문서를 만들지만 그게 TextBuilder인지 HTMLBuilder인지 몰라요. ‘<b>모르기에 교체할 수 있기 때문</b>’에 이게 좋은 일이에요. 모르기 때문에 교체가 가능하고, 교체되기 때문에 부품으로서의 가치가 높아요(교체 가능성)."
 },
 {
  "n": 193,
  "ch": 4,
  "lv": 3,
  "t": "mc",
  "q": "교안이 설명한 의존성 주입(Dependency Injection)에 해당하는 것은?",
  "choices": [
   "TextBuilder가 Director를 상속해 construct를 물려받는다",
   "Director 안에서 new TextBuilder()로 직접 만들어 쓴다",
   "Builder형 생성자 인수로 TextBuilder 인스턴스를 건넨다",
   "Main이 Director 없이 Builder의 메서드를 직접 부른다"
  ],
  "ans": 2,
  "exp": "‘소스 코드에는 쓰여 있지 않지만, 실제로는 이 인스턴스를 이용해(의존해) 동작해 주세요’라는 의미를 담아 인스턴스를 건네는 방법이 의존성 주입(DI)이에요. 글 쓰는 사람에게 ‘자, 이걸 써서 써 줘’라고 필기구(연필인지 볼펜인지는 건네는 시점에 결정)를 건네는 것과 비슷해요. 클래스 간 결합도를 낮추고 재사용성을 높여요."
 },
 {
  "n": 194,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "교안 ‘설계 시 결정할 수 있는 것과 결정할 수 없는 것’에서 Builder 클래스에 요구하는 것은?",
  "choices": [
   "구축에 필요·충분한 메서드만, 형식 고유의 메서드는 빼고 선언한다",
   "TextBuilder와 HTMLBuilder에만 필요한 메서드도 모두 Builder에 넣는다",
   "앞으로 생길 모든 문서 형식을 예상해 메서드를 미리 수백 개 선언한다",
   "메서드를 최소로 줄이려고 close 하나만 선언하고 나머지는 하위에 둔다"
  ],
  "ans": 0,
  "exp": "Director에게 주어지는 도구는 Builder가 제공하므로 무엇을 준비하는지가 중요해요. 앞으로 늘어날지도 모르는 하위 클래스(XXXXBuilder)의 요구에도 대응해야 하지만, 설계자는 신이 아니라서 모든 미래를 예상할 수는 없어요. 가까운 미래에 예상되는 변화에 견딜 수 있도록 설계해요."
 },
 {
  "n": 195,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "교안 ‘소스를 읽고 수정하는 방법’에서 Builder 패턴 코드를 읽는 순서로 권하는 것은?",
  "choices": [
   "Main만 읽고 바로 HTMLBuilder의 파일 쓰기 부분만 고친다",
   "Builder 추상 클래스 하나만 읽으면 전체를 충분히 이해한다",
   "가장 긴 클래스부터 읽고 짧은 클래스는 모두 건너뛴다",
   "Director로 사용법을 익힌 뒤 ConcreteBuilder를 읽는다"
  ],
  "ans": 3,
  "exp": "추상 클래스만 살펴봐서는 정보가 많지 않아요(메서드 이름 등으로 단서는 얻지만요). Director의 소스로 Builder의 사용법(호출 방법)을 이해하고, 그다음 ConcreteBuilder를 읽어 추상 메서드에 어떤 동작이 기대되는지 알 수 있어요. @Override도 단서가 돼요."
 },
 {
  "n": 196,
  "ch": 4,
  "lv": 3,
  "t": "mc",
  "q": "Director가 실수로 TextBuilder 고유의 메서드를 직접 호출하도록 고치면 생기는 문제로 가장 알맞은 것은?",
  "choices": [
   "HTMLBuilder로 바꿨을 때 제대로 동작하지 않을 수 있다",
   "TextBuilder의 출력 결과가 HTML 형식으로 바뀌어 버린다",
   "Builder 추상 클래스를 더 이상 상속할 수 없게 된다",
   "Main에서 Director의 construct를 호출할 수 없게 된다"
  ],
  "ans": 0,
  "exp": "클래스의 역할을 이해하지 못하면 어느 클래스를 고칠지 판단을 잘못해요. Builder를 고치는 건 Director가 호출하는 메서드와 모든 하위 클래스에 영향을 미치는 일이고, Director가 TextBuilder에 의존하면 교체 가능성이 깨져요."
 },
 {
  "n": 197,
  "ch": 4,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 7-1] 예제 프로그램의 Builder 클래스(리스트 7-1)를 <b>인터페이스</b>로 변경하고, 그에 맞춰 다른 클래스를 수정하세요.",
  "answer": "// Builder: 인터페이스로\npublic interface Builder {\n    void makeTitle(String title);       // 인터페이스 메서드는 자동으로 public abstract\n    void makeString(String str);\n    void makeItems(String[] items);\n    void close();\n}\n\n// TextBuilder: extends → implements\npublic class TextBuilder implements Builder {\n    private StringBuilder sb = new StringBuilder();\n\n    @Override\n    public void makeTitle(String title) { ... }   // public 그대로 유지\n    ...\n}\n\n// HTMLBuilder도 같은 방식으로 implements Builder\npublic class HTMLBuilder implements Builder { ... }\n\n// Director와 Main은 그대로(Builder형 변수·인수는 인터페이스형으로도 동작)",
  "kw": [
   "interface Builder",
   "implements Builder",
   "public",
   "Director"
  ],
  "exp": "바꿀 곳은 Builder 선언과 하위 클래스의 <code>extends</code> → <code>implements</code>뿐이에요. 인터페이스의 메서드는 자동으로 public abstract라서, 구현 쪽 메서드에서 public을 빼면 ‘cannot implement … attempting to assign weaker access privileges’ 컴파일 에러가 나요(Java 21로 확인). Director·Main은 Builder라는 타입 이름만 쓰므로 고칠 필요가 없어요."
 },
 {
  "n": 198,
  "ch": 4,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 7-2] 예제 프로그램의 Director 클래스(리스트 7-2)의 construct 메서드를 자유롭게 수정하여 다른 문서를 만들어 보세요. 이때 TextBuilder나 HTMLBuilder를 수정할 필요가 전혀 없음을 확인해 보세요.",
  "answer": "public void construct() {\n    builder.makeTitle(\"Menu\");\n    builder.makeString(\"음료\");\n    builder.makeItems(new String[]{\n        \"Tea\",\n        \"Coffee\",\n    });\n    builder.makeString(\"디저트\");\n    builder.makeItems(new String[]{\n        \"Cake\",\n        \"Cookie\",\n    });\n    builder.close();\n}\n// → java Main text 로 텍스트 메뉴판, java Main html 로 Menu.html이 만들어진다.\n//   TextBuilder, HTMLBuilder는 한 줄도 고치지 않았다.",
  "kw": [
   "construct",
   "makeTitle",
   "makeString",
   "makeItems",
   "close",
   "수정하지 않"
  ],
  "exp": "문서의 <b>내용·순서</b>는 Director가, 각 부분의 <b>표현 형식</b>은 ConcreteBuilder가 맡기 때문이에요. 같은 construct로 텍스트와 HTML 두 형식이 동시에 바뀌는 것도 확인해 보세요."
 },
 {
  "n": 199,
  "ch": 4,
  "lv": 3,
  "t": "self",
  "q": "[교안 문제 7-3] Builder 클래스(리스트 7-1)의 하위 클래스로서 ConcreteBuilder 역할을 할 수 있는 클래스를 작성하세요. 텍스트, HTML 파일 이외에 소재는 자유예요. (예: 마크다운 문서를 만드는 MarkdownBuilder)",
  "answer": "public class MarkdownBuilder extends Builder {\n    private StringBuilder sb = new StringBuilder();\n\n    @Override\n    public void makeTitle(String title) {\n        sb.append(\"# \").append(title).append(\"\\n\\n\");\n    }\n\n    @Override\n    public void makeString(String str) {\n        sb.append(\"## \").append(str).append(\"\\n\\n\");\n    }\n\n    @Override\n    public void makeItems(String[] items) {\n        for (String s : items) {\n            sb.append(\"- \").append(s).append(\"\\n\");\n        }\n        sb.append(\"\\n\");\n    }\n\n    @Override\n    public void close() {\n    }\n\n    public String getMarkdownResult() {\n        return sb.toString();\n    }\n}\n\n// Main\nMarkdownBuilder mb = new MarkdownBuilder();\nDirector director = new Director(mb);\ndirector.construct();\nSystem.out.println(mb.getMarkdownResult());",
  "kw": [
   "extends Builder",
   "makeTitle",
   "makeString",
   "makeItems",
   "close",
   "getResult"
  ],
  "exp": "Builder의 네 추상 메서드를 모두 구현하고, 결과를 얻는 메서드를 하나 더 두면 돼요. Director·Builder는 고치지 않아요. 마크다운, CSV, JSON, 콘솔 표 등 무엇이든 좋아요(마크다운 예는 Java 21로 실행해 확인)."
 },
 {
  "n": 200,
  "ch": 4,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 7-4] TextBuilder 클래스(리스트 7-3)에서 문서를 구축해 가는 필드 sb가 String 클래스가 아니라 StringBuilder 클래스로 되어 있는 이유는 무엇일까요? 혹시 String을 사용하면 뭔가 곤란한 점이 있을까요?",
  "answer": "String은 불변(immutable) 객체라 한 번 만들면 내용을 바꿀 수 없다.\n그래서 s = s + \"...\"; (또는 s += \"...\")를 할 때마다\n기존 문자열 + 덧붙일 문자열을 복사한 '새 String 인스턴스'가 만들어지고, 예전 것은 버려진다.\n\nTextBuilder는 makeTitle, makeString, makeItems, close에서 문자열을 계속 덧붙이므로\nString을 쓰면 덧붙일 때마다 새 인스턴스 생성·복사가 일어나\n문서가 길어질수록 시간과 메모리가 낭비된다.\n\nStringBuilder는 내부 버퍼를 직접 늘려 가며 append하므로(같은 인스턴스를 계속 수정)\n문자열을 조금씩 쌓아 가는 '구축' 작업에 적합하다. 결과는 마지막에 toString()으로 얻는다.\n(String으로 써도 결과는 같지만 효율이 나쁘다.)",
  "kw": [
   "불변",
   "새",
   "인스턴스",
   "append",
   "효율"
  ],
  "exp": "<code>s += \"a\"</code> 전후의 s는 서로 다른 인스턴스지만, <code>sb.append(\"a\")</code> 전후의 sb는 같은 인스턴스예요(Java 21로 실행해 확인). 이름부터 ‘StringBuilder’, 문자열판 Builder예요."
 },
 {
  "n": 201,
  "ch": 4,
  "lv": 2,
  "t": "mc",
  "q": "다음 코드의 출력으로 알맞은 것은?",
  "choices": [
   "false true 0 a",
   "false false 1 a",
   "true true 0 a",
   "true false 0 a"
  ],
  "ans": 0,
  "exp": "String은 불변이라 <code>s += \"a\"</code>를 하면 <b>새 인스턴스</b>가 만들어지고 before는 여전히 빈 문자열(길이 0)을 가리켜요. StringBuilder의 append는 <b>같은 인스턴스</b>를 고쳐요(Java 21로 실행해 확인). 문제 7-4의 답이 여기 있어요.",
  "code": "String s = \"\";\nStringBuilder sb = new StringBuilder();\nString before = s;\ns += \"a\";\nStringBuilder sbBefore = sb;\nsb.append(\"a\");\nSystem.out.println((before == s) + \" \" + (sbBefore == sb) + \" \" + before.length() + \" \" + sb);"
 },
 {
  "n": 202,
  "ch": 4,
  "lv": 3,
  "t": "mc",
  "q": "(교안 밖) 실무 자바에서 자주 보는 다음 코드도 ‘Builder’라고 불러요. 교안 Builder 패턴과 비교한 설명으로 옳은 것은?",
  "choices": [
   "Director 없이 Client가 메서드를 이어 불러 직접 조립한다",
   "생성자 인수가 적을 때만 쓰며 Builder와는 관계가 없다",
   "build()를 부르기 전에 Pizza 인스턴스가 이미 완성돼 있다",
   "교안 Builder처럼 Director가 반드시 있어야 동작한다"
  ],
  "ans": 0,
  "exp": "『Effective Java』에서 소개하는 방식으로, 생성자 인수가 많을 때 ‘무엇을 어떤 값으로 넣는지’ 읽기 쉽게 조립해요. ‘복잡한 인스턴스를 단계적으로 조립한다’는 생각은 같지만, GoF의 Director·여러 ConcreteBuilder 구조와는 달리 <b>Client가 직접 조립 순서를 정해요</b>.",
  "code": "Pizza pizza = new Pizza.Builder(\"L\")\n        .cheese(true)\n        .topping(\"bacon\")\n        .build();"
 },
 {
  "n": 203,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "다음 상황에 가장 알맞은 패턴은?<br>“주문서를 화면용 HTML, 이메일용 텍스트, 인쇄용 PDF로 만들어야 한다. 주문서에 들어갈 내용과 순서는 같고 표현 형식만 다르다.”",
  "choices": [
   "Factory Method",
   "Singleton",
   "Flyweight",
   "Builder"
  ],
  "ans": 3,
  "exp": "내용·순서(Director의 construct)는 하나로 두고, 표현 형식마다 ConcreteBuilder(HtmlBuilder, TextBuilder, PdfBuilder)를 바꿔 끼우면 돼요. 교안 예제의 TextBuilder·HTMLBuilder와 같은 구조예요."
 },
 {
  "n": 204,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "다음 상황에 가장 알맞은 패턴은?<br>“결제 프레임워크는 ‘결제 수단을 만들고 → 검증·등록한다’는 절차를 고정하고, 카드·계좌이체 등 실제 결제 수단 클래스는 앞으로 계속 늘어난다. 프레임워크 코드는 고치고 싶지 않다.”",
  "choices": [
   "Abstract Factory",
   "Factory Method",
   "Prototype",
   "Memento"
  ],
  "ans": 1,
  "exp": "생성 절차(create = createProduct → registerProduct)는 상위 클래스가 정하고, 실제로 어떤 클래스를 new할지는 하위 클래스(CardFactory 등)가 정해요. framework 패키지는 구체 클래스에 의존하지 않아요."
 },
 {
  "n": 205,
  "ch": 14,
  "lv": 3,
  "t": "mc",
  "q": "Factory Method와 Builder의 비교로 옳은 것은?",
  "choices": [
   "FM은 상속으로 하위에 맡기고, Builder는 Director에 위임한다",
   "Builder는 생성 패턴이고, Factory Method는 행위 패턴이다",
   "두 패턴 모두 인스턴스가 하나만 존재하도록 보장해 준다",
   "FM은 Director가 Builder를, Builder는 상위가 하위를 제어한다"
  ],
  "ans": 0,
  "exp": "Factory Method는 Template Method를 생성에 응용한 것이라 <b>상위 클래스가 하위 클래스를 제어</b>해요. Builder는 Director가 builder 필드에 일을 시키는 <b>위임</b> 구조예요. 둘 다 GoF의 생성 패턴이에요."
 },
 {
  "n": 206,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "교안 일곱 패턴 중 GoF 분류가 <b>생성 패턴</b>인 것을 모두 고른 것은?",
  "choices": [
   "Builder, Flyweight, Observer, Factory Method",
   "Factory Method, Builder, Observer, Memento",
   "Factory Method, Singleton, Prototype, Builder",
   "Singleton, Prototype, Flyweight, Memento"
  ],
  "ans": 2,
  "exp": "생성 패턴: Factory Method, Singleton, Prototype, Builder(+Abstract Factory). 구조 패턴: Flyweight. 행위 패턴: Observer, Memento(+Template Method 등)."
 },
 {
  "n": 207,
  "ch": 14,
  "lv": 3,
  "t": "mc",
  "q": "‘교체 가능성’이 드러난 장면으로 짝이 <b>맞지 않는</b> 것은?",
  "choices": [
   "Builder: Director는 TextBuilder 대신 HTMLBuilder를 받아도 그대로다",
   "Observer: NumberGenerator는 새 ConcreteObserver를 추가해도 그대로다",
   "Factory Method: framework는 IDCardFactory 대신 TelevisionFactory를 써도 그대로다",
   "Singleton: getInstance가 부를 때마다 다른 하위 클래스 인스턴스를 돌려준다"
  ],
  "ans": 3,
  "exp": "Singleton의 getInstance는 <b>항상 같은 인스턴스</b>를 돌려줘요. 나머지는 모두 ‘구체 클래스가 아니라 추상 클래스·인터페이스에 의존하므로 구체 클래스를 갈아 끼워도 그대로 동작한다’는 같은 원리예요."
 },
 {
  "n": 208,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "Bridge 패턴이 다리를 놓아 연결하는 두 장소는?",
  "choices": [
   "프레임워크 패키지와 이름 없는 패키지",
   "인터페이스와 그것을 구현한 익명 클래스",
   "상위 클래스와 하위 클래스의 생성자",
   "기능의 클래스 계층과 구현의 클래스 계층"
  ],
  "ans": 3,
  "exp": "bridge는 ‘다리’라는 뜻이에요. 현실의 다리가 강 양쪽을 연결하듯, Bridge 패턴은 <b>기능의 클래스 계층</b>과 <b>구현의 클래스 계층</b>을 연결해요. 교안 부제도 ‘기능 계층과 구현 계층을 나눈다’예요."
 },
 {
  "n": 209,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "‘기능의 클래스 계층’을 만드는 목적으로 알맞은 것은?",
  "choices": [
   "인스턴스를 하나만 만들도록 생성자를 막아 두려고",
   "같은 인스턴스를 여러 곳에서 공유해 메모리를 아끼려고",
   "상위의 추상 메서드를 하위 클래스에서 구현하려고",
   "상위 클래스의 기본 기능에 새 기능을 덧붙이려고"
  ],
  "ans": 3,
  "exp": "Something에 새로운 기능(메서드)을 추가하고 싶을 때 하위 클래스 SomethingGood을 만들어요. 상위 클래스는 기본 기능을 가지고, 하위 클래스에서 새로운 기능을 추가해요. ③은 ‘구현의 클래스 계층’ 이야기예요."
 },
 {
  "n": 210,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "‘구현의 클래스 계층’에 대한 설명으로 옳은 것은?",
  "choices": [
   "상위는 기본 기능을 갖고, 하위는 새 메서드를 덧붙인다",
   "하위가 상위의 메서드를 지우고 새 이름으로 바꿔 쓴다",
   "상위는 추상 메서드로 API를 정하고, 하위가 구현한다",
   "상위와 하위가 같은 메서드를 각자 따로 새로 정의한다"
  ],
  "ans": 2,
  "exp": "Template Method(Part 3)에서 본 역할 분담이에요. 상위 클래스(AbstractClass)는 추상 메서드로 인터페이스(API)를 규정하고, 하위 클래스(ConcreteClass)는 구상 메서드로 그 API를 구현해요. 새 메서드를 늘리려는 게 아니라 <b>역할 분담</b>을 위한 계층이에요."
 },
 {
  "n": 211,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "하위 클래스를 만들 때 스스로에게 던져야 할 질문으로 교안이 강조한 것은?",
  "choices": [
   "‘나는 기능을 추가하려 하는가, 구현하려 하는가?’",
   "‘이 클래스를 복사해서 써도 되는가, 공유해야 하는가?’",
   "‘이 클래스의 상태를 저장했다가 되돌려야 하는가?’",
   "‘이 클래스의 인스턴스는 하나만 있어야 하는가?’"
  ],
  "ans": 0,
  "exp": "클래스 계층이 하나라면 기능 계층과 구현 계층이 한 구조 안에 혼재하게 돼요. 그러면 계층이 복잡해지고 하위 클래스를 어디에 만들어야 할지 망설여져요. 그래서 두 계층을 <b>독립된 두 클래스 계층으로 나누고</b>, 그 사이에 다리를 놓아요. 📝 필기: ‘어떻게 구분하나? 기능 vs 구현’"
 },
 {
  "n": 212,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "교안 예제의 클래스를 ‘다리의 어느 쪽인가’로 바르게 나눈 것은?",
  "choices": [
   "기능: Display, DisplayImpl · 구현: CountDisplay, StringDisplayImpl",
   "기능: Display, CountDisplay · 구현: DisplayImpl, StringDisplayImpl",
   "기능: CountDisplay, StringDisplayImpl · 구현: Display, DisplayImpl",
   "기능: DisplayImpl, StringDisplayImpl · 구현: Display, CountDisplay"
  ],
  "ans": 1,
  "exp": "표 9-1이에요. Display(‘표시한다’)와 CountDisplay(‘지정 횟수만큼 표시한다’ 기능 추가)가 기능의 클래스 계층, DisplayImpl(‘표시한다’)과 StringDisplayImpl(‘문자열로 표시한다’)이 구현의 클래스 계층이에요. Main은 동작 테스트용이에요."
 },
 {
  "n": 213,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "Display 클래스에서 두 클래스 계층의 ‘다리’ 역할을 하는 것은?",
  "choices": [
   "Display의 하위 클래스 CountDisplay",
   "private DisplayImpl impl 필드",
   "open, print, close 세 메서드",
   "public final void display() 메서드"
  ],
  "ans": 1,
  "exp": "impl은 implementation(구현)의 줄임말이에요. 생성자로 받은 ‘구현’ 인스턴스가 impl 필드에 저장되고, 이후 처리에 쓰여요. <b>이 필드가 두 클래스 계층의 다리</b>가 돼요. 📝 세미나 필기: ‘IV에 저장’, ‘밖에서 안으로’(주입).",
  "code": "public class Display {\n    private DisplayImpl impl;\n    public Display(DisplayImpl impl) {\n        this.impl = impl;\n    }\n    ...\n}"
 },
 {
  "n": 214,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "Display의 open, print, close가 하는 일로 옳은 것은?",
  "choices": [
   "각각 DisplayImpl을 새로 new해서 표시를 맡긴 뒤 버린다",
   "각각 impl의 rawOpen, rawPrint, rawClose를 부른다",
   "각각 하위 클래스 CountDisplay의 메서드를 차례로 부른다",
   "각각 테두리, 문자열, 테두리를 System.out으로 직접 찍는다"
  ],
  "ans": 1,
  "exp": "open은 표시의 전처리, print는 표시 그 자체, close는 표시의 후처리예요. 이 메서드들을 실현하려고 impl 필드의 구현 메서드를 써요. 즉 Display의 API가 DisplayImpl의 API로 <b>변환</b>돼요. 교안은 이것을 ‘일을 하라고 했더니 모두 impl에 떠넘기고 있다’, 즉 <b>위임</b>이라고 해요."
 },
 {
  "n": 215,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "Display의 display()에 대한 설명으로 옳은 것은?",
  "choices": [
   "impl 필드를 새 인스턴스로 바꿔 끼운 뒤 표시하는 static 메서드다",
   "open·print·close로 ‘표시한다’를 실현하는 final 메서드다",
   "DisplayImpl에 선언된 추상 메서드라 하위가 꼭 구현해야 한다",
   "CountDisplay에서 오버라이드해 multiDisplay로 바꿔 쓰는 메서드다"
  ],
  "ans": 1,
  "exp": "<code>public final void display() { open(); print(); close(); }</code>예요. final이라 하위 클래스에서 오버라이드할 수 없어요(‘display() in … cannot override display() in Display’, Java 21로 확인). 📝 세미나 슬라이드: Display의 open·print·close·display 부분이 <b>Template Method</b>로 표시되어 있어요."
 },
 {
  "n": 216,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "CountDisplay의 multiDisplay가 사용하는 메서드는?",
  "choices": [
   "Main 클래스에 정의된 display 메서드",
   "StringDisplayImpl의 private 메서드 printLine",
   "DisplayImpl의 rawOpen, rawPrint, rawClose",
   "Display에서 상속받은 open, print, close"
  ],
  "ans": 3,
  "exp": "CountDisplay는 Display에 ‘지정 횟수만큼 표시한다’는 기능을 추가했어요. 상속받은 open, print, close만 써서 multiDisplay를 만들었으므로 <b>구현 쪽(raw…)을 직접 부르지 않아요</b>. 그래서 어떤 구현이 오든 그대로 동작해요.",
  "code": "public void multiDisplay(int times) {\n    open();\n    for (int i = 0; i < times; i++) {\n        print();\n    }\n    close();\n}"
 },
 {
  "n": 217,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "DisplayImpl의 rawOpen, rawPrint, rawClose는 Display의 어느 메서드에 대응하나요?",
  "choices": [
   "Display의 어느 메서드와도 대응하지 않는다",
   "각각 multiDisplay의 세 단계에 대응한다",
   "셋 모두 display 하나에 대응한다",
   "각각 open, print, close에 대응한다"
  ],
  "ans": 3,
  "exp": "DisplayImpl은 구현의 클래스 계층 최상위에 있는 추상 클래스예요. rawOpen, rawPrint, rawClose는 Display의 open, print, close에 각각 대응하며, 전처리·표시·후처리를 실행해요."
 },
 {
  "n": 218,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "StringDisplayImpl의 printLine이 width 필드를 쓰는 이유는?",
  "choices": [
   "문자열 길이만큼 ‘-’를 찍어 테두리 폭을 문자열에 맞추려고",
   "printLine을 부른 횟수를 세어서 표시 횟수를 제한하려고",
   "문자열을 width 글자씩 잘라서 여러 줄로 나눠 찍으려고",
   "화면 가로 크기를 알아내서 줄을 가운데로 정렬하려고"
  ],
  "ans": 0,
  "exp": "생성자에서 <code>this.width = string.length();</code>로 저장해 두고, printLine에서 ‘+’ 다음에 width개의 ‘-’, 마지막에 ‘+’를 찍어요. 교안 각주: 여기서는 간단히 하려고 한 문자가 화면에서 한 열을 차지한다고 가정했어요."
 },
 {
  "n": 219,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "다음 코드의 출력으로 알맞은 것은? (줄바꿈은 / 로 표시)",
  "choices": [
   "+--+",
   "+--+ / |Hi| / +--+",
   "아무것도 출력되지 않는다",
   "+--+ / +--+"
  ],
  "ans": 3,
  "exp": "multiDisplay(0)이면 for문이 한 번도 돌지 않아 print()가 불리지 않아요. 그래도 open()과 close()는 불리므로 테두리 두 줄만 나와요(Java 21로 실행해 확인).",
  "code": "new CountDisplay(new StringDisplayImpl(\"Hi\")).multiDisplay(0);"
 },
 {
  "n": 220,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "교안 Main(리스트 9-5)에서 <code>d3.multiDisplay(5)</code>는 되지만 <code>d2.multiDisplay(5)</code>는 안 되는 이유는?",
  "choices": [
   "d2에 넘긴 StringDisplayImpl이 multiDisplay를 모르기 때문에",
   "multiDisplay는 static 메서드라 인스턴스로 부를 수 없어서",
   "d2가 가리키는 인스턴스가 CountDisplay가 아니기 때문에",
   "d2의 변수 타입이 Display라서 multiDisplay가 보이지 않기 때문에"
  ],
  "ans": 3,
  "exp": "d2도 실제로는 CountDisplay 인스턴스지만 변수 타입이 <code>Display</code>예요. 컴파일러는 변수 타입으로 부를 수 있는 메서드를 정하므로 d2로는 display만 쓸 수 있어요. d3은 <code>CountDisplay</code>형 변수라 multiDisplay도 부를 수 있어요.",
  "code": "Display d1 = new Display(new StringDisplayImpl(\"Hello, Korea.\"));\nDisplay d2 = new CountDisplay(new StringDisplayImpl(\"Hello, World.\"));\nCountDisplay d3 = new CountDisplay(new StringDisplayImpl(\"Hello, Universe.\"));"
 },
 {
  "n": 221,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "다음 코드의 출력으로 알맞은 것은? (줄바꿈은 / 로 표시)",
  "choices": [
   "+---------------+ / |Hello, Universe.| / |Hello, Universe.| / +---------------+",
   "+----------------+ / |Hello, Universe.| / |Hello, Universe.| / +----------------+",
   "+----------------+ / |Hello, Universe.| / +----------------+ / |Hello, Universe.|",
   "|Hello, Universe.| / |Hello, Universe.| / +----------------+ / +----------------+"
  ],
  "ans": 1,
  "exp": "open(위 테두리) → print 두 번 → close(아래 테두리) 순서예요. \"Hello, Universe.\"는 16글자라 ‘-’가 16개예요. ①은 15개라 틀려요(Java 21로 실행해 확인).",
  "code": "CountDisplay d3 = new CountDisplay(new StringDisplayImpl(\"Hello, Universe.\"));\nd3.multiDisplay(2);"
 },
 {
  "n": 222,
  "ch": 6,
  "lv": 1,
  "t": "mc",
  "q": "Bridge 패턴의 역할과 교안 예제 클래스를 바르게 짝지은 것은?",
  "choices": [
   "Abstraction=CountDisplay · RefinedAbstraction=Display · Implementor=StringDisplayImpl · ConcreteImplementor=DisplayImpl",
   "Abstraction=DisplayImpl · RefinedAbstraction=StringDisplayImpl · Implementor=Display · ConcreteImplementor=CountDisplay",
   "Abstraction=Display · RefinedAbstraction=CountDisplay · Implementor=DisplayImpl · ConcreteImplementor=StringDisplayImpl",
   "Abstraction=Display · RefinedAbstraction=DisplayImpl · Implementor=CountDisplay · ConcreteImplementor=StringDisplayImpl"
  ],
  "ans": 2,
  "exp": "<b>Abstraction(추상화)</b>는 기능 계층 최상위로 Implementor의 메서드로 기본 기능만 기술해요. <b>RefinedAbstraction(개선된 추상화)</b>은 기능을 추가해요. <b>Implementor(구현자)</b>는 구현 계층 최상위로 Abstraction의 API를 구현할 메서드를 규정하고, <b>ConcreteImplementor(구체적인 구현자)</b>가 그것을 구현해요."
 },
 {
  "n": 223,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "Bridge 패턴의 클래스 다이어그램(그림 9-3)에서 두 계층을 중개하는 것은?",
  "choices": [
   "Implementor의 static 메서드",
   "ConcreteImplementor의 추상 메서드",
   "Abstraction의 impl 필드",
   "RefinedAbstraction의 생성자"
  ],
  "ans": 2,
  "exp": "왼쪽 두 개(Abstraction, RefinedAbstraction)가 기능의 클래스 계층, 오른쪽 두 개(Implementor, ConcreteImplementor)가 구현의 클래스 계층이에요. 이 두 계층을 <b>impl 필드</b>가 중개해요."
 },
 {
  "n": 224,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "교안 ‘분리해 두면 확장이 편해진다’에서 기능을 추가할 때 일어나는 일로 옳은 것은?",
  "choices": [
   "구현 계층의 모든 클래스에 새 기능 메서드를 추가해야 한다",
   "구현 계층은 그대로 두고, 새 기능을 모든 구현에서 쓴다",
   "기능 계층과 구현 계층을 하나의 클래스 계층으로 합쳐야 한다",
   "새 기능은 기존 구현 중 하나에서만 쓸 수 있고 나머지는 못 쓴다"
  ],
  "ans": 1,
  "exp": "기능을 추가하고 싶으면 기능의 클래스 계층에 클래스를 추가해요. 이때 구현의 클래스 계층은 전혀 수정할 필요가 없어요. 게다가 <b>새로 추가한 기능은 ‘모든 구현’에서 이용할 수 있어요</b>(교안에 ★ 표시)."
 },
 {
  "n": 225,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "실행 환경(A·B·C 버전 OS)에 따라 달라지는 부분을 Bridge로 다룰 때 옳은 설계는?",
  "choices": [
   "환경마다 기능 계층 전체를 복사해 A·B·C용 클래스를 따로 만든다",
   "환경마다 Main을 따로 만들고 나머지 클래스는 하나로 합쳐 둔다",
   "환경 의존 부분을 구현 계층에 두고, 환경마다 구현을 만든다",
   "환경에 의존하는 부분을 기능 계층의 최상위 클래스에 모두 넣는다"
  ],
  "ans": 2,
  "exp": "실행 환경에 공통된 API를 Implementor로 정하고, A·B·C 버전 세 개의 ConcreteImplementor를 만들어요. 그러면 기능의 클래스 계층 쪽에서 아무리 기능을 추가해도 세 가지 실행 환경에 동시에 대응할 수 있어요."
 },
 {
  "n": 226,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "교안 ‘상속은 강한 결합이고 위임은 약한 결합이다’의 내용으로 옳은 것은?",
  "choices": [
   "위임은 소스 코드를 다시 쓰지 않으면 연결 대상을 바꿀 수 없다",
   "상속은 소스를 고쳐야 바뀌고, 위임은 인스턴스를 넘길 때 연결된다",
   "상속과 위임은 결합의 세기가 같아서 아무 쪽이나 골라 써도 된다",
   "상속은 실행 중에 부모를 바꿀 수 있어서 위임보다 느슨하게 결합된다"
  ],
  "ans": 1,
  "exp": "<code>class SomethingGood extends Something</code>은 소스를 다시 쓰지 않는 한 바꿀 수 없어요(강한 결합). 반면 Display는 인스턴스를 만드는 단계에서 인수로 넘어온 것과 연결돼요(약한 결합). 그래서 필요에 따라 관계를 척척 바꾸고 싶을 때는 상속이 아니라 <b>위임</b>을 써요."
 },
 {
  "n": 227,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "StringDisplayImpl 말고 다른 ConcreteImplementor로 구현을 바꾸려면 어디를 고쳐야 하나요?",
  "choices": [
   "CountDisplay의 multiDisplay 안에서 새 구현을 직접 new한다",
   "Display 클래스의 impl 필드 선언과 생성자를 고쳐야 한다",
   "DisplayImpl에 새 추상 메서드를 추가하고 모든 하위를 고친다",
   "Main 클래스뿐이다(Display나 DisplayImpl은 건드리지 않는다)"
  ],
  "ans": 3,
  "exp": "다른 ConcreteImplementor의 인스턴스를 Display나 CountDisplay에 넘겨 주면 구현이 확실하게 전환돼요. 수정한 것은 Main뿐이고, Display나 DisplayImpl 등의 소스는 전혀 건드릴 필요가 없어요. 이것이 의존성 주입(p.140)의 한 예예요."
 },
 {
  "n": 228,
  "ch": 6,
  "lv": 2,
  "t": "mc",
  "q": "Bridge의 관련 패턴 설명으로 <b>틀린</b> 것은?",
  "choices": [
   "ConcreteImplementor를 환경에 맞게 만들 때 Abstract Factory를 쓰기도 한다",
   "Adapter는 기능 계층과 구현 계층을 분리한 뒤 결합하는 패턴이다",
   "Adapter는 기능은 비슷하지만 API가 다른 클래스끼리 결합한다",
   "Template Method에서는 구현의 클래스 계층을 이용한다"
  ],
  "ans": 1,
  "exp": "②는 <b>Bridge</b>에 대한 설명이에요. Adapter 패턴은 기능은 비슷하지만 인터페이스(API)가 다른 클래스끼리 결합하는 패턴이에요. 나머지는 교안 관련 패턴 그대로예요."
 },
 {
  "n": 229,
  "ch": 6,
  "lv": 3,
  "t": "mc",
  "q": "📝 세미나 슬라이드 ‘Bridge – 상속 & 주입을 동시에’의 의미로 가장 알맞은 것은?",
  "choices": [
   "기능은 상속(extends)으로 늘리고, 구현은 생성자 주입으로 받는다",
   "주입받은 impl을 다시 상속해서 하위 클래스를 실행 중에 만들어 낸다",
   "Display와 DisplayImpl이 서로를 상속하면서 생성자로도 주입받는다",
   "모든 클래스가 상속만 쓰고, 주입은 Main에서 단 한 번만 일어난다"
  ],
  "ans": 0,
  "exp": "슬라이드에서 Display–CountDisplay 쪽(노란 상자)은 <b>상속</b>, Display–DisplayImpl 쪽(파란 상자)은 <b>주입(포함)</b>으로 표시돼요. 필기에는 상속 쪽에 ‘Template Method’, 주입 쪽에 ‘Strategy’라고 적혀 있어요. 즉 Bridge = Template Method식 기능 확장 + Strategy식 구현 주입이에요."
 },
 {
  "n": 230,
  "ch": 6,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 9-1] 예제 프로그램에 클래스를 추가하여 ‘랜덤 횟수만큼 표시하는 처리’를 실현하세요. 이때 어떤 클래스를 확장할지 생각해 봅시다. (힌트: 표시 메서드는 <code>void randomDisplay(int times)</code>이고, 0 이상 times 미만인 경우에만 랜덤으로 표시한다고 가정해요.)",
  "answer": "// '표시하는 방법(기능)'을 늘리는 것이므로 기능의 클래스 계층에 추가한다.\n// multiDisplay를 재사용하려고 CountDisplay를 확장한다.\nimport java.util.Random;\n\npublic class RandomCountDisplay extends CountDisplay {\n    private Random random = new Random();\n\n    public RandomCountDisplay(DisplayImpl impl) {\n        super(impl);\n    }\n\n    public void randomDisplay(int times) {\n        multiDisplay(random.nextInt(times));   // 0 이상 times 미만\n    }\n}\n\n// Main\nRandomCountDisplay d = new RandomCountDisplay(new StringDisplayImpl(\"Hello, Korea.\"));\nd.randomDisplay(10);",
  "kw": [
   "기능의 클래스 계층",
   "extends CountDisplay",
   "randomDisplay",
   "nextInt(times)",
   "multiDisplay"
  ],
  "exp": "랜덤 횟수 표시는 ‘무엇을 표시하느냐(구현)’가 아니라 ‘어떻게 표시하느냐(기능)’의 문제라서 <b>기능 계층</b>에 넣어요. CountDisplay의 multiDisplay를 그대로 쓰면 코드가 짧아져요. 구현 계층(DisplayImpl 쪽)은 하나도 고치지 않았고, 새 기능은 모든 구현에서 쓸 수 있어요."
 },
 {
  "n": 231,
  "ch": 6,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 9-2] 예제 프로그램에 클래스를 추가하여 ‘텍스트 파일 내용을 표시하는 처리’를 실현하세요. 이때 어떤 클래스를 확장할지 생각해 봅시다.",
  "answer": "// '무엇을 어떻게 출력하느냐'가 바뀌므로 구현의 클래스 계층에 추가한다.\nimport java.io.IOException;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.util.List;\n\npublic class FileDisplayImpl extends DisplayImpl {\n    private String filename;\n\n    public FileDisplayImpl(String filename) {\n        this.filename = filename;\n    }\n\n    @Override\n    public void rawOpen() {\n        System.out.println(\"=-=-=-=-=-= \" + filename + \" =-=-=-=-=-=\");\n    }\n\n    @Override\n    public void rawPrint() {\n        try {\n            List<String> lines = Files.readAllLines(Path.of(filename));\n            for (String line : lines) {\n                System.out.println(\"> \" + line);\n            }\n        } catch (IOException e) {\n            e.printStackTrace();\n        }\n    }\n\n    @Override\n    public void rawClose() {\n        System.out.println(\"=-=-=-=-=-= \");\n    }\n}\n\n// Main: 기능 계층은 그대로 쓴다\nCountDisplay d = new CountDisplay(new FileDisplayImpl(\"star.txt\"));\nd.multiDisplay(3);",
  "kw": [
   "구현의 클래스 계층",
   "extends DisplayImpl",
   "rawOpen",
   "rawPrint",
   "rawClose",
   "파일"
  ],
  "exp": "파일 내용을 출력하는 건 ‘표시의 실제 구현’이 바뀌는 것이라 <b>구현 계층</b>(DisplayImpl의 하위)에 넣어요. 그러면 Display·CountDisplay의 display, multiDisplay를 그대로 쓸 수 있어요. 9-1과 비교하면 ‘기능 vs 구현’의 구분이 잘 보여요."
 },
 {
  "n": 232,
  "ch": 6,
  "lv": 3,
  "t": "self",
  "q": "[교안 문제 9-3] 아래 그림 9-4·9-5 같은 모양을 표시하는 클래스를 예제 프로그램에 추가하려고 해요. 이 모양은 ‘시작 문자 → 장식 문자 여러 번 → 끝 문자와 줄 바꿈’을 한 줄로 해서 여러 줄 반복하고, 반복할 때마다 장식 문자 개수가 늘어나요. 기능 계층과 구현 계층 중 어디에 넣어야 할까요? Bridge 패턴에 맞게 설계해 보세요.",
  "answer": "// 두 계층 모두에 하나씩 추가한다.\n// ① 구현 계층: '문자를 사용한 표시'  → CharDisplayImpl\npublic class CharDisplayImpl extends DisplayImpl {\n    private char head, body, foot;\n\n    public CharDisplayImpl(char head, char body, char foot) {\n        this.head = head;\n        this.body = body;\n        this.foot = foot;\n    }\n\n    @Override public void rawOpen()  { System.out.print(head); }\n    @Override public void rawPrint() { System.out.print(body); }\n    @Override public void rawClose() { System.out.println(foot); }\n}\n\n// ② 기능 계층: '점점 늘려 가며 표시'  → IncreaseDisplay\npublic class IncreaseDisplay extends CountDisplay {\n    private int step;                       // 늘어나는 수\n\n    public IncreaseDisplay(DisplayImpl impl, int step) {\n        super(impl);\n        this.step = step;\n    }\n\n    public void increaseDisplay(int level) {\n        int count = 0;\n        for (int i = 0; i < level; i++) {\n            multiDisplay(count);            // 한 줄 = open, print×count, close\n            count += step;\n        }\n    }\n}\n\n// Main\nnew IncreaseDisplay(new CharDisplayImpl('<', '*', '>'), 1).increaseDisplay(4);  // 그림 9-4\nnew IncreaseDisplay(new CharDisplayImpl('|', '#', '-'), 2).increaseDisplay(6);  // 그림 9-5",
  "kw": [
   "CharDisplayImpl",
   "extends DisplayImpl",
   "IncreaseDisplay",
   "extends CountDisplay",
   "multiDisplay",
   "step"
  ],
  "exp": "‘문자를 이용한 표시’는 구현, ‘점점 늘려 가며 표시’는 기능이라 <b>둘로 나눠 각 계층에 하나씩</b> 넣어요. CharDisplayImpl의 rawClose에서만 줄을 바꾸고 multiDisplay(count)를 부르면 한 줄이 돼요. 그림 9-4(<code>&lt;&gt;</code>, <code>&lt;*&gt;</code>, …)와 9-5(<code>|-</code>, <code>|##-</code>, …)가 그대로 나오는 것을 Java 21로 확인했어요. 이렇게 나눠 두면 IncreaseDisplay를 StringDisplayImpl과도 조합할 수 있어요.",
  "code": "그림 9-4 모양 예 1      그림 9-5 모양 예 2\n<>                     |-\n<*>                    |##-\n<**>                   |####-\n<***>                  |######-\n                       |########-\n                       |##########-"
 },
 {
  "n": 233,
  "ch": 6,
  "lv": 3,
  "t": "mc",
  "q": "문제 9-3 해답의 IncreaseDisplay를 다음처럼 쓰면 출력은? (줄바꿈은 / 로 표시)",
  "choices": [
   "<***> / <**> / <*> / <>",
   "<> / <*> / <**> / <***>",
   "<*> / <**> / <***> / <****>",
   "<> / <**> / <****> / <******>"
  ],
  "ans": 1,
  "exp": "count는 0에서 시작해 step(1)씩 늘어요. multiDisplay(count)는 rawOpen(‘&lt;’) → rawPrint(‘*’)×count → rawClose(‘&gt;’와 줄 바꿈)를 하므로 0개, 1개, 2개, 3개의 ‘*’가 찍혀요(Java 21로 실행해 확인).",
  "code": "new IncreaseDisplay(new CharDisplayImpl('<', '*', '>'), 1).increaseDisplay(4);"
 },
 {
  "n": 234,
  "ch": 7,
  "lv": 1,
  "t": "mc",
  "q": "Strategy 패턴을 가장 잘 설명한 것은?",
  "choices": [
   "복잡한 인스턴스를 부분부터 단계적으로 조립해 만들어 간다",
   "알고리즘(전략)을 통째로 바꿔 끼워 같은 문제를 푼다",
   "기능의 클래스 계층과 구현의 클래스 계층을 나눠 연결한다",
   "상태가 바뀌면 등록된 관찰자 모두에게 변화를 알려 준다"
  ],
  "ans": 1,
  "exp": "strategy는 ‘전략’이라는 뜻이에요. 프로그래밍에서는 ‘알고리즘’이라고 생각해도 좋아요. 구현한 알고리즘을 <b>보조리 교환</b>할 수 있어서, 스위치를 전환하듯 알고리즘을 바꿔 같은 문제를 다른 방법으로 해결하기 쉽게 해 줘요. 교안 부제: ‘알고리즘을 모두 바꾼다’."
 },
 {
  "n": 235,
  "ch": 7,
  "lv": 1,
  "t": "mc",
  "q": "교안 예제 ‘가위바위보’의 두 전략을 바르게 짝지은 것은?",
  "choices": [
   "Winning: 이기면 다음에도 같은 손 · Prob: 직전 손에서 확률로 계산",
   "Winning: 항상 바위만 낸다 · Prob: 가위·바위·보를 차례대로 돌려 낸다",
   "Winning: 상대의 손을 미리 본다 · Prob: 상대와 똑같은 손을 따라 낸다",
   "Winning: 직전 손에서 확률로 계산 · Prob: 이기면 다음에도 같은 손"
  ],
  "ans": 0,
  "exp": "하나는 이기면 다음에도 같은 손을 내는 다소 어리석은 방법(WinningStrategy), 다른 하나는 직전 손에서 다음 손을 확률적으로 계산하는 방법(ProbStrategy)이에요."
 },
 {
  "n": 236,
  "ch": 7,
  "lv": 1,
  "t": "mc",
  "q": "Hand가 enum형인 이유로 교안이 설명한 것은?",
  "choices": [
   "Strategy를 구현해 전략 역할까지 함께 맡으려고",
   "손의 이름과 값을 실행 중에 마음대로 바꾸려고",
   "인스턴스를 new로 원하는 만큼 자유롭게 만들려고",
   "가위·바위·보처럼 열거된 상수를 표현하기 위해"
  ],
  "ans": 3,
  "exp": "Hand는 가위, 바위, 보를 각각 SCISSORS, ROCK, PAPER라는 enum 상수로 나타내요. 각 인스턴스에는 ‘손 이름’ name과 ‘손의 값’ handvalue 필드가 있어요(바위 0, 가위 1, 보 2)."
 },
 {
  "n": 237,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "Hand의 <code>getHand(int handvalue)</code>에 대해 교안이 말한 것으로 옳은 것은?",
  "choices": [
   "부를 때마다 새 Hand 인스턴스를 new로 만든다",
   "Strategy 인터페이스의 nextHand를 구현한 것이다",
   "Prototype처럼 저장해 둔 손을 복사해서 돌려준다",
   "Singleton의 일종이자 static Factory Method다"
  ],
  "ans": 3,
  "exp": "enum 상수 ROCK, SCISSORS, PAPER의 인스턴스는 배열 hands에 저장되고, getHand에 값(0, 1, 2)을 주면 대응하는 인스턴스가 반환돼요. 각 손은 하나뿐이라 <b>Singleton의 일종</b>이고, 인스턴스를 얻는 static 메서드라 <b>static Factory Method</b>예요. 📝 필기의 ‘어떻게 쓰였을까? ①②’에 대한 답이에요.",
  "code": "private static Hand[] hands = { ROCK, SCISSORS, PAPER };\n\npublic static Hand getHand(int handvalue) {\n    return hands[handvalue];\n}"
 },
 {
  "n": 238,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "Hand의 fight에서 <code>(this.handvalue + 1) % 3 == h.handvalue</code>가 true인 경우는?",
  "choices": [
   "this가 h보다 강할 때(바위→가위, 가위→보, 보→바위)",
   "this가 h보다 약할 때(바위→보, 가위→바위, 보→가위)",
   "this와 h 중 어느 하나가 null일 때",
   "this와 h가 같은 손이라서 무승부일 때"
  ],
  "ans": 0,
  "exp": "손의 값은 바위 0, 가위 1, 보 2예요. 1을 더해 3으로 나눈 나머지는 0→1, 1→2, 2→0이 돼요. 즉 바위(0)의 ‘다음’은 가위(1), 가위의 다음은 보, 보의 다음은 바위로, <b>내가 이기는 손</b>이에요. this를 생략한 <code>(handvalue + 1) % 3 == h.handvalue</code>도 같은 뜻이에요."
 },
 {
  "n": 239,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "다음 코드의 출력으로 알맞은 것은?",
  "choices": [
   "true true false 보",
   "true true true PAPER",
   "false true true 바위",
   "true false false 보"
  ],
  "ans": 0,
  "exp": "바위(0)+1=1이 가위라 ROCK이 SCISSORS보다 강해요. 보(2)는 가위(1)에 지므로 isWeakerThan은 true. 같은 손은 무승부라 false예요. getHand(2)는 PAPER이고, toString이 name을 돌려줘서 ‘보’가 출력돼요(Java 21로 실행해 확인).",
  "code": "System.out.println(\n    Hand.ROCK.isStrongerThan(Hand.SCISSORS) + \" \" +\n    Hand.PAPER.isWeakerThan(Hand.SCISSORS) + \" \" +\n    Hand.ROCK.isStrongerThan(Hand.ROCK) + \" \" +\n    Hand.getHand(2));"
 },
 {
  "n": 240,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "Hand에 대해 교안이 말한 것으로 옳은 것은? (📝 필기: ‘그렇다면 일반 클래스로 해도 될 듯?’)",
  "choices": [
   "다른 클래스에서 쓰이지만 Strategy 패턴의 등장인물에는 포함되지 않는다",
   "Strategy 패턴의 ConcreteStrategy 역을 맡는 클래스다",
   "Strategy 패턴의 Context 역을 맡는 클래스다",
   "Strategy 인터페이스를 구현해야만 동작하는 클래스다"
  ],
  "ans": 0,
  "exp": "Hand는 Player, WinningStrategy, ProbStrategy에서 쓰이지만 Strategy 패턴의 등장인물에는 포함되지 않아요. 가위바위보의 ‘손’이라는 <b>데이터</b>일 뿐이에요. 일반 클래스로도 만들 수 있지만, 그러면 손이 세 개뿐이라는 보장(this == h 비교 등)을 직접 지켜야 해요."
 },
 {
  "n": 241,
  "ch": 7,
  "lv": 1,
  "t": "mc",
  "q": "Strategy 인터페이스(리스트 10-2)에 선언된 두 메서드의 역할로 옳은 것은?",
  "choices": [
   "nextHand: 다음에 낼 손을 얻는다 · study: 직전 손으로 이겼는지 학습한다",
   "nextHand: 손의 강약을 판정한다 · study: 다음 손을 무작위로 바꾼다",
   "nextHand: 상대의 다음 손을 맞힌다 · study: 승패 횟수를 화면에 출력한다",
   "nextHand: 게임을 1만 번 반복한다 · study: 난수 시드를 새로 정한다"
  ],
  "ans": 0,
  "exp": "nextHand는 ‘다음에 낼 손을 얻기 위한’ 메서드예요. study는 ‘직전에 낸 손으로 이겼는지 졌는지’를 학습하는 메서드로, 이기면 study(true), 지면 study(false)로 호출돼요. 구현 클래스는 이것으로 내부 상태를 바꾸고 다음 nextHand의 재료로 써요.",
  "code": "public interface Strategy {\n    public abstract Hand nextHand();\n    public abstract void study(boolean win);\n}"
 },
 {
  "n": 242,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "WinningStrategy의 nextHand가 하는 일로 옳은 것은?",
  "choices": [
   "직전에 이겼으면 prevHand를 그대로, 졌으면 난수로 새 손을 정한다",
   "직전에 이겼으면 난수로 새 손을, 졌으면 prevHand를 그대로 낸다",
   "직전 상대의 손을 이기는 손을 계산해서 다음 손으로 낸다",
   "항상 난수로 새 손을 정하고, 이겼는지는 전혀 신경 쓰지 않는다"
  ],
  "ans": 0,
  "exp": "<code>if (!won) { prevHand = Hand.getHand(random.nextInt(3)); } return prevHand;</code>예요. won 필드는 이전 승부 결과, prevHand는 이전 승부에서 낸 손이에요. 이기면 같은 손을 내는 ‘어리석은 전략’이에요."
 },
 {
  "n": 243,
  "ch": 7,
  "lv": 3,
  "t": "mc",
  "q": "WinningStrategy와 같은 규칙(이기면 같은 손, 지면 새 손)인 Copycat을 만들었어요. ‘새 손’은 난수 대신 바위→가위→보 순서로 돌려요. 승부 결과가 차례로 [짐, 이김, 이김, 짐, 짐]이면 낸 손은?",
  "choices": [
   "바위 바위 가위 가위 보",
   "바위 가위 가위 가위 보",
   "바위 가위 보 바위 가위",
   "바위 가위 가위 보 바위"
  ],
  "ans": 1,
  "exp": "1번: 처음이라 새 손(바위), 짐 → 2번: 새 손(가위), 이김 → 3번: 같은 손(가위), 이김 → 4번: 같은 손(가위), 짐 → 5번: 새 손(보). <b>이긴 다음 판</b>에만 같은 손을 내요(Java 21로 실행해 확인).",
  "code": "class Copycat implements Strategy {\n    private boolean won = false;\n    private Hand prev = Hand.ROCK;\n    private int k = 0;\n    public Hand nextHand() {\n        if (!won) prev = Hand.getHand(k++ % 3);\n        return prev;\n    }\n    public void study(boolean win) { won = win; }\n}"
 },
 {
  "n": 244,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "ProbStrategy의 history 필드에 대한 설명으로 옳은 것은?",
  "choices": [
   "history[상대의 손][나의 손]으로, 비긴 횟수만 세어서 저장해 둔다",
   "history[승][패]로, 이긴 횟수와 진 횟수를 2칸에 나눠 저장한다",
   "history[직전에 낸 손][이번에 낼 손]으로, 값이 클수록 과거 승률이 높다",
   "history[이번 판 번호][낸 손]으로, 지금까지 낸 손을 순서대로 기록한다"
  ],
  "ans": 2,
  "exp": "history는 과거 승패를 반영한 확률 계산용 2차원 int 배열이에요. 예를 들어 history[0][0], [0][1], [0][2]는 직전에 바위를 냈을 때 다음에 바위·가위·보를 낸 경우의 과거 승수예요. 처음에는 모두 1로 시작해요."
 },
 {
  "n": 245,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "직전에 바위를 냈고 history[0]이 {3, 5, 7}일 때 ProbStrategy가 다음 손을 정하는 방법은?",
  "choices": [
   "가장 큰 값 7을 가진 보만 항상 내고, 나머지 손은 내지 않는다",
   "0 이상 3 미만 난수로 바위·가위·보 중 하나를 같은 확률로 낸다",
   "0 이상 15 미만 난수가 3 미만이면 바위, 8 미만이면 가위, 나머지는 보",
   "3·5·7을 모두 더한 15번째 손을 내고 history를 처음 값으로 되돌린다"
  ],
  "ans": 2,
  "exp": "바위·가위·보를 내는 비율을 3:5:7로 해요. getSum으로 3+5+7=15를 구하고 0 이상 15 미만 난수를 얻어서, 0~2면 바위(3/15), 3~7이면 가위(5/15), 8~14면 보(7/15)예요. ⚠️ 이 전략은 상대의 가위바위보 방법에 일종의 패턴이 있다는 것이 전제예요."
 },
 {
  "n": 246,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "ProbStrategy의 study가 하는 일로 옳은 것은?",
  "choices": [
   "이기면 다음 손을 바위로 고정하고, 지면 보로 고정한다",
   "이기면 이번 손의 칸을, 지면 나머지 두 손의 칸을 1씩 늘린다",
   "이기면 history 전체를 1로 되돌리고, 지면 아무것도 하지 않는다",
   "이기거나 지거나 상관없이 이번 손의 칸만 항상 1씩 줄인다"
  ],
  "ans": 1,
  "exp": "<code>if (win) history[prev][current]++; else { history[prev][(current + 1) % 3]++; history[prev][(current + 2) % 3]++; }</code>예요. 이긴 손은 더 자주 내도록, 졌을 때는 다른 두 손을 더 자주 내도록 확률을 고쳐요."
 },
 {
  "n": 247,
  "ch": 7,
  "lv": 1,
  "t": "mc",
  "q": "Player 클래스의 nextHand에 대한 설명으로 옳은 것은?",
  "choices": [
   "wincount가 많을수록 강한 손을 골라서 돌려준다",
   "상대 Player의 nextHand를 불러 같은 손을 따라 낸다",
   "strategy.nextHand()에 맡기고 그 반환값을 돌려준다",
   "Hand.getHand에 난수를 넣어 직접 다음 손을 정한다"
  ],
  "ans": 2,
  "exp": "실제로 다음 손을 결정하는 것은 자신의 ‘전략’이에요. 전략의 nextHand 반환값이 그대로 Player의 nextHand 반환값이 돼요. 자신이 해야 할 처리를 Strategy에 맡기고 있는 것, 즉 <b>위임</b>이에요."
 },
 {
  "n": 248,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "Player가 strategy 필드를 통해 study를 호출하는 경우는?",
  "choices": [
   "toString에서 승패를 출력하면서 study를 한 번씩 부른다",
   "nextHand를 부를 때마다 항상 study(false)를 먼저 부른다",
   "win, lose, even 세 메서드 모두에서 study(true)를 부른다",
   "win에서 study(true), lose에서 study(false), even은 안 부른다"
  ],
  "ans": 3,
  "exp": "이기거나(win) 지는(lose) 한 승부 결과를 다음 승부에 활용하려고 study를 호출해 전략의 내부 상태를 바꿔요. 무승부(even)는 gamecount만 늘려요. wincount, losecount, gamecount는 플레이어의 승수를 기록해요."
 },
 {
  "n": 249,
  "ch": 7,
  "lv": 3,
  "t": "mc",
  "q": "다음 코드의 출력으로 알맞은 것은? (Fixed는 정해 둔 손을 차례로 내고, study가 불리면 ‘study(true)’처럼 출력하는 Strategy예요. 줄바꿈은 / 로 표시)",
  "choices": [
   "바위 보 바위 / [A:3 games, 1 win, 1 lose]",
   "study(true) / study(false) / 바위 보 바위 / [A:3 games, 1 win, 1 lose]",
   "study(true) / study(false) / 바위 보 보 / [A:2 games, 1 win, 1 lose]",
   "study(true) / study(false) / study(false) / 바위 보 바위 / [A:3 games, 1 win, 2 lose]"
  ],
  "ans": 1,
  "exp": "win → study(true), lose → study(false), even은 study를 부르지 않아요. 손은 ROCK, PAPER를 번갈아 내서 바위·보·바위예요. 게임은 3판, 1승 1패예요(Java 21로 실행해 확인).",
  "code": "Player p = new Player(\"A\", new Fixed(Hand.ROCK, Hand.PAPER));\nHand h1 = p.nextHand(); p.win();\nHand h2 = p.nextHand(); p.lose();\nHand h3 = p.nextHand(); p.even();\nSystem.out.println(h1 + \" \" + h2 + \" \" + h3);\nSystem.out.println(p);"
 },
 {
  "n": 250,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "교안 Main 실행 결과의 두 번째 줄이 <code>Winner:[LEE:1 games, 0 win, 0 lose]</code>예요. LEE가 이겼는데 ‘0 win’인 이유는?",
  "choices": [
   "Winner를 출력한 뒤에 win()을 부르므로, 이번 판이 반영되기 전 기록이 찍힌다",
   "toString이 wincount 대신 losecount를 잘못 출력하고 있기 때문이다",
   "첫 판은 무조건 승수에 넣지 않는다는 규칙이 Player에 있기 때문이다",
   "LEE의 ProbStrategy가 study를 아직 한 번도 부르지 않았기 때문이다"
  ],
  "ans": 0,
  "exp": "<code>System.out.println(\"Winner:\" + player2); player1.lose(); player2.win();</code> 순서라서, 출력할 때는 아직 이번 판이 반영되지 않았어요. ‘1 games’는 앞의 무승부(Even...) 한 판이에요. <code>\"Winner:\" + player2</code>는 <code>\"Winner:\" + player2.toString()</code>과 같아요(Java 21로 실행해 확인)."
 },
 {
  "n": 251,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "교안 Main을 <code>java Main 314 15</code>로 여러 번 실행하면 결과는?",
  "choices": [
   "매번 똑같이 KIM 3167승 3490패가 다시 나온다",
   "두 플레이어의 승수가 항상 정확히 같도록 맞춰진다",
   "실행할 때마다 승패가 달라져 같은 결과가 안 나온다",
   "시드를 주면 난수를 안 쓰므로 1만 판 모두 비긴다"
  ],
  "ans": 0,
  "exp": "314와 15는 난수의 <b>시드</b>예요. <code>new Random(seed)</code>는 같은 시드면 같은 난수열을 만들어서, 실행할 때마다 똑같은 대전이 재현돼요. 교안 그림 10-2의 결과도 실제로 Java 21로 실행해서 그대로 나오는 것을 확인했어요."
 },
 {
  "n": 252,
  "ch": 7,
  "lv": 1,
  "t": "mc",
  "q": "Strategy 패턴의 역할과 교안 예제 클래스를 바르게 짝지은 것은?",
  "choices": [
   "Strategy=Strategy · ConcreteStrategy=Winning·ProbStrategy · Context=Player",
   "Strategy=Hand · ConcreteStrategy=Player · Context=Strategy 인터페이스",
   "Strategy=Player · ConcreteStrategy=Hand · Context=Winning·ProbStrategy",
   "Strategy=Main · ConcreteStrategy=Strategy · Context=Hand 열거형(enum)"
  ],
  "ans": 0,
  "exp": "<b>Strategy(전략)</b>는 전략을 이용하기 위한 API를 결정하고, <b>ConcreteStrategy(구체적인 전략)</b>는 그 API를 실제로 구현해요(작전·방안·방법·알고리즘). <b>Context(문맥)</b>는 ConcreteStrategy 인스턴스를 가지고 있다가 필요에 따라 이용해요(어디까지나 호출하는 것은 Strategy의 API)."
 },
 {
  "n": 253,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "교안 ‘일부러 Strategy 역할을 만들 필요가 있을까?’의 답으로 옳은 것은?",
  "choices": [
   "알고리즘을 분리하면 Context 클래스를 반드시 매번 고쳐야 한다",
   "Strategy 역할을 만들면 실행 중에는 알고리즘을 절대 못 바꾼다",
   "API만 지키면 알고리즘을 바꿀 때 ConcreteStrategy만 고친다",
   "메서드 안에 알고리즘을 녹여 쓰는 편이 늘 빠르고 고치기 쉽다"
  ],
  "ans": 2,
  "exp": "알고리즘 부분을 다른 부분과 의도적으로 분리하고, 알고리즘의 API만 규정해 위임으로 이용해요. 복잡해 보이지만, 알고리즘을 개량해 더 빠르게 만들고 싶을 때 Strategy의 API를 바꾸지 않도록 주의하고 ConcreteStrategy만 수정하면 돼요. 게다가 위임이라는 약한 결합이라 알고리즘을 쉽게 전환할 수 있어요."
 },
 {
  "n": 254,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "교안 ‘실행 중 교체도 가능’에서 든 예로 옳은 것은?",
  "choices": [
   "메모리 크기와 상관없이 언제나 가장 빠른 전략 하나만 계속 쓴다",
   "메모리가 적으면 프로그램을 끝내고, 많으면 Strategy 없이 실행",
   "메모리가 적으면 느린 대신 절약하는 전략, 많으면 빠른 전략",
   "실행 중에는 못 바꾸므로 컴파일할 때 전략 하나를 미리 정한다"
  ],
  "ans": 2,
  "exp": "프로그램 동작 중에 ConcreteStrategy를 전환할 수 있어요. 또 한쪽 알고리즘을 다른 쪽의 ‘검산’에 쓸 수도 있어요. 예: 디버그 버전에서 ‘버그가 있을지도 모르는 빠른 알고리즘’과 ‘느리지만 확실한 알고리즘’을 준비해 전자를 후자로 검산해요. 사용자와 대전하는 게임에서는 사고 루틴 레벨을 쉽게 바꿀 수 있어요."
 },
 {
  "n": 255,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "교안 ‘다양한 난수 생성기’ 설명으로 옳은 것은?",
  "choices": [
   "세 생성기 모두 보안 용도로 써도 똑같이 안전하다",
   "SecureRandom은 암호학적으로 강해 보안 용도로 쓴다",
   "java.util.Random이 보안 용도로 가장 안전한 생성기다",
   "ThreadLocalRandom은 멀티스레드에서 느려 보안 전용이다"
  ],
  "ans": 1,
  "exp": "java.util.Random은 선형합동법을 쓰며 스레드 세이프하지만 ThreadLocalRandom 쪽이 고성능이에요. ThreadLocalRandom은 멀티스레드에서 고성능이고요. 이 둘은 <b>보안 용도로 쓰면 안 돼요</b>. SecureRandom은 암호학적으로 강한 난수 생성기라 보안 용도로 쓰고, 스레드 세이프해요."
 },
 {
  "n": 256,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "Strategy와 State 패턴의 차이로 옳은 것은?",
  "choices": [
   "Strategy는 필요 없으면 전략을 안 바꿔도 되지만, State는 상태가 변하면 반드시 바뀐다",
   "두 패턴은 위임을 쓰지 않으며 클래스 간 관계도 전혀 비슷하지 않다",
   "State 패턴은 ‘알고리즘’을, Strategy 패턴은 ‘상태’를 클래스로 표현한다",
   "Strategy는 상태가 변할 때마다 위임 대상을 반드시 바꿔야 하고, State는 바꾸지 않는다"
  ],
  "ans": 0,
  "exp": "둘 다 위임하는 곳을 전환하고 클래스 관계도 매우 비슷하지만 목적이 달라요. Strategy는 ‘알고리즘’을 표현하는 클래스를 ConcreteStrategy로 하고, 필요 없으면 바꾸지 않아도 돼요. State는 ‘상태’를 표현하는 클래스를 ConcreteState로 하고, 상태가 변할 때마다 위임 대상이 반드시 바뀌어요."
 },
 {
  "n": 257,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "Strategy의 관련 패턴 설명으로 옳은 것은?",
  "choices": [
   "ConcreteStrategy는 Flyweight로 여러 곳에서 공유할 수도 있다",
   "Strategy 패턴은 Flyweight 패턴과 함께 쓸 수 없다",
   "State 패턴과 Strategy 패턴은 목적이 완전히 같다",
   "Abstract Factory는 알고리즘만 바꾸고, Strategy는 공장·부품·제품을 바꾼다"
  ],
  "ans": 0,
  "exp": "교안: ConcreteStrategy 역은 Flyweight로 공유할 수 있어요. Strategy는 알고리즘을 완전히 전환하고, Abstract Factory는 구체적인 공장·부품·제품을 완전히 전환해요(④는 반대로 썼어요)."
 },
 {
  "n": 258,
  "ch": 7,
  "lv": 3,
  "t": "mc",
  "q": "📝 세미나 ‘Strategy – 주입 받아서 완성’에서 TreeMap이 Comparator를 생성자로 받아 필드(IV)에 저장하는 이유로 필기에 적힌 것은?",
  "choices": [
   "IV에 넣으면 Comparator가 static이 되어 모든 TreeMap이 공유한다",
   "IV에 넣어야 Comparator를 매번 새로 만들 수 있어서 메모리를 아낀다",
   "IV에 넣지 않으면 TreeMap이 Map 인터페이스를 구현할 수 없다",
   "IV에 넣는 것은 계속 쓰겠다는 의미이고, IV는 일관성을 지키기 위함이다"
  ],
  "ans": 3,
  "exp": "Comparator는 ‘비교 기준’, 즉 정렬 전략이에요. 요소를 넣을 때마다 반복적으로 비교해 저장할 위치를 찾으므로, 한 번 정한 기준을 <b>계속 같은 기준으로</b> 써야 트리가 망가지지 않아요(일관성). 그래서 final 인스턴스 변수에 담아 둬요.",
  "code": "public class MyTreeMap implements Map {\n    private final Comparator comparator;\n\n    public MyTreeMap(Comparator comparator) {\n        this.comparator = comparator;     // 주입\n    }\n}\n// 매번 다른 Comparator를 주입 가능\nMyTreeMap map = new MyTreeMap(Comparator.naturalOrder());"
 },
 {
  "n": 259,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "다음 코드의 출력으로 알맞은 것은? (줄바꿈은 / 로 표시)",
  "choices": [
   "[1, 4, 5, 7, 9] / [1, 4, 5, 7, 9]",
   "[7, 4, 9, 1, 5] / [5, 1, 9, 4, 7]",
   "[9, 7, 5, 4, 1] / [1, 4, 5, 7, 9]",
   "[1, 4, 5, 7, 9] / [9, 7, 5, 4, 1]"
  ],
  "ans": 3,
  "exp": "TreeSet은 넣는 순서와 상관없이 <b>비교 기준</b>에 따라 정렬해 저장해요(📝 세미나: 7, 4, 9, 1, 5를 반복적인 비교로 저장할 위치를 찾음). 기본은 오름차순, 생성자로 <code>Comparator.reverseOrder()</code>를 주입하면 내림차순이에요(Java 21로 실행해 확인).",
  "code": "TreeSet<Integer> a = new TreeSet<>();\nTreeSet<Integer> b = new TreeSet<>(Comparator.reverseOrder());\nfor (int x : new int[]{7, 4, 9, 1, 5}) { a.add(x); b.add(x); }\nSystem.out.println(a);\nSystem.out.println(b);"
 },
 {
  "n": 260,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "[교안 문제 10-2] Hand의 fight에서 무승부를 <code>this.handvalue == h.handvalue</code>가 아니라 <code>this == h</code>로 판정해도 잘 동작하는 이유는?",
  "choices": [
   "Hand의 equals를 오버라이드해서 ==가 equals를 대신 부르기 때문이다",
   "enum 상수는 손마다 인스턴스가 하나뿐이라 같은 손이면 같은 인스턴스다",
   "handvalue가 static 필드라서 모든 Hand가 같은 값을 갖기 때문이다",
   "== 연산자가 enum에서는 자동으로 handvalue끼리 비교해 주기 때문이다"
  ],
  "ans": 1,
  "exp": "ROCK, SCISSORS, PAPER는 각각 인스턴스가 하나만 존재해요(Singleton의 일종). getHand도 새로 만들지 않고 배열에 있는 그 인스턴스를 돌려줘요. 그래서 handvalue가 같으면 <b>반드시 같은 인스턴스</b>이고, 참조 비교 ==로 충분해요. <code>Hand.getHand(0) == Hand.ROCK</code>은 true예요(Java 21로 확인)."
 },
 {
  "n": 261,
  "ch": 7,
  "lv": 2,
  "t": "mc",
  "q": "[교안 문제 10-3] WinningStrategy의 won 필드를 <code>private boolean won;</code>으로 써도 <code>= false</code>를 붙였을 때와 똑같이 동작한 이유는?",
  "choices": [
   "nextHand가 처음 불릴 때 won에 false를 대입하도록 컴파일되어서",
   "Random 생성자가 won 필드를 자동으로 false로 바꿔 주기 때문에",
   "boolean 변수는 지역 변수든 필드든 항상 false로 시작하기 때문에",
   "필드는 기본값으로 초기화되고, boolean의 기본값이 false라서"
  ],
  "ans": 3,
  "exp": "필드(인스턴스 변수)는 명시적으로 초기화하지 않으면 기본값(boolean은 false, int는 0, 참조형은 null)으로 초기화돼요. ⚠️ 지역 변수는 다르게 기본값이 없어서, 초기화하지 않고 쓰면 ‘variable … might not have been initialized’ 컴파일 에러가 나요(Java 21로 확인)."
 },
 {
  "n": 262,
  "ch": 7,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 10-1] 무작위로 다음 손을 내는 <code>RandomStrategy</code> 클래스를 만드세요.",
  "answer": "import java.util.Random;\n\npublic class RandomStrategy implements Strategy {\n    private Random random;\n\n    public RandomStrategy(int seed) {\n        random = new Random(seed);\n    }\n\n    @Override\n    public Hand nextHand() {\n        return Hand.getHand(random.nextInt(3));\n    }\n\n    @Override\n    public void study(boolean win) {\n        // 무작위라 학습할 것이 없다 (아무것도 하지 않음)\n    }\n}\n\n// Main: 전략만 바꿔 끼운다\nPlayer player1 = new Player(\"KIM\", new RandomStrategy(seed1));",
  "kw": [
   "implements Strategy",
   "nextHand",
   "study",
   "Random",
   "getHand"
  ],
  "exp": "Strategy 인터페이스의 두 메서드만 구현하면 돼요. 무작위 전략은 승패와 상관없으니 study는 비워 둬요. Player와 Hand는 하나도 고치지 않고 생성할 때 넘기는 전략만 바꿔요. 이것이 ‘알고리즘을 모두 바꾼다’예요."
 },
 {
  "n": 263,
  "ch": 7,
  "lv": 3,
  "t": "self",
  "q": "[교안 문제 10-4] 리스트 10-7은 <code>List&lt;String&gt;</code>을 사전순으로 ‘작은 순서’와 ‘큰 순서’로 정렬해 표시하는 프로그램이에요. <code>/* 미구현 */</code> 부분을 완성하세요. (힌트: <code>java.util.Comparator</code>의 compare 메서드와 <code>String</code>의 compareTo 메서드)",
  "answer": "import java.util.*;\n\nclass Main {\n    public static void main(String[] args) {\n        List<String> list = Arrays.asList(\"D\", \"B\", \"C\", \"E\", \"A\");\n\n        // 사전순으로 작은 순서\n        list.sort(new Comparator<String>() {\n            @Override\n            public int compare(String a, String b) {\n                return a.compareTo(b);\n            }\n        });\n        System.out.println(list);          // [A, B, C, D, E]\n\n        // 사전순으로 큰 순서\n        list.sort(new Comparator<String>() {\n            @Override\n            public int compare(String a, String b) {\n                return b.compareTo(a);\n            }\n        });\n        System.out.println(list);          // [E, D, C, B, A]\n    }\n}\n\n// 람다로 쓰면: list.sort((a, b) -> a.compareTo(b));  /  list.sort((a, b) -> b.compareTo(a));\n// 라이브러리로: list.sort(Comparator.naturalOrder()); / list.sort(Comparator.reverseOrder());",
  "kw": [
   "Comparator",
   "compare",
   "compareTo",
   "b.compareTo(a)",
   "sort"
  ],
  "exp": "sort(c)에 넘기는 비교기 c가 순서 관계를 결정하는 ‘전략’이에요. compare는 앞이 작으면 음수, 같으면 0, 크면 양수를 돌려줘야 해요. 인수 순서만 바꾸면(<code>b.compareTo(a)</code>) 큰 순서가 돼요. 출력은 그림 10-4와 똑같이 나와요(Java 21로 확인).",
  "code": "List<String> list = Arrays.asList(\"D\", \"B\", \"C\", \"E\", \"A\");\n// 사전순으로 작은 순서\nlist.sort( /* 미구현 */ );\nSystem.out.println(list);\n// 사전순으로 큰 순서\nlist.sort( /* 미구현 */ );\nSystem.out.println(list);"
 },
 {
  "n": 264,
  "ch": 7,
  "lv": 3,
  "t": "mc",
  "q": "다음 코드의 출력으로 알맞은 것은?",
  "choices": [
   "[pear, fig, banana, kiwi]",
   "[fig, pear, kiwi, banana]",
   "[fig, kiwi, pear, banana]",
   "[banana, fig, kiwi, pear]"
  ],
  "ans": 1,
  "exp": "<code>Comparator.comparing(String::length)</code>는 ‘길이’를 비교 기준으로 하는 전략이에요. 길이가 같은 pear와 kiwi(4글자)는 원래 순서(pear가 앞)를 유지해요. List.sort는 <b>안정 정렬</b>이에요(Java 21로 실행해 확인).",
  "code": "List<String> w = Arrays.asList(\"pear\", \"fig\", \"banana\", \"kiwi\");\nw.sort(Comparator.comparing(String::length));\nSystem.out.println(w);"
 },
 {
  "n": 265,
  "ch": 14,
  "lv": 1,
  "t": "mc",
  "q": "📝 세미나 슬라이드 ‘분리’에서 설계의 세 가지 분리 기준으로 든 것은?",
  "choices": [
   "관심사(SRP) · 가변과 불변(OCP) · 중복 코드",
   "상속 · 다형성 · 캡슐화(객체지향의 3요소)",
   "생성 패턴 · 구조 패턴 · 행위 패턴(GoF 분류)",
   "public · protected · default · private"
  ],
  "ans": 0,
  "exp": "슬라이드의 세 항목이에요. 1. 관심사(SRP, 단일 책임 원칙) 2. 가변과 불변(OCP) 3. 중복 코드. 필기: ‘모든 설계에서 가장 중요한 것’, ‘잘 나누고 잘 붙이는 것이 설계다’ → 신뢰·확장·유지보수."
 },
 {
  "n": 266,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "📝 세미나 필기에서 ‘관심사(SRP)’ 분리에 대해 적은 것으로 알맞은 것은?",
  "choices": [
   "하는 일이 다르면 분리한다. 메서드 하나는 일 하나만 한다",
   "클래스 하나에 가능한 많은 일을 모아 둬야 관리하기 쉽다",
   "관심사는 런타임에만 정해지므로 설계할 때는 고려하지 않는다",
   "같은 일을 하는 메서드는 반드시 다른 클래스에 나눠 둔다"
  ],
  "ans": 0,
  "exp": "SRP(Single Responsibility Principle, 단일 책임 원칙)는 ‘하나의 클래스·메서드는 하나의 책임만’이에요. 필기에 ‘하는 일이 다르면 분리’, ‘메서드 1개가 1개 일 해야’, 예시로 sort 메서드가 적혀 있어요."
 },
 {
  "n": 267,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "📝 세미나 ‘변하는 것의 분리 – Strategy’ 그림이 말하는 것은?",
  "choices": [
   "불변 부분을 빼내 두고, 가변 부분만 남겨 상속으로 합친다",
   "가변과 불변을 한 클래스에 그대로 두고 if문으로만 나눈다",
   "가변 부분을 빼내 두고, 필요할 때 주입으로 다시 합친다",
   "가변 부분은 지우고 불변 부분만 남겨 클래스를 단순하게 한다"
  ],
  "ans": 2,
  "exp": "필기: ‘가변을 빼내고 필요할 때 주입으로 합침’, 주입 = ‘포함’ 관계. 이것이 OCP(개방-폐쇄 원칙)예요. 바뀌는 부분(전략)은 확장에 열려 있고, 바뀌지 않는 부분(Player, TreeMap 등)은 수정에 닫혀 있어요."
 },
 {
  "n": 268,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "Bridge와 Strategy를 비교한 설명으로 옳은 것은?",
  "choices": [
   "Strategy는 상속만 쓰고 주입은 쓰지 않으며, Bridge는 주입만 쓰고 상속은 쓰지 않는다",
   "둘 다 주입(위임)으로 바뀌는 부분을 분리하고, Bridge는 기능 쪽 상속 계층까지 따로 둔다",
   "둘 다 인스턴스를 하나만 만들도록 보장하는 생성 패턴이라 목적이 같다",
   "Bridge는 알고리즘을 실행 중에 바꿀 수 없고, Strategy만 바꿀 수 있다"
  ],
  "ans": 1,
  "exp": "Player–Strategy, Display–DisplayImpl 모두 생성자로 받은 객체에 일을 위임해요. Bridge는 여기에 더해 Display–CountDisplay처럼 <b>기능을 늘리는 상속 계층</b>을 두어 두 계층을 독립적으로 확장해요. 📝 세미나: ‘Bridge – 상속 & 주입을 동시에’."
 },
 {
  "n": 269,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "다음 상황에 가장 알맞은 패턴은?<br>“지도 앱의 길 찾기에서 ‘최단 거리’, ‘최소 환승’, ‘도보 우선’ 방식을 사용자가 고르면 바로 바꿔서 계산해야 한다.”",
  "choices": [
   "Memento",
   "Flyweight",
   "Strategy",
   "Singleton"
  ],
  "ans": 2,
  "exp": "같은 문제(길 찾기)를 푸는 알고리즘을 ConcreteStrategy로 두고, Context(길 찾기 화면)는 Strategy의 API만 불러요. 실행 중에도 전략을 바꿔 끼울 수 있어요."
 },
 {
  "n": 270,
  "ch": 14,
  "lv": 3,
  "t": "mc",
  "q": "다음 상황에 가장 알맞은 패턴은?<br>“리모컨(기본 리모컨, 음성 리모컨…)과 기기(TV, 에어컨…)가 계속 늘어난다. 모든 조합마다 클래스를 만들면 리모컨 수 × 기기 수만큼 클래스가 필요하다.”",
  "choices": [
   "Prototype",
   "Factory Method",
   "Bridge",
   "Observer"
  ],
  "ans": 2,
  "exp": "리모컨 쪽을 기능의 클래스 계층(Abstraction), 기기 쪽을 구현의 클래스 계층(Implementor)으로 나누고 리모컨이 기기를 필드로 가지면(impl), ‘리모컨 수 + 기기 수’만큼만 클래스가 필요해요."
 },
 {
  "n": 271,
  "ch": 9,
  "lv": 1,
  "t": "mc",
  "q": "Facade 패턴의 부제로 알맞은 것은?",
  "choices": [
   "복잡한 인스턴스를 조립한다",
   "단순한 창구를 만든다",
   "같은 것을 공유해서 낭비를 없앤다",
   "중재자를 통해 처리한다"
  ],
  "ans": 1,
  "exp": "Part 15 Facade의 부제는 ‘단순한 창구를 만든다’예요. ‘중재자를 통해 처리한다’는 Mediator(Part 16), ‘복잡한 인스턴스를 조립한다’는 Builder, ‘공유해서 낭비를 없앤다’는 Flyweight예요."
 },
 {
  "n": 272,
  "ch": 9,
  "lv": 1,
  "t": "mc",
  "q": "facade라는 낱말의 뜻으로 알맞은 것은?",
  "choices": [
   "다리",
   "건물의 정면",
   "중개인·조정자",
   "원형·견본"
  ],
  "ans": 1,
  "exp": "facade는 프랑스어 façade를 어원으로 하는 단어로 ‘건물의 정면’이라는 뜻이에요(‘파사드’라고 읽어요). 건물 뒤쪽이 아무리 복잡해도 손님은 정면 입구만 보고 들어가면 되죠. ‘조정자’는 mediator, ‘원형’은 prototype, ‘다리’는 bridge예요."
 },
 {
  "n": 273,
  "ch": 9,
  "lv": 1,
  "t": "mc",
  "q": "Facade 패턴이 필요해지는 상황으로 교안이 설명한 것은?",
  "choices": [
   "클래스가 많아지고 서로 얽혀, 올바른 순서로 호출하기 어려울 때",
   "인스턴스를 꼭 하나만 만들어야 하는데 여러 곳에서 new를 할 때",
   "같은 내용의 인스턴스를 많이 만들어 메모리가 부족해질 때",
   "객체의 상태를 저장했다가 나중에 원래대로 되돌려야 할 때"
  ],
  "ans": 0,
  "exp": "프로그램은 점점 커지고, 많은 클래스가 서로 연관되어 복잡해져요. 클래스를 쓰려면 관계를 이해하고 <b>올바른 순서로 메서드를 호출</b>해야 하죠. 그래서 처리를 위한 ‘창구’를 하나 준비해 두면, 많은 클래스를 개별적으로 제어하지 않아도 창구에 요청만 하면 돼요."
 },
 {
  "n": 274,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "Facade 역할이 하는 일로 알맞은 것은?",
  "choices": [
   "내부의 모든 클래스를 상속해서 하나의 큰 클래스로 합친다",
   "내부 클래스들이 서로 직접 통신하도록 참조를 연결해 준다",
   "외부의 요청을 저장해 두었다가 나중에 한꺼번에 실행한다",
   "외부엔 간단한 API만 보이고, 내부 클래스를 차례로 쓴다"
  ],
  "ans": 3,
  "exp": "Facade 패턴은 복잡하게 얽혀서 너저분한 세부 내용을 정리해 <b>높은 수준의 인터페이스(API)</b>를 제공해요. Facade 역은 외부에 간단한 API를 보여 주고, 내부에서는 각 클래스의 역할과 의존 관계를 고려해 <b>올바른 순서로</b> 클래스를 사용해요."
 },
 {
  "n": 275,
  "ch": 9,
  "lv": 1,
  "t": "mc",
  "q": "예제 프로그램(웹 페이지 작성) 클래스와 하는 일을 바르게 짝지은 것은?",
  "choices": [
   "Database: 메일 주소로 이름을 얻음 · HtmlWriter: HTML 작성 · PageMaker: 웹 페이지 작성 창구",
   "Database: 메일 주소로 이름을 얻음 · HtmlWriter: 웹 페이지 작성 창구 · PageMaker: HTML 작성",
   "Database: HTML 작성 · HtmlWriter: 웹 페이지 작성 창구 · PageMaker: 메일 주소로 이름을 얻음",
   "Database: 웹 페이지 작성 창구 · HtmlWriter: 메일 주소로 이름을 얻음 · PageMaker: HTML 작성"
  ],
  "ans": 0,
  "exp": "표 15-1이에요. Database는 이메일 주소에서 사용자 이름을 얻는 클래스, HtmlWriter는 HTML 파일을 작성하는 클래스, PageMaker는 이메일 주소로 사용자의 웹 페이지를 작성하는 클래스(Facade 역)예요. Main은 동작 테스트용이고 이름 없는 패키지에 있어요."
 },
 {
  "n": 276,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "Database.getProperties(\"maildata\")가 하는 일로 옳은 것은?",
  "choices": [
   "maildata.html 파일을 만들고 사용자 이름을 한 줄씩 써 넣는다",
   "Database 인스턴스를 하나만 만들어 두고 그것을 그대로 돌려준다",
   "maildata.txt를 읽어 주소=이름 쌍을 담은 Properties를 준다",
   "maildata라는 DB 서버에 접속해 SQL로 사용자 목록을 가져온다"
  ],
  "ans": 2,
  "exp": "데이터베이스 이름 뒤에 <code>.txt</code>를 붙인 파일(maildata.txt)을 <code>Properties.load</code>로 읽어서 돌려줘요. Database는 java.util.Properties를 간이 데이터베이스로 보고, ‘이메일 주소=이름’ 세트를 데이터 파일로 관리해요.",
  "code": "public static Properties getProperties(String dbname) throws IOException {\n    String filename = dbname + \".txt\";\n    Properties prop = new Properties();\n    prop.load(new FileReader(filename));\n    return prop;\n}"
 },
 {
  "n": 277,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "Database와 PageMaker의 생성자가 <code>private</code>인 이유로 가장 알맞은 것은?",
  "choices": [
   "인스턴스를 하나만 만들어 getInstance로 꺼내 쓰게 하려고",
   "static 메서드만 쓰므로 인스턴스를 만들 필요가 없어서",
   "하위 클래스가 생성자를 오버라이드해서 동작을 바꾸게 하려고",
   "같은 패키지의 클래스만 인스턴스를 만들 수 있게 하려고"
  ],
  "ans": 1,
  "exp": "Database는 Properties의 인스턴스를 만들지 않고 static 메서드 getProperties로 얻고, PageMaker도 static 메서드 makeWelcomePage만 제공해요. 인스턴스가 필요 없으므로 <code>private</code> 생성자로 <code>new</code>를 막아 두었어요. getInstance로 하나만 만드는 것은 Singleton이고, private 생성자는 같은 패키지에서도 new할 수 없어요."
 },
 {
  "n": 278,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "HtmlWriter에 숨겨진 ‘제약’으로 교안이 지적한 것은?",
  "choices": [
   "title 메서드를 가장 먼저 호출해야 한다",
   "close 메서드를 가장 먼저 호출해야 한다",
   "paragraph는 한 번만 호출할 수 있다",
   "mailto는 link보다 먼저 호출할 수 없다"
  ],
  "ans": 0,
  "exp": "title은 <code>&lt;!DOCTYPE html&gt;&lt;html&gt;&lt;head&gt;…&lt;body&gt;</code>까지 출력하므로 <b>가장 먼저</b> 호출해야 올바른 HTML이 돼요. 이런 제약은 HtmlWriter 코드만 봐서는 드러나지 않아요. 창구인 PageMaker가 이 제약을 지키도록 작성되어 있어서, 사용하는 쪽은 신경 쓰지 않아도 돼요."
 },
 {
  "n": 279,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "HtmlWriter의 mailto(\"hyuki@example.com\", \"Hiroshi Yuki\")가 출력하는 한 줄은?",
  "choices": [
   "<code>&lt;p&gt;&lt;a href=\"hyuki@example.com\"&gt;Hiroshi Yuki&lt;/a&gt;&lt;/p&gt;</code>",
   "<code>&lt;p&gt;&lt;a href=\"mailto:hyuki@example.com\"&gt;Hiroshi Yuki&lt;/a&gt;&lt;/p&gt;</code>",
   "<code>&lt;p&gt;&lt;a mailto=\"hyuki@example.com\"&gt;Hiroshi Yuki&lt;/a&gt;&lt;/p&gt;</code>",
   "<code>&lt;a href=\"mailto:hyuki@example.com\"&gt;&lt;p&gt;Hiroshi Yuki&lt;/p&gt;&lt;/a&gt;</code>"
  ],
  "ans": 1,
  "exp": "mailto는 <code>link(\"mailto:\" + mailaddr, username)</code>을 부르고, link는 <code>paragraph(\"&lt;a href=…&gt;\" + caption + \"&lt;/a&gt;\")</code>를 불러요. paragraph가 <code>&lt;p&gt;…&lt;/p&gt;</code>로 감싸므로 링크가 문단 안에 들어가요. HtmlWriter 안에서도 메서드끼리 서로 호출하며 일을 나눠요. (Java로 실행해 확인했어요.)",
  "code": "public void link(String href, String caption) throws IOException {\n    paragraph(\"<a href=\\\"\" + href + \"\\\">\" + caption + \"</a>\");\n}\npublic void mailto(String mailaddr, String username) throws IOException {\n    link(\"mailto:\" + mailaddr, username);\n}"
 },
 {
  "n": 280,
  "ch": 9,
  "lv": 1,
  "t": "mc",
  "q": "PageMaker 클래스에서 외부에 공개된(public) 메서드는?",
  "choices": [
   "생성자 PageMaker()와 makeWelcomePage",
   "title, paragraph, link, mailto, close",
   "getProperties와 makeWelcomePage 두 개",
   "makeWelcomePage 단 하나"
  ],
  "ans": 3,
  "exp": "PageMaker에 정의된 public 메서드는 <b>makeWelcomePage뿐</b>이에요. 이메일 주소와 출력 파일 이름을 지정하기만 하면 웹 페이지가 만들어져요. HtmlWriter의 메서드를 호출하는 복잡한 부분은 PageMaker가 도맡고, 외부에는 메서드 하나만 보여 줘요. 이것이 단순한 창구예요. 생성자는 private이에요."
 },
 {
  "n": 281,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "makeWelcomePage 안에서 일어나는 일의 순서로 옳은 것은?",
  "choices": [
   "HtmlWriter 생성 → close → Database로 이름 얻기 → title → paragraph → mailto",
   "Database로 이름 얻기 → title → close → HtmlWriter 생성 → paragraph → mailto",
   "title → Database로 이름 얻기 → HtmlWriter 생성 → mailto → paragraph → close",
   "Database로 이름 얻기 → HtmlWriter 생성 → title → paragraph 2번 → mailto → close"
  ],
  "ans": 3,
  "exp": "먼저 <code>Database.getProperties(\"maildata\")</code>로 이름을 얻고, <code>new HtmlWriter(new FileWriter(filename))</code>를 만든 뒤 title → paragraph(\"Welcome to…\") → paragraph(\"Nice to meet you!\") → mailto → close 순서로 호출해요. 이 ‘올바른 순서’를 Facade가 책임지기 때문에 Main은 순서를 몰라도 돼요."
 },
 {
  "n": 282,
  "ch": 9,
  "lv": 1,
  "t": "mc",
  "q": "Main 클래스가 웹 페이지를 만들려고 작성한 코드는?",
  "choices": [
   "Database, HtmlWriter, PageMaker를 차례로 new 해서 부르는 여러 줄",
   "<code>new PageMaker().makeWelcomePage(주소, \"welcome.html\");</code> 한 줄",
   "HtmlWriter의 title, paragraph, mailto, close를 부르는 네 줄",
   "<code>PageMaker.makeWelcomePage(주소, \"welcome.html\");</code> 한 줄"
  ],
  "ans": 3,
  "exp": "Main은 pagemaker 패키지의 PageMaker만 이용해요. 내용은 <code>PageMaker.makeWelcomePage(\"hyuki@example.com\", \"welcome.html\");</code> 단 한 줄뿐이에요. static 메서드이고 생성자가 private이므로 <code>new PageMaker()</code>는 쓸 수 없어요."
 },
 {
  "n": 283,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "Main을 실행했을 때 콘솔에 출력되는 결과는?",
  "choices": [
   "아무것도 출력되지 않고, 파일 welcome.html만 조용히 만들어진다",
   "<code>welcome.html is created for Hiroshi Yuki (hyuki@example.com)</code>",
   "<code>welcome.html is created for hyuki@example.com (Hiroshi Yuki)</code>",
   "<code>Hiroshi Yuki's web page is created for hyuki@example.com</code>"
  ],
  "ans": 2,
  "exp": "makeWelcomePage 마지막 줄 <code>System.out.println(filename + \" is created for \" + mailaddr + \" (\" + username + \")\")</code>이 출력돼요(그림 15-4). 이후 welcome.html을 브라우저로 열면 ‘Hiroshi Yuki's web page’ 제목과 두 문단, 이름 링크가 보여요. (Java로 실행해 확인했어요.)"
 },
 {
  "n": 284,
  "ch": 9,
  "lv": 3,
  "t": "mc",
  "q": "maildata.txt에 없는 주소로 <code>makeWelcomePage(\"nobody@example.com\", \"x.html\")</code>을 부르면?",
  "choices": [
   "NullPointerException으로 프로그램이 바로 멈춘다",
   "IOException이 발생해 catch 블록에서 스택 트레이스가 출력된다",
   "x.html은 만들어지지 않고 아무것도 출력되지 않는다",
   "예외 없이 x.html이 만들어지고, 이름 자리에 null이 들어간다"
  ],
  "ans": 3,
  "exp": "<code>Properties.getProperty</code>는 키가 없으면 <code>null</code>을 돌려줘요. 문자열 연결에서 null은 \"null\"로 바뀌므로 ‘null's web page’라는 페이지가 만들어지고 <code>x.html is created for nobody@example.com (null)</code>이 출력돼요(Java로 확인). 창구를 쓰는 쪽이 신경 쓰지 않도록, 이런 예외 상황 처리도 Facade 안에 넣어 두면 좋아요."
 },
 {
  "n": 285,
  "ch": 9,
  "lv": 1,
  "t": "mc",
  "q": "Facade 패턴의 등장인물과 예제 클래스를 바르게 짝지은 것은?",
  "choices": [
   "Facade: HtmlWriter · 그 밖의 많은 배역: Database, PageMaker · Client: Main",
   "Facade: Main · 그 밖의 많은 배역: PageMaker · Client: Database, HtmlWriter",
   "Facade: PageMaker · 그 밖의 많은 배역: Database, HtmlWriter · Client: Main",
   "Facade: Database · 그 밖의 많은 배역: HtmlWriter, Main · Client: PageMaker"
  ],
  "ans": 2,
  "exp": "Facade(정면) 역은 시스템을 구성하는 많은 역을 위한 ‘단순한 창구’로 PageMaker가 맡았어요. 시스템을 구성하는 그 밖의 많은 배역은 Database와 HtmlWriter, Facade를 이용하는 Client(의뢰인) 역은 Main이에요."
 },
 {
  "n": 286,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "‘시스템을 구성하는 그 밖의 많은 배역’에 대한 설명으로 옳은 것은?",
  "choices": [
   "각자의 일을 하며, Facade를 신경 쓰지도 호출하지도 않는다",
   "Facade를 상속해서 Facade의 메서드를 하나씩 오버라이드한다",
   "Facade가 없으면 동작하지 않도록 모두 Facade를 필드로 가진다",
   "Client가 직접 쓰지 못하게 모두 Facade의 내부 클래스로 둔다"
  ],
  "ans": 0,
  "exp": "그 밖의 많은 배역은 각자의 일을 하고, Facade에 대해서는 신경 쓰지 않아요. Facade로부터 호출을 받고 일하지만, 수많은 다른 배역에서 Facade를 <b>호출하는 경우는 없어요</b>. 호출 방향이 Facade → 내부 한쪽뿐이에요."
 },
 {
  "n": 287,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "GoF 책 기준으로 Client 역에 대한 설명으로 옳은 것은?",
  "choices": [
   "Facade 패턴을 이용하지만, Facade 패턴 안에는 포함되지 않는다",
   "Facade 역과 같은 클래스여야 하며, Facade를 상속해서 만든다",
   "시스템 내부의 모든 클래스를 직접 알고 순서대로 호출해야 한다",
   "Facade로부터 호출을 받아 일하는 내부 배역 중 하나이다"
  ],
  "ans": 0,
  "exp": "Client(의뢰인) 역은 Facade 패턴을 이용해요. 교안은 GoF 책(부록 D)에서 Client가 Facade 패턴 안에 포함되지 않는다고 덧붙여요. 예제에서는 Main 클래스가 이 역할을 맡았어요."
 },
 {
  "n": 288,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "교안이 말한 Facade 역할의 핵심은?",
  "choices": [
   "인스턴스 수를 하나로 제한하는 것",
   "클래스 수를 늘려 역할을 나누는 것",
   "인터페이스(API) 수를 줄이는 것",
   "모든 메서드를 public으로 공개하는 것"
  ],
  "ans": 2,
  "exp": "여기서 핵심은 <b>인터페이스(API) 수를 줄이는 것</b>이에요. 클래스와 메서드가 많이 보이면 프로그래머는 무엇을 써야 할지 망설이게 되고, 호출 순서에도 주의해야 해요. 주의해야 한다는 것은 틀리기 쉽다는 말이기도 하죠."
 },
 {
  "n": 289,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "‘API의 수가 적다’는 것을 교안은 무엇이라고 표현했나요?",
  "choices": [
   "외부와의 결합이 느슨하다",
   "외부와의 결합이 강하다",
   "내부 클래스끼리 강하게 결합한다",
   "상속 계층이 깊어진다"
  ],
  "ans": 0,
  "exp": "인터페이스(API)의 수가 적다는 것은 <b>외부와의 결합이 느슨하다</b>고도 표현할 수 있어요. 외부와의 결합이 느슨하면 패키지(클래스의 집합)를 부품으로 재사용하기 쉬워져요."
 },
 {
  "n": 290,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "메서드나 필드를 너무 많이 public으로 선언하면 생기는 문제는?",
  "choices": [
   "같은 패키지 안에서는 public 메서드를 호출할 수 없게 된다",
   "다른 클래스가 마음대로 쓰거나 바꾸게 되어 클래스 내부를 수정하기 어려워진다",
   "public 필드는 자동으로 final이 되어 값을 바꿀 수 없게 된다",
   "컴파일러가 public 메서드를 모두 인라인해서 실행 속도가 느려진다"
  ],
  "ans": 1,
  "exp": "너무 많은 메서드를 public으로 선언하면 클래스 내부를 수정하기 어려워요. 필드도 마찬가지로, 부주의하게 public으로 하면 다른 클래스가 그 필드를 마음대로 참조하거나 변경하므로 클래스를 고치기 어려워져요. 패키지도 마찬가지로 어느 클래스를 public으로 할지 잘 생각해야 해요."
 },
 {
  "n": 291,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "‘재귀적인 Facade 패턴의 적용’이란?",
  "choices": [
   "Facade의 메서드가 자기 자신을 계속 호출해서 처리를 반복한다",
   "Facade를 상속한 하위 Facade를 만들어 기능을 하나씩 늘려 간다",
   "Facade를 가진 클래스 집합 여럿을 모아 그 위에 다시 Facade를 둔다",
   "Facade 인스턴스를 복사해서 똑같은 창구를 여러 개 만들어 둔다"
  ],
  "ans": 2,
  "exp": "클래스보다 큰 단위인 패키지로 눈을 돌리면, Facade 역을 맡은 클래스 집합이 여러 개 있을 때 그것들을 모아 <b>새로운 Facade 역</b>을 도입할 수 있어요. 많은 클래스와 패키지를 가진 큰 시스템에서 요소요소에 Facade를 두면 시스템이 더 편리해져요."
 },
 {
  "n": 292,
  "ch": 9,
  "lv": 3,
  "t": "mc",
  "q": "교안이 말한 ‘프로그래머가 Facade를 만들지 않는 이유 – 심리적 요인’으로 알맞은 것은?",
  "choices": [
   "Facade를 만들면 클래스 수가 줄어 프로그램이 오히려 느려진다",
   "내부를 다 알고 있거나, 아는 척하려고 창구를 만들지 않는다",
   "Java 문법상 static 메서드만 가진 클래스는 만들 수 없다",
   "Facade를 쓰면 내부 클래스를 따로 테스트할 방법이 사라진다"
  ],
  "ans": 1,
  "exp": "숙련된 프로그래머는 시스템 내용이 머릿속에 모두 들어 있어 창구가 필요 없다고 느끼거나, 다른 프로그래머에게 ‘아는 척’을 하려고 창구를 만들지 않을 수 있어요. 교안은 ‘이 클래스를 호출하기 전에 이쪽을 호출해야지’라고 말한다면 Facade를 도입할 신호이며, 노하우는 머릿속이 아니라 <b>코드로 표현</b>해야 한다고 해요."
 },
 {
  "n": 293,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "Facade와 관련된 패턴 설명으로 옳은 것은?",
  "choices": [
   "Facade 역은 반드시 Prototype 패턴으로 복사해서 만들어야 한다",
   "Facade와 Mediator는 둘 다 양방향으로 통신하는 패턴이다",
   "Facade 역은 Strategy처럼 실행 중에 알고리즘을 갈아 끼운다",
   "Abstract Factory는 객체 생성에 대한 Facade로 볼 수 있다"
  ],
  "ans": 3,
  "exp": "Abstract Factory(Part 8)는 ‘객체를 생성하려면 이것만 호출하면 OK’라는 API를 제공하므로 객체 생성에 대한 Facade로 볼 수 있어요. 또 Facade 역은 Singleton(Part 5)으로 만들어질 수 있어요. Mediator와 비교하면 <b>Facade는 단방향, Mediator는 양방향</b>이에요."
 },
 {
  "n": 294,
  "ch": 9,
  "lv": 2,
  "t": "mc",
  "q": "Facade 역을 Singleton으로 만드는 이유로 가장 알맞은 것은?",
  "choices": [
   "창구는 시스템에 하나만 있으면 충분한 경우가 많기 때문에",
   "창구를 여러 개 복사해 두어야 동시에 요청을 처리할 수 있어서",
   "Singleton으로 만들어야만 static 메서드를 쓸 수 있어서",
   "Singleton이 아니면 내부 클래스를 호출할 수 없어서"
  ],
  "ans": 0,
  "exp": "관련 패턴에서 ‘Facade 역은 Singleton 패턴으로 만들어질 수 있다’고 해요. 창구는 시스템에 하나만 있으면 충분한 경우가 많아요. 예제의 PageMaker는 아예 인스턴스를 만들지 않고 static 메서드로 창구를 제공했어요."
 },
 {
  "n": 295,
  "ch": 9,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 15-1] 클래스 설계자는 앞으로의 확장이나 프로그램 개선에 대비해 PageMaker 클래스만 pagemaker 패키지 밖에서 이용할 수 있게 하고 싶어요. Database 클래스와 HtmlWriter 클래스를 pagemaker 패키지 밖에서 이용할 수 없게 하려면 예제 프로그램을 어떻게 바꿔야 할까요?",
  "answer": "// Database와 HtmlWriter의 클래스 선언에서 public을 뗀다(패키지 전용, package-private).\npackage pagemaker;\nclass Database {              // public 삭제\n    ...\n}\n\npackage pagemaker;\nclass HtmlWriter {            // public 삭제\n    ...\n}\n\n// PageMaker는 같은 pagemaker 패키지이므로 그대로 사용할 수 있다.\n// 패키지 밖의 Main에서 import pagemaker.Database; 를 쓰면\n// \"Database is not public in pagemaker; cannot be accessed from outside package\" 컴파일 에러.",
  "kw": [
   "public 삭제",
   "package-private",
   "같은 패키지",
   "PageMaker만 public",
   "컴파일 에러"
  ],
  "exp": "클래스 선언에 접근 제어자를 붙이지 않으면 <b>같은 패키지 안에서만</b> 쓸 수 있어요. 이렇게 하면 외부에 보이는 것은 PageMaker 하나뿐이라, 나중에 Database나 HtmlWriter를 마음대로 고쳐도 패키지 밖의 코드는 영향을 받지 않아요. Java로 확인해 보니 패키지 밖에서 Database를 import하면 컴파일 에러가 나요."
 },
 {
  "n": 296,
  "ch": 9,
  "lv": 3,
  "t": "self",
  "q": "[교안 문제 15-2] maildata.txt에 포함된 사용자의 이메일 주소 링크 페이지를 만드는 makeLinkPage 메서드를 PageMaker 클래스에 추가하세요. 호출은 <code>PageMaker.makeLinkPage(\"linkpage.html\");</code>처럼 하고, 실행하면 <code>linkpage.html is created.</code>가 출력되어야 해요.",
  "answer": "public static void makeLinkPage(String filename) {\n    try {\n        HtmlWriter writer = new HtmlWriter(new FileWriter(filename));\n        writer.title(\"Link page\");\n        Properties mailprop = Database.getProperties(\"maildata\");\n        Enumeration en = mailprop.propertyNames();\n        while (en.hasMoreElements()) {\n            String mailaddr = (String) en.nextElement();\n            String username = mailprop.getProperty(mailaddr, \"(unknown)\");\n            writer.mailto(mailaddr, username);\n        }\n        writer.close();\n        System.out.println(filename + \" is created.\");\n    } catch (IOException e) {\n        e.printStackTrace();\n    }\n}\n// import java.util.Enumeration; 추가",
  "kw": [
   "static",
   "title",
   "propertyNames",
   "mailto",
   "close",
   "is created."
  ],
  "exp": "창구(PageMaker)에 메서드를 하나 더 추가하는 것뿐이고, Database와 HtmlWriter는 그대로 재사용해요. title을 먼저 부르고 close로 끝내는 ‘올바른 순서’도 창구 안에서 지켜요. Java로 실행하면 사용자 4명의 mailto 링크가 담긴 linkpage.html이 만들어져요. 다만 Properties는 해시 기반이라 <b>링크 순서는 파일에 적힌 순서와 다를 수 있어요</b>(확인했을 때 Hong Gildong이 먼저 나왔어요)."
 },
 {
  "n": 297,
  "ch": 9,
  "lv": 2,
  "t": "self",
  "q": "Facade 패턴을 쓰지 않았다면 Main에서 웹 페이지를 만들기 위해 무엇을 알고 있어야 했을지 설명하고, Facade를 쓰면 무엇이 달라지는지 정리해 보세요.",
  "answer": "Facade가 없다면 Main이 직접\n- Database.getProperties(\"maildata\")로 이름을 얻고\n- new HtmlWriter(new FileWriter(filename))를 만들고\n- title → paragraph → paragraph → mailto → close 순서를 지켜야 한다\n  (title을 가장 먼저 불러야 한다는 숨은 제약까지 알아야 한다).\n같은 기능이 여러 곳에서 필요하면 이 순서가 곳곳에 복사된다.\n\nFacade(PageMaker)를 쓰면 Main은 makeWelcomePage 한 줄만 알면 된다.\n내부 클래스나 호출 순서가 바뀌어도 PageMaker만 고치면 되고,\n외부와의 결합이 느슨해져 pagemaker 패키지를 부품으로 재사용하기 쉬워진다.",
  "kw": [
   "Database",
   "HtmlWriter",
   "호출 순서",
   "title 먼저",
   "한 줄",
   "결합이 느슨"
  ],
  "exp": "Facade의 효과는 ‘외부가 알아야 할 것’을 줄이는 거예요. 알아야 할 API와 순서가 줄면 틀릴 일도 줄고, 내부를 고칠 때 바깥이 영향을 덜 받아요."
 },
 {
  "n": 298,
  "ch": 10,
  "lv": 1,
  "t": "mc",
  "q": "Mediator 패턴의 부제로 알맞은 것은?",
  "choices": [
   "상태 변화를 알려 준다",
   "상태를 저장한다",
   "중재자를 통해 처리한다",
   "단순한 창구를 만든다"
  ],
  "ans": 2,
  "exp": "Part 16 Mediator의 부제는 ‘중재자를 통해 처리한다’예요. ‘단순한 창구’는 Facade, ‘상태 변화를 알려 준다’는 Observer, ‘상태를 저장한다’는 Memento예요."
 },
 {
  "n": 299,
  "ch": 10,
  "lv": 1,
  "t": "mc",
  "q": "Mediator 패턴에서 ‘중재자’와 ‘각 멤버’를 부르는 이름은?",
  "choices": [
   "facade(정면)와 client(의뢰인)",
   "subject(관찰 대상)와 observer(관찰자)",
   "mediator(조정자)와 colleague(동료)",
   "originator(작성자)와 caretaker(관리인)"
  ],
  "ans": 2,
  "exp": "Mediator 패턴에서 ‘중재자’는 mediator(조정자), ‘각 멤버’는 colleague(동료)라고 해요. 교안은 GoF 책에서 사용된 용어를 그대로 써요."
 },
 {
  "n": 300,
  "ch": 10,
  "lv": 1,
  "t": "mc",
  "q": "교안의 ‘갈등을 빚는 그룹’ 이야기에서 중재자가 정한 규칙은?",
  "choices": [
   "멤버끼리 서로 직접 지시하고, 중재자는 결과만 기록해 둔다",
   "멤버는 모두 중재자에게만 보고하고, 중재자만 멤버에게 지시한다",
   "가장 경험 많은 멤버가 다른 멤버에게 직접 지시를 내린다",
   "멤버는 모두 같은 일을 하고, 서로 상황을 공유하지 않는다"
  ],
  "ans": 1,
  "exp": "멤버 10명이 서로 지시하면서 대혼란이 생겼는데, 중재자가 ‘모두 저에게 상황을 보고하세요. 그러면 제가 모든 것을 고려해 지시를 내리겠습니다’라고 했어요. 그 결과 <b>멤버는 중재자에게만 보고하고, 중재자만 멤버에게 지시</b>하게 되었고, 멤버끼리 살피거나 지시하는 일은 없어졌어요."
 },
 {
  "n": 301,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "Mediator 패턴이 등장할 차례로 교안이 말한 상황은?",
  "choices": [
   "알고리즘을 실행 중에 바꿔 끼우고 싶을 때",
   "같은 객체를 여러 곳에서 공유하고 싶을 때",
   "다수의 객체 사이에서 조정해야 할 때",
   "한 객체의 상태를 저장했다가 되돌릴 때"
  ],
  "ans": 2,
  "exp": "<b>다수의 객체 사이에서 조정해야 할 때</b>가 Mediator 패턴이 등장할 차례예요. 개별 객체가 서로 통신하는 것이 아니라 ‘의지가 되는 중재자’를 두고 그 중재자하고만 통신하도록 해요. 그리고 표시 컨트롤 로직은 중재자 안에만 기술해요."
 },
 {
  "n": 302,
  "ch": 10,
  "lv": 1,
  "t": "mc",
  "q": "예제 프로그램(로그인 대화상자)이 게스트 로그인일 때의 상태로 옳은 것은?",
  "choices": [
   "사용자 이름·패스워드는 비활성, OK 버튼은 활성",
   "사용자 이름만 활성, 패스워드와 OK 버튼은 비활성",
   "모든 입력란과 OK, Cancel 버튼이 비활성",
   "사용자 이름·패스워드는 활성, OK 버튼은 비활성"
  ],
  "ans": 0,
  "exp": "게스트 로그인이 선택되어 있으면 사용자 이름과 패스워드가 ‘비활성화’되어 입력할 수 없고, OK 버튼은 항상 ‘활성화’돼요. Cancel 버튼은 언제나 활성이에요. (Java로 실행해 초기 상태를 확인했어요.)"
 },
 {
  "n": 303,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "사용자 로그인을 선택하고 사용자 이름에 ‘Y’ 한 글자만 입력했을 때 상태는?",
  "choices": [
   "패스워드는 활성, OK 버튼은 비활성",
   "패스워드는 비활성, OK 버튼은 활성",
   "패스워드와 OK 버튼 모두 비활성",
   "패스워드와 OK 버튼 모두 활성"
  ],
  "ans": 0,
  "exp": "그림 16-3이에요. 사용자 이름에 문자가 하나라도 입력되면 패스워드는 활성화되지만, 패스워드가 비어 있으므로 OK 버튼은 아직 비활성이에요. 패스워드에도 문자가 들어가면 OK가 활성화돼요(그림 16-4)."
 },
 {
  "n": 304,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "패스워드가 입력된 상태에서 사용자 이름을 지우면 어떻게 되나요?",
  "choices": [
   "OK 버튼은 그대로 활성이고 패스워드만 비활성화된다",
   "패스워드는 그대로 활성이고 OK 버튼만 비활성화된다",
   "아무것도 바뀌지 않고 이전 상태를 그대로 유지한다",
   "패스워드와 OK 버튼이 모두 비활성화된다"
  ],
  "ans": 3,
  "exp": "그림 16-6이에요. 패스워드가 입력되어 있어도 사용자 이름이 비면 userpassChanged의 else 쪽으로 가서 textPass와 buttonOk가 모두 비활성화돼요. (Java로 실행해 확인했어요.)"
 },
 {
  "n": 305,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "교안이 이 로직을 각 클래스(라디오 버튼, 텍스트 필드, 버튼)에 나눠 쓰면 안 된다고 한 이유는?",
  "choices": [
   "객체끼리 서로를 통제하게 되고, 코드가 흩어져 디버깅이 어려워서",
   "AWT의 각 컴포넌트 클래스는 final이라 하위 클래스를 못 만들어서",
   "각 클래스에 로직을 넣으면 실행 속도가 느려져 화면이 멈춰서",
   "각 클래스가 서로 다른 패키지에 있어 메서드를 호출할 수 없어서"
  ],
  "ans": 0,
  "exp": "로직을 각 클래스에 분산시키면 객체가 서로 연관되어 서로를 통제하는 상황에 빠져요. 비슷한 코드가 각 클래스에 제각각 기술되므로 작성과 디버깅이 어렵고, 이메일 주소 입력란 하나만 추가해도 큰일이에요."
 },
 {
  "n": 306,
  "ch": 10,
  "lv": 1,
  "t": "mc",
  "q": "Mediator 인터페이스에 선언된 두 메서드와 역할을 바르게 짝지은 것은?",
  "choices": [
   "createColleagues: 관리할 멤버 생성 · colleagueChanged: 멤버가 상담을 요청",
   "setMediator: 중재자를 기억 · colleagueChanged: 중재자를 새로 만듦",
   "createColleagues: 멤버에게 활성/비활성 지시 · colleagueChanged: 멤버 생성",
   "setMediator: 관리할 멤버 생성 · setColleagueEnabled: 멤버가 상담을 요청"
  ],
  "ans": 0,
  "exp": "createColleagues는 Mediator가 관리할 멤버(버튼, 텍스트 필드 등)를 생성하는 메서드, colleagueChanged는 멤버인 Colleague가 호출하는 메서드로 중재자에게 ‘상담’을 요청하는 것에 해당해요. setMediator와 setColleagueEnabled는 Colleague 인터페이스의 메서드예요.",
  "code": "public interface Mediator {\n    public abstract void createColleagues();\n    public abstract void colleagueChanged();\n}"
 },
 {
  "n": 307,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "Colleague 인터페이스의 setColleagueEnabled(boolean enabled)에 대한 설명으로 옳은 것은?",
  "choices": [
   "중재자에게서 내려오는 ‘지시’로, 활성/비활성을 스스로 판단하지 않고 중재자 판단에 따른다",
   "Colleague가 중재자에게 상태 변화를 알리는 ‘보고’로, 상담을 요청하는 메서드다",
   "Colleague가 다른 Colleague의 활성 상태를 직접 바꾸려고 부르는 메서드다",
   "중재자를 기억하는 메서드로, 이 메서드의 인수가 나중에 상담할 상대가 된다"
  ],
  "ans": 0,
  "exp": "setColleagueEnabled는 중재자로부터 내려오는 ‘지시’예요. true면 자기 자신을 활성 상태로, false면 비활성 상태로 만들어요. 자신이 활성이어야 하는지를 <b>스스로 판단하는 것이 아니라 중재자의 판단에 따라</b> 결정함을 나타내요. ‘보고’는 colleagueChanged, ‘기억’은 setMediator예요."
 },
 {
  "n": 308,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "setMediator 메서드의 의미로 교안이 설명한 것은?",
  "choices": [
   "‘다른 멤버를 기억해 주세요’라는 의미로, 멤버끼리 직접 통신할 때 쓴다",
   "‘내가 중재자니까 기억해 주세요’라는 의미로, 받은 인스턴스는 나중에 상담할 때 쓴다",
   "‘상태가 바뀌었어요’라는 의미로, 중재자에게 상담을 요청할 때 쓴다",
   "‘나를 중재자로 바꿔 주세요’라는 의미로, Colleague가 중재자 역할을 넘겨받는다"
  ],
  "ans": 1,
  "exp": "setMediator는 Mediator를 구현한 LoginFrame이 ‘내가 중재자니까 기억해 주세요’라는 의미로 호출해요. 인수로 받은 인스턴스는 나중에 상담이 필요할 때(colleagueChanged를 호출할 때) 써요."
 },
 {
  "n": 309,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "ColleagueButton의 선언 <code>class ColleagueButton extends Button implements Colleague</code>에서 알 수 있는 것은?",
  "choices": [
   "Colleague의 하위 클래스이면서 Button 인터페이스를 구현한다",
   "Button의 하위 클래스이면서 Colleague 인터페이스를 구현한다",
   "Button을 필드로 가지고 Colleague에게 일을 위임하는 구조이다",
   "Button과 Colleague 두 클래스를 동시에 상속하는 다중 상속이다"
  ],
  "ans": 1,
  "exp": "Java의 클래스는 여러 클래스를 확장(extends)할 수 없지만, 여러 인터페이스를 구현(implements)할 수는 있어요. ColleagueButton은 AWT의 Button 기능을 물려받으면서 Colleague로서 중재자와 협조해요. ColleagueTextField는 TextListener도, ColleagueCheckbox는 ItemListener도 함께 구현해요."
 },
 {
  "n": 310,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "ColleagueTextField의 setColleagueEnabled가 setEnabled 외에 하는 일은?",
  "choices": [
   "활성이면 배경을 흰색, 비활성이면 밝은 회색으로 바꾼다",
   "활성이 되면 중재자에게 colleagueChanged를 호출한다",
   "비활성이 되면 입력된 문자열을 모두 지운다",
   "비활성이면 텍스트 필드를 화면에서 숨긴다"
  ],
  "ans": 0,
  "exp": "<code>setBackground(enabled ? Color.white : Color.lightGray);</code>로 활성 시에는 배경색을 흰색, 비활성 시에는 밝은 회색으로 바꿔요. 입력 내용을 지우거나 숨기지는 않아요.",
  "code": "@Override\npublic void setColleagueEnabled(boolean enabled) {\n    setEnabled(enabled);\n    setBackground(enabled ? Color.white : Color.lightGray);\n}"
 },
 {
  "n": 311,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "ColleagueTextField의 textValueChanged가 하는 일은?",
  "choices": [
   "문자열이 바뀌면 패스워드 필드의 활성 상태를 직접 바꾼다",
   "문자열이 바뀌면 OK 버튼의 setColleagueEnabled를 부른다",
   "문자열이 바뀌면 그 내용을 maildata.txt에 저장해 둔다",
   "문자열이 바뀌면 중재자의 colleagueChanged()를 부른다"
  ],
  "ans": 3,
  "exp": "textValueChanged는 TextListener 인터페이스의 메서드로, 텍스트 내용이 바뀌면 AWT 프레임워크가 호출해요. 예제에서는 다른 멤버를 직접 건드리지 않고 <b>중재자에게만</b> ‘문자열이 바뀌었다’고 알려요. 판단은 중재자가 해요."
 },
 {
  "n": 312,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "예제에서 ColleagueCheckbox가 실제로 사용되는 모습은?",
  "choices": [
   "CheckboxGroup으로 묶여 라디오 버튼으로 쓰인다",
   "여러 개를 함께 체크할 수 있는 체크 박스로 쓰인다",
   "패스워드 입력란 옆에서 ‘보이기’ 토글로 쓰인다",
   "OK·Cancel 버튼을 대신하는 확인 상자로 쓰인다"
  ],
  "ans": 0,
  "exp": "ColleagueCheckbox는 java.awt.Checkbox의 하위 클래스지만, 예제에서는 CheckboxGroup을 사용해 <b>라디오 버튼</b>으로 쓰여요. 상태 변화는 ItemListener의 itemStateChanged로 파악해 중재자에게 알려요."
 },
 {
  "n": 313,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "LoginFrame 생성자에서 하는 일에 포함되지 <b>않는</b> 것은?",
  "choices": [
   "각 Colleague끼리 서로를 setMediator로 등록한다",
   "createColleagues 메서드로 Colleague를 생성한다",
   "4×2 GridLayout을 설정하고 Colleague를 배치한다",
   "colleagueChanged를 불러 활성/비활성 초기 상태를 설정한다"
  ],
  "ans": 0,
  "exp": "생성자에서는 배경색 설정, 레이아웃 매니저 설정(4×2), createColleagues로 Colleague 생성, 배치, colleagueChanged로 초기 상태 설정, 표시를 해요. setMediator에는 Colleague끼리가 아니라 <b>중재자 자신(this)</b>을 넘겨요."
 },
 {
  "n": 314,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "createColleagues 안의 <code>checkGuest.setMediator(this);</code>에서 this가 가리키는 것은?",
  "choices": [
   "checkGuest 인스턴스 자신",
   "Main 클래스의 인스턴스",
   "CheckboxGroup 인스턴스",
   "LoginFrame 인스턴스"
  ],
  "ans": 3,
  "exp": "createColleagues는 LoginFrame의 메서드이므로 this는 LoginFrame 인스턴스예요. 각 Colleague에게 ‘내가 당신의 중재자니까, 무슨 일이 있으면 알려 줘’라고 말해 두는 셈이에요. 이와 함께 각 Listener도 설정해서 AWT 프레임워크에서 적절히 호출되게 해요."
 },
 {
  "n": 315,
  "ch": 10,
  "lv": 1,
  "t": "mc",
  "q": "이 프로그램에서 가장 중요한 메서드로 교안이 꼽은 것은?",
  "choices": [
   "LoginFrame의 colleagueChanged",
   "Main의 main",
   "ColleagueButton의 setMediator",
   "ColleagueTextField의 textValueChanged"
  ],
  "ans": 0,
  "exp": "가장 중요한 메서드는 LoginFrame의 <b>colleagueChanged</b>예요. 이 안에서 ‘표시의 활성/비활성을 설정하는 복잡한 처리’를 해요. 모든 Colleague의 상태 변화가 이 메서드로 <b>집결</b>돼요."
 },
 {
  "n": 316,
  "ch": 10,
  "lv": 3,
  "t": "mc",
  "q": "LoginFrame의 colleagueChanged를 보고, 사용자 로그인 상태에서 호출되는 메서드는?",
  "choices": [
   "textUser.setColleagueEnabled(false) 후 buttonOk.setColleagueEnabled(true)",
   "userpassChanged() 없이 buttonOk.setColleagueEnabled(false)만",
   "textUser.setColleagueEnabled(true) 후 userpassChanged()",
   "textPass.setColleagueEnabled(true) 후 buttonOk.setColleagueEnabled(true)"
  ],
  "ans": 2,
  "exp": "checkGuest.getState()가 false(사용자 로그인)면 else 쪽으로 가서 사용자 이름을 활성화하고, 나머지 판단은 private 메서드 userpassChanged에 맡겨요. 게스트 로그인이면 사용자 이름·패스워드를 비활성, OK를 활성으로 해요.",
  "code": "public void colleagueChanged() {\n    if (checkGuest.getState()) {\n        // 게스트 로그인\n        textUser.setColleagueEnabled(false);\n        textPass.setColleagueEnabled(false);\n        buttonOk.setColleagueEnabled(true);\n    } else {\n        // 사용자 로그인\n        textUser.setColleagueEnabled(true);\n        userpassChanged();\n    }\n}"
 },
 {
  "n": 317,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "userpassChanged가 private인 이유로 가장 알맞은 것은?",
  "choices": [
   "중재자 내부에서만 쓰는 공통 처리라서 외부에 공개할 필요가 없으므로",
   "Mediator 인터페이스에 선언된 메서드라서 반드시 private이어야 하므로",
   "Colleague들이 직접 호출해야 하므로 같은 패키지에만 공개하려고",
   "AWT 프레임워크가 자동으로 호출하는 Listener 메서드이므로"
  ],
  "ans": 0,
  "exp": "userpassChanged는 textUser 또는 textPass가 바뀌었을 때 각 Colleague의 활성/비활성을 판정하는 공통 처리로, LoginFrame <b>내부에서만</b> 사용하는 private 메서드예요. Colleague는 colleagueChanged만 알면 되고, 판단 세부는 숨겨 둬요."
 },
 {
  "n": 318,
  "ch": 10,
  "lv": 1,
  "t": "mc",
  "q": "Mediator 패턴의 등장인물과 예제 클래스를 바르게 짝지은 것은?",
  "choices": [
   "Mediator: Main · ConcreteMediator: LoginFrame · ConcreteColleague: Frame, Button",
   "Mediator: Mediator 인터페이스 · ConcreteMediator: LoginFrame · ConcreteColleague: ColleagueButton 등",
   "Mediator: LoginFrame · ConcreteMediator: Mediator 인터페이스 · ConcreteColleague: Colleague",
   "Mediator: Colleague 인터페이스 · ConcreteMediator: ColleagueButton · ConcreteColleague: LoginFrame"
  ],
  "ans": 1,
  "exp": "Mediator(조정자) 역은 Colleague와 통신하고 조정하는 API를 정의해요(Mediator 인터페이스). ConcreteMediator는 그 API를 구현해 실제로 조정해요(LoginFrame). Colleague(동료) 역은 Mediator와 통신하는 API를 정의하고(Colleague 인터페이스), ConcreteColleague는 그것을 구현해요(ColleagueButton, ColleagueTextField, ColleagueCheckbox)."
 },
 {
  "n": 319,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "인스턴스 5개가 서로 통신할 때 통신 경로의 수로 교안이 든 값은?",
  "choices": [
   "5개",
   "10개",
   "25개",
   "20개"
  ],
  "ans": 3,
  "exp": "A→B와 A←B처럼 방향까지 세면 n개의 인스턴스 사이 경로는 n×(n−1)개예요. 2개면 2개, 3개면 6개, 4개면 12개, <b>5개면 20개</b>, 6개면 30개로 가파르게 늘어나요. Mediator를 두면 각 멤버는 중재자하고만 통신하므로 이 증가를 억제할 수 있어요."
 },
 {
  "n": 320,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "‘분산이 오히려 화를 부를 때’에서 교안이 말한 내용은?",
  "choices": [
   "객체지향에서는 처리를 언제나 최대한 여러 클래스로 나눠야 한다",
   "중재자에 로직을 모으면 버그가 났을 때 모든 Colleague를 고친다",
   "분산할 것은 분산하고, 표시 로직처럼 집중할 것은 한곳에 모은다",
   "한곳에 모으면 메서드가 복잡해지므로 Mediator는 피하는 편이 낫다"
  ],
  "ans": 2,
  "exp": "객체지향에서는 보통 처리를 분산하지만, 이번 예제처럼 경우에 따라서는 분산이 현명하지 않아요. colleagueChanged가 복잡해서 버그가 생기더라도, <b>표시 활성/비활성에 관한 로직은 이곳에만 존재</b>하므로 여기만 디버깅하면 돼요. 로직이 각 Colleague에 흩어져 있으면 만들기도, 고치기도 힘들어요."
 },
 {
  "n": 321,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "‘재사용할 수 있는 것은 무엇인가?’에 대한 교안의 결론은?",
  "choices": [
   "ConcreteColleague와 ConcreteMediator 모두 재사용할 수 없다",
   "ConcreteColleague와 ConcreteMediator 모두 그대로 재사용하기 쉽다",
   "ConcreteMediator는 재사용하기 쉽지만, ConcreteColleague는 재사용하기 어렵다",
   "ConcreteColleague는 재사용하기 쉽지만, ConcreteMediator는 재사용하기 어렵다"
  ],
  "ans": 3,
  "exp": "ColleagueButton, ColleagueTextField, ColleagueCheckbox에는 특정 대화상자에 의존하는 코드가 없어서 새 대화상자에서도 재사용할 수 있어요. 반면 애플리케이션에 대한 의존성이 높은 부분은 LoginFrame에 갇혀 있어요. <b>애플리케이션에 대한 의존성이 높다는 것은 재사용성이 낮다</b>는 것이에요."
 },
 {
  "n": 322,
  "ch": 10,
  "lv": 2,
  "t": "mc",
  "q": "Mediator와 관련된 패턴 설명으로 옳은 것은?",
  "choices": [
   "Mediator와 Colleague의 통신은 Observer로 이룰 수 있다",
   "Mediator 역은 반드시 Prototype으로 복사해서 여러 개를 둔다",
   "Mediator는 단방향, Facade는 양방향으로 통신하는 패턴이다",
   "Colleague 역은 Memento로 중재자의 상태를 저장해야만 한다"
  ],
  "ans": 0,
  "exp": "관련 패턴에서 Observer(Part 17)는 ‘Mediator 역과 Colleague 역의 통신은 Observer 패턴을 사용하여 이루어질 수 있다’고 해요. Colleague가 상태 변화를 알리는 모습이 Observer의 통지와 닮았어요. 방향은 반대로, <b>Mediator가 양방향이고 Facade가 단방향</b>이에요."
 },
 {
  "n": 323,
  "ch": 10,
  "lv": 3,
  "t": "mc",
  "q": "교안 ‘GUI 프로그래밍을 할 때 주의점’에서 말한 내용으로 옳은 것은?",
  "choices": [
   "Listener 설정만으로도 같은 기능을 만들 수 있으니 무리하게 적용하지 않는다",
   "GUI 프로그램은 반드시 Mediator 패턴으로 만들고 다른 방식은 쓰지 않는다",
   "AWT에서는 Listener를 쓸 수 없으므로 Mediator 인터페이스가 꼭 필요하다",
   "Java의 GUI 툴킷은 모두 Mediator 패턴을 기본으로 내장하고 있어 필요 없다"
  ],
  "ans": 0,
  "exp": "예제는 패턴 설명이 목적이라 AWT 프로그램치고는 다소 번거롭게 구현됐어요. Colleague나 Mediator 인터페이스를 일일이 거치지 않아도 Listener를 설정하는 것만으로 같은 기능을 만들 수 있어요. Java의 GUI 툴킷마다 고유한 구현 방식이 있으니, Mediator 패턴을 <b>무리하게 적용하지 말고</b> 각 방식을 이해하고 프로그래밍하라고 해요."
 },
 {
  "n": 324,
  "ch": 10,
  "lv": 3,
  "t": "self",
  "q": "[응용] 로그인 대화상자에 ‘사용자 이름과 패스워드가 모두 4자 이상일 때만 OK 버튼을 활성화한다’는 규칙을 추가하려고 해요. 어느 클래스의 어디를 고치면 될까요? 코드로 써 보세요.",
  "answer": "// 활성/비활성 로직은 중재자(LoginFrame) 안에만 있으므로 userpassChanged만 고친다.\nprivate void userpassChanged() {\n    if (textUser.getText().length() > 0) {\n        textPass.setColleagueEnabled(true);\n        if (textUser.getText().length() >= 4 && textPass.getText().length() >= 4) {\n            buttonOk.setColleagueEnabled(true);\n        } else {\n            buttonOk.setColleagueEnabled(false);\n        }\n    } else {\n        textPass.setColleagueEnabled(false);\n        buttonOk.setColleagueEnabled(false);\n    }\n}\n// ColleagueButton, ColleagueTextField, ColleagueCheckbox는 고치지 않는다.",
  "kw": [
   "LoginFrame",
   "userpassChanged",
   "length() >= 4",
   "Colleague는 수정 안 함"
  ],
  "exp": "Mediator 패턴의 효과가 바로 보이는 문제예요. 표시 규칙이 바뀌어도 <b>중재자 한 곳</b>만 고치면 되고, 버튼이나 텍스트 필드 클래스는 그대로 재사용돼요. 로직이 각 Colleague에 흩어져 있었다면 여러 클래스를 함께 고쳐야 했을 거예요."
 },
 {
  "n": 325,
  "ch": 10,
  "lv": 3,
  "t": "self",
  "q": "[응용] 로그인 대화상자에 ‘이메일 주소’ 입력란을 추가하고, 사용자 로그인일 때 사용자 이름·패스워드·이메일이 모두 채워져야 OK가 활성화되게 하려면 무엇을 바꿔야 할까요? 바꿀 곳을 정리해 보세요.",
  "answer": "1) LoginFrame에 필드 추가: private ColleagueTextField textMail;\n2) createColleagues에서 생성·연결\n   textMail = new ColleagueTextField(\"\", 10);\n   textMail.setMediator(this);\n   textMail.addTextListener(textMail);\n3) 생성자에서 배치: add(new Label(\"Email:\")); add(textMail);\n   (GridLayout을 5×2로 늘린다)\n4) colleagueChanged / userpassChanged에서 textMail의 활성/비활성과\n   OK 판정 조건(세 칸 모두 length() > 0)을 추가한다.\n\nColleagueTextField 클래스 자체는 그대로 재사용한다.\n고치는 곳은 중재자(LoginFrame) 하나뿐이다.",
  "kw": [
   "ColleagueTextField 재사용",
   "setMediator(this)",
   "addTextListener",
   "colleagueChanged",
   "LoginFrame만 수정"
  ],
  "exp": "교안은 로직이 분산되어 있으면 ‘이메일 주소 입력란이라도 추가하게 되면 큰일’이라고 했어요. Mediator를 쓰면 새 멤버를 만들어 중재자에 등록하고, 판단 로직은 중재자에만 추가하면 돼요."
 },
 {
  "n": 326,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "Facade와 Mediator를 비교한 설명으로 옳은 것은?",
  "choices": [
   "Facade는 단방향, Mediator는 양방향으로 통신한다",
   "Facade는 양방향, Mediator는 단방향으로 통신한다",
   "둘 다 단방향이며, 차이는 클래스 이름뿐이다",
   "둘 다 양방향이며, 내부 클래스끼리 직접 통신한다"
  ],
  "ans": 0,
  "exp": "Facade 패턴에서는 Facade 역이 일방적으로 다른 역을 이용해 높은 수준의 API를 만들어요. 내부 배역은 Facade를 호출하지 않아요. Mediator 패턴에서는 Colleague가 중재자에게 보고하고 중재자가 Colleague에게 지시하는 <b>상호 작용</b>을 해요. 그래서 ‘Facade는 단방향, Mediator는 양방향’이에요."
 },
 {
  "n": 327,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "다음 중 Facade 패턴이 가장 잘 맞는 상황은?",
  "choices": [
   "정렬 기준을 실행 중에 오름차순과 내림차순으로 바꿔 끼우고 싶다",
   "주문 시 재고·결제·배송을 순서대로 부르는 일을 메서드 하나로 감추고 싶다",
   "편집 중인 문서의 상태를 저장했다가 나중에 되돌리는 기능을 만들고 싶다",
   "화면의 입력 요소들이 서로의 상태에 따라 활성/비활성이 바뀌어야 한다"
  ],
  "ans": 1,
  "exp": "여러 내부 클래스를 <b>정해진 순서로</b> 호출하는 일을 외부에 하나의 간단한 API로 보여 주는 것이 Facade예요. 입력 요소끼리 서로 조정하는 상황은 Mediator, 기준을 바꿔 끼우는 건 Strategy, 상태 저장·복원은 Memento예요."
 },
 {
  "n": 328,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "다음 중 Mediator 패턴이 가장 잘 맞는 상황은?",
  "choices": [
   "복잡한 라이브러리를 쉽게 쓰도록 외부에는 메서드 하나만 제공하고 싶다",
   "채팅 사용자들이 서로 직접 말고 채팅방을 통해 메시지를 주고받게 하고 싶다",
   "어떤 객체를 생성할지 결정하는 과정을 하위 클래스에 맡기고 싶다",
   "인스턴스를 딱 하나만 만들어서 프로그램 전체에서 함께 공유하고 싶다"
  ],
  "ans": 1,
  "exp": "사용자들이 서로를 직접 알지 않고 채팅방(중재자)에게 보내면, 채팅방이 다른 사용자에게 전달하는 구조가 Mediator예요. 사용자가 늘어나도 통신 경로는 ‘사용자 ↔ 채팅방’으로만 늘어요. 메서드 하나만 제공하는 건 Facade, 하나만 만드는 건 Singleton, 하위 클래스가 생성을 결정하는 건 Factory Method예요."
 },
 {
  "n": 329,
  "ch": 14,
  "lv": 3,
  "t": "mc",
  "q": "Mediator와 Observer의 관계에 대한 설명으로 가장 알맞은 것은?",
  "choices": [
   "둘은 이름만 다를 뿐 등장인물과 목적이 완전히 같은 하나의 패턴이다",
   "알리는 모습은 Observer와 닮았지만, Mediator는 다른 멤버에게 지시도 한다",
   "Observer는 관찰 대상이 하나뿐이라서 Mediator와 함께 쓸 수가 없다",
   "Mediator는 상태 변화를 알리지 않고, Observer는 지시만 내리는 패턴이다"
  ],
  "ans": 1,
  "exp": "ColleagueTextField가 문자열이 바뀌면 colleagueChanged를 호출하는 모습은 Observer의 ‘상태 변화 통지’와 같아요. 그래서 교안은 Mediator와 Colleague의 통신을 Observer로 구현할 수 있다고 해요. 다만 Mediator는 알림을 받은 뒤 전체 상황을 판단해 <b>다른 멤버에게 지시</b>하는 조정 역할까지 맡아요."
 },
 {
  "n": 330,
  "ch": 5,
  "lv": 1,
  "t": "mc",
  "q": "Abstract Factory 패턴의 부제로 알맞은 것은?",
  "choices": [
   "그릇과 내용물을 동일시한다",
   "복잡한 인스턴스를 조립한다",
   "관련 부품을 조합하여 제품을 만든다",
   "하위 클래스에서 인스턴스를 만든다"
  ],
  "ans": 2,
  "exp": "Part 8 Abstract Factory의 부제는 ‘관련 부품을 조합하여 제품을 만든다’예요. ‘복잡한 인스턴스를 조립한다’는 Builder, ‘하위 클래스에서 인스턴스를 만든다’는 Factory Method, ‘그릇과 내용물을 동일시한다’는 Composite예요."
 },
 {
  "n": 331,
  "ch": 5,
  "lv": 1,
  "t": "mc",
  "q": "Abstract Factory 패턴을 한 문장으로 설명한 것으로 알맞은 것은?",
  "choices": [
   "이미 있는 인스턴스를 복사해서 새로운 인스턴스를 만들어 낸다",
   "추상적인 공장에서 추상적인 부품을 조합해 추상적인 제품을 만든다",
   "인스턴스를 단 하나만 만들고 모든 곳에서 그것을 함께 쓴다",
   "구체적인 공장에서 구체적인 부품을 하나씩 직접 new 해서 만든다"
  ],
  "ans": 1,
  "exp": "Abstract Factory 패턴에는 ‘추상적인 공장’뿐 아니라 ‘추상적인 부품’과 ‘추상적인 제품’도 등장해요. <b>추상적인 공장에서 추상적인 부품을 조합하여 추상적인 제품을 만든다</b>는 것이 이 패턴의 핵심이에요."
 },
 {
  "n": 332,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "객체지향에서 ‘추상적’이라는 말의 뜻으로 교안이 설명한 것은?",
  "choices": [
   "구현은 생각하지 않고 인터페이스(API)에만 주목하는 상태",
   "실행할 때마다 결과가 달라져서 미리 예측할 수 없는 상태",
   "아직 코드를 한 줄도 쓰지 않아 실행조차 해 볼 수 없는 상태",
   "여러 클래스를 하나로 합쳐서 크기가 매우 커진 상태"
  ],
  "ans": 0,
  "exp": "‘추상적’이라는 말은 ‘구체적으로 어떻게 구현되어 있는지 생각하지 않고 <b>인터페이스(API)에만 주목하는 상태</b>’를 뜻해요. 추상 메서드는 본체 없이 이름과 시그니처(인수의 형과 개수)만 정해진 메서드였죠. 그래서 Abstract Factory는 부품의 구체적인 구현 대신 API만 사용해서 부품을 조립하고 제품으로 완성해요."
 },
 {
  "n": 333,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "교안이 ‘추상 메서드를 사용해 프로그래밍하는 의미’를 이미 다뤘다고 한 패턴 두 개는?",
  "choices": [
   "Prototype과 Flyweight",
   "Observer와 Mediator",
   "Template Method와 Builder",
   "Abstract Factory와 Singleton"
  ],
  "ans": 2,
  "exp": "교안은 구체적인 메서드 내용은 잊어버리고(잊은 척하고) 추상 메서드로 프로그래밍하는 의미를 Template Method(Part 3)와 Builder(Part 7)에서도 조금 언급했다고 해요. 두 패턴처럼 Abstract Factory도 <b>하위 클래스 단계에서 구체적으로 구현</b>해요. 하위 클래스에서는 구체적인 공장이 등장해 구체적인 부품을 조합하고 구체적인 제품을 만들어요."
 },
 {
  "n": 334,
  "ch": 5,
  "lv": 1,
  "t": "mc",
  "q": "예제 프로그램의 패키지와 클래스를 바르게 짝지은 것은?",
  "choices": [
   "factory: Factory·Item·Link·Tray·Page / listfactory: ListFactory·ListLink·ListTray·ListPage",
   "factory: ListFactory·ListLink·ListTray·ListPage / listfactory: Factory·Item·Link·Tray·Page",
   "factory: Main·Factory / listfactory: Item·Link·Tray·Page·ListFactory",
   "factory: Factory·ListFactory / listfactory: Item·Link·Tray·Page·Main"
  ],
  "ans": 0,
  "exp": "추상적인 공장·부품·제품(Factory, Item, Link, Tray, Page)은 <b>factory</b> 패키지에, 구체적인 공장·부품·제품(ListFactory, ListLink, ListTray, ListPage)은 <b>listfactory</b> 패키지에 있어요. Main은 이름 없는 패키지에 있어요(그림 8-3, 8-4)."
 },
 {
  "n": 335,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "예제를 컴파일할 때 <code>javac Main.java listfactory/ListFactory.java</code>처럼 ListFactory.java를 따로 지정한 이유는?",
  "choices": [
   "Main은 factory 패키지만 쓰고 listfactory 패키지는 직접 쓰지 않아서",
   "ListFactory.java가 Main.java보다 먼저 컴파일되어야 하기 때문에",
   "listfactory 패키지는 Java 표준 라이브러리에 포함되지 않아서",
   "ListFactory 안에 main 메서드가 있어서 따로 실행해야 하기 때문에"
  ],
  "ans": 0,
  "exp": "지금까지는 Main.java만 컴파일하면 필요한 클래스가 모두 컴파일됐어요. 하지만 이번에는 Main 클래스가 <b>factory 패키지만 사용</b>하고 listfactory 패키지는 직접 사용하지 않아요. 그래서 Main.java만 컴파일하면 Factory·Item·Link·Tray·Page만 컴파일되고 List 계열은 컴파일되지 않아요(Java로 확인). 그래서 인수에 추가했어요."
 },
 {
  "n": 336,
  "ch": 5,
  "lv": 1,
  "t": "mc",
  "q": "<code>java Main list.html listfactory.ListFactory</code>를 실행했을 때 콘솔에 나오는 결과는?",
  "choices": [
   "<code>Usage: java Main filename.html class.name.of.ConcreteFactory</code>",
   "<code>list.html 파일을 작성했습니다.</code>",
   "아무것도 출력되지 않고 list.html만 조용히 만들어진다",
   "<code>listfactory.ListFactory 클래스가 발견되지 않았습니다.</code>"
  ],
  "ans": 1,
  "exp": "Page의 output 메서드가 파일을 쓴 뒤 <code>filename + \" 파일을 작성했습니다.\"</code>를 출력해요(그림 8-5). list.html을 브라우저로 열면 Blog Site와 News Site가 &lt;ul&gt; 목록으로 보여요. 인수가 2개가 아니면 Usage 안내가 나오고, 클래스 이름이 틀리면 ‘클래스가 발견되지 않았습니다.’가 나와요. (Java로 실행해 확인했어요.)"
 },
 {
  "n": 337,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "Item 클래스에 대한 설명으로 옳은 것은?",
  "choices": [
   "Link와 Tray의 상위 클래스로, 둘을 동일시하기 위한 추상 클래스이다",
   "Page의 상위 클래스로, 페이지 전체를 HTML 파일로 출력하는 클래스이다",
   "Main에서만 쓰는 클래스로, 명령줄 인수를 읽어 저장하는 클래스이다",
   "Factory의 하위 클래스로, 부품을 하나씩 만들어 돌려주는 클래스이다"
  ],
  "ans": 0,
  "exp": "Item(항목)은 Link와 Tray의 상위 클래스로, <b>Link와 Tray를 동일시</b>하기 위한 클래스예요. caption 필드는 항목의 ‘표제어’이고, makeHTML은 HTML 문자열을 돌려주는 추상 메서드라서 하위 클래스가 구현해야 해요.",
  "code": "package factory;\n\npublic abstract class Item {\n    protected String caption;\n\n    public Item(String caption) {\n        this.caption = caption;\n    }\n\n    public abstract String makeHTML();\n}"
 },
 {
  "n": 338,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "Link 클래스에는 추상 메서드가 하나도 없어 보이는데 abstract 클래스인 이유는?",
  "choices": [
   "url 필드가 protected라서 abstract로 선언해야만 컴파일되기 때문에",
   "factory 패키지의 클래스는 규칙상 모두 abstract로 선언해야 해서",
   "생성자에서 super(caption)을 호출하는 클래스는 모두 추상이기 때문에",
   "상위 클래스 Item의 추상 메서드 makeHTML을 구현하지 않았기 때문에"
  ],
  "ans": 3,
  "exp": "Link에는 추상 메서드가 전혀 등장하지 않는 것처럼 보이지만, 상위 클래스 Item의 추상 메서드 makeHTML을 <b>구현하지 않았어요</b>. 그래서 Link도 추상 클래스가 돼요. Tray도 마찬가지로 makeHTML을 구현하지 않아서 추상 클래스예요."
 },
 {
  "n": 339,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "Tray 클래스의 add 메서드가 인수로 Item을 받는 이유는?",
  "choices": [
   "Java의 List에는 추상 클래스 타입만 넣을 수 있다는 규칙이 있기 때문이다",
   "‘Link나 Tray’라는 부분을 표현하려고, 둘의 상위 클래스인 Item으로 받는다",
   "Item만 makeHTML을 구현하고 있어서, Item만 Tray에 넣을 수 있기 때문이다",
   "Page를 Tray 안에 넣을 수 있게 하려고 Page의 상위 클래스로 받는 것이다"
  ],
  "ans": 1,
  "exp": "Tray(쟁반)는 여러 Link나 Tray를 모아서 한데 묶는 클래스예요. 쟁반 위에 항목을 하나하나 올려놓는다고 상상하면 돼요. ‘Link나 Tray’라는 부분을 표현하려고 add는 <b>둘의 상위 클래스인 Item</b>을 인수로 받아요. Page는 Item의 하위 클래스가 아니라서 Tray에 넣을 수 없어요."
 },
 {
  "n": 340,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "Page 클래스의 output 메서드가 하는 일로 옳은 것은?",
  "choices": [
   "makeHTML을 부르지 않고 title과 author만 콘솔에 한 줄로 출력한다",
   "Factory.getFactory를 불러 구체적인 공장에 출력을 대신 맡긴다",
   "makeHTML의 결과를 Files.writeString으로 파일에 기록한다",
   "content의 Item들을 하나씩 꺼내 각각 다른 파일로 나누어 저장한다"
  ],
  "ans": 2,
  "exp": "output 안에서는 제목을 바탕으로 파일명을 결정하고, makeHTML로 자신의 HTML 내용을 만들어 파일에 기록해요. 기록할 때는 <code>java.nio.file.Files.writeString(Path.of(filename), makeHTML(), …)</code>을 써요. makeHTML은 추상 메서드라서 실제 HTML은 하위 클래스(ListPage, DivPage)가 만들어요. Template Method와 같은 모양이에요."
 },
 {
  "n": 341,
  "ch": 5,
  "lv": 3,
  "t": "mc",
  "q": "Files.writeString의 세 번째 인수부터 지정한 StandardOpenOption의 의미로 옳은 것은?",
  "choices": [
   "CREATE: 없으면 새로 만든다 · TRUNCATE_EXISTING: 있으면 크기를 0으로 · WRITE: 기록한다",
   "CREATE: 폴더를 만든다 · TRUNCATE_EXISTING: 파일을 지운다 · WRITE: 복사한다",
   "CREATE: 있으면 오류를 낸다 · TRUNCATE_EXISTING: 내용을 지운다 · WRITE: 잠근다",
   "CREATE: 항상 새 이름으로 만든다 · TRUNCATE_EXISTING: 뒤에 덧붙인다 · WRITE: 읽는다"
  ],
  "ans": 0,
  "exp": "세 번째 인수부터는 파일을 여는 옵션이에요. ‘존재하지 않으면 새로 만든다(CREATE)’, ‘존재하면 크기를 일단 0으로 한다(TRUNCATE_EXISTING)’, ‘기록한다(WRITE)’를 StandardOpenOption으로 지정해요. 그래서 같은 이름으로 다시 실행하면 내용이 새로 덮어써져요."
 },
 {
  "n": 342,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "Factory.getFactory(classname)에서 구체적인 공장의 인스턴스를 만드는 방법은?",
  "choices": [
   "Class.forName으로 가져와 newInstance로 만든다",
   "Main이 미리 만들어 넘겨준 공장 인스턴스를 그대로 돌려준다",
   "classname과 같은 이름의 클래스를 switch 문으로 골라 new로 만든다",
   "이미 만들어 둔 공장 인스턴스를 clone 메서드로 복사해서 돌려준다"
  ],
  "ans": 0,
  "exp": "getFactory 안에서는 <code>Class.forName(classname)</code>으로 해당 클래스를 동적으로 가져오고, <code>getDeclaredConstructor()</code>로 생성자를 얻어 <code>newInstance()</code>로 인스턴스를 만들어요. 이처럼 클래스나 생성자 같은 프로그램의 구성 요소를 (컴파일러가 아니라) 프로그램 자신이 다루는 처리를 <b>리플렉션(reflection)</b>이라고 해요.",
  "code": "public static Factory getFactory(String classname) {\n    Factory factory = null;\n    try {\n        factory = (Factory)Class.forName(classname).getDeclaredConstructor().newInstance();\n    } catch (ClassNotFoundException e) {\n        System.out.println(classname + \" 클래스가 발견되지 않았습니다.\");\n    } catch (Exception e) {\n        e.printStackTrace();\n    }\n    return factory;\n}"
 },
 {
  "n": 343,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "getFactory의 반환값에 대해 교안이 주의하라고 한 점은?",
  "choices": [
   "구체적인 공장을 만들지만, 반환 타입은 추상적인 공장(Factory)이다",
   "항상 null을 돌려주므로 Main에서 공장을 다시 만들어야 한다",
   "추상적인 공장을 만들지만, 반환 타입은 구체적인 공장(ListFactory)이다",
   "반환값이 String이라 Main에서 Factory로 형 변환해야 한다"
  ],
  "ans": 0,
  "exp": "getFactory는 ListFactory 같은 <b>구체적인 공장의 인스턴스</b>를 만들지만, 반환값의 타입은 <b>추상적인 공장(Factory)</b>이에요. 그래서 Main은 어떤 구체적인 공장을 받았는지 몰라도 Factory의 API만으로 일할 수 있어요."
 },
 {
  "n": 344,
  "ch": 5,
  "lv": 3,
  "t": "mc",
  "q": "<code>java Main x.html nope.NoFactory</code>처럼 없는 클래스 이름을 주면 어떻게 되나요?",
  "choices": [
   "클래스를 못 찾았다는 메시지 뒤 NullPointerException이 난다",
   "자동으로 listfactory.ListFactory가 대신 쓰여 x.html이 만들어진다",
   "컴파일 단계에서 오류가 나서 프로그램이 아예 실행되지 않는다",
   "‘클래스가 발견되지 않았습니다.’만 출력되고 정상적으로 끝난다"
  ],
  "ans": 0,
  "exp": "ClassNotFoundException을 잡아 메시지를 출력하지만 factory는 null 그대로 반환돼요. Main은 이를 확인하지 않고 <code>factory.createLink(…)</code>를 부르므로 NullPointerException이 나요(Java로 확인). 클래스 이름은 실행할 때 문자열로 정해지므로 컴파일 오류는 나지 않아요."
 },
 {
  "n": 345,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "Factory의 createLink, createTray, createPage에 대한 설명으로 옳은 것은?",
  "choices": [
   "모두 추상 메서드이고, 실제 부품·제품 생성은 하위 클래스에 맡긴다",
   "createPage만 구현되어 있고 나머지 두 개는 추상 메서드이다",
   "모두 static 메서드라서 인스턴스 없이 Factory.createLink로 부른다",
   "모두 Factory 안에서 new ListLink처럼 구체적인 클래스를 만든다"
  ],
  "ans": 0,
  "exp": "세 메서드는 추상적인 공장에서 부품이나 제품을 만들 때 쓰는 메서드예요. 모두 추상 메서드이고, 실제 생성은 Factory의 하위 클래스에 맡겨요(subclass responsibility). 다만 <b>메서드 이름과 시그니처</b>만은 여기에서 확실하게 정해져 있어요."
 },
 {
  "n": 346,
  "ch": 5,
  "lv": 1,
  "t": "mc",
  "q": "Main 클래스가 import하는 패키지와 사용하는 클래스에 대한 설명으로 옳은 것은?",
  "choices": [
   "listfactory 패키지만 import하고, ListLink·ListTray·ListPage를 직접 만든다",
   "아무 패키지도 import하지 않고, 모든 클래스를 직접 정의해서 쓴다",
   "factory 패키지만 import하고, 구체적인 부품·제품·공장은 전혀 쓰지 않는다",
   "factory와 listfactory를 모두 import하고, 상황에 따라 골라서 쓴다"
  ],
  "ans": 2,
  "exp": "Main은 <code>import factory.*;</code>만 해요. 추상적인 공장을 사용해 추상적인 부품을 만들고 추상적인 제품을 조립해요. <b>구체적인 부품·제품·공장은 전혀 이용하지 않아요.</b> 구체적인 공장의 클래스 이름은 명령줄 인수(args[1])로 받아요."
 },
 {
  "n": 347,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "ListTray의 makeHTML에서 각 Item을 HTML로 만들 때 쓴 방법은?",
  "choices": [
   "switch 문으로 caption 값을 보고 출력할 태그를 하나씩 고른다",
   "item이 ListLink인지 ListTray인지 instanceof로 확인해 나눠 처리한다",
   "Item의 실제 종류를 따지지 않고 item.makeHTML()을 호출한다",
   "모든 Item을 문자열로 바꾼 뒤 &lt;li&gt; 태그만 앞뒤에 붙인다"
  ],
  "ans": 2,
  "exp": "변수 item이 ListLink인지 ListTray인지 신경 쓸 필요 없이 <code>item.makeHTML()</code>만 부르면 돼요. 교안은 item의 실제 내용을 조사해서 switch문이나 if문을 쓰는 프로그램을 작성해선 <b>안 된다</b>고 강조해요. 어떻게 처리할지는 item이라는 인스턴스 자신이 알고 있어요. 이것이 객체지향의 장점이에요.",
  "code": "for (Item item: tray) {\n    sb.append(item.makeHTML());\n}"
 },
 {
  "n": 348,
  "ch": 5,
  "lv": 3,
  "t": "mc",
  "q": "ListPage의 makeHTML에서 for 문을 &lt;ul&gt;…&lt;/ul&gt; 사이에 둔 이유는?",
  "choices": [
   "안에서 append되는 item.makeHTML()의 결과가 &lt;li&gt;로 시작하기 때문에",
   "DivPage와 똑같은 HTML이 나오도록 맞추기 위해서",
   "&lt;ul&gt; 태그가 없으면 Files.writeString이 파일을 만들지 못하기 때문에",
   "title과 author도 for 문 안에서 함께 출력해야 하기 때문에"
  ],
  "ans": 0,
  "exp": "for 문 안에서 append되는 item.makeHTML()의 출력은 &lt;ul&gt; 안에 들어가는 것을 전제로 해요. ListLink와 ListTray의 makeHTML은 반드시 <b>&lt;li&gt; 태그가 바깥쪽</b>에 와요. 교안은 이를 ‘볼트’와 ‘너트’에 비유하며, 같은 공장의 부품끼리 잘 결합하도록 만들어진다고 해요."
 },
 {
  "n": 349,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "divfactory 패키지에 대한 설명으로 옳은 것은?",
  "choices": [
   "&lt;div&gt;와 CSS로 디자인한 또 다른 구체적인 공장으로, Main은 고치지 않는다",
   "DivFactory를 쓰려면 Main의 import를 divfactory로 바꿔야 한다",
   "listfactory를 상속해서 &lt;ul&gt; 대신 &lt;div&gt;만 바꾼 하위 패키지이다",
   "Factory에 createDiv 메서드를 새로 추가해야만 쓸 수 있다"
  ],
  "ans": 0,
  "exp": "listfactory가 &lt;ul&gt;을 쓴 디자인이라면, divfactory는 &lt;div&gt;와 CSS를 쓴 디자인이에요. DivFactory·DivLink·DivTray·DivPage는 각각 Factory·Link·Tray·Page의 하위 클래스예요. <code>javac Main.java divfactory/DivFactory.java</code> 후 <code>java Main div.html divfactory.DivFactory</code>로 실행하면 돼요. Main은 그대로예요."
 },
 {
  "n": 350,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "DivTray의 makeHTML이 만드는 HTML 모양으로 옳은 것은?",
  "choices": [
   "<code>&lt;li&gt;표제</code> 다음 <code>&lt;ul&gt;</code> 안에 항목들을 넣고, 마지막에 <code>&lt;/li&gt;</code>로 닫기",
   "<code>&lt;h1&gt;표제&lt;/h1&gt;</code> 다음 <code>&lt;hr&gt;</code>로 항목 사이를 하나씩 구분",
   "<code>&lt;div class=\"LINK\"&gt;</code> 하나 안에 표제와 항목들을 한 줄로 모두",
   "<code>&lt;p&gt;&lt;b&gt;표제&lt;/b&gt;&lt;/p&gt;</code> 뒤 <code>&lt;div class=\"TRAY\"&gt;</code>에 항목"
  ],
  "ans": 3,
  "exp": "DivTray는 <code>&lt;p&gt;&lt;b&gt;caption&lt;/b&gt;&lt;/p&gt;</code>를 쓰고 <code>&lt;div class=\"TRAY\"&gt;</code>로 Item들을 감싸요. &lt;li&gt;와 &lt;ul&gt;로 감싸는 것은 ListTray예요. DivLink는 <code>&lt;div class=\"LINK\"&gt;&lt;a href=…&gt;</code>를 만들어요. (Java로 실행해 그림 8-7과 같은 결과를 확인했어요.)"
 },
 {
  "n": 351,
  "ch": 5,
  "lv": 1,
  "t": "mc",
  "q": "Abstract Factory 패턴의 등장인물과 예제 클래스를 바르게 짝지은 것은?",
  "choices": [
   "AbstractProduct: Link·Tray·Page · AbstractFactory: Factory · ConcreteFactory: ListFactory",
   "AbstractProduct: ListLink·ListTray·ListPage · AbstractFactory: ListFactory · ConcreteFactory: Factory",
   "AbstractProduct: Item · AbstractFactory: Main · ConcreteFactory: ListPage·DivPage",
   "AbstractProduct: Factory · AbstractFactory: Link·Tray·Page · ConcreteFactory: Main·ListFactory"
  ],
  "ans": 0,
  "exp": "AbstractProduct(추상적인 제품)는 Link·Tray·Page, AbstractFactory(추상적인 공장)는 Factory, Client(의뢰자)는 Main이에요. ConcreteProduct(구체적인 제품)는 ListLink·ListTray·ListPage와 DivLink·DivTray·DivPage, ConcreteFactory(구체적인 공장)는 ListFactory와 DivFactory예요."
 },
 {
  "n": 352,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "Client 역할에 대한 설명으로 옳은 것은?",
  "choices": [
   "Factory와 Link·Tray·Page의 API만 쓰고, 구체적인 것은 모른다",
   "그림 8-9의 클래스 다이어그램에서 가장 중심에 크게 그려진다",
   "ConcreteFactory를 직접 new 해서 구체적인 부품을 하나씩 만든다",
   "AbstractProduct를 구현해서 실제 HTML을 만드는 역할을 맡는다"
  ],
  "ans": 0,
  "exp": "Client 역은 AbstractFactory 역과 AbstractProduct 역의 인터페이스(API)만 사용해 작업해요. 구체적인 부품이나 제품이나 공장에 관해서는 몰라요. 예제에서는 Main이 이 역할을 맡았고, 그림 8-9에서는 Client 역을 생략했어요."
 },
 {
  "n": 353,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "‘구체적인 공장을 새로 추가하는 것은 간단하다’는 말의 뜻으로 옳은 것은?",
  "choices": [
   "Factory 클래스 한 개만 고치면 모든 부품이 자동으로 생긴다",
   "기존 구체적인 공장을 복사하고 이름만 바꾸면 끝난다",
   "어떤 클래스를 만들고 어떤 메서드를 구현해야 하는지가 분명하다",
   "Main에 if 문을 하나 추가하는 것만으로 새 공장이 동작한다"
  ],
  "ans": 2,
  "exp": "새 공장을 추가하려면 Factory·Link·Tray·Page의 하위 클래스를 만들고 각각의 추상 메서드를 구현하면 돼요. 즉 factory 패키지 클래스의 추상적인 부분을 구체화하는 일이에요. 아무리 구체적인 공장을 추가하거나 버그를 고쳐도 <b>추상적인 공장이나 Main을 수정할 필요는 전혀 없어요.</b>"
 },
 {
  "n": 354,
  "ch": 5,
  "lv": 3,
  "t": "mc",
  "q": "factory 패키지에 이미지를 나타내는 부품 Picture를 새로 추가할 때 생기는 일은?",
  "choices": [
   "Picture는 Item의 하위 클래스가 될 수 없으므로 추가할 수 없다",
   "이미 있는 구체적인 공장 전부를 Picture에 대응하도록 고쳐야 한다",
   "Picture 클래스 하나만 추가하면 기존 공장은 고칠 필요가 없다",
   "Main만 고치면 되고 구체적인 공장들은 그대로 둬도 된다"
  ],
  "ans": 1,
  "exp": "부품을 새로 추가하는 것은 어려워요. 예를 들어 listfactory라면 ListFactory에 createPicture 메서드를 추가하고, ListPicture 클래스를 새로 만들어야 해요. divfactory도 마찬가지예요. <b>이미 만들어진 구체적인 공장이 많을수록</b> 수정은 힘든 작업이 돼요."
 },
 {
  "n": 355,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "Abstract Factory와 관련된 패턴 설명으로 옳은 것은?",
  "choices": [
   "Builder와 Abstract Factory는 완전히 같은 패턴이다",
   "Abstract Factory는 Composite를 만들 수 없다",
   "Factory Method와는 아무 관련이 없다",
   "구체적인 공장은 Singleton이 되는 경우가 있다"
  ],
  "ans": 3,
  "exp": "관련 패턴에서 Abstract Factory의 <b>구체적인 공장은 Singleton</b>이 되는 경우가 있다고 해요. 또 제품이나 부품을 만드는 부분은 Factory Method가 되는 경우가 있고, 만들어지는 제품은 Composite가 되는 경우가 있어요. Builder는 단계적으로 큰 인스턴스를 만들고, Abstract Factory는 API가 정해진 추상 부품을 조합해 복잡한 인스턴스를 만들어요."
 },
 {
  "n": 356,
  "ch": 5,
  "lv": 2,
  "t": "mc",
  "q": "‘보강: 인스턴스를 만드는 다양한 방법’에서 소개한 세 가지가 아닌 것은?",
  "choices": [
   "newInstance",
   "getInstance",
   "clone",
   "new"
  ],
  "ans": 1,
  "exp": "교안은 Java에서 인스턴스를 만드는 방법으로 <b>new</b>(클래스 이름을 소스에 적어야 함), <b>clone</b>(Prototype처럼 이미 있는 인스턴스를 바탕으로, 생성자는 호출되지 않음), <b>newInstance</b>(Class의 인스턴스를 바탕으로 만듦)를 소개해요. getInstance는 Singleton에서 쓰는 메서드 이름일 뿐 Java가 인스턴스를 만드는 방법은 아니에요."
 },
 {
  "n": 357,
  "ch": 5,
  "lv": 3,
  "t": "mc",
  "q": "<code>Something obj = new Something();</code>과 비교했을 때 getFactory 방식(newInstance)의 차이는?",
  "choices": [
   "이미 있는 인스턴스의 필드를 그대로 복사한 새 인스턴스가 만들어진다",
   "같은 클래스의 인스턴스는 프로그램 전체에서 단 하나만 만들어진다",
   "생성자가 호출되지 않으므로 필드가 초기화되지 않은 채로 만들어진다",
   "클래스 이름을 소스에 적지 않고, 실행할 때 문자열로 정할 수 있다"
  ],
  "ans": 3,
  "exp": "new를 쓰려면 클래스 이름(Something)을 소스 안에 기술해야 해요. newInstance는 Class의 인스턴스를 바탕으로 만들기 때문에, 예제처럼 <b>명령줄에서 받은 문자열</b>로 어떤 구체적인 공장을 만들지 정할 수 있어요. 생성자가 호출되지 않는 것은 clone의 특징이에요."
 },
 {
  "n": 358,
  "ch": 5,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 8-1] Tray 클래스(리스트 8-3)에서는 tray 필드가 protected로 정의되어 있어 하위 클래스에서 참조할 수 있어요. 이것을 private으로 바꾸면 어떤 장점과 단점이 있을까요?",
  "answer": "장점: 하위 클래스(ListTray, DivTray)가 tray 필드에 직접 의존하지 않게 된다.\n       Tray 안에서 항목을 담는 방식(List → 배열 등)을 바꿔도 하위 클래스에 영향이 없다.\n       즉 상위 클래스와 하위 클래스의 결합이 약해진다.\n단점: 하위 클래스가 tray를 직접 읽을 수 없으므로,\n       항목을 꺼낼 수 있는 메서드(예: getItems(), iterator())를 Tray에 따로 만들어야 한다.\n       그대로 private으로만 바꾸면 ListTray의 for (Item item: tray)에서\n       \"tray has private access in Tray\" 컴파일 에러가 난다.",
  "kw": [
   "하위 클래스가 의존하지 않음",
   "내부 구현 변경",
   "결합이 약해짐",
   "접근 메서드 필요",
   "컴파일 에러"
  ],
  "exp": "protected는 편리하지만 하위 클래스가 상위 클래스의 내부 구조를 알게 만들어요. Java로 바꿔 보니 ListTray에서 <code>tray has private access in Tray</code> 컴파일 에러가 났어요. 캡슐화(결합 약화)와 편의성 사이의 선택이에요."
 },
 {
  "n": 359,
  "ch": 5,
  "lv": 3,
  "t": "self",
  "q": "[교안 문제 8-2] 예제의 Factory 클래스(리스트 8-5)에 ‘Naver(https://www.naver.com/)의 링크만으로 구성된 페이지를 만드는 구상 메서드’ <code>public Page createNaverPage()</code>를 정의하세요(페이지의 저자와 제목은 모두 \"Naver\"). 이때 구체적인 공장이나 구체적인 부품은 어떻게 수정해야 할까요?",
  "answer": "public Page createNaverPage() {\n    Link link = createLink(\"Naver\", \"https://www.naver.com/\");\n    Page page = createPage(\"Naver\", \"Naver\");\n    page.add(link);\n    return page;\n}\n\n// Factory(추상적인 공장)에 구상 메서드로 추가한다.\n// 안에서는 추상 메서드 createLink, createPage만 사용하므로\n// 구체적인 공장(ListFactory, DivFactory)이나 구체적인 부품은 전혀 수정할 필요가 없다.",
  "kw": [
   "createLink",
   "createPage",
   "page.add",
   "구체적인 공장 수정 불필요",
   "추상 메서드만 사용"
  ],
  "exp": "추상 메서드만 조합해서 만든 메서드라서 어떤 구체적인 공장에서도 그대로 동작해요. DivFactory로 실행해 보니 Naver 링크 하나가 담긴 페이지가 만들어졌어요(Java로 확인). Template Method처럼 ‘추상적인 단계로 짠 구체적인 처리’예요."
 },
 {
  "n": 360,
  "ch": 5,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 8-3] ListLink 클래스(리스트 8-8)의 생성자는 상위 클래스의 생성자를 호출할 뿐이에요. 특별한 처리가 필요 없다면, 왜 굳이 ListLink의 생성자를 정의했을까요?",
  "answer": "Java에서 생성자는 상속되지 않기 때문이다.\n상위 클래스 Link에는 인수 (String caption, String url)을 받는 생성자만 있고,\n인수 없는 생성자가 없다.\nListLink에 생성자를 정의하지 않으면 컴파일러가 인수 없는 기본 생성자를 만들고\n그 안에서 super()를 부르려 하지만, Link에는 그런 생성자가 없어서 컴파일 에러가 난다.\n또 ListFactory에서 new ListLink(caption, url)로 만들려면 이 생성자가 필요하다.",
  "kw": [
   "생성자는 상속되지 않음",
   "Link(String, String)",
   "기본 생성자",
   "super",
   "컴파일 에러"
  ],
  "exp": "ListLink의 생성자를 지워 보니 <code>constructor Link in class Link cannot be applied to given types</code> 컴파일 에러가 났어요(Java로 확인). 메서드는 상속되지만 생성자는 상속되지 않는다는 점이 핵심이에요."
 },
 {
  "n": 361,
  "ch": 5,
  "lv": 3,
  "t": "self",
  "q": "[교안 문제 8-4] Page 클래스(리스트 8-4)는 Tray 클래스(리스트 8-3)와 비슷한 기능을 해요. 그런데 왜 Page 클래스를 Tray 클래스의 하위 클래스로 만들지 않았을까요?",
  "answer": "Page는 ‘부품’이 아니라 부품을 모아 완성한 ‘제품’이기 때문이다.\nTray는 Item의 하위 클래스라서 다른 Tray 안에 add될 수 있다.\nPage를 Tray의 하위 클래스로 만들면 Page도 Item이 되어\nTray나 다른 Page 안에 넣을 수 있게 되는데, 이는 의도와 맞지 않는다.\n또 Page에는 파일로 출력하는 output처럼 부품에는 없는 기능이 있다.\n비슷한 코드가 있다는 이유만으로 상속하지 않고, ‘무엇인가(is-a)’를 기준으로 설계한 것이다.",
  "kw": [
   "부품이 아니라 제품",
   "Item",
   "Tray에 넣을 수 있게 됨",
   "output",
   "is-a"
  ],
  "exp": "상속은 코드 재사용이 아니라 ‘~는 ~의 일종이다’라는 관계를 나타낼 때 써야 해요. Page가 Tray의 일종이라면 쟁반 위에 페이지를 올릴 수 있다는 뜻이 되는데, 그건 이상하죠."
 },
 {
  "n": 362,
  "ch": 8,
  "lv": 1,
  "t": "mc",
  "q": "Composite 패턴의 부제로 알맞은 것은?",
  "choices": [
   "그릇과 내용물을 동일시한다",
   "단순한 창구를 만든다",
   "관련 부품을 조합하여 제품을 만든다",
   "알고리즘을 모두 바꾼다"
  ],
  "ans": 0,
  "exp": "Part 11 Composite의 부제는 ‘그릇과 내용물을 동일시한다’예요. ‘관련 부품을 조합하여 제품을 만든다’는 Abstract Factory, ‘단순한 창구를 만든다’는 Facade, ‘알고리즘을 모두 바꾼다’는 Strategy예요."
 },
 {
  "n": 363,
  "ch": 8,
  "lv": 1,
  "t": "mc",
  "q": "composite라는 낱말의 뜻으로 알맞은 것은?",
  "choices": [
   "다리, 연결",
   "혼합물, 복합물",
   "조정자, 중재자",
   "건물의 정면"
  ],
  "ans": 1,
  "exp": "composite는 ‘혼합물’, ‘복합물’이라는 뜻이에요. 그릇과 내용물을 동일시해서 재귀적인 구조를 만드는 패턴이에요. ‘건물의 정면’은 facade, ‘조정자’는 mediator, ‘다리’는 bridge예요."
 },
 {
  "n": 364,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "교안이 Composite를 설명하며 든 ‘디렉터리 엔트리’의 의미로 옳은 것은?",
  "choices": [
   "디렉터리 크기를 저장해 두는 숨겨진 파일을 가리킨다",
   "파일 시스템에서 디렉터리를 만들 때 쓰는 명령어 이름이다",
   "디렉터리와 파일을 합친 말로, 둘을 같은 종류로 본다",
   "디렉터리 안의 첫 번째 파일만을 가리키는 특별한 이름이다"
  ],
  "ans": 2,
  "exp": "디렉터리와 파일은 서로 다르지만, 둘 다 ‘디렉터리 안에 넣을 수 있는 것’이에요. 그래서 둘을 합쳐 ‘디렉터리 엔트리’라고 부르기도 해요. 이 이름으로 <b>디렉터리와 파일을 같은 종류로 간주(동일시)</b>하는 거예요. 어떤 디렉터리 안을 차례로 조사할 때 하위 디렉터리든 파일이든 ‘디렉터리 엔트리’로 다룰 수 있어요."
 },
 {
  "n": 365,
  "ch": 8,
  "lv": 1,
  "t": "mc",
  "q": "예제 프로그램의 클래스와 역할을 바르게 짝지은 것은?",
  "choices": [
   "Entry: 둘을 동일시하는 추상 클래스 · File: 파일 · Directory: 디렉터리",
   "Entry: 동작 테스트용 · File: 파일 · Directory: 디렉터리 · Main: 동일시",
   "Entry: 파일 · File: 디렉터리 · Directory: 둘을 동일시하는 인터페이스",
   "Entry: 디렉터리 · File: 둘을 동일시하는 추상 클래스 · Directory: 파일"
  ],
  "ans": 0,
  "exp": "표 11-1이에요. Entry는 File과 Directory를 동일시하는 추상 클래스, File은 파일을 나타내는 클래스, Directory는 디렉터리를 나타내는 클래스, Main은 동작 테스트용 클래스예요."
 },
 {
  "n": 366,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "Entry 클래스의 두 printList 메서드에 대한 설명으로 옳은 것은?",
  "choices": [
   "printList(String)은 public, printList()는 private으로 숨겨져 있다",
   "이름이 같은 메서드가 둘이면 컴파일 에러가 나므로 하나는 꼭 지워야 한다",
   "printList()는 추상 메서드이고 printList(String)은 구현되어 있다",
   "printList()는 public, printList(String)은 protected인 오버로드"
  ],
  "ans": 3,
  "exp": "인수 없는 printList()와 인수 있는 printList(String)처럼 이름은 같고 인수가 다른 메서드를 두는 것을 <b>오버로드(다중정의)</b>라고 해요. 호출할 때 인수의 형에 따라 알맞은 것이 선택돼요. printList()는 public으로 공개되고, printList(String)은 protected로 Entry의 하위 클래스에서만 쓰도록 되어 있어요. printList()는 구현되어 있고 printList(String)이 추상 메서드예요.",
  "code": "public void printList() {\n    printList(\"\");\n}\n\nprotected abstract void printList(String prefix);"
 },
 {
  "n": 367,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "Entry의 toString이 쓰인 방식에 대해 교안이 말한 패턴은?",
  "choices": [
   "Factory Method — toString이 새 Entry 인스턴스를 만들어서 돌려준다",
   "Template Method — 하위 클래스가 구현할 메서드를 toString이 부른다",
   "Singleton — toString의 결과를 하나만 만들어 두고 모두 함께 쓴다",
   "Strategy — toString의 출력 형식을 실행 중에 다른 것으로 바꾼다"
  ],
  "ans": 1,
  "exp": "toString은 <code>getName() + \" (\" + getSize() + \")\"</code>를 돌려줘요. getName과 getSize는 추상 메서드지만 하위 클래스가 구현하기를 기대하며 toString에서 호출하고 있어요. 교안은 이것을 <b>Template Method 패턴</b>이라고 짚어요."
 },
 {
  "n": 368,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "File 클래스의 printList(prefix)에서 <code>prefix + \"/\" + this</code>가 동작하는 방식은?",
  "choices": [
   "this 대신 객체의 메모리 주소가 숫자로 출력된다",
   "this를 문자열에 이으면 컴파일 에러가 나서 toString을 직접 불러야 한다",
   "this는 항상 \"File\"이라는 클래스 이름 문자열로 바뀌어 출력된다",
   "문자열과 객체를 +로 이으면 그 객체의 toString이 자동으로 호출된다"
  ],
  "ans": 3,
  "exp": "문자열과 객체를 +로 이으면 자동으로 그 객체의 toString이 호출돼요(Java 언어의 사양). 그래서 <code>prefix + \"/\" + this</code>, <code>prefix + \"/\" + this.toString()</code>, <code>prefix + \"/\" + toString()</code>은 모두 같아요. Entry의 toString을 쓰므로 ‘/vi (10000)’처럼 나와요."
 },
 {
  "n": 369,
  "ch": 8,
  "lv": 1,
  "t": "mc",
  "q": "File 클래스가 추상 클래스가 아닌 이유는?",
  "choices": [
   "상위 클래스 Entry의 추상 메서드를 모두 구현했기 때문에",
   "name과 size 필드가 private으로 선언되어 있기 때문에",
   "Directory 클래스 안에 들어갈 수 있기 때문에",
   "생성자에서 이름과 크기를 함께 받기 때문에"
  ],
  "ans": 0,
  "exp": "File은 상위 클래스 Entry에서 선언된 추상 메서드(getName, getSize, printList(String))를 <b>모두 구현</b>했으므로 추상 클래스가 아니에요. Link나 Tray가 makeHTML을 구현하지 않아 추상 클래스로 남은 것과 비교해 보세요."
 },
 {
  "n": 370,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "Directory 클래스에 크기를 나타내는 size 필드가 없는 이유는?",
  "choices": [
   "size 필드는 Entry 클래스에 이미 선언되어 있어서 상속받기 때문에",
   "디렉터리의 크기는 언제나 0이라서 저장할 필요가 없기 때문에",
   "private 필드는 하나만 둘 수 있다는 Java의 규칙이 있기 때문에",
   "디렉터리의 크기는 안에 든 엔트리 크기를 그때그때 계산해서 구하기 때문에"
  ],
  "ans": 3,
  "exp": "Directory에는 name과 directory 두 필드만 있어요. 크기를 나타내는 필드가 없는 이유는 디렉터리의 크기를 <b>동적으로 계산해서</b> 구하기 때문이에요. getSize가 directory의 요소를 하나씩 꺼내 크기를 모두 더한 값을 돌려줘요."
 },
 {
  "n": 371,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "<code>private List&lt;Entry&gt; directory = new ArrayList&lt;&gt;();</code>에서 &lt;&gt;에 대한 설명으로 옳은 것은?",
  "choices": [
   "타입 파라미터를 생략했으므로 아무 객체나 넣을 수 있는 리스트가 된다",
   "비어 있는 리스트라는 뜻이므로 나중에 add를 할 수 없게 된다",
   "다이아몬드 연산자로, 컴파일러가 &lt;Entry&gt;로 추론해 준다",
   "Java 21 이후에만 쓸 수 있는 특별한 문법으로 성능이 더 빠르다"
  ],
  "ans": 2,
  "exp": "우변에서 타입 파라미터가 &lt;Entry&gt;가 아니라 &lt;&gt;로 되어 있지만, Java 컴파일러가 ArrayList&lt;Entry&gt;라고 올바르게 추론해 주므로 문제없어요. &lt;&gt;는 그 모양 때문에 <b>다이아몬드 연산자</b>라고 해요."
 },
 {
  "n": 372,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "Directory의 getSize에서 <code>size += entry.getSize();</code>가 중요한 이유는?",
  "choices": [
   "entry가 File일 때만 크기를 더하고 Directory는 건너뛰기 때문에",
   "instanceof로 entry 종류를 확인한 뒤 서로 다른 메서드를 불러서",
   "entry가 File이든 Directory든 같은 getSize로 크기를 얻어서",
   "Directory의 크기는 언제나 첫 번째 entry의 크기와 같기 때문에"
  ],
  "ans": 2,
  "exp": "entry는 File의 인스턴스일지도, Directory의 인스턴스일지도 몰라요. 두 경우 모두 <b>동일한 메서드 getSize로 크기를 얻을 수 있어요.</b> 이것이 Composite의 특징인 ‘그릇과 내용물을 같은 것으로 본다’는 의미예요. 나중에 Entry의 하위 클래스가 새로 생겨도 getSize를 구현하므로 Directory는 고칠 필요가 없어요.",
  "code": "@Override\npublic int getSize() {\n    int size = 0;\n    for (Entry entry: directory) {\n        size += entry.getSize();\n    }\n    return size;\n}"
 },
 {
  "n": 373,
  "ch": 8,
  "lv": 3,
  "t": "mc",
  "q": "entry가 Directory일 때 entry.getSize()를 부르면 일어나는 일은?",
  "choices": [
   "무한 반복에 빠지므로 Directory 안에는 Directory를 넣을 수 없다",
   "바로 아래 파일 크기만 더하고, 하위 디렉터리는 계산에서 무시한다",
   "디렉터리는 크기가 없으므로 곧바로 0을 돌려주고 안은 보지 않는다",
   "안의 엔트리 크기를 더하고, 하위 디렉터리에서 다시 getSize가 불린다"
  ],
  "ans": 3,
  "exp": "entry가 Directory면 디렉터리 안의 엔트리 크기를 하나하나 더해요. 그 안에 또 디렉터리가 있으면 다시 하위 디렉터리의 getSize를 호출해요. 이렇게 재귀적으로 getSize가 호출돼요. 교안은 <b>Composite의 재귀적 구조가 그대로 getSize의 재귀적 호출에 대응</b>한다고 해요."
 },
 {
  "n": 374,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "Directory의 add 메서드에 대한 설명으로 옳은 것은?",
  "choices": [
   "entry가 Directory일 때만 추가하고, File이면 예외를 던진다",
   "entry의 크기를 계산해서 Directory의 size 필드에 더해 둔다",
   "entry를 복사한 새 인스턴스를 만들어서 directory에 추가한다",
   "entry가 File인지 Directory인지 조사하지 않고 그대로 추가한다"
  ],
  "ans": 3,
  "exp": "add는 디렉터리 안에 파일이나 디렉터리를 추가해요. 인수로 받은 entry가 Directory 인스턴스인지 File 인스턴스인지 <b>조사하지 않은 채</b> <code>directory.add(entry);</code>로 추가해요. 파일과 디렉터리를 동일시한 ‘디렉터리 엔트리’로서 추가하는 거예요."
 },
 {
  "n": 375,
  "ch": 8,
  "lv": 3,
  "t": "mc",
  "q": "Directory의 add는 <code>return this;</code>로 Entry를 돌려줘요. <code>rootdir.add(bindir).add(tmpdir);</code>처럼 이어 쓰면 어떻게 되나요?",
  "choices": [
   "rootdir 안에 bindir와 tmpdir가 차례로 들어가 정상 동작한다",
   "반환 타입이 Entry이고 Entry에는 add가 없어서 컴파일 에러가 난다",
   "실행 중에 ClassCastException이 나서 프로그램이 멈춘다",
   "bindir 안에 tmpdir이 들어가서 /root/bin/tmp 구조가 만들어진다"
  ],
  "ans": 1,
  "exp": "add는 자기 자신(this)을 돌려주지만 반환 타입이 <b>Entry</b>예요. Entry에는 add가 선언되어 있지 않으므로 <code>.add(tmpdir)</code>에서 ‘cannot find symbol’ 컴파일 에러가 나요(Java로 확인). 그래서 예제 Main도 add를 한 줄씩 따로 불러요. add를 어디에 둘지는 교안의 ‘add는 어디에 두어야 할까’와 이어지는 이야기예요."
 },
 {
  "n": 376,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "Directory의 printList(prefix)가 자식 엔트리에게 넘기는 prefix는?",
  "choices": [
   "<code>prefix + \"/\" + name</code>",
   "<code>prefix</code> 그대로",
   "<code>prefix + \"/\" + this</code>",
   "<code>\"/\" + name</code>"
  ],
  "ans": 0,
  "exp": "Directory는 먼저 <code>prefix + \"/\" + this</code>로 자신을 출력하고, 안의 엔트리마다 <code>entry.printList(prefix + \"/\" + name)</code>을 불러요. 그래서 경로가 /root → /root/bin → /root/bin/vi처럼 한 단계씩 길어져요. printList도 getSize처럼 재귀적으로 호출되고, entry가 File인지 Directory인지 조사하지 않아요.",
  "code": "@Override\nprotected void printList(String prefix) {\n    System.out.println(prefix + \"/\" + this);\n    for (Entry entry: directory) {\n        entry.printList(prefix + \"/\" + name);\n    }\n}"
 },
 {
  "n": 377,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "Main의 첫 번째 printList 결과에서 /root의 크기는?",
  "choices": [
   "10000",
   "0",
   "31500",
   "30000"
  ],
  "ans": 3,
  "exp": "처음에는 bin 안에 vi(10000)와 latex(20000)만 있으므로 bin은 30000, tmp와 usr는 0이에요. 그래서 /root는 <b>30000</b>이에요. 사용자 파일을 추가한 뒤 두 번째 출력에서는 usr가 1500이 되어 /root가 31500이 돼요(그림 11-2, Java로 확인)."
 },
 {
  "n": 378,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "사용자 파일을 추가한 뒤 두 번째 출력에서 <code>/root/usr/dojun</code>의 크기는?",
  "choices": [
   "900",
   "1500",
   "400",
   "500"
  ],
  "ans": 0,
  "exp": "dojun 디렉터리에는 game.doc(400)와 junk.mail(500)이 있으므로 크기는 <b>900</b>이에요. youngjin은 diary.html(100)+Composite.java(200)=300, gildong은 memo.tex(300)=300이라서 usr는 300+300+900=1500이에요."
 },
 {
  "n": 379,
  "ch": 8,
  "lv": 1,
  "t": "mc",
  "q": "Composite 패턴의 등장인물과 예제 클래스를 바르게 짝지은 것은?",
  "choices": [
   "Leaf: Entry · Composite: Directory · Component: File · Client: Main",
   "Leaf: Directory · Composite: File · Component: Main · Client: Entry",
   "Leaf: File · Composite: Entry · Component: Directory · Client: Main",
   "Leaf: File · Composite: Directory · Component: Entry · Client: Main"
  ],
  "ans": 3,
  "exp": "Leaf(잎)는 ‘내용물’로 그 안에 다른 것을 넣을 수 없어요(File). Composite(복합체)는 ‘그릇’으로 Leaf나 Composite를 넣을 수 있어요(Directory). Component는 Leaf와 Composite를 동일시하기 위한 공통 상위 클래스예요(Entry). Client(의뢰자)는 사용자예요(Main)."
 },
 {
  "n": 380,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "‘복수와 단수 동일시하기’의 예로 교안이 든 것은?",
  "choices": [
   "Database와 HtmlWriter를 PageMaker 하나로 감싸서 쓰기",
   "여러 입력 테스트를 모아 InputTest 하나로 다루기",
   "같은 글자 인스턴스를 공유해서 여러 번 다시 쓰기",
   "버튼과 텍스트 필드가 중재자에게만 상태를 보고하기"
  ],
  "ans": 1,
  "exp": "Composite 패턴은 그릇과 내용물을 동일시하는데, 이를 <b>복수와 단수의 동일시</b>라고 부를 수도 있어요. 여러 개를 모아서 마치 하나처럼 다루는 거예요. 여러 입력 테스트를 모아 InputTest로 만들고, 출력 테스트를 모아 OutputTest로 만들고, 둘을 합쳐 InputOutputTest까지 만들 수 있어요. 그래픽 툴에서 도형들을 묶어 ‘그룹’을 만드는 것도 같은 예예요."
 },
 {
  "n": 381,
  "ch": 8,
  "lv": 3,
  "t": "mc",
  "q": "‘add는 어디에 두어야 할까’에 대한 교안의 설명으로 옳은 것은?",
  "choices": [
   "add는 Client에 두고 Client가 직접 트리를 만들게 하는 것이 정답이다",
   "예제는 Directory에, GoF 책은 Component에 두고 Leaf는 오류 처리",
   "add는 어디에 두든 결과가 같으므로 고민할 필요가 없다고 말했다",
   "add는 반드시 Leaf에 두어야 하며, Composite에 두면 재귀 호출이 끊어진다"
  ],
  "ans": 1,
  "exp": "예제에서는 디렉터리 엔트리를 추가할 수 있는 것이 디렉터리뿐이라서 add를 Directory(Composite)에 두었고, 이 판단은 타당해요. GoF 책에서는 자식을 조작하는 메서드를 Component에서 정의하는데, 그 경우 Leaf에 자식 조작 요청이 오면 <b>오류 처리</b>가 필요해요. 결국 ‘Entry 클래스란 무엇인가?’라는 질문, 즉 그 클래스의 <b>책무</b>를 정하는 일이에요."
 },
 {
  "n": 382,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "교안이 ‘재귀적 구조는 모든 장면에서 등장한다’며 든 예가 아닌 것은?",
  "choices": [
   "윈도 시스템의 자식 윈도",
   "문장의 글머리 기호 항목",
   "매크로 명령을 모은 매크로 명령",
   "싱글톤으로 만든 설정 파일"
  ],
  "ans": 3,
  "exp": "윈도 시스템에서 윈도 안에 자식 윈도를 갖는 것, 문장의 글머리 기호 항목 안에 다시 항목이 포함되는 것, 명령을 모아 매크로 명령을 만들고 그 매크로를 모아 다시 매크로를 만드는 것이 예로 나와요. 일반적으로 <b>트리 구조로 된 데이터 구조</b>는 Composite에 해당해요. 설정 파일을 하나만 두는 건 Singleton 이야기예요."
 },
 {
  "n": 383,
  "ch": 8,
  "lv": 2,
  "t": "mc",
  "q": "Composite와 관련된 패턴 설명으로 옳은 것은?",
  "choices": [
   "Composite는 Abstract Factory와 함께 쓸 수 없다",
   "Visitor는 Composite를 돌아다니며 처리하는 데 사용한다",
   "Command는 Composite를 쓰면 매크로 명령을 만들 수 없다",
   "Decorator는 그릇과 내용물을 서로 다른 것으로 구분한다"
  ],
  "ans": 1,
  "exp": "Command(Part 22)로 ‘매크로 명령’을 만들 때 Composite가 사용돼요. Visitor(Part 13)는 Composite를 돌아다니며 처리하는 데 써요. Decorator(Part 12)는 장식 틀과 내용물을 동일시하는데, Composite가 그릇(Composite)과 내용(Leaf)을 Component로 동일시하는 것과 닮았어요. 또 Abstract Factory가 만드는 제품이 Composite가 되기도 해요."
 },
 {
  "n": 384,
  "ch": 8,
  "lv": 2,
  "t": "self",
  "q": "[교안 문제 11-1] 파일 시스템 이외에 Composite 패턴이 적합한 예를 생각해 보세요. 무엇이 Leaf이고 무엇이 Composite인지도 함께 적어 보세요.",
  "answer": "예시 (아무거나 2~3개)\n- 메뉴: 메뉴 항목(Leaf)과 하위 메뉴(Composite). 하위 메뉴 안에 다시 메뉴가 들어간다.\n- HTML 문서(DOM): 텍스트(Leaf)와 태그 요소(Composite). <div> 안에 <div>가 들어간다.\n- 회사 조직도: 사원(Leaf)과 부서(Composite). 부서 안에 팀(부서)이 들어간다.\n- 그래픽 툴의 도형: 원·삼각형(Leaf)과 그룹(Composite).\n- 테스트 묶음: 개별 테스트(Leaf)와 테스트 묶음(Composite).\n\n공통점: ‘그릇 안에 내용물도, 더 작은 그릇도 넣을 수 있는’ 트리 구조이고,\n그릇과 내용물을 같은 메서드(예: getSize, draw, run)로 다룰 수 있다.",
  "kw": [
   "Leaf",
   "Composite",
   "트리 구조",
   "같은 메서드",
   "재귀"
  ],
  "exp": "교안 본문의 윈도 시스템, 글머리 기호, 매크로 명령, 테스트 묶음, 도형 그룹도 모두 좋은 답이에요. ‘그릇 안에 그릇’이 들어가는지, 그릇과 내용물을 같은 방식으로 다룰 수 있는지 확인해 보세요."
 },
 {
  "n": 385,
  "ch": 8,
  "lv": 3,
  "t": "self",
  "q": "[교안 문제 11-2] 예제 프로그램에 Entry의 (하위 클래스의) 인스턴스로부터 전체 경로를 얻는 기능을 추가하려고 해요. 예를 들어 File의 인스턴스에서 <code>\"/root/usr/youngjin/Composite.java\"</code> 같은 문자열을 얻고 싶어요. 예제 프로그램의 어떤 클래스를 어떻게 바꾸면 될까요?",
  "answer": "// Entry: 부모 디렉터리를 기억하는 필드와 전체 경로를 만드는 메서드를 추가\npublic abstract class Entry {\n    protected Entry parent;\n\n    public String getFullName() {\n        StringBuilder fullname = new StringBuilder();\n        Entry entry = this;\n        do {\n            fullname.insert(0, entry.getName());\n            fullname.insert(0, \"/\");\n            entry = entry.parent;\n        } while (entry != null);\n        return fullname.toString();\n    }\n    ...\n}\n\n// Directory: add에서 부모를 설정\npublic Entry add(Entry entry) {\n    directory.add(entry);\n    entry.parent = this;\n    return this;\n}",
  "kw": [
   "parent",
   "getFullName",
   "entry.parent = this",
   "insert(0",
   "Entry",
   "Directory"
  ],
  "exp": "부모를 따라 올라가며 이름을 앞에 붙이면 전체 경로가 돼요. Java로 실행해 보니 Composite.java 파일은 <code>/root/usr/youngjin/Composite.java</code>, youngjin 디렉터리는 <code>/root/usr/youngjin</code>을 돌려줬어요. getFullName을 Entry에 두었기 때문에 File과 Directory 모두에서 그대로 쓸 수 있어요."
 },
 {
  "n": 386,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "Factory Method와 Abstract Factory를 비교한 설명으로 옳은 것은?",
  "choices": [
   "두 패턴은 모두 clone으로 기존 인스턴스를 복사해서 새 인스턴스를 만든다",
   "Abstract Factory는 하위 클래스를 쓰지 않고 if 문으로 만들 대상을 고른다",
   "Factory Method는 제품 하나를, Abstract Factory는 부품 묶음을 만든다",
   "Factory Method는 공장을 여러 개 두고, Abstract Factory는 공장을 하나만 둔다"
  ],
  "ans": 2,
  "exp": "Factory Method는 ‘무엇을 만들지’를 하위 클래스에 맡기는 메서드 하나가 핵심이에요. Abstract Factory는 Link·Tray·Page처럼 <b>서로 잘 맞물려야 하는 부품들</b>을 한 공장에서 세트로 만들어요. 그래서 교안도 Abstract Factory 안의 생성 부분이 Factory Method가 되는 경우가 있다고 해요."
 },
 {
  "n": 387,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "Builder와 Abstract Factory를 비교한 설명으로 옳은 것은?",
  "choices": [
   "Builder는 단계적으로 큰 것을, Abstract Factory는 부품을 조합해 만든다",
   "Builder는 부품을 공유하고, Abstract Factory는 부품을 매번 복사해서 만든다",
   "Builder와 Abstract Factory는 이름만 다를 뿐 등장인물이 완전히 같다",
   "Builder는 하위 클래스가 없고, Abstract Factory는 하위 클래스가 하나뿐이다"
  ],
  "ans": 0,
  "exp": "교안의 관련 패턴 설명이에요. Abstract Factory는 인터페이스(API)가 정해져 있는 추상적인 부품을 조합해 복잡한 구조를 가진 인스턴스를 만들어요. Builder는 Director가 순서를 정해 <b>단계적으로</b> 큰 인스턴스를 만들어요."
 },
 {
  "n": 388,
  "ch": 14,
  "lv": 3,
  "t": "mc",
  "q": "Abstract Factory 예제의 Item·Link·Tray와 Composite의 Entry·File·Directory를 짝지은 것으로 옳은 것은?",
  "choices": [
   "Item ↔ Directory(Composite), Link ↔ Entry(Component), Tray ↔ File(Leaf)",
   "Item ↔ File(Leaf), Link ↔ Directory(Composite), Tray ↔ Entry(Component)",
   "Item ↔ Entry(Component), Link ↔ File(Leaf), Tray ↔ Directory(Composite)",
   "서로 구조가 달라서 짝지을 수 없다"
  ],
  "ans": 2,
  "exp": "Tray는 Link나 Tray를 담을 수 있는 그릇이고, Link는 아무것도 담지 못하는 내용물이에요. 둘을 Item으로 동일시하고, ListTray의 makeHTML은 <code>item.makeHTML()</code>을 재귀적으로 불러요. 그래서 Abstract Factory가 만드는 제품이 <b>Composite가 되는 경우가 있다</b>는 관련 패턴 설명이 바로 이 예제예요."
 },
 {
  "n": 389,
  "ch": 14,
  "lv": 2,
  "t": "mc",
  "q": "Composite와 Decorator를 비교한 설명으로 옳은 것은?",
  "choices": [
   "둘 다 인스턴스를 하나만 만드는 생성 패턴이다",
   "Composite는 그릇과 내용물을, Decorator는 장식 틀과 내용물을 동일시한다",
   "Composite는 단방향, Decorator는 양방향으로 통신하는 패턴이다",
   "Composite는 그릇과 내용물을 구분하고, Decorator는 둘을 동일시한다"
  ],
  "ans": 1,
  "exp": "Composite는 그릇(Composite 역)과 내용(Leaf 역)을 Component 역으로 동일시해요. Decorator는 장식 틀과 내용물을 동일시해요. 둘 다 ‘같은 타입으로 보이게 해서 재귀적으로 겹쳐 쓴다’는 아이디어를 공유해요."
 }
];
