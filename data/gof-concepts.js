// 디자인 패턴 개념 정리 탭 (HTML) · Part 4 Factory Method · Part 5 Singleton · Part 6 Prototype · Part 7 Builder · Part 8 Abstract Factory · Part 9 Bridge · Part 10 Strategy · Part 11 Composite · Part 15 Facade · Part 16 Mediator · Part 17 Observer · Part 18 Memento · Part 20 Flyweight
var WGF = window.WGF = window.WGF || {};
WGF.concepts = String.raw`
<h1 id="g-0">디자인 패턴 개념 정리: Factory Method · Singleton · Prototype · Builder · Abstract Factory · Bridge · Strategy · Composite · Facade · Mediator · Observer · Memento · Flyweight</h1>
<p>『Java 언어로 배우는 디자인 패턴 입문』의 <strong>Part 4 Factory Method</strong>, <strong>Part 5 Singleton</strong>, <strong>Part 6 Prototype</strong>, <strong>Part 7 Builder</strong>, <strong>Part 8 Abstract Factory</strong>, <strong>Part 9 Bridge</strong>, <strong>Part 10 Strategy</strong>, <strong>Part 11 Composite</strong>, <strong>Part 15 Facade</strong>, <strong>Part 16 Mediator</strong>, <strong>Part 17 Observer</strong>, <strong>Part 18 Memento</strong>, <strong>Part 20 Flyweight</strong> 교안을 장·절 순서대로 정리했어요. 교안 문장을 옮긴 것이 아니라 핵심을 이해하기 쉽게 풀어 쓴 요약이고, 교안에 손으로 적힌 수업 필기도 함께 넣었어요. 항목 옆 <strong>p.숫자</strong>는 교안 쪽 번호예요.</p>
<blockquote>
<p>📌 <strong>표시 안내</strong></p>
<ul>
<li>⭐ = 스터디·시험에서 특히 중요한 핵심</li>
<li>💡 = 이해를 돕는 보충 설명·비유</li>
<li>⚠️ = 자주 하는 실수, 헷갈리는 부분</li>
<li>📝 = 교안에 적힌 수업 필기</li>
</ul>
</blockquote>
<hr />
<h2 id="g-1">0. 패턴 한눈에 보기 ⭐</h2>
<p>Singleton·Prototype·Flyweight는 <strong>“인스턴스를 어떻게 만들고 몇 개를 둘까”</strong>라는 질문에 대한 서로 다른 답이에요. 그래서 셋을 같이 공부하면 차이가 선명해져요.</p>
<div class="tw"><table>
<thead>
<tr><th></th><th>Singleton (Part 5)</th><th>Prototype (Part 6)</th><th>Flyweight (Part 20)</th></tr>
</thead>
<tbody>
<tr><td>부제</td><td>인스턴스를 단 하나만 만든다</td><td>복사해서 인스턴스를 만든다</td><td>같은 것은 공유해서 낭비를 없앤다</td></tr>
<tr><td>핵심 동작</td><td>생성자를 <code>private</code>으로 막고 <code>static getInstance()</code>로 유일한 인스턴스를 돌려줌</td><td>원형을 등록해 두고 <code>clone()</code>으로 <strong>복사본</strong>을 만들어 줌</td><td>pool(<code>HashMap</code>)에 만든 것을 두고 같은 것이 필요하면 <strong>그대로 공유</strong></td></tr>
<tr><td>인스턴스 수</td><td>클래스당 1개</td><td>요청할 때마다 새 복사본</td><td>공유 단위(예: 문자 종류)당 1개</td></tr>
<tr><td>new를 피하는 이유</td><td>두 번째 인스턴스가 생기는 걸 막으려고</td><td>클래스 이름에 묶이지 않으려고·생성이 어려워서</td><td>메모리(리소스) 낭비를 줄이려고</td></tr>
<tr><td>등장인물</td><td>Singleton</td><td>Prototype · ConcretePrototype · Client</td><td>Flyweight · FlyweightFactory · Client</td></tr>
<tr><td>교안 예제</td><td>Singleton, Main</td><td>Product, Manager, MessageBox, UnderlinePen, Main</td><td>BigChar, BigCharFactory, BigString, Main</td></tr>
<tr><td>GoF 분류</td><td>생성 패턴</td><td>생성 패턴</td><td>구조 패턴</td></tr>
</tbody>
</table></div>
<p>💡 한 줄 비유: Singleton은 <strong>회사의 대표 전화번호</strong>(하나뿐), Prototype은 <strong>복사기</strong>(원본을 넣으면 똑같은 서류가 몇 장이든), Flyweight는 <strong>도서관 책</strong>(같은 책을 사람마다 사지 않고 돌려 봄)이에요.</p>
<p>Observer·Memento는 <strong>“인스턴스의 상태를 어떻게 알리고, 어떻게 저장할까”</strong>를 다뤄요.</p>
<div class="tw"><table>
<thead>
<tr><th></th><th>Observer (Part 17)</th><th>Memento (Part 18)</th></tr>
</thead>
<tbody>
<tr><td>부제</td><td>상태 변화를 알려 준다</td><td>상태를 저장한다</td></tr>
<tr><td>핵심 동작</td><td>Subject가 관찰자 목록(<code>observers</code>)을 갖고, 상태가 바뀌면 <code>notifyObservers()</code>로 모두의 <code>update</code>를 호출</td><td>Originator가 <code>createMemento()</code>로 상태를 담은 Memento를 만들고, <code>restoreMemento()</code>로 그 시점으로 되돌림</td></tr>
<tr><td>핵심 아이디어</td><td>관찰자는 인터페이스로만 연결 → 관찰자를 자유롭게 추가·교환</td><td>넓은/좁은 인터페이스(접근 제한자)로 <strong>캡슐화를 지키며</strong> 저장</td></tr>
<tr><td>등장인물</td><td>Subject · ConcreteSubject · Observer · ConcreteObserver</td><td>Originator · Memento · Caretaker</td></tr>
<tr><td>교안 예제</td><td>Observer, NumberGenerator, RandomNumberGenerator, DigitObserver, GraphObserver, Main</td><td>Memento, Gamer(game 패키지), Main</td></tr>
<tr><td>GoF 분류</td><td>행위 패턴</td><td>행위 패턴</td></tr>
</tbody>
</table></div>
<p>💡 한 줄 비유: Observer는 <strong>유튜브 구독 알림</strong>(새 영상이 올라오면 구독자 모두에게), Memento는 <strong>게임 세이브 파일</strong>(지금 상태를 저장해 두었다가 불러오기)이에요.</p>
<p>Factory Method·Builder는 <strong>“인스턴스를 누가, 어떤 절차로 만들까”</strong>를 다뤄요. 둘 다 사용하는 쪽이 구체 클래스를 몰라도 되게 해 줘요.</p>
<div class="tw"><table>
<thead>
<tr><th></th><th>Factory Method (Part 4)</th><th>Builder (Part 7)</th></tr>
</thead>
<tbody>
<tr><td>부제</td><td>하위 클래스에서 인스턴스를 만든다</td><td>복잡한 인스턴스를 조립한다</td></tr>
<tr><td>핵심 동작</td><td>상위 <code>create()</code>가 ‘<code>createProduct</code>로 만들고 <code>registerProduct</code>로 등록’ 절차를 정하고, 무엇을 new할지는 하위 클래스가 정함</td><td>Director의 <code>construct()</code>가 조립 순서를 정하고, 각 부분을 어떻게 만들지는 ConcreteBuilder가 정함</td></tr>
<tr><td>제어 방식</td><td><strong>상속</strong>: 상위 클래스가 하위 클래스를 제어(Template Method 응용)</td><td><strong>위임</strong>: Director가 가진 builder에게 일을 시킴</td></tr>
<tr><td>등장인물</td><td>Product · Creator · ConcreteProduct · ConcreteCreator</td><td>Builder · ConcreteBuilder · Director · Client</td></tr>
<tr><td>교안 예제</td><td>Product, Factory(framework) · IDCard, IDCardFactory(idcard) · Main</td><td>Builder, Director, TextBuilder, HTMLBuilder, Main</td></tr>
<tr><td>GoF 분류</td><td>생성 패턴</td><td>생성 패턴</td></tr>
</tbody>
</table></div>
<p>💡 한 줄 비유: Factory Method는 <strong>붕어빵 틀</strong>(굽는 방법은 틀이 정하고, 무엇을 넣을지는 가게마다), Builder는 <strong>건축 감독과 시공사</strong>(감독이 순서를 지휘하고, 시공사마다 다른 자재로 짓기)예요.</p>
<p>Bridge·Strategy는 <strong>“바뀌는 부분을 어떻게 떼어 내고 다시 붙일까”</strong>를 다뤄요. 둘 다 <strong>위임(주입)</strong>으로 약하게 결합해요.</p>
<div class="tw"><table>
<thead>
<tr><th></th><th>Bridge (Part 9)</th><th>Strategy (Part 10)</th></tr>
</thead>
<tbody>
<tr><td>부제</td><td>기능 계층과 구현 계층을 나눈다</td><td>알고리즘을 모두 바꾼다</td></tr>
<tr><td>핵심 동작</td><td>Display(기능)가 <code>impl</code> 필드로 DisplayImpl(구현)을 가지고 open·print·close를 <code>impl.raw…()</code>에 위임</td><td>Player(Context)가 <code>strategy</code> 필드로 Strategy를 가지고 <code>nextHand</code>·<code>study</code>를 위임</td></tr>
<tr><td>핵심 아이디어</td><td>두 계층을 분리하면 <strong>각각 독립적으로 확장</strong>, 새 기능은 모든 구현에서 사용</td><td>알고리즘을 의도적으로 분리 → 개량·비교·<strong>실행 중 교체</strong>가 쉬움</td></tr>
<tr><td>등장인물</td><td>Abstraction · RefinedAbstraction · Implementor · ConcreteImplementor</td><td>Strategy · ConcreteStrategy · Context</td></tr>
<tr><td>교안 예제</td><td>Display, CountDisplay, DisplayImpl, StringDisplayImpl, Main</td><td>Hand, Strategy, WinningStrategy, ProbStrategy, Player, Main</td></tr>
<tr><td>GoF 분류</td><td>구조 패턴</td><td>행위 패턴</td></tr>
</tbody>
</table></div>
<p>💡 한 줄 비유: Bridge는 <strong>리모컨과 TV</strong>(리모컨 기능을 늘려도, TV 제조사를 바꿔도 서로 영향 없음), Strategy는 <strong>머리에 꽂는 플러그</strong>(같은 머리에 다른 전략을 갈아 끼움)예요. 📝 세미나: Bridge = 상속(Template Method) + 주입(Strategy).</p>
<p>Facade·Mediator는 <strong>“많은 클래스가 얽혔을 때 누구를 통해 일을 처리할까”</strong>를 다뤄요. 둘 다 사이에 <strong>창구·중재자</strong>를 하나 두지만, 통신 방향이 달라요.</p>
<div class="tw"><table>
<thead>
<tr><th></th><th>Facade (Part 15)</th><th>Mediator (Part 16)</th></tr>
</thead>
<tbody>
<tr><td>부제</td><td>단순한 창구를 만든다</td><td>중재자를 통해 처리한다</td></tr>
<tr><td>핵심 동작</td><td>PageMaker가 Database·HtmlWriter를 <strong>올바른 순서로</strong> 불러, 외부에는 <code>makeWelcomePage</code> 하나만 보여 줌</td><td>Colleague가 상태 변화를 <code>colleagueChanged()</code>로 보고하면, LoginFrame이 판단해 <code>setColleagueEnabled</code>로 지시</td></tr>
<tr><td>통신 방향</td><td><strong>단방향</strong>: Client → Facade → 내부 (내부는 Facade를 모름)</td><td><strong>양방향</strong>: Colleague ↔ Mediator (멤버끼리는 통신 안 함)</td></tr>
<tr><td>핵심 아이디어</td><td>API 수를 줄여 외부와의 결합을 느슨하게</td><td>조정 로직을 중재자 한곳에 모음</td></tr>
<tr><td>등장인물</td><td>Facade · 그 밖의 많은 배역 · Client</td><td>Mediator · ConcreteMediator · Colleague · ConcreteColleague</td></tr>
<tr><td>교안 예제</td><td>Database, HtmlWriter, PageMaker(pagemaker) · Main</td><td>Mediator, Colleague, ColleagueButton, ColleagueTextField, ColleagueCheckbox, LoginFrame, Main</td></tr>
<tr><td>GoF 분류</td><td>구조 패턴</td><td>행위 패턴</td></tr>
</tbody>
</table></div>
<p>💡 한 줄 비유: Facade는 <strong>여행사 창구</strong>(항공·숙소·렌터카를 순서대로 대신 예약), Mediator는 <strong>공항 관제탑</strong>(비행기끼리 말하지 않고 관제탑하고만 통신)이에요.</p>
<p>Abstract Factory·Composite는 <strong>“여러 부품을 어떻게 한 세트로 만들고, 어떻게 한 덩어리로 묶을까”</strong>를 다뤄요. 둘 다 <strong>추상 클래스로 동일시</strong>해서 사용하는 쪽이 구체 클래스를 몰라도 되게 해요.</p>
<div class="tw"><table>
<thead>
<tr><th></th><th>Abstract Factory (Part 8)</th><th>Composite (Part 11)</th></tr>
</thead>
<tbody>
<tr><td>부제</td><td>관련 부품을 조합하여 제품을 만든다</td><td>그릇과 내용물을 동일시한다</td></tr>
<tr><td>핵심 동작</td><td>Main이 <code>Factory.getFactory(이름)</code>로 공장을 받고 <code>createLink·createTray·createPage</code>로 부품을 만들어 조립. 공장만 바꾸면 부품 세트 전체가 바뀜</td><td>Directory가 <code>List&lt;Entry&gt;</code>를 갖고 <code>entry.getSize()</code>를 종류 구분 없이 재귀적으로 호출</td></tr>
<tr><td>핵심 아이디어</td><td>구체적인 구현이 아니라 <strong>API에만 주목</strong>해 조립</td><td>그릇과 내용물을 <strong>같은 메서드</strong>로 다룸 (복수와 단수의 동일시)</td></tr>
<tr><td>추가하기</td><td>구체적인 공장 추가는 쉬움 / 부품 추가는 어려움</td><td>Entry의 하위 클래스를 추가해도 Directory는 그대로</td></tr>
<tr><td>등장인물</td><td>AbstractProduct · AbstractFactory · Client · ConcreteProduct · ConcreteFactory</td><td>Leaf · Composite · Component · Client</td></tr>
<tr><td>교안 예제</td><td>Factory, Item, Link, Tray, Page(factory) · ListFactory…(listfactory) · DivFactory…(divfactory) · Main</td><td>Entry, File, Directory, Main</td></tr>
<tr><td>GoF 분류</td><td>생성 패턴</td><td>구조 패턴</td></tr>
</tbody>
</table></div>
<p>💡 한 줄 비유: Abstract Factory는 <strong>가구 브랜드</strong>(원목 브랜드 공장은 원목 세트, 철제 브랜드 공장은 철제 세트), Composite는 <strong>택배 상자</strong>(상자 안에 물건도, 작은 상자도 넣을 수 있고 무게는 다 더해서)예요.</p>
<hr />

<h1 id="g-ch-1">Part 4. Factory Method: 하위 클래스에서 인스턴스를 만든다</h1>
<h2 id="g-fm1">4.1 Factory Method 패턴이란 ⭐ <small>p.88</small></h2>
<p>Template Method 패턴(Part 3)에서는 상위 클래스에서 처리의 <strong>뼈대</strong>를 만들고, 하위 클래스에서 구체적인 처리의 <strong>살</strong>을 붙였어요. 이 패턴을 <strong>인스턴스 생성 장면에 적용한 것</strong>이 Factory Method 패턴이에요.</p>
<p>factory는 <strong>‘공장’</strong>이라는 뜻이에요. 인스턴스를 생성하는 공장을 Template Method 패턴으로 구성한 것이 Factory Method 패턴이에요.</p>
<blockquote><p>⭐ 인스턴스 생성 방법은 <strong>상위 클래스에서 결정</strong>하되, <strong>구체적인 클래스 이름까지는 결정하지 않아요</strong>. 구체적인 살은 모두 하위 클래스에서 붙여요. 그래서 인스턴스 생성을 위한 뼈대(프레임워크)와 실제 인스턴스를 생성하는 클래스를 나누어 생각할 수 있어요.</p></blockquote>
<p>💡 표지 그림처럼 <strong>붕어빵 틀</strong>을 떠올려 보세요. 틀(상위 클래스)이 ‘굽는 방법’을 정하고, 어떤 반죽·속을 넣을지(하위 클래스)에 따라 다른 붕어빵이 나와요.</p>

<h2 id="g-fm2">4.2 예제 프로그램: 신분증 카드(ID 카드) 공장 <small>p.88~93</small></h2>
<div class="tw"><table>
<thead>
<tr><th>패키지</th><th>이름</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td>framework</td><td><code>Product</code></td><td>추상 메서드 <code>use</code>만 정의한 추상 클래스</td></tr>
<tr><td>framework</td><td><code>Factory</code></td><td>메서드 <code>create</code>를 구현한 추상 클래스</td></tr>
<tr><td>idcard</td><td><code>IDCard</code></td><td>메서드 <code>use</code>를 구현한 클래스</td></tr>
<tr><td>idcard</td><td><code>IDCardFactory</code></td><td>메서드 <code>createProduct</code>, <code>registerProduct</code>를 구현한 클래스</td></tr>
<tr><td>이름 없음</td><td><code>Main</code></td><td>동작 테스트용 클래스</td></tr>
</tbody>
</table></div>

<p>이 장의 예제를 볼 때는 <strong>framework 패키지 쪽</strong>을 보고 있는지, <strong>idcard 패키지 쪽</strong>을 보고 있는지 확인하세요. 📝</p>
<ul>
<li>인스턴스를 생성하는 <strong>프레임워크 쪽</strong>(framework 패키지) → Product, Factory</li>
<li><strong>구체적인 내용</strong>을 구현하는 쪽(idcard 패키지) → IDCard, IDCardFactory</li>
</ul>
<pre><code>┌──────────────── framework ────────────────┐
│ ┌───────────────┐ Creates ▶ ┌─────────┐   │
│ │   Factory     │──────────▶│ Product │   │
│ │ create        │           │ use     │   │
│ │ createProduct │           └────△────┘   │
│ │ registerProduct│               │        │
│ └───────△───────┘                │        │
└─────────┼────────────────────────┼────────┘
┌─────────┼──────── idcard ────────┼────────┐
│ ┌───────┴───────┐ Creates ▶ ┌────┴─────┐  │
│ │ IDCardFactory │──────────▶│  IDCard  │  │
│ │ createProduct │           │ owner    │  │
│ │ registerProduct│          │ use      │  │
│ └───────────────┘           │ getOwner │  │
│                             └──────────┘  │
└───────────────────────────────────────────┘</code></pre>
<p>⚠️ 공개용 패키지를 만들 때는 <strong>도메인 이름을 반대로 한 문자열</strong>로 세상에 하나뿐인 패키지 이름을 만드는 게 좋아요(example.com → <code>com.example</code>). 예제는 설명을 간단히 하려고 이 규칙을 따르지 않았어요.</p>

<h3>Product 클래스 (리스트 4-1)</h3>
<pre><code><span class="hl-kw">package</span> framework;

<span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">class</span> Product {
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> use();
}</code></pre>
<p>‘제품’을 표현한 클래스예요. 추상 메서드 <code>use</code>만 선언되어 있고, 구체적인 use의 구현은 모두 하위 클래스에 맡겨요. 이 프레임워크에서는 <strong>‘무엇이든 use할 수 있는(사용할 수 있는) 것’을 제품</strong>으로 규정해요.</p>

<h3>Factory 클래스 (리스트 4-2) ⭐</h3>
<pre><code><span class="hl-kw">package</span> framework;

<span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">class</span> Factory {
    <span class="hl-kw">public</span> <span class="hl-kw">final</span> Product create(String owner) {
        Product p = createProduct(owner);
        registerProduct(p);
        <span class="hl-kw">return</span> p;
    }

    <span class="hl-kw">protected</span> <span class="hl-kw">abstract</span> Product createProduct(String owner);
    <span class="hl-kw">protected</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> registerProduct(Product product);
}</code></pre><div class="tw"><table>
<thead>
<tr><th>요소</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td>Template Method</td><td>Factory 클래스에는 Template Method 패턴이 사용돼요. <code>create</code>가 템플릿 메서드예요</td></tr>
<tr><td><code>createProduct</code></td><td>추상 메서드. ‘제품을 만든다’ — 하위 클래스에서 구현</td></tr>
<tr><td><code>registerProduct</code></td><td>추상 메서드. 만든 제품을 ‘등록한다’ — 하위 클래스에서 구현</td></tr>
<tr><td><code>create</code></td><td>‘createProduct로 제품을 만들고 registerProduct로 등록한다’는 <strong>절차</strong>로 구현. 이 프레임워크에서 공장이란 ‘create 메서드로 Product 인스턴스를 생성하는 것’이에요</td></tr>
<tr><td><code>final</code></td><td>create는 하위 클래스에서 오버라이드할 수 없어요. 생성 절차가 바뀌지 않게 보장해요(💡 Java로 확인)</td></tr>
<tr><td><code>protected</code></td><td>createProduct·registerProduct는 하위 클래스만 구현·호출. 바깥(Main)은 create만 써요(💡 Java로 확인)</td></tr>
</tbody>
</table></div>

<blockquote><p>⭐ Factory Method 패턴에서는 인스턴스를 생성할 때 <strong>Template Method 패턴</strong>을 사용해요.</p></blockquote>

<h3>IDCard 클래스 (리스트 4-3)</h3>
<pre><code><span class="hl-kw">package</span> idcard;

<span class="hl-kw">import</span> framework.Product;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> IDCard <span class="hl-kw">extends</span> Product {
    <span class="hl-kw">private</span> String owner;

    IDCard(String owner) {
        System.out.println(owner + <span class="hl-str">"의 카드를 만듭니다."</span>);
        <span class="hl-kw">this</span>.owner = owner;
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> use() {
        System.out.println(<span class="hl-kw">this</span> + <span class="hl-str">"을 사용합니다."</span>);
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> String toString() {
        <span class="hl-kw">return</span> <span class="hl-str">"[IDCard:"</span> + owner + <span class="hl-str">"]"</span>;
    }

    <span class="hl-kw">public</span> String getOwner() {
        <span class="hl-kw">return</span> owner;
    }
}</code></pre>
<p>프레임워크에서 분리되는 것임을 명시하려고 <strong>idcard라는 별도 패키지</strong>를 만들고, IDCard를 Product의 하위 클래스로 정의했어요. ⚠️ 생성자에 <code>public</code>이 없어요(연습 문제 4-1).</p>

<h3>IDCardFactory 클래스 (리스트 4-4)</h3>
<pre><code><span class="hl-kw">package</span> idcard;

<span class="hl-kw">import</span> framework.Factory;
<span class="hl-kw">import</span> framework.Product;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> IDCardFactory <span class="hl-kw">extends</span> Factory {
    <span class="hl-com">@Override</span>
    <span class="hl-kw">protected</span> Product createProduct(String owner) {
        <span class="hl-kw">return</span> <span class="hl-kw">new</span> IDCard(owner);
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">protected</span> <span class="hl-kw">void</span> registerProduct(Product product) {
        System.out.println(product + <span class="hl-str">"을 등록했습니다."</span>);
    }
}</code></pre>
<p><code>createProduct</code>는 IDCard 인스턴스를 생성해 실제로 ‘제품을 만들고’, <code>registerProduct</code>는 만들어진 제품을 등록해요. 원래라면 데이터베이스나 웹서비스에 접속해 등록하겠지만, 여기서는 ‘~을 등록했습니다.’라는 메시지만 표시해요.</p>

<h3>Main 클래스 (리스트 4-5)와 실행 결과</h3>
<pre><code><span class="hl-kw">import</span> framework.Factory;
<span class="hl-kw">import</span> framework.Product;
<span class="hl-kw">import</span> idcard.IDCardFactory;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> Main {
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> main(String[] args) {
        Factory factory = <span class="hl-kw">new</span> IDCardFactory();
        Product card1 = factory.create(<span class="hl-str">"Youngjin Kim"</span>);
        Product card2 = factory.create(<span class="hl-str">"Heungmin Son"</span>);
        Product card3 = factory.create(<span class="hl-str">"Kane"</span>);
        card1.use();
        card2.use();
        card3.use();
    }
}</code></pre><pre><code>Youngjin Kim의 카드를 만듭니다.
[IDCard:Youngjin Kim]을 등록했습니다.
Heungmin Son의 카드를 만듭니다
[IDCard:Heungmin Son]을 등록했습니다.
Kane의 카드를 만듭니다.
[IDCard:Kane]을 등록했습니다.
[IDCard:Youngjin Kim]을 사용합니다.
[IDCard:Heungmin Son]을 사용합니다.
[IDCard:Kane]을 사용합니다.</code></pre>
<p>💡 create 한 번에 ‘만든다 → 등록한다’가 차례로 일어나요. Main은 변수 타입을 <code>Factory</code>, <code>Product</code>로 두고, IDCardFactory라는 이름은 <code>new</code>하는 한 곳에만 나와요.</p>

<h2 id="g-fm3">4.3 Factory Method 패턴의 등장인물 ⭐ <small>p.93~94</small></h2>
<p>클래스 다이어그램을 보면, 상위 클래스(추상적인 뼈대, 프레임워크) 쪽의 <strong>Creator와 Product의 관계</strong>가 하위 클래스(구체적인 내용) 쪽의 <strong>ConcreteCreator와 ConcreteProduct의 관계</strong>와 병행해요.</p>
<div class="tw"><table>
<thead>
<tr><th>역할</th><th>하는 일</th><th>교안 예제</th></tr>
</thead>
<tbody>
<tr><td><strong>Product</strong>(제품)</td><td>프레임워크 쪽. 이 패턴으로 생성되는 인스턴스가 가져야 할 인터페이스(API)를 결정하는 추상 클래스. 구체적인 내용은 ConcreteProduct가 결정</td><td><code>Product</code></td></tr>
<tr><td><strong>Creator</strong>(작성자)</td><td>프레임워크 쪽. Product를 생성하는 추상 클래스. 구체적인 내용은 ConcreteCreator가 결정. <strong>실제로 생성할 ConcreteProduct에 대해서는 아는 바가 없음</strong>. 아는 것은 Product와 인스턴스 생성 메서드(factoryMethod)를 호출하면 Product가 생성된다는 것뿐</td><td><code>Factory</code></td></tr>
<tr><td><strong>ConcreteProduct</strong>(구체적인 제품)</td><td>구체적으로 살을 붙이는 쪽. 구체적인 제품을 결정</td><td><code>IDCard</code></td></tr>
<tr><td><strong>ConcreteCreator</strong>(구체적인 작성자)</td><td>구체적으로 살을 붙이는 쪽. 구체적인 제품을 만들 클래스를 결정</td><td><code>IDCardFactory</code></td></tr>
</tbody>
</table></div>

<blockquote><p>⭐ new를 사용해 실제 인스턴스를 생성하는 대신에, <strong>인스턴스를 생성하는 메서드를 호출</strong>함으로써 구체적인 클래스 이름에 의한 속박에서 상위 클래스를 자유롭게 해요. 예제에서는 createProduct가 인스턴스를 생성하는 메서드예요.</p></blockquote>
<pre><code>┌───────────── 프레임워크 ─────────────┐
│ ┌───────────────┐ Creates ▶ ┌────────┐│
│ │    Creator    │──────────▶│Product ││
│ │ create        │           │method1 ││
│ │ factoryMethod │           │method2 ││
│ └───────△───────┘           └───△────┘│
└─────────┼───────────────────────┼─────┘
┌─────────┼───── 구체적인 내용 ───┼─────┐
│ ┌───────┴────────┐ Creates ▶ ┌──┴─────────────┐│
│ │ConcreteCreator │──────────▶│ConcreteProduct ││
│ │ factoryMethod  │           │method1 method2 ││
│ └────────────────┘           └────────────────┘│
└────────────────────────────────────────────────┘</code></pre>

<h2 id="g-fm4">4.4 독자의 사고를 넓혀 주는 힌트 <small>p.95~97</small></h2>
<h3>프레임워크와 구체적인 내용 ⭐</h3>
<p>같은 프레임워크로 전혀 다른 ‘제품’과 ‘공장’을 만든다고 해 볼게요. 예를 들어 TV 클래스 <code>Television</code>과 TV 공장 <code>TelevisionFactory</code>를 만든다면, framework 패키지를 import하는 별개의 <code>television</code> 패키지를 만들면 돼요.</p>
<p>여기서 <strong>framework 패키지 내용을 수정하지 않고도</strong> 전혀 다른 제품과 공장을 만들 수 있다는 점에 주목하세요. framework 패키지 안에서는 idcard 패키지를 import하지 않았고, Product나 Factory에 IDCard·IDCardFactory라는 구체적인 클래스 이름이 적혀 있지 않아요. 이것을 <strong>‘framework 패키지는 idcard 패키지에 의존하지 않는다’</strong>고 표현해요.</p>

<h3>인스턴스 생성 — 메서드 구현 방법</h3>
<div class="tw"><table>
<thead>
<tr><th>방법</th><th>코드</th><th>특징</th></tr>
</thead>
<tbody>
<tr><td>추상 메서드로 기술한다</td><td><code>abstract class Factory { public abstract Product createProduct(String name); … }</code></td><td>하위 클래스는 <strong>반드시</strong> 구현해야 해요. 구현되어 있지 않으면 <strong>컴파일할 때 검출</strong>돼요. 예제는 이 방법을 썼어요</td></tr>
<tr><td>디폴트 구현을 준비해 둔다</td><td><code>class Factory { public Product createProduct(String name) { return new Product(name); } … }</code></td><td>하위 클래스에서 구현하지 않으면 디폴트 구현이 쓰여요. 단, Product에 대해 직접 new를 하므로 <strong>Product를 추상 클래스로 둘 수 없어요</strong></td></tr>
</tbody>
</table></div>

<h3>패턴 이용과 개발자 간의 의사소통</h3>
<p>Template Method·Factory Method는 실제로 하는 일에 비해 복잡하게 느껴져요. <strong>하나의 클래스만 읽어서는 동작을 잘 이해할 수 없기</strong> 때문이에요. 상위 클래스에서 동작의 뼈대를 이해하고, 거기서 쓰이는 추상 메서드를 확인하고, 그 추상 메서드를 실제로 구현하는 클래스의 소스를 살펴봐야 해요.</p>
<p>그래서 디자인 패턴으로 클래스군을 설계했다면 보수하는 사람에게 <strong>의도한 패턴을 잘 전달</strong>해야 해요. 그렇지 않으면 처음 의도에서 벗어난 수정이 가해질 수 있어요. 주석이나 개발 문서에 사용한 디자인 패턴의 명칭과 의도를 적어 두는 것도 좋은 방법이에요.</p>

<h3>static Factory Method</h3>
<p>인스턴스 생성을 위한 클래스 메서드(static 메서드) 전반을 Factory Method라고 부르기도 해요. <strong>GoF의 Factory Method 패턴과는 다르지만</strong> Java에서 인스턴스를 생성할 때 매우 자주 쓰는 기법이고, Java API 레퍼런스에서도 <strong>static Factory Method</strong>라고 표현해요. API 레퍼런스를 읽을 때는 static Factory Method가 제공되는지 주목하세요. 이름은 create, newInstance, getInstance 등이 자주 쓰이지만 그 밖의 이름도 있어요.</p>
<div class="tw"><table>
<thead>
<tr><th>메서드</th><th>하는 일</th><th>예</th></tr>
</thead>
<tbody>
<tr><td><code>SecureRandom.getInstance</code></td><td>난수 생성 알고리즘 이름을 지정해 SecureRandom 인스턴스 생성</td><td><code>SecureRandom.getInstance("NativePRNG")</code></td></tr>
<tr><td><code>List.of</code></td><td>구체적인 요소를 주면 List 인스턴스 생성(변경 불가)</td><td><code>List.of("Alice", "Bob", "Chris")</code></td></tr>
<tr><td><code>Arrays.asList</code></td><td>배열이나 열거한 요소로 List 인스턴스 생성(크기 고정)</td><td><code>Arrays.asList(arr)</code></td></tr>
<tr><td><code>String.valueOf</code></td><td>다양한 형태의 문자열 표현을 얻음</td><td><code>String.valueOf('A')</code> → "A"</td></tr>
<tr><td><code>Instant.now</code></td><td>현재 시간을 나타내는 Instant 인스턴스 생성. 무엇인지 알기 쉽게 now(지금)라는 이름</td><td><code>Instant.now()</code></td></tr>
</tbody>
</table></div>

<p>💡 Singleton의 <code>getInstance</code>, Flyweight 장의 <code>String.valueOf</code>도 static Factory Method였어요. 같은 static Factory Method라도 <code>List.of</code>는 변경 불가, <code>Arrays.asList</code>는 set은 되지만 add는 안 되는 리스트를 만들어요(Java로 확인). 무엇을 만들어 주는지 API 문서를 꼭 읽어야 해요.</p>

<h2 id="g-fm5">4.5 연습 문제 정리 <small>p.99</small></h2>
<ul>
<li><strong>문제 4-1</strong> IDCard 생성자가 public이 아닌 이유 → 접근 제한자가 없으면(default) <strong>같은 idcard 패키지 안에서만</strong> new할 수 있어요. 패키지 밖(Main)에서 <code>new IDCard("…")</code>를 쓰면 컴파일 에러가 나요(Java로 확인). 즉 <strong>IDCard는 IDCardFactory를 통해서만 만들라</strong>는 의도예요.</li>
<li><strong>문제 4-2</strong> 카드 일련번호와 ‘일련번호 → 소지자’ 대응표 → IDCard에 serial 필드, IDCardFactory에 <code>Map&lt;Integer, String&gt;</code>. 번호를 매기는 일은 createProduct, 대응표에 넣는 일은 registerProduct에 둬요. framework 패키지는 그대로예요.</li>
<li><strong>문제 4-3</strong> <code>public abstract Product(String name);</code>이 컴파일 에러인 이유 → 생성자는 <strong>상속되지도 오버라이드되지도 않으므로</strong> abstract를 붙일 수 없어요(‘modifier abstract not allowed here’). 제품명을 강제하려면 인수 있는 일반 생성자 <code>public Product(String name)</code>만 두면 하위 클래스가 <code>super(name)</code>을 부를 수밖에 없어요.</li>
</ul>

<h2 id="g-fm6">4.6 관련 패턴과 학습 정리 <small>p.98</small></h2>
<div class="tw"><table>
<thead>
<tr><th>패턴</th><th>관계</th></tr>
</thead>
<tbody>
<tr><td>Template Method (part 3)</td><td>Factory Method는 Template Method의 <strong>전형적인 응용</strong>이에요. 예제의 create 메서드가 템플릿 메서드로 되어 있어요</td></tr>
<tr><td>Singleton (part 5)</td><td>Creator 역(또는 ConcreteCreator 역)을 맡는 클래스는 대부분 Singleton으로 만들 수 있어요. 인스턴스가 여러 개 존재할 필요가 별로 없기 때문이에요. 단, 예제는 Singleton이 아니에요</td></tr>
<tr><td>Composite (part 11)</td><td>Product 역(또는 ConcreteProduct 역)에 Composite를 적용할 수 있어요</td></tr>
<tr><td>Iterator (part 1)</td><td>Iterator 패턴에서 iterator 메서드가 Iterator 인스턴스를 만들 때 Factory Method를 쓸 수 있어요</td></tr>
</tbody>
</table></div>

<blockquote><p>⭐ 정리: 인스턴스 생성에 Template Method 패턴을 응용한 Factory Method 패턴을 배웠어요. 하나의 패턴 안에서 여러 클래스와 인터페이스가 각각의 역할을 가지고 서로 관련되어 동작해요. 하나의 클래스만 보고 어떤 패턴인지 단정하지 말고, 반드시 클래스나 인터페이스의 <strong>상호 관계</strong>를 살펴보세요. 백설공주가 혼자 무대에 서 있는 것만으로는 백설공주라는 연극을 할 수 없어요. 다음 장의 Singleton은 ‘일인극’에 가까운 패턴이에요.</p></blockquote>
<hr />

<h1 id="g-ch-2">Part 5. Singleton: 인스턴스를 단 하나만 만든다</h1>
<h2 id="g-s1">5.1 Singleton 패턴이란 ⭐ <small>p.102</small></h2>
<p>프로그램을 실행하면 보통은 인스턴스가 아주 많이 생겨요. 예를 들어 <code>java.lang.String</code>은 문자열 하나에 인스턴스 하나가 생기니, 문자열이 1,000개 등장하면 인스턴스도 1,000개예요.</p>
<p>그런데 <strong>클래스의 인스턴스를 딱 하나만 만들고 싶을 때</strong>도 있어요. 시스템 안에 1개만 존재한다는 것을 프로그램으로 표현하고 싶을 때예요.</p>
<ul>
<li>컴퓨터 시스템 전체를 표현한 클래스</li>
<li>현재 시스템 설정을 표현한 클래스</li>
<li>각종 상수(설정 값 모음)</li>
</ul>
<p>물론 조심해서 <code>new MyClass()</code>를 한 번만 실행하면 인스턴스는 하나만 생겨요. 하지만 이건 ‘프로그래머가 주의를 기울여서’ 하나만 만든 것이지 <strong>보장</strong>은 아니에요. Singleton은 다음을 원할 때 쓰는 패턴이에요.</p>
<blockquote>
<p>⭐ 지정한 클래스의 인스턴스가 <strong>반드시 1개만 존재한다는 것을 보장</strong>하고 싶을 때<br>⭐ 인스턴스가 하나만 존재한다는 것을 <strong>프로그램 상에서 표현</strong>하고 싶을 때</p>
</blockquote>
<p>singleton이란 <strong>요소가 하나뿐인 집합</strong>을 말해요. 인스턴스가 하나뿐이라서 이런 이름이 붙었어요.</p>

<h2 id="g-s2">5.2 예제 프로그램 <small>p.102~105</small></h2>
<div class="tw"><table>
<thead>
<tr><th>이름</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code>Singleton</code></td><td>인스턴스가 하나만 존재하는 클래스</td></tr>
<tr><td><code>Main</code></td><td>동작 테스트용 클래스</td></tr>
</tbody>
</table></div>

<h3>클래스 다이어그램 읽기</h3>
<pre><code>┌──────────────────┐
│    Singleton     │
├──────────────────┤
│ -singleton       │  ← 필드: '-' = private, 밑줄 = static
├──────────────────┤
│ -Singleton       │  ← 생성자: private
│ +getInstance     │  ← 메서드: '+' = public, 밑줄 = static
└──────────────────┘</code></pre>
<p>UML 약속: 앞의 <code>-</code>는 <strong>private</strong>, <code>+</code>는 <strong>public</strong>, <strong>밑줄</strong>은 <strong>static</strong>(클래스 필드·클래스 메서드)이에요. 박스는 위에서부터 클래스명 / 필드(멤버 변수: CV·IV) / 메서드 칸이에요. 📝</p>

<h3>Singleton 클래스 (리스트 5-1)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> Singleton {
    <span class="hl-kw">private</span> <span class="hl-kw">static</span> Singleton singleton = <span class="hl-kw">new</span> Singleton();

    <span class="hl-kw">private</span> Singleton() {
        System.out.println(<span class="hl-str">"인스턴스를 생성했습니다."</span>);
    }

    <span class="hl-kw">public</span> <span class="hl-kw">static</span> Singleton getInstance() {
        <span class="hl-kw">return</span> singleton;
    }
}</code></pre>
<div class="tw"><table>
<thead>
<tr><th>줄</th><th>무엇을 하나</th><th>왜</th></tr>
</thead>
<tbody>
<tr><td><code>private static Singleton singleton = new Singleton();</code></td><td>유일한 인스턴스를 static 필드(클래스 변수)로 만들어 둠</td><td>static이라 클래스에 하나뿐이고, 초기화는 Singleton 클래스를 로드할 때 <strong>한 번만</strong> 실행돼요</td></tr>
<tr><td><code>private Singleton() { … }</code></td><td>생성자를 private으로</td><td>클래스 <strong>외부에서 생성자 호출(new)을 금지</strong>하려고</td></tr>
<tr><td><code>public static Singleton getInstance()</code></td><td>유일한 인스턴스를 돌려줌</td><td>바깥에서는 new를 못 하니 <strong>인스턴스를 얻는 통로</strong>가 필요해요</td></tr>
</tbody>
</table></div>

<p>클래스 밖에 다음 코드가 있으면 <strong>컴파일할 때 에러</strong>가 나요.</p>
<pre><code><span class="hl-kw">new</span> Singleton()   <span class="hl-com">// ✗ 컴파일 에러: Singleton() has private access</span></code></pre>
<p>처음부터 프로그래머가 주의해서 new하지 않으면 private으로 할 필요는 없어요. 하지만 Singleton은 <strong>프로그래머가 어떤 실수를 하더라도</strong> 인스턴스가 하나만 생성되는 것을 보장하는 패턴이고, 이 보장을 위해 생성자를 private으로 해 두는 거예요.</p>
<blockquote>
<p>📝 <strong>수업 필기: new Singleton()을 실행하면</strong></p>
<ol>
<li>메모리에 객체 공간을 만들고</li>
<li>생성자를 호출한다</li>
</ol>
<p>→ <strong>생성자를 호출할 수 없다면 new도 할 수 없다!</strong> → private을 붙이면 외부에서 접근 불가 → new 불가!!</p>
</blockquote>
<blockquote>
<p>📝 <strong>수업 필기: 왜 생성자 몸통(5~6행)이 비어 있어도 될까?</strong></p>
<p>목적은 <strong>private을 붙이는 것 자체</strong>예요. 생성자를 아예 안 쓰면 자바가 자동으로 <strong>public 기본 생성자</strong>를 만들어 버려서 바깥에서 new가 가능해져요. ⚠️ 그래서 비어 있더라도 <code>private Singleton() { }</code>은 꼭 써야 해요.</p>
</blockquote>

<h3>getInstance와 static Factory Method</h3>
<p><code>getInstance</code>는 Singleton 클래스의 유일한 인스턴스를 얻는 메서드예요. 인스턴스를 얻는 static 메서드라서 <strong>static Factory Method</strong>의 일종이에요(p.96). 이름이 꼭 getInstance일 필요는 없지만, <strong>유일한 인스턴스를 얻을 방법은 반드시 필요</strong>해요.</p>

<h3>Main 클래스 (리스트 5-2)와 실행 결과</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> Main {
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> main(String[] args) {
        System.out.println(<span class="hl-str">"Start."</span>);
        Singleton obj1 = Singleton.getInstance();   <span class="hl-com">// new 안 하고 getInstance()</span>
        Singleton obj2 = Singleton.getInstance();
        <span class="hl-kw">if</span> (obj1 == obj2) {
            System.out.println(<span class="hl-str">"obj1과 obj2는 같은 인스턴스입니다."</span>);
        } <span class="hl-kw">else</span> {
            System.out.println(<span class="hl-str">"obj1과 obj2는 같은 인스턴스가 아닙니다."</span>);
        }
        System.out.println(<span class="hl-str">"End."</span>);
    }
}</code></pre><pre><code>Start.
인스턴스를 생성했습니다.
obj1과 obj2는 같은 인스턴스입니다.
End.</code></pre>
<p><code>getInstance</code>는 두 번 호출되지만 반환값은 같은 인스턴스예요. <code>obj1 == obj2</code>는 <strong>참조가 같은지</strong>(정말 같은 객체인지) 확인하는 비교예요.</p>

<h2 id="g-s3">5.3 Singleton 패턴의 등장인물 <small>p.105</small></h2>
<div class="tw"><table>
<thead>
<tr><th>역할</th><th>하는 일</th><th>교안 예제</th></tr>
</thead>
<tbody>
<tr><td><strong>Singleton</strong></td><td>유일한 인스턴스를 얻기 위한 <strong>static 메서드</strong>를 가짐. 이 메서드는 항상 <strong>같은</strong> 인스턴스를 반환</td><td><code>Singleton</code></td></tr>
</tbody>
</table></div>

<p>Singleton 패턴에는 <strong>Singleton 역만</strong> 등장해요.</p>

<h2 id="g-s4">5.4 독자의 사고를 넓혀 주는 힌트 <small>p.105~106</small></h2>
<h3>어째서 제한할 필요가 있을까?</h3>
<p>제한을 둔다는 것은 <strong>전제 조건을 늘린다</strong>는 뜻이에요. 인스턴스가 여러 개 존재하면 서로 영향을 미쳐 뜻밖의 <strong>버그</strong>를 만들 수 있어요. 하지만 ‘인스턴스가 하나뿐’이라는 보장이 있으면 그 전제 조건 하에서 프로그래밍할 수 있어요.</p>
<h3>유일한 인스턴스는 언제 생성되는가? ⭐</h3>
<p>실행 결과를 보면 <code>Start.</code>가 표시된 <strong>다음</strong>에 ‘인스턴스를 생성했습니다.’가 나와요. 프로그램 실행 후 <strong>처음 getInstance 메서드를 호출할 때 Singleton 클래스가 초기화</strong>되고, 이때 static 필드가 초기화되며 유일한 인스턴스가 만들어져요.</p>
<h3>enum을 이용한 Singleton</h3>
<p>enum의 요소는 상수로서 <strong>인스턴스의 유일성을 보장</strong>받아요. 예를 들어 <code>java.time.Month.APRIL</code>은 4월을 나타내는, 시스템에서 유일한 인스턴스예요. 그래서 요소가 하나뿐인 enum으로 Singleton을 만들 수 있어요.</p>
<pre><code><span class="hl-kw">enum</span> Singleton {
    INSTANCE;
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> hello() {
        System.out.println(<span class="hl-str">"hello is called."</span>);
    }
}

<span class="hl-com">// 사용</span>
Singleton.INSTANCE.hello();</code></pre>
<p>💡 enum은 <code>new</code>로 만들 수 없고, JVM이 상수를 하나만 만들어 줘요. 그래서 private 생성자나 getInstance를 따로 쓰지 않아도 돼요.</p>

<h2 id="g-s5">5.5 멀티스레드와 Singleton (연습 문제 5-3) ⚠️ <small>p.108~109</small></h2>
<p>인스턴스를 <strong>필요할 때 처음 만들도록(lazy)</strong> 바꾼 다음 코드는 여러 스레드에서 호출되면 Singleton이 되지 않아요.</p>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> Singleton {
    <span class="hl-kw">private</span> <span class="hl-kw">static</span> Singleton singleton = <span class="hl-kw">null</span>;

    <span class="hl-kw">private</span> Singleton() {
        System.out.println(<span class="hl-str">"인스턴스를 생성했습니다."</span>);
    }

    <span class="hl-kw">public</span> <span class="hl-kw">static</span> Singleton getInstance() {
        <span class="hl-kw">if</span> (singleton == <span class="hl-kw">null</span>) {          <span class="hl-com">// ① 스레드 A, B가 동시에 null을 봄</span>
            singleton = <span class="hl-kw">new</span> Singleton();  <span class="hl-com">// ② 둘 다 new → 인스턴스 2개!</span>
        }
        <span class="hl-kw">return</span> singleton;
    }
}</code></pre>
<p>검사(<code>== null</code>)와 생성(<code>new</code>) 사이에 다른 스레드가 끼어들 수 있기 때문이에요(경쟁 상태). 고치는 방법은 다음과 같아요.</p>
<div class="tw"><table>
<thead>
<tr><th>방법</th><th>코드 핵심</th><th>특징</th></tr>
</thead>
<tbody>
<tr><td>처음부터 생성(eager)</td><td><code>private static Singleton singleton = new Singleton();</code></td><td>교안 리스트 5-1 방식. 클래스 초기화는 JVM이 한 번만 해 줘서 안전하고 가장 간단해요</td></tr>
<tr><td>메서드 동기화</td><td><code>public static synchronized Singleton getInstance()</code></td><td>간단하고 안전. 다만 부를 때마다 잠금 비용</td></tr>
<tr><td>이중 검사 잠금</td><td><code>private static <strong>volatile</strong> Singleton singleton;</code> + 안팎 두 번 null 검사</td><td>잠금은 처음 생성 때만. <strong>volatile 필수</strong></td></tr>
<tr><td>홀더 클래스</td><td><code>private static class Lazy { static final Singleton INSTANCE = new Singleton(); }</code></td><td>getInstance를 처음 부를 때 Lazy가 초기화 → lazy + 스레드 안전</td></tr>
<tr><td>enum</td><td><code>enum Singleton { INSTANCE; }</code></td><td>유일성을 언어가 보장</td></tr>
</tbody>
</table></div>


<h2 id="g-s6">5.6 연습 문제 정리 <small>p.108</small></h2>
<ul>
<li><strong>문제 5-1</strong> TicketMaker(1000, 1001, 1002, … 번호 발급)를 Singleton으로 바꾸기 → private static 필드 + private 생성자 + static getInstance. 번호 증가는 <code>synchronized</code>로 보호하면 더 안전해요.</li>
<li><strong>문제 5-2</strong> 인스턴스가 3개("ALPHA", "BETA", "GAMMA")로 제한되는 Triple → Singleton을 N개로 넓힌 형태. 생성자는 private, 클래스 안에서 3개를 만들어 보관하고 <code>getInstance(String name)</code>으로 꺼내 줘요.</li>
<li><strong>문제 5-3</strong> lazy 초기화 Singleton이 멀티스레드에서 깨지는 이유 → 위 5.5 참고.</li>
</ul>

<h2 id="g-s7">5.7 관련 패턴과 학습 정리 <small>p.106~107</small></h2>
<p>다음 패턴에서는 ‘하나면 충분한’ 역할을 Singleton으로 만들 수 있어요: <strong>Abstract Factory</strong>(part 8), <strong>Builder</strong>(part 7), <strong>Facade</strong>(part 15), <strong>Flyweight</strong>(part 20, FlyweightFactory), <strong>Prototype</strong>(part 6), <strong>State</strong>(part 19).</p>
<blockquote><p>⭐ 정리: 인스턴스를 얻기 위한 <strong>static 메서드</strong>를 준비하고, 실수로 클래스 외부에서 <code>new</code> 되지 않도록 <strong>생성자를 private</strong>으로 만든다.</p></blockquote>
<hr />

<h1 id="g-ch-3">Part 6. Prototype: 복사해서 인스턴스를 만든다</h1>
<h2 id="g-p1">6.1 Prototype 패턴이란 ⭐ <small>p.112~113</small></h2>
<p>보통은 <code>new Something()</code>처럼 <strong>클래스 이름을 지정해서</strong> 인스턴스를 만들어요. 하지만 클래스 이름을 지정하지 않고 인스턴스를 만들고 싶을 때가 있어요. 이럴 때는 클래스로부터 만드는 대신 <strong>인스턴스를 복사해서</strong> 새 인스턴스를 만들어요.</p>
<div class="tw"><table>
<thead>
<tr><th>경우</th><th>설명</th><th>교안 예제에서는</th></tr>
</thead>
<tbody>
<tr><td>(1) 종류가 너무 많아 클래스로 정리할 수 없는 경우</td><td>다룰 오브젝트 종류가 너무 많아 하나하나 클래스로 만들면 소스 파일이 너무 많아짐</td><td>'-' 밑줄, '*' 테두리, '/' 테두리 세 원형. 마음먹으면 얼마든지 늘릴 수 있지만 모두 클래스로 만들면 관리가 어려워요</td></tr>
<tr><td>(2) 클래스로부터 인스턴스 생성이 어려운 경우</td><td>복잡한 과정(예: 사용자가 마우스로 그린 도형)으로 만들어진 인스턴스는 프로그래밍으로 다시 만들기 어려움</td><td>지금 만든 인스턴스를 저장해 두고 필요할 때 복사</td></tr>
<tr><td>(3) 프레임워크와 생성하는 인스턴스를 분리하고 싶은 경우</td><td>인스턴스를 만드는 프레임워크가 특정 클래스에 의존하지 않게</td><td>복제하는 부분을 <code>framework</code> 패키지에 두고, 클래스 이름 대신 "strong message" 같은 <strong>문자열 이름</strong>으로 생성</td></tr>
</tbody>
</table></div>

<p>💡 인스턴스로부터 다른 인스턴스를 만드는 것은 <strong>복사기로 문서를 복사하는 것</strong>과 비슷해요. 원본을 어떻게 만들었는지 몰라도 복사기에 넣으면 같은 서류를 몇 장이든 만들 수 있어요. prototype은 <strong>‘원형’, ‘모범’</strong>이라는 뜻이에요.</p>
<p>Java에서는 복제하는 조작을 <strong>clone</strong>이라고 하고, <code>clone</code> 메서드와 <code>Cloneable</code> 인터페이스를 써요.</p>

<h2 id="g-p2">6.2 예제 프로그램 <small>p.113~119</small></h2>
<p>문자열을 테두리로 감싸서 표시하거나 밑줄을 그어 표시하는 프로그램이에요.</p>
<div class="tw"><table>
<thead>
<tr><th>패키지</th><th>이름</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td>framework</td><td><code>Product</code></td><td>추상 메서드 <code>use</code>와 <code>createCopy</code>가 선언된 인터페이스</td></tr>
<tr><td>framework</td><td><code>Manager</code></td><td><code>createCopy</code>로 인스턴스를 복제하는 클래스</td></tr>
<tr><td>이름 없음</td><td><code>MessageBox</code></td><td>문자열을 테두리로 감싸 표시. use와 createCopy 구현</td></tr>
<tr><td>이름 없음</td><td><code>UnderlinePen</code></td><td>문자열에 밑줄을 그어 표시. use와 createCopy 구현</td></tr>
<tr><td>이름 없음</td><td><code>Main</code></td><td>동작 테스트용 클래스</td></tr>
</tbody>
</table></div>
<pre><code>┌───────────┐   Uses ▶   ┌──────────────────┐
│  Manager  │──────────▶│ &lt;&lt;interface&gt;&gt;    │
├───────────┤            │    Product       │
│ showcase  │            ├──────────────────┤
├───────────┤            │ use              │
│ register  │            │ createCopy       │
│ create    │            └────────△─────────┘
└───────────┘                     ┆ (구현)
                     ┌────────────┴────────────┐
             ┌───────┴──────┐          ┌───────┴──────┐
             │ UnderlinePen │          │  MessageBox  │
             ├──────────────┤          ├──────────────┤
             │ ulchar       │          │ decochar     │
             │ use          │          │ use          │
             │ createCopy   │          │ createCopy   │
             └──────────────┘          └──────────────┘</code></pre>
<h3>Product 인터페이스 (리스트 6-1)</h3>
<pre><code><span class="hl-kw">package</span> framework;

<span class="hl-kw">public</span> <span class="hl-kw">interface</span> Product <span class="hl-kw">extends</span> Cloneable {
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> use(String s);
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> Product createCopy();
}</code></pre>
<p><code>java.lang.Cloneable</code>을 상속했기 때문에 이 인터페이스를 구현한 클래스의 인스턴스는 <code>clone</code>으로 자동 복제할 수 있어요. <code>use</code>는 ‘사용’하기 위한 메서드인데 무엇을 할지는 하위 클래스에 맡기고, <code>createCopy</code>는 인스턴스를 복제하는 메서드예요.</p>

<h3>Manager 클래스 (리스트 6-2) ⭐</h3>
<pre><code><span class="hl-kw">package</span> framework;

<span class="hl-kw">import</span> java.util.HashMap;
<span class="hl-kw">import</span> java.util.Map;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> Manager {
    <span class="hl-kw">private</span> Map&lt;String,Product&gt; showcase = <span class="hl-kw">new</span> HashMap&lt;&gt;();

    <span class="hl-kw">public</span> <span class="hl-kw">void</span> register(String name, Product prototype) {
        showcase.put(name, prototype);
    }

    <span class="hl-kw">public</span> Product create(String prototypeName) {
        Product p = showcase.get(prototypeName);
        <span class="hl-kw">return</span> p.createCopy();
    }
}</code></pre>
<ul>
<li><code>showcase</code>: ‘이름’과 ‘원형 인스턴스’의 대응을 <code>Map&lt;String,Product&gt;</code>로 보관해요. 진열장이라고 생각하면 돼요.</li>
<li><code>register</code>: 이름과 원형을 등록해요. 넘어오는 prototype의 실제 클래스는 몰라도, Product를 구현했으니 use와 createCopy를 부를 수 있어요.</li>
<li><code>create</code>: 이름으로 원형을 꺼내 <code>createCopy()</code>로 복제해 돌려줘요.</li>
</ul>
<blockquote><p>⭐ Product와 Manager 소스에는 <code>MessageBox</code>, <code>UnderlinePen</code>이라는 클래스 이름이 <strong>전혀 나오지 않아요</strong>. 그래서 그 클래스들과 <strong>독립적으로 수정</strong>할 수 있어요. <strong>소스 코드 안에 클래스 이름을 기술하면 그 클래스와 밀접한 관계가 생겨 버려요.</strong> Manager는 오직 Product라는 인터페이스 이름만 쓰고, 이 인터페이스가 Manager와 다른 클래스를 잇는 다리가 돼요.</p></blockquote>

<h3>MessageBox 클래스 (리스트 6-3)</h3>
<pre><code><span class="hl-kw">import</span> framework.Product;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> MessageBox <span class="hl-kw">implements</span> Product {
    <span class="hl-kw">private</span> <span class="hl-kw">char</span> decochar;

    <span class="hl-kw">public</span> MessageBox(<span class="hl-kw">char</span> decochar) {
        <span class="hl-kw">this</span>.decochar = decochar;
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> use(String s) {
        <span class="hl-kw">int</span> decolen = <span class="hl-num">1</span> + s.length() + <span class="hl-num">1</span>;
        <span class="hl-kw">for</span> (<span class="hl-kw">int</span> i = <span class="hl-num">0</span>; i &lt; decolen; i++) {
            System.out.print(decochar);
        }
        System.out.println();
        System.out.println(decochar + s + decochar);
        <span class="hl-kw">for</span> (<span class="hl-kw">int</span> i = <span class="hl-num">0</span>; i &lt; decolen; i++) {
            System.out.print(decochar);
        }
        System.out.println();
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> Product createCopy() {
        Product p = <span class="hl-kw">null</span>;
        <span class="hl-kw">try</span> {
            p = (Product)clone();
        } <span class="hl-kw">catch</span> (CloneNotSupportedException e) {
            e.printStackTrace();
        }
        <span class="hl-kw">return</span> p;
    }
}</code></pre>
<p><code>decochar</code>는 문자열을 장식처럼 감싸는 문자예요. decochar가 <code>'*'</code>이고 <code>use("Hello")</code>면 다음처럼 표시돼요.</p>
<pre><code>*******
*Hello*
*******</code></pre>
<p><code>createCopy</code>는 자기 자신을 복제하는 메서드예요. <code>clone</code>은 Java 언어 사양으로 규정된, 자기 자신의 복제를 만드는 메서드이고 필드 값도 그대로 새 인스턴스에 복사돼요. clone으로 복사할 수 있는 건 <code>java.lang.Cloneable</code>을 구현한 클래스뿐이라, 구현하지 않으면 <code>CloneNotSupportedException</code>이 날 수 있어 try…catch로 처리해요. MessageBox는 Product만 구현했지만 Product가 Cloneable을 확장했으므로 예외가 나지 않아요.</p>
<p>⚠️ <code>clone</code>은 자신의 클래스(와 하위 클래스)에서만 호출할 수 있어요(protected). 그래서 다른 클래스의 요청으로 복제하려면 <code>createCopy</code> 같은 별도 메서드로 clone을 <strong>감싸 줘야</strong> 해요.</p>

<h3>UnderlinePen 클래스 (리스트 6-4)</h3>
<pre><code><span class="hl-com">@Override</span>
<span class="hl-kw">public</span> <span class="hl-kw">void</span> use(String s) {
    <span class="hl-kw">int</span> ulen = s.length();
    System.out.println(s);
    <span class="hl-kw">for</span> (<span class="hl-kw">int</span> i = <span class="hl-num">0</span>; i &lt; ulen; i++) {
        System.out.print(ulchar);
    }
    System.out.println();
}</code></pre>
<p>MessageBox와 거의 같은데 <code>ulchar</code>가 ‘밑줄’로 쓰여요. ulchar가 <code>'-'</code>이고 <code>use("Hello")</code>면 <code>Hello</code> 아래에 <code>-----</code>를 그어요. createCopy는 MessageBox와 똑같아요.</p>

<h3>Main 클래스 (리스트 6-5)와 실행 결과</h3>
<div class="tw"><table>
<thead>
<tr><th>이름</th><th>클래스 및 인스턴스의 내용</th></tr>
</thead>
<tbody>
<tr><td>"strong message"</td><td>UnderlinePen에서 ulchar가 '-'</td></tr>
<tr><td>"warning box"</td><td>MessageBox에서 decochar가 '*'</td></tr>
<tr><td>"slash box"</td><td>MessageBox에서 decochar가 '/'</td></tr>
</tbody>
</table></div>
<pre><code>Manager manager = <span class="hl-kw">new</span> Manager();
UnderlinePen upen = <span class="hl-kw">new</span> UnderlinePen(<span class="hl-str">'-'</span>);
MessageBox mbox = <span class="hl-kw">new</span> MessageBox(<span class="hl-str">'*'</span>);
MessageBox sbox = <span class="hl-kw">new</span> MessageBox(<span class="hl-str">'/'</span>);

manager.register(<span class="hl-str">"strong message"</span>, upen);   <span class="hl-com">// 등록</span>
manager.register(<span class="hl-str">"warning box"</span>, mbox);
manager.register(<span class="hl-str">"slash box"</span>, sbox);

Product p1 = manager.create(<span class="hl-str">"strong message"</span>);   <span class="hl-com">// 생성과 사용</span>
p1.use(<span class="hl-str">"Hello, world."</span>);
Product p2 = manager.create(<span class="hl-str">"warning box"</span>);
p2.use(<span class="hl-str">"Hello, world."</span>);
Product p3 = manager.create(<span class="hl-str">"slash box"</span>);
p3.use(<span class="hl-str">"Hello, world."</span>);</code></pre><pre><code>Hello, world.          ← p1.use의 출력
-------------
***************        ← p2.use의 출력
*Hello, world.*
***************
///////////////        ← p3.use의 출력
/Hello, world./
///////////////</code></pre>

<h2 id="g-p3">6.3 Prototype 패턴의 등장인물 ⭐ <small>p.120</small></h2>
<div class="tw"><table>
<thead>
<tr><th>역할</th><th>하는 일</th><th>교안 예제</th></tr>
</thead>
<tbody>
<tr><td><strong>Prototype</strong>(원형)</td><td>인스턴스를 복사해 새 인스턴스를 만들기 위한 메서드를 <strong>결정</strong></td><td><code>Product</code> 인터페이스</td></tr>
<tr><td><strong>ConcretePrototype</strong>(구체적인 원형)</td><td>인스턴스를 복사해 새 인스턴스를 만드는 메서드를 <strong>구현</strong></td><td><code>MessageBox</code>, <code>UnderlinePen</code></td></tr>
<tr><td><strong>Client</strong>(이용자)</td><td>복사하는 메서드를 이용해 새 인스턴스를 만듦</td><td><code>Manager</code></td></tr>
</tbody>
</table></div>
<pre><code>┌────────┐  Uses ▶  ┌─────────────┐
│ Client │────────▶│ Prototype   │
└────────┘          │ createCopy  │
                    └──────△──────┘
                           │
                 ┌─────────┴─────────┐
                 │ ConcretePrototype │
                 │ createCopy        │
                 └───────────────────┘</code></pre>

<h2 id="g-p4">6.4 독자의 사고를 넓혀 주는 힌트 <small>p.121~122</small></h2>
<h3>클래스에서 인스턴스를 만들면 안 되는 것일까?</h3>
<p>그냥 <code>new Something()</code>이면 되는데 왜 Prototype이 필요할까요? 답은 6.1의 세 가지 경우예요. 특히 (3)에서 Manager의 <code>create</code>는 클래스 이름 대신 "strong message" 같은 문자열을 인스턴스 생성용 이름으로 받아요. 이는 Java의 <code>new Something()</code> 형식을 더 일반화해서 <strong>클래스 이름의 속박으로부터 프레임워크를 분리</strong>했다고 할 수 있어요.</p>
<h3>클래스 이름은 속박인가</h3>
<p>객체지향 프로그래밍의 목표 중 하나는 <strong>‘부품으로서의 재사용’</strong>이에요. 소스 안에 클래스 이름을 쓰는 게 항상 나쁜 건 아니지만, <strong>소스 코드 안에 이용할 클래스 이름이 쓰여 있으면 그 클래스와 분리해서 재사용할 수 없어요.</strong></p>
<p>물론 소스를 수정하면 클래스 이름을 바꿀 수 있지만, ‘부품으로서의 재사용’에서는 소스 수정을 고려하지 않아요. Java로 말하면 <strong>클래스 파일(.class)만 있어도 재사용할 수 있느냐</strong>, 즉 소스 파일(.java)이 없어도 재사용할 수 있느냐가 포인트예요. 밀접하게 결합해야 하는 클래스 이름은 써도 되지만, 부품으로 독립시켜야 하는 클래스 이름이 소스에 쓰이면 문제가 돼요.</p>

<h2 id="g-p5">6.5 보강: clone 메서드와 java.lang.Cloneable ⭐ <small>p.123~124</small></h2>
<div class="tw"><table>
<thead>
<tr><th>주제</th><th>핵심</th></tr>
</thead>
<tbody>
<tr><td>Java 언어의 clone</td><td>clone을 실행할 때 복사 대상 클래스는 <code>java.lang.Cloneable</code>을 <strong>구현해야만</strong> 해요. 직접 구현해도, 상위 클래스·상위 인터페이스를 통해 구현해도 돼요. 반환값은 복사로 만들어진 인스턴스예요(원본과 같은 크기의 메모리를 확보하고 필드 내용을 복사)</td></tr>
<tr><td>구현 여부에 따른 결과</td><td>Cloneable 구현 → 복사됨 / 구현 안 함 → <code>CloneNotSupportedException</code> 발생</td></tr>
<tr><td>import</td><td><code>java.lang</code>은 자동으로 import되므로 그냥 <code>Cloneable</code>이라고 써도 돼요</td></tr>
<tr><td>clone은 어디에 정의?</td><td><code>java.lang.Object</code>. 최상위 클래스라 모든 클래스가 clone을 상속해요</td></tr>
<tr><td>Cloneable이 요구하는 메서드</td><td><strong>없어요.</strong> ‘clone으로 복제를 허용한다’는 의도적인 표시로만 쓰는 <strong>마커 인터페이스</strong>(marker interface)예요. 원래는 Cloneable 안에 clone을 선언했어야 했고, 그랬다면 CloneNotSupportedException도 필요 없었을 거예요</td></tr>
<tr><td>clone은 얕은 복사</td><td>필드 내용을 그대로 복사할 뿐, 필드가 가리키는 인스턴스 내용까지는 신경 쓰지 않아요. 필드에 배열이 있으면 <strong>배열 참조만</strong> 복사되고 요소는 복사되지 않아요. 이런 필드 대 필드 복사(field-for-field copy)를 <strong>얕은 복사(shallow copy)</strong>라고 해요</td></tr>
<tr><td>clone 오버라이드</td><td>얕은 복사로 부족하면 clone을 오버라이드해 필요한 ‘복사’를 정의할 수 있어요. 이때 <code>super.clone()</code>으로 상위 클래스의 clone을 호출하는 걸 잊지 마세요</td></tr>
<tr><td>생성자는 안 불림</td><td>clone은 단지 복사만 하고 <strong>생성자를 호출하지 않아요</strong>. 특수한 초기화가 필요한 클래스는 clone 안에 처리를 써야 해요</td></tr>
<tr><td>clone은 사용하기 어렵다</td><td>Object의 clone이 <strong>protected</strong>라 상속 관계가 없는 클래스의 clone을 호출하기 어려워요. 실제 설계에서는 clone에 의존하지 말고 <strong>복사 생성자</strong>나 <strong>복사 팩토리</strong>를 쓰는 편이 좋아요(문제 6-2)</td></tr>
</tbody>
</table></div>

<h3>얕은 복사 vs 깊은 복사 💡</h3>
<pre><code><span class="hl-kw">class</span> Box <span class="hl-kw">implements</span> Cloneable {
    <span class="hl-kw">int</span> size;
    <span class="hl-kw">int</span>[] items = {<span class="hl-num">1</span>, <span class="hl-num">2</span>, <span class="hl-num">3</span>};

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> Box clone() {
        <span class="hl-kw">try</span> {
            Box copy = (Box) <span class="hl-kw">super</span>.clone();   <span class="hl-com">// 얕은 복사: items는 같은 배열을 가리킴</span>
            copy.items = items.clone();       <span class="hl-com">// 깊은 복사: 배열도 새로 복사</span>
            <span class="hl-kw">return</span> copy;
        } <span class="hl-kw">catch</span> (CloneNotSupportedException e) {
            <span class="hl-kw">throw</span> <span class="hl-kw">new</span> AssertionError(e);
        }
    }
}</code></pre>
<p>⚠️ <code>copy.items = items.clone();</code> 줄이 없으면 복사본의 배열을 바꿀 때 원본 배열도 같이 바뀌어요.</p>

<h2 id="g-p6">6.6 연습 문제 정리 <small>p.126</small></h2>
<ul>
<li><strong>문제 6-1</strong> MessageBox와 UnderlinePen에 똑같은 createCopy가 있어요 → Product를 구현하는 <strong>추상 클래스</strong>(예: AbstractProduct)에 createCopy를 한 번만 구현하고 두 클래스가 그것을 상속하게 해요.</li>
<li><strong>문제 6-2</strong> 복사 생성자로 다시 쓰기 → <code>public MessageBox(MessageBox prototype) { this.decochar = prototype.decochar; }</code>를 만들고 <code>createCopy()</code>에서 <code>return new MessageBox(this);</code>. Cloneable과 try-catch가 필요 없어져요.</li>
</ul>

<h2 id="g-p7">6.7 관련 패턴과 학습 정리 <small>p.122, 125</small></h2>
<div class="tw"><table>
<thead>
<tr><th>패턴</th><th>관계</th></tr>
</thead>
<tbody>
<tr><td>Flyweight (part 20)</td><td>Prototype은 현재 인스턴스와 동일한 상태의 <strong>별도 인스턴스</strong>를 만들어 이용. Flyweight는 <strong>하나의 인스턴스를 여러 장소에서 공유</strong></td></tr>
<tr><td>Memento (part 18)</td><td>Prototype은 같은 상태의 별도 인스턴스를 만듦. Memento는 스냅샷과 undo를 위해 현재 인스턴스 상태를 저장</td></tr>
<tr><td>Composite (part 11), Decorator (part 12)</td><td>이 패턴들을 많이 쓰면 복잡한 구조의 인스턴스가 동적으로 만들어지는데, 이때 Prototype이 편리</td></tr>
<tr><td>Command (part 22)</td><td>Command 패턴의 명령을 복제하고 싶을 때 Prototype 사용</td></tr>
</tbody>
</table></div>

<blockquote><p>⭐ 정리: 클래스에서 인스턴스를 만드는 것이 아니라 <strong>인스턴스에서 새로운 인스턴스를 만드는</strong> Prototype 패턴을 배웠어요. 또한 clone 메서드와 Cloneable 인터페이스 사용법도 배웠어요.</p></blockquote>
<hr />

<h1 id="g-ch-4">Part 7. Builder: 복잡한 인스턴스를 조립한다</h1>
<h2 id="g-b1">7.1 Builder 패턴이란 ⭐ <small>p.128</small></h2>
<p>도시에는 빌딩이 많아요. 빌딩(building)은 구조를 갖춘 커다란 건축물이고, 구조를 갖춘 큰 구조물을 건축하거나 구축하는 것을 <strong>build</strong>라고 해요.</p>
<p>빌딩을 지을 때는 먼저 지반을 다진 뒤, 뼈대를 만들고 아래에서 위로 조금씩 만들어 가요. 복잡한 구조를 가진 구조물은 단숨에 완성하기 어려워요. 우선 전체를 구성하는 <strong>각 부분을 만들고 단계를 밟아 가며</strong> 만들어요.</p>
<blockquote><p>⭐ Builder 패턴은 <strong>구조를 가진 인스턴스를 만들어 가는</strong> 패턴이에요.</p></blockquote>

<h2 id="g-b2">7.2 예제 프로그램: ‘문서’ 만들기 <small>p.128~136</small></h2>
<p>만들 문서는 다음 구조로 되어 있어요.</p>
<ul>
<li>타이틀을 <strong>한 개</strong> 포함한다</li>
<li>문자열을 <strong>몇 개</strong> 포함한다</li>
<li>항목을 <strong>몇 개</strong> 포함한다</li>
</ul>
<p>Builder 클래스는 문서를 구성하는 메서드를 결정하고, Director 클래스는 그 메서드로 구체적인 하나의 문서를 만들어요. Builder는 추상 클래스로 실제 처리는 작성되지 않고 추상 메서드만 선언되어 있어요. 문서 작성을 위한 구체적인 처리를 결정하는 것은 Builder의 하위 클래스예요.</p>
<ul>
<li><code>TextBuilder</code> 클래스 …… 텍스트(일반적인 문자열)를 이용해서 문서를 만든다</li>
<li><code>HTMLBuilder</code> 클래스 …… HTML을 이용해서 문서를 만든다</li>
</ul>
<p>Director가 TextBuilder를 이용하면 일반 텍스트 문서가, HTMLBuilder를 이용하면 HTML 문서가 만들어져요.</p>
<div class="tw"><table>
<thead>
<tr><th>이름</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code>Builder</code></td><td>문서를 구성하기 위한 메서드를 규정한 추상 클래스</td></tr>
<tr><td><code>Director</code></td><td>하나의 문서를 만드는 클래스</td></tr>
<tr><td><code>TextBuilder</code></td><td>텍스트(일반 문자열)를 이용하여 문서를 만드는 클래스</td></tr>
<tr><td><code>HTMLBuilder</code></td><td>HTML 파일을 이용하여 문서를 만드는 클래스</td></tr>
<tr><td><code>Main</code></td><td>동작 테스트용 클래스</td></tr>
</tbody>
</table></div>
<pre><code>┌──────┐ Uses ▶ ┌──────────┐      ┌────────────┐
│ Main │───────▶│ Director │◇────▶│  Builder   │
└──┬───┘        │ builder  │      │ makeTitle  │
   │            │ construct│      │ makeString │
   │            └──────────┘      │ makeItems  │
   │                              │ close      │
   │                              └─────△──────┘
   │                     ┌──────────────┴──────────────┐
   │             ┌───────┴───────┐             ┌───────┴───────┐
   │             │  TextBuilder  │             │  HTMLBuilder  │
   │             │ sb            │             │ filename, sb  │
   │             │ makeTitle …   │             │ makeTitle …   │
   │             │ getTextResult │             │ getHTMLResult │
   │             └───────▲───────┘             └───────▲───────┘
   └──────── Uses ───────┴──────────── Uses ───────────┘</code></pre>
<h3>Builder 클래스 (리스트 7-1)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">class</span> Builder {
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> makeTitle(String title);
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> makeString(String str);
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> makeItems(String[] items);
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> close();
}</code></pre>
<p>‘문서’를 만드는 메서드들을 선언한 추상 클래스예요. makeTitle, makeString, makeItems는 각각 <strong>제목, 문자열, 항목</strong>을 문서 안에 구축하고, close는 문서를 <strong>완성</strong>해요.</p>

<h3>Director 클래스 (리스트 7-2) ⭐</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> Director {
    <span class="hl-kw">private</span> Builder builder;

    <span class="hl-com">// 생성자</span>
    <span class="hl-kw">public</span> Director(Builder builder) {
        <span class="hl-kw">this</span>.builder = builder;
    }

    <span class="hl-com">// 문서를 만드는 메서드</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> construct() {
        builder.makeTitle(<span class="hl-str">"Greeting"</span>);
        builder.makeString(<span class="hl-str">"일반적인 인사"</span>);
        builder.makeItems(<span class="hl-kw">new</span> String[]{
            <span class="hl-str">"How are you?"</span>,
            <span class="hl-str">"Hello."</span>,
            <span class="hl-str">"Hi."</span>,
        });
        builder.makeString(<span class="hl-str">"시간대별 인사"</span>);
        builder.makeItems(<span class="hl-kw">new</span> String[]{
            <span class="hl-str">"Good morning."</span>,
            <span class="hl-str">"Good afternoon."</span>,
            <span class="hl-str">"Good evening."</span>,
        });
        builder.close();
    }
}</code></pre>
<ul>
<li>생성자의 인수는 <strong>Builder형</strong>이지만, Builder는 추상 클래스라 인스턴스를 만들 수 없어요. 실제로 전달되는 것은 <strong>Builder의 하위 클래스</strong>(TextBuilder, HTMLBuilder 등)의 인스턴스예요. 주어진 하위 클래스 종류에 따라 Director가 만들 구체적인 문서 형식이 정해져요.</li>
<li><code>construct</code>(‘구축하다’)를 호출하면 문서가 구축돼요. construct가 사용하는 것은 <strong>Builder에서 선언된 메서드뿐</strong>이에요.</li>
</ul>

<h3>TextBuilder 클래스 (리스트 7-3)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> TextBuilder <span class="hl-kw">extends</span> Builder {
    <span class="hl-kw">private</span> StringBuilder sb = <span class="hl-kw">new</span> StringBuilder();

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> makeTitle(String title) {
        sb.append(<span class="hl-str">"==============================\n"</span>);
        sb.append(<span class="hl-str">"["</span>);
        sb.append(title);
        sb.append(<span class="hl-str">"]\n\n"</span>);
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> makeString(String str) {
        sb.append(<span class="hl-str">"■"</span>);
        sb.append(str);
        sb.append(<span class="hl-str">"\n\n"</span>);
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> makeItems(String[] items) {
        <span class="hl-kw">for</span> (String s: items) {
            sb.append(<span class="hl-str">" ·"</span>);
            sb.append(s);
            sb.append(<span class="hl-str">"\n"</span>);
        }
        sb.append(<span class="hl-str">"\n"</span>);
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> close() {
        sb.append(<span class="hl-str">"==============================\n"</span>);
    }

    <span class="hl-kw">public</span> String getTextResult() {
        <span class="hl-kw">return</span> sb.toString();
    }
}</code></pre>
<p>일반 텍스트로 문서를 구축하고, 결과는 <code>String</code>으로 반환해요(<code>getTextResult</code>). 💡 필드 sb가 <code>String</code>이 아니라 <code>StringBuilder</code>인 이유는 연습 문제 7-4에서 다뤄요.</p>

<h3>HTMLBuilder 클래스 (리스트 7-4)</h3>
<pre><code><span class="hl-kw">import</span> java.io.*;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> HTMLBuilder <span class="hl-kw">extends</span> Builder {
    <span class="hl-kw">private</span> String filename = <span class="hl-str">"untitled.html"</span>;
    <span class="hl-kw">private</span> StringBuilder sb = <span class="hl-kw">new</span> StringBuilder();

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> makeTitle(String title) {
        filename = title + <span class="hl-str">".html"</span>;
        sb.append(<span class="hl-str">"&lt;!DOCTYPE html&gt;\n"</span>);
        sb.append(<span class="hl-str">"&lt;html&gt;\n"</span>);
        sb.append(<span class="hl-str">"&lt;head&gt;&lt;title&gt;"</span>);
        sb.append(title);
        sb.append(<span class="hl-str">"&lt;/title&gt;&lt;/head&gt;\n"</span>);
        sb.append(<span class="hl-str">"&lt;body&gt;\n"</span>);
        sb.append(<span class="hl-str">"&lt;h1&gt;"</span>);
        sb.append(title);
        sb.append(<span class="hl-str">"&lt;/h1&gt;\n\n"</span>);
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> makeString(String str) {
        sb.append(<span class="hl-str">"&lt;p&gt;"</span>);
        sb.append(str);
        sb.append(<span class="hl-str">"&lt;/p&gt;\n\n"</span>);
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> makeItems(String[] items) {
        sb.append(<span class="hl-str">"&lt;ul&gt;\n"</span>);
        <span class="hl-kw">for</span> (String s: items) {
            sb.append(<span class="hl-str">"&lt;li&gt;"</span>);
            sb.append(s);
            sb.append(<span class="hl-str">"&lt;/li&gt;\n"</span>);
        }
        sb.append(<span class="hl-str">"&lt;/ul&gt;\n\n"</span>);
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> close() {
        sb.append(<span class="hl-str">"&lt;/body&gt;"</span>);
        sb.append(<span class="hl-str">"&lt;/html&gt;\n"</span>);
        <span class="hl-kw">try</span> {
            Writer writer = <span class="hl-kw">new</span> FileWriter(filename);
            writer.write(sb.toString());
            writer.close();
        } <span class="hl-kw">catch</span> (IOException e) {
            e.printStackTrace();
        }
    }

    <span class="hl-kw">public</span> String getHTMLResult() {
        <span class="hl-kw">return</span> filename;
    }
}</code></pre>
<p>HTML 파일로 문서를 작성해요. 파일 이름은 makeTitle에서 <code>title + ".html"</code>로 정하고(처음엔 "untitled.html"), close에서 파일에 써요. 작성한 결과는 <strong>HTML 파일의 파일 이름</strong>으로 돌려줘요(<code>getHTMLResult</code>).</p>

<h3>Main 클래스 (리스트 7-5)와 실행 결과</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> Main {
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> main(String[] args) {
        <span class="hl-kw">if</span> (args.length != <span class="hl-num">1</span>) {
            usage();
            System.exit(<span class="hl-num">0</span>);
        }
        <span class="hl-kw">if</span> (args[<span class="hl-num">0</span>].equals(<span class="hl-str">"text"</span>)) {
            TextBuilder textbuilder = <span class="hl-kw">new</span> TextBuilder();
            Director director = <span class="hl-kw">new</span> Director(textbuilder);
            director.construct();
            String result = textbuilder.getTextResult();
            System.out.println(result);
        } <span class="hl-kw">else</span> <span class="hl-kw">if</span> (args[<span class="hl-num">0</span>].equals(<span class="hl-str">"html"</span>)) {
            HTMLBuilder htmlbuilder = <span class="hl-kw">new</span> HTMLBuilder();
            Director director = <span class="hl-kw">new</span> Director(htmlbuilder);
            director.construct();
            String filename = htmlbuilder.getHTMLResult();
            System.out.println(<span class="hl-str">"HTML파일 "</span> + filename + <span class="hl-str">"이 작성되었습니다."</span>);
        } <span class="hl-kw">else</span> {
            usage();
            System.exit(<span class="hl-num">0</span>);
        }
    }

    <span class="hl-com">// 사용 방법을 표시한다</span>
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> usage() {
        System.out.println(<span class="hl-str">"Usage: java Main text      텍스트로 문서 작성"</span>);
        System.out.println(<span class="hl-str">"Usage: java Main html      HTML 파일로 문서 작성"</span>);
    }
}</code></pre>
<p>커맨드 라인에서 <code>text</code>를 지정하면 TextBuilder를, <code>html</code>을 지정하면 HTMLBuilder를 Director 생성자에 전달해요. TextBuilder와 HTMLBuilder는 Builder의 하위 클래스이고 Director는 Builder의 메서드만 써서 문서를 만들어요. 즉 <strong>Director는 실제로 동작하는 것이 TextBuilder인지 HTMLBuilder인지 의식하지 않아요</strong>.</p>
<p>⭐ 따라서 Builder는 문서 구축이라는 목적을 달성하는 데 <strong>필요하고 충분한 메서드군</strong>을 선언해야 해요. 단, 텍스트나 HTML 파일에 <strong>고유한 메서드까지 Builder가 제공해서는 안 돼요</strong>.</p>
<pre><code>java Main text
==============================
[Greeting]

■일반적인 인사

 ·How are you?
 ·Hello.
 ·Hi.

■시간대별 인사

 ·Good morning.
 ·Good afternoon.
 ·Good evening.

==============================

java Main html
HTML파일 Greeting.html이 작성되었습니다.</code></pre>
<p>💡 Greeting.html 안에는 <code>&lt;h1&gt;Greeting&lt;/h1&gt;</code>, <code>&lt;p&gt;일반적인 인사&lt;/p&gt;</code>, <code>&lt;ul&gt;&lt;li&gt;How are you?&lt;/li&gt;…&lt;/ul&gt;</code>가 들어 있고, 브라우저로 열면 제목과 글머리 기호 목록으로 보여요.</p>

<h2 id="g-b3">7.3 Builder 패턴의 등장인물 ⭐ <small>p.137~138</small></h2>
<div class="tw"><table>
<thead>
<tr><th>역할</th><th>하는 일</th><th>교안 예제</th></tr>
</thead>
<tbody>
<tr><td><strong>Builder</strong>(건축가)</td><td>인스턴스를 생성하기 위한 인터페이스(API)를 결정. 인스턴스의 각 부분을 만드는 메서드가 준비됨</td><td><code>Builder</code></td></tr>
<tr><td><strong>ConcreteBuilder</strong>(구체적인 건축가)</td><td>Builder의 인터페이스(API)를 구현하는 클래스. 실제 인스턴스 생성으로 호출되는 메서드가 정의됨. <strong>최종적으로 완성된 결과를 얻는 메서드</strong>도 준비됨</td><td><code>TextBuilder</code>, <code>HTMLBuilder</code></td></tr>
<tr><td><strong>Director</strong>(감독관)</td><td>Builder의 인터페이스(API)로 인스턴스를 생성. ConcreteBuilder에 의존하는 프로그래밍은 하지 않음. ConcreteBuilder가 무엇이든 잘 작동하도록 <strong>Builder의 메서드만 사용</strong></td><td><code>Director</code></td></tr>
<tr><td><strong>Client</strong>(의뢰인)</td><td>Builder 패턴을 이용(GoF 책에서는 Client 역이 Builder 패턴 안에 포함되지 않음)</td><td><code>Main</code></td></tr>
</tbody>
</table></div>
<pre><code>┌────────┐ Uses ▶ ┌───────────┐       ┌────────────┐
│ Client │───────▶│ Director  │◇─────▶│  Builder   │
└───┬────┘        │ builder   │       │ buildPart1 │
    │             │ construct │       │ buildPart2 │
    │             └───────────┘       │ buildPart3 │
    │                                 └─────△──────┘
    │            Uses ▶           ┌─────────┴────────┐
    └────────────────────────────▶│ ConcreteBuilder  │
                                  │ buildPart1~3     │
                                  │ getResult        │
                                  └──────────────────┘</code></pre>
<h3>시퀀스 다이어그램 (그림 7-7)</h3>
<pre><code>:Client          :Director          :ConcreteBuilder
   │── new ──────────────────────────────▶│
   │── construct ─▶│                      │
   │               │── buildPart1 ───────▶│
   │               │◀─────────────────────│
   │               │── buildPart2 ───────▶│
   │               │◀─────────────────────│
   │               │── buildPart3 ───────▶│
   │               │◀─────────────────────│
   │◀──────────────│                      │
   │── getResult ────────────────────────▶│
   │◀─────────────────────────────────────│</code></pre>
<p>💡 Client는 ConcreteBuilder를 만들어 Director에 주고 <strong>construct만</strong> 불러요. 조립은 Director가 하고, 다 만들어진 결과는 Client가 ConcreteBuilder에게서 직접 받아요. 결과의 형태(문자열, 파일 이름…)가 ConcreteBuilder마다 다르기 때문이에요.</p>

<h2 id="g-b4">7.4 독자의 사고를 넓혀 주는 힌트 <small>p.139~141</small></h2>
<h3>누가 무엇을 알고 있는가? ⭐</h3>
<p>객체지향 프로그래밍에서는 ‘누가 무엇을 알고 있는가?’, 즉 어느 클래스가 어느 메서드를 사용할 수 있는지(사용해도 좋은지)가 매우 중요해요.</p>
<ul>
<li><strong>Main</strong>은 Builder 클래스의 메서드를 몰라요(호출하지 않아요). Director의 construct만 호출해요. 그러면 Director 안에서 조용히 일이 진행되고(Main은 신경 쓰지 않고) 문서가 완성돼요.</li>
<li><strong>Director</strong>가 아는 것은 Builder 클래스예요. Builder의 메서드로 문서를 구축하지만, 자신이 ‘실제로’ 이용하는 클래스가 TextBuilder인지 HTMLBuilder인지 다른 하위 클래스인지 <strong>몰라요</strong>. 몰라도 돼요.</li>
</ul>
<blockquote><p>⭐ Director가 자신이 이용하는 Builder의 하위 클래스를 모르는 것은 매우 좋은 일이에요. <strong>‘모르기에 교체할 수 있기 때문’</strong>이에요. 모르기 때문에 교체가 가능하고, 교체되기 때문에 부품으로서의 가치가 높아요. 이 <strong>‘교체 가능성’</strong>을 클래스 설계자는 항상 염두에 둬야 해요.</p></blockquote>

<h3>의존성 주입(Dependency Injection) ⭐</h3>
<p>Director는 Builder를 알지만 Builder의 하위 클래스(TextBuilder, HTMLBuilder)는 몰라요. Director는 TextBuilder나 HTMLBuilder에 <strong>의존하지 않는다</strong>고 할 수 있어요.</p>
<p>하지만 실제로 동작하려면 Builder의 구체적인 인스턴스가 필요해요. 그래서 Director 생성자를 호출할 때 TextBuilder나 HTMLBuilder의 인스턴스를 인수로 전달해요. Director의 소스에는 TextBuilder·HTMLBuilder라고 쓰여 있지 않지만, 그 인스턴스에 의존해서 동작하게 돼요.</p>
<p>‘소스 코드에는 쓰여 있지 않지만, 실제로는 이 인스턴스를 이용해(의존해) 동작해 주세요’라는 의미를 담아 인스턴스를 건네는 방법을 <strong>의존성 주입</strong>(Dependency Injection, DI)이라고 해요. 클래스 간 결합도를 낮추고 재사용성을 높여 주는 유용한 기법이에요.</p>
<p>💡 비유: 글을 쓰는 사람에게 “자, 이걸 사용해서 써 줘”라고 구체적인 필기구를 건네는 것과 비슷해요. 전달하는 것은 ‘필기구’로 정해져 있지만, 구체적으로 무엇인지(연필인지 볼펜인지)는 건네는 시점에 결정할 수 있어요. Builder가 필기구, TextBuilder·HTMLBuilder가 연필·볼펜이에요.</p>

<h3>설계 시 결정할 수 있는 것과 결정할 수 없는 것</h3>
<p>Builder는 문서를 구축하기 위해(목적을 달성하기 위해) 필요하고 충분한 메서드를 선언해야 해요. Director에게 주어지는 도구는 Builder가 제공하므로, Builder의 메서드로 무엇을 준비하는지가 중요해요.</p>
<p>게다가 Builder는 앞으로 늘어날지도 모르는 하위 클래스들의 요구에도 대응해야 해요. 예를 들어 XXXX 형식의 문서를 만들고 싶을 때 XXXXBuilder를 만들 수 있을까요? 새로운 메서드가 필요하진 않을까요? 클래스 설계자는 신이 아니라서 미래를 모두 예상할 수는 없지만, <strong>가까운 미래에 일어날 것으로 예상되는 변화</strong>에는 견딜 수 있도록 설계해야 해요.</p>

<h3>소스를 읽고 수정하는 방법</h3>
<p>대부분은 이미 만들어진 소스를 읽고 수정하거나 추가해요. 추상 클래스만 살펴봐서는 정보가 그다지 많지 않아요(메서드 이름 등으로 단서는 얻지만요).</p>
<ol>
<li>Director의 소스를 읽고 Builder의 사용법(메서드 호출 방법)을 이해해요.</li>
<li>TextBuilder와 HTMLBuilder를 읽고, Builder의 추상 메서드에 어떤 동작이 기대되는지 알아요. <code>@Override</code>도 단서가 돼요.</li>
</ol>
<p>⚠️ 클래스의 역할을 이해하지 못하면 어느 클래스를 고칠지 판단을 잘못해요. Builder를 수정하는 것은 Director가 호출하는 메서드를 수정하는 일이며 Builder의 모든 하위 클래스에 영향을 미쳐요. 실수로 Director가 TextBuilder의 메서드를 호출하도록 고치면 부품으로서의 독립성이 손상되어 HTMLBuilder로 교체했을 때 잘 동작하지 않을 수 있어요.</p>

<h2 id="g-b5">7.5 연습 문제 정리 <small>p.142</small></h2>
<ul>
<li><strong>문제 7-1</strong> Builder를 인터페이스로 → <code>public interface Builder { void makeTitle(String title); … }</code>, 하위 클래스는 <code>extends</code> → <code>implements</code>. 인터페이스 메서드는 자동으로 public이라 구현 쪽에서도 public을 유지해야 해요(빼면 컴파일 에러, Java로 확인). Director·Main은 그대로예요.</li>
<li><strong>문제 7-2</strong> construct를 고쳐 다른 문서 만들기 → TextBuilder·HTMLBuilder를 <strong>전혀 고칠 필요가 없어요</strong>. 내용·순서는 Director, 표현 형식은 ConcreteBuilder가 맡기 때문이에요.</li>
<li><strong>문제 7-3</strong> 새 ConcreteBuilder 만들기 → 예: MarkdownBuilder(<code># 제목</code>, <code>## 문자열</code>, <code>- 항목</code>)와 <code>getMarkdownResult()</code>. 네 추상 메서드를 모두 구현하면 Director는 그대로 써요.</li>
<li><strong>문제 7-4</strong> sb가 String이 아니라 StringBuilder인 이유 → String은 <strong>불변</strong>이라 덧붙일 때마다 새 인스턴스를 만들고 복사해요. 조금씩 쌓아 가는 ‘구축’에는 같은 인스턴스를 고쳐 가는 StringBuilder가 효율적이에요(<code>s += "a"</code> 전후는 다른 인스턴스, <code>sb.append("a")</code> 전후는 같은 인스턴스, Java로 확인).</li>
</ul>

<h2 id="g-b6">7.6 관련 패턴과 학습 정리 <small>p.139</small></h2>
<div class="tw"><table>
<thead>
<tr><th>패턴</th><th>관계</th></tr>
</thead>
<tbody>
<tr><td>Template Method (part 3)</td><td>Builder에서는 <strong>Director 역이 Builder 역을 제어</strong>해요. Template Method에서는 <strong>상위 클래스가 하위 클래스를 제어</strong>해요</td></tr>
<tr><td>Composite (part 11)</td><td>Builder 패턴으로 만들어진 생성물은 Composite 패턴이 되는 경우가 있어요</td></tr>
<tr><td>Abstract Factory (part 8)</td><td>Builder와 Abstract Factory 모두 복잡한 인스턴스를 생성해요</td></tr>
<tr><td>Facade (part 15)</td><td>Director 역은 Builder 역의 복잡한 메서드를 조합해 인스턴스를 구축하는 간단한 API(construct)를 외부에 제공해요. Facade 역은 내부 모듈을 조합해 작업하기 위한 간단한 API를 외부에 제공해요</td></tr>
</tbody>
</table></div>

<p>💡 (교안 밖) 실무 자바에서는 <code>new Pizza.Builder("L").cheese(true).topping("bacon").build()</code>처럼 메서드를 이어 불러 값을 채우고 build()로 완성하는 방식도 ‘Builder’라고 불러요(『Effective Java』). 생성자 인수가 많을 때 읽기 쉽게 조립하는 방법으로, Director 없이 Client가 직접 조립 순서를 정한다는 점이 GoF Builder와 달라요.</p>
<blockquote><p>⭐ 정리: 구조를 가진 인스턴스를 구축해 가는 Builder 패턴을 배웠어요. 구축 과정에 관한 자세한 내용은 Director 역에 의해 감추어져요.</p></blockquote>
<hr />

<h1 id="g-ch-5">Part 8. Abstract Factory: 관련 부품을 조합하여 제품을 만든다</h1>
<h2 id="g-af1">8.1 Abstract Factory 패턴이란 ⭐</h2>
<p>abstract는 <strong>‘추상적인’</strong>, factory는 <strong>‘공장’</strong>이라는 뜻이에요. 그래서 abstract factory는 ‘추상적인 공장’이에요.</p>
<p>공장은 부품을 조합해 제품을 만드는 아주 구체적인 곳인데, ‘추상적인 공장’이라니 이상하게 들리죠. Abstract Factory 패턴에는 공장뿐 아니라 <strong>추상적인 부품</strong>과 <strong>추상적인 제품</strong>도 함께 등장해요.</p>
<blockquote><p>⭐ 한 줄 정리: <strong>추상적인 공장</strong>에서 <strong>추상적인 부품</strong>을 조합하여 <strong>추상적인 제품</strong>을 만든다. 부품의 구체적인 구현에는 주목하지 않고 인터페이스(API)에만 주목해서, 그 API만으로 부품을 조립하고 제품을 완성한다.</p></blockquote>
<p>💡 객체지향에서 ‘추상적’이란 ‘구체적으로 어떻게 구현됐는지는 생각하지 않고 <strong>인터페이스(API)에만 주목하는 상태</strong>’를 말해요. 추상 메서드가 본체 없이 이름과 시그니처만 정해진 메서드였던 것과 같아요.</p>
<p>Template Method(Part 3)나 Builder(Part 7)처럼, Abstract Factory도 <strong>하위 클래스 단계에서</strong> 구체적으로 구현해요. 하위 클래스에서는 구체적인 공장이 구체적인 부품을 조합해 구체적인 제품을 만들어요.</p>
<p>💡 비유: 가구 브랜드. ‘책상·의자·서랍장을 만든다’는 약속(추상적인 공장)은 같지만, 원목 브랜드 공장에서는 원목 세트가, 철제 브랜드 공장에서는 철제 세트가 나와요. 같은 공장에서 나온 가구끼리는 디자인이 잘 어울려요.</p>

<h2 id="g-af2">8.2 예제 프로그램: 링크 페이지 만들기</h2>
<p>계층 구조를 가진 링크 모음을 HTML 파일로 만드는 프로그램이에요. 추상적인 쪽(factory 패키지)과 구체적인 쪽(listfactory 패키지)으로 나뉘어 있어요.</p>
<div class="tw"><table>
<thead>
<tr><th>패키지</th><th>이름</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td>factory</td><td><code>Factory</code></td><td>추상적인 공장 (Link, Tray, Page를 만든다)</td></tr>
<tr><td>factory</td><td><code>Item</code></td><td>Link와 Tray를 동일시하기 위한 클래스</td></tr>
<tr><td>factory</td><td><code>Link</code></td><td>추상적인 부품: HTML 링크</td></tr>
<tr><td>factory</td><td><code>Tray</code></td><td>추상적인 부품: Link나 Tray를 모은 것</td></tr>
<tr><td>factory</td><td><code>Page</code></td><td>추상적인 제품: HTML 페이지</td></tr>
<tr><td>listfactory</td><td><code>ListFactory</code></td><td>구체적인 공장 (ListLink, ListTray, ListPage를 만든다)</td></tr>
<tr><td>listfactory</td><td><code>ListLink</code> · <code>ListTray</code> · <code>ListPage</code></td><td>구체적인 부품·제품 (&lt;ul&gt;·&lt;li&gt;로 표현)</td></tr>
<tr><td>이름 없음</td><td><code>Main</code></td><td>동작 테스트용 클래스</td></tr>
</tbody>
</table></div>
<pre><code>factory 패키지 (추상)
  Item ◁── Link            Page          Factory
   △  ◁── Tray ◇── Item                  getFactory · createLink
                                          createTray · createPage
───────────────────────────────────────────────────────────
listfactory 패키지 (구체)
  ListLink   ListTray   ListPage   ListFactory ── creates ──▶ 세 부품·제품</code></pre>
<p>⚠️ 컴파일은 <code>javac Main.java listfactory/ListFactory.java</code>로 해요. Main은 factory 패키지만 쓰고 listfactory는 직접 쓰지 않아서, Main.java만 컴파일하면 List 계열 클래스가 컴파일되지 않아요(Java로 확인했어요). 실행은 <code>java Main list.html listfactory.ListFactory</code>이고, ‘<code>list.html 파일을 작성했습니다.</code>’가 출력돼요.</p>

<h3>추상적인 부품: Item · Link · Tray (리스트 8-1 ~ 8-3)</h3>
<pre><code><span class="hl-kw">package</span> factory;

<span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">class</span> Item {
    <span class="hl-kw">protected</span> String caption;          <span class="hl-com">// 항목의 ‘표제어’</span>

    <span class="hl-kw">public</span> Item(String caption) {
        <span class="hl-kw">this</span>.caption = caption;
    }

    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> String makeHTML(); <span class="hl-com">// HTML 문자열을 돌려준다</span>
}

<span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">class</span> Link <span class="hl-kw">extends</span> Item {
    <span class="hl-kw">protected</span> String url;

    <span class="hl-kw">public</span> Link(String caption, String url) {
        <span class="hl-kw">super</span>(caption);
        <span class="hl-kw">this</span>.url = url;
    }
}

<span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">class</span> Tray <span class="hl-kw">extends</span> Item {
    <span class="hl-kw">protected</span> List&lt;Item&gt; tray = <span class="hl-kw">new</span> ArrayList&lt;&gt;();

    <span class="hl-kw">public</span> Tray(String caption) {
        <span class="hl-kw">super</span>(caption);
    }

    <span class="hl-kw">public</span> <span class="hl-kw">void</span> add(Item item) {       <span class="hl-com">// ‘Link나 Tray’를 받으려고 Item으로</span>
        tray.add(item);
    }
}</code></pre>
<ul>
<li><strong>Item</strong>(항목): Link와 Tray의 상위 클래스로, 둘을 <strong>동일시</strong>해요.</li>
<li><strong>Link</strong>: 하이퍼링크를 추상적으로 표현해요. 추상 메서드가 없어 보이지만 makeHTML을 <strong>구현하지 않았으므로</strong> 추상 클래스예요.</li>
<li><strong>Tray</strong>(쟁반): 여러 Link나 Tray를 모아 한데 묶어요. 쟁반 위에 항목을 하나하나 올려놓는다고 생각하면 돼요. 이것도 makeHTML을 구현하지 않아 추상 클래스예요.</li>
</ul>

<h3>추상적인 제품: Page (리스트 8-4)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">class</span> Page {
    <span class="hl-kw">protected</span> String title;
    <span class="hl-kw">protected</span> String author;
    <span class="hl-kw">protected</span> List&lt;Item&gt; content = <span class="hl-kw">new</span> ArrayList&lt;&gt;();

    <span class="hl-kw">public</span> Page(String title, String author) {
        <span class="hl-kw">this</span>.title = title;
        <span class="hl-kw">this</span>.author = author;
    }

    <span class="hl-kw">public</span> <span class="hl-kw">void</span> add(Item item) {
        content.add(item);
    }

    <span class="hl-kw">public</span> <span class="hl-kw">void</span> output(String filename) {
        <span class="hl-kw">try</span> {
            Files.writeString(Path.of(filename), makeHTML(),
                    StandardOpenOption.CREATE,
                    StandardOpenOption.TRUNCATE_EXISTING,
                    StandardOpenOption.WRITE);
            System.out.println(filename + <span class="hl-str">" 파일을 작성했습니다."</span>);
        } <span class="hl-kw">catch</span> (IOException e) {
            e.printStackTrace();
        }
    }

    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> String makeHTML();
}</code></pre>
<p>Link·Tray가 추상적인 ‘부품’이라면 Page는 추상적인 ‘제품’이에요. output은 makeHTML로 만든 HTML을 <code>Files.writeString</code>으로 파일에 써요. 옵션은 ‘없으면 새로 만든다(CREATE)’, ‘있으면 크기를 0으로 한다(TRUNCATE_EXISTING)’, ‘기록한다(WRITE)’예요.</p>

<h3>추상적인 공장: Factory (리스트 8-5) ⭐</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">class</span> Factory {
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> Factory getFactory(String classname) {
        Factory factory = <span class="hl-kw">null</span>;
        <span class="hl-kw">try</span> {
            factory = (Factory)Class.forName(classname).getDeclaredConstructor().newInstance();
        } <span class="hl-kw">catch</span> (ClassNotFoundException e) {
            System.out.println(classname + <span class="hl-str">" 클래스가 발견되지 않았습니다."</span>);
        } <span class="hl-kw">catch</span> (Exception e) {
            e.printStackTrace();
        }
        <span class="hl-kw">return</span> factory;
    }

    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> Link createLink(String caption, String url);
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> Tray createTray(String caption);
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> Page createPage(String title, String author);
}</code></pre>
<ul>
<li><code>getFactory</code>는 <code>"listfactory.ListFactory"</code> 같은 클래스 이름 <strong>문자열</strong>로 구체적인 공장을 만들어요. <code>Class.forName</code>으로 클래스를 가져오고, <code>getDeclaredConstructor</code>로 생성자를 얻어 <code>newInstance</code>로 인스턴스를 만들어요. 프로그램이 클래스·생성자 같은 구성 요소를 스스로 다루는 이런 처리를 <strong>리플렉션(reflection)</strong>이라고 해요.</li>
<li>⚠️ 만드는 것은 구체적인 공장이지만, <strong>반환 타입은 추상적인 공장(Factory)</strong>이에요.</li>
<li>createLink·createTray·createPage는 모두 추상 메서드예요. 실제 생성은 하위 클래스에 맡기고(subclass responsibility), 이름과 시그니처만 여기서 정해요.</li>
<li>⚠️ 없는 클래스 이름을 주면 메시지를 출력하고 null을 돌려줘요. Main이 그대로 createLink를 부르면 NullPointerException이 나요(Java로 확인).</li>
</ul>

<h3>Main 클래스 (리스트 8-6)</h3>
<pre><code><span class="hl-kw">import</span> factory.*;     <span class="hl-com">// factory 패키지만!</span>

<span class="hl-kw">public</span> <span class="hl-kw">class</span> Main {
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> main(String[] args) {
        ...
        String filename = args[<span class="hl-num">0</span>];
        String classname = args[<span class="hl-num">1</span>];

        Factory factory = Factory.getFactory(classname);

        Link blog1 = factory.createLink(<span class="hl-str">"Blog 1"</span>, <span class="hl-str">"https://example.com/blog1"</span>);
        ...
        Tray blogTray = factory.createTray(<span class="hl-str">"Blog Site"</span>);
        blogTray.add(blog1);
        ...
        Tray news3 = factory.createTray(<span class="hl-str">"News 3"</span>);
        news3.add(factory.createLink(<span class="hl-str">"News 3 (US)"</span>, <span class="hl-str">"https://example.com/news3us"</span>));
        news3.add(factory.createLink(<span class="hl-str">"News 3 (Korea)"</span>, <span class="hl-str">"https://example.com/news3kr"</span>));
        ...
        Page page = factory.createPage(<span class="hl-str">"Blog and News"</span>, <span class="hl-str">"Youngjin.com"</span>);
        page.add(blogTray);
        page.add(newsTray);

        page.output(filename);
    }
}</code></pre>
<p>⭐ Main은 추상적인 공장으로 추상적인 부품을 만들고 추상적인 제품을 조립해요. <strong>구체적인 부품·제품·공장은 전혀 이용하지 않아요.</strong> 어느 구체적인 공장을 쓸지는 명령줄 인수(args[1])로 정해요.</p>

<h3>구체적인 공장과 부품: listfactory (리스트 8-7 ~ 8-10)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> ListFactory <span class="hl-kw">extends</span> Factory {
    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> Link createLink(String caption, String url) {
        <span class="hl-kw">return</span> <span class="hl-kw">new</span> ListLink(caption, url);
    }
    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> Tray createTray(String caption) {
        <span class="hl-kw">return</span> <span class="hl-kw">new</span> ListTray(caption);
    }
    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> Page createPage(String title, String author) {
        <span class="hl-kw">return</span> <span class="hl-kw">new</span> ListPage(title, author);
    }
}

<span class="hl-kw">public</span> <span class="hl-kw">class</span> ListLink <span class="hl-kw">extends</span> Link {
    <span class="hl-kw">public</span> ListLink(String caption, String url) {
        <span class="hl-kw">super</span>(caption, url);
    }
    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> String makeHTML() {
        <span class="hl-kw">return</span> <span class="hl-str">"  &lt;li&gt;&lt;a href=\""</span> + url + <span class="hl-str">"\"&gt;"</span> + caption + <span class="hl-str">"&lt;/a&gt;&lt;/li&gt;\n"</span>;
    }
}

<span class="hl-kw">public</span> <span class="hl-kw">class</span> ListTray <span class="hl-kw">extends</span> Tray {
    ...
    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> String makeHTML() {
        StringBuilder sb = <span class="hl-kw">new</span> StringBuilder();
        sb.append(<span class="hl-str">"&lt;li&gt;\n"</span>);
        sb.append(caption);
        sb.append(<span class="hl-str">"\n&lt;ul&gt;\n"</span>);
        <span class="hl-kw">for</span> (Item item: tray) {
            sb.append(item.makeHTML());   <span class="hl-com">// 종류를 따지지 않고 그냥 부른다</span>
        }
        sb.append(<span class="hl-str">"&lt;/ul&gt;\n"</span>);
        sb.append(<span class="hl-str">"&lt;/li&gt;\n"</span>);
        <span class="hl-kw">return</span> sb.toString();
    }
}</code></pre>
<blockquote><p>⚠️ ListTray에서 item이 실제로 무엇인지 조사해서 <strong>switch문이나 if문을 쓰면 안 돼요.</strong> 매우 비객체지향적인 프로그램이 돼요. item은 Item형이고 Item에는 makeHTML이 선언되어 있으니 안심하고 부르면 돼요. 어떻게 처리할지는 item이라는 인스턴스가 알고 있어요. 이것이 객체지향의 장점이에요.</p></blockquote>
<p>ListPage는 title과 author로 페이지를 구성하고, 저자는 <code>&lt;address&gt;</code>로 표현해요. for 문을 <code>&lt;ul&gt;…&lt;/ul&gt;</code> 사이에 둔 이유는 item.makeHTML()의 결과가 &lt;ul&gt; 안에 들어가는 것을 전제로 하기 때문이에요. ListLink·ListTray의 makeHTML은 반드시 &lt;li&gt;가 바깥쪽에 와요. 💡 교안은 이것을 한 쌍의 <strong>볼트와 너트</strong>에 비유해요. 같은 공장의 부품끼리 잘 맞물려요.</p>
<pre><code>실행 결과 list.html (Java로 확인)
&lt;!DOCTYPE html&gt;
&lt;html&gt;&lt;head&gt;&lt;title&gt;Blog and News&lt;/title&gt;&lt;/head&gt;
&lt;body&gt;
&lt;h1&gt;Blog and News&lt;/h1&gt;
&lt;ul&gt;
&lt;li&gt;
Blog Site
&lt;ul&gt;
  &lt;li&gt;&lt;a href="https://example.com/blog1"&gt;Blog 1&lt;/a&gt;&lt;/li&gt;
  &lt;li&gt;&lt;a href="https://example.com/blog2"&gt;Blog 2&lt;/a&gt;&lt;/li&gt;
  &lt;li&gt;&lt;a href="https://example.com/blog3"&gt;Blog 3&lt;/a&gt;&lt;/li&gt;
&lt;/ul&gt;
&lt;/li&gt;
&lt;li&gt;
News Site
&lt;ul&gt;
  &lt;li&gt;&lt;a href="https://example.com/news1"&gt;News 1&lt;/a&gt;&lt;/li&gt;
  &lt;li&gt;&lt;a href="https://example.com/news2"&gt;News 2&lt;/a&gt;&lt;/li&gt;
&lt;li&gt;
News 3
&lt;ul&gt;
  &lt;li&gt;&lt;a href="https://example.com/news3us"&gt;News 3 (US)&lt;/a&gt;&lt;/li&gt;
  &lt;li&gt;&lt;a href="https://example.com/news3kr"&gt;News 3 (Korea)&lt;/a&gt;&lt;/li&gt;
&lt;/ul&gt;
&lt;/li&gt;
&lt;/ul&gt;
&lt;/li&gt;
&lt;/ul&gt;
&lt;hr&gt;&lt;address&gt;Youngjin.com&lt;/address&gt;
&lt;/body&gt;&lt;/html&gt;</code></pre>

<h2 id="g-af3">8.3 다른 구체적인 공장 추가하기: divfactory</h2>
<p>단순히 링크 페이지를 만드는 것이 목적이라면 너무 거창하고, 구체적인 공장이 하나뿐이면 추상·구체로 나눌 필요도 없어요. 그래서 &lt;div&gt;와 CSS로 디자인한 <strong>divfactory</strong> 패키지를 추가해요.</p>
<div class="tw"><table>
<thead>
<tr><th>패키지</th><th>이름</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td>divfactory</td><td><code>DivFactory</code></td><td>구체적인 공장 (DivLink, DivTray, DivPage를 만든다)</td></tr>
<tr><td>divfactory</td><td><code>DivLink</code></td><td>구체적인 부품: <code>&lt;div class="LINK"&gt;</code>로 링크</td></tr>
<tr><td>divfactory</td><td><code>DivTray</code></td><td>구체적인 부품: <code>&lt;p&gt;&lt;b&gt;표제&lt;/b&gt;&lt;/p&gt;</code> + <code>&lt;div class="TRAY"&gt;</code></td></tr>
<tr><td>divfactory</td><td><code>DivPage</code></td><td>구체적인 제품: &lt;style&gt;로 CSS를 넣은 HTML 페이지</td></tr>
</tbody>
</table></div>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> DivTray <span class="hl-kw">extends</span> Tray {
    ...
    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> String makeHTML() {
        StringBuilder sb = <span class="hl-kw">new</span> StringBuilder();
        sb.append(<span class="hl-str">"&lt;p&gt;&lt;b&gt;"</span>);
        sb.append(caption);
        sb.append(<span class="hl-str">"&lt;/b&gt;&lt;/p&gt;\n"</span>);
        sb.append(<span class="hl-str">"&lt;div class=\"TRAY\"&gt;"</span>);
        <span class="hl-kw">for</span> (Item item: tray) {
            sb.append(item.makeHTML());
        }
        sb.append(<span class="hl-str">"&lt;/div&gt;\n"</span>);
        <span class="hl-kw">return</span> sb.toString();
    }
}</code></pre><pre><code>javac Main.java divfactory/DivFactory.java
java Main div.html divfactory.DivFactory
div.html 파일을 작성했습니다.

div.html (앞부분, Java로 확인)
&lt;h1&gt;Blog and News&lt;/h1&gt;
&lt;p&gt;&lt;b&gt;Blog Site&lt;/b&gt;&lt;/p&gt;
&lt;div class="TRAY"&gt;&lt;div class="LINK"&gt;&lt;a href="https://example.com/blog1"&gt;Blog 1&lt;/a&gt;&lt;/div&gt;
&lt;div class="LINK"&gt;&lt;a href="https://example.com/blog2"&gt;Blog 2&lt;/a&gt;&lt;/div&gt;
...</code></pre>
<p>⭐ Main은 한 줄도 고치지 않았어요. 명령줄에서 공장 이름만 바꾸면 전혀 다른 모양의 페이지가 나와요.</p>

<h2 id="g-af4">8.4 Abstract Factory 패턴의 등장인물</h2>
<div class="tw"><table>
<thead>
<tr><th>역할</th><th>하는 일</th><th>예제</th></tr>
</thead>
<tbody>
<tr><td>AbstractProduct(추상적인 제품)</td><td>AbstractFactory가 만드는 추상적인 부품·제품의 API를 정함</td><td><code>Link</code>, <code>Tray</code>, <code>Page</code></td></tr>
<tr><td>AbstractFactory(추상적인 공장)</td><td>AbstractProduct의 인스턴스를 만들기 위한 API를 정함</td><td><code>Factory</code></td></tr>
<tr><td>Client(의뢰자)</td><td>AbstractFactory와 AbstractProduct의 API만 써서 작업. 구체적인 것은 모름 (그림 8-9에서는 생략)</td><td><code>Main</code></td></tr>
<tr><td>ConcreteProduct(구체적인 제품)</td><td>AbstractProduct의 API를 구현</td><td><code>ListLink</code>·<code>ListTray</code>·<code>ListPage</code> / <code>DivLink</code>·<code>DivTray</code>·<code>DivPage</code></td></tr>
<tr><td>ConcreteFactory(구체적인 공장)</td><td>AbstractFactory의 API를 구현</td><td><code>ListFactory</code> / <code>DivFactory</code></td></tr>
</tbody>
</table></div>

<h2 id="g-af5">8.5 사고 넓히기 ⭐</h2>
<h3>구체적인 공장을 새로 추가하는 것은 간단하다</h3>
<p>‘간단하다’는 건 <strong>어떤 클래스를 만들고 어떤 메서드를 구현해야 하는지가 분명하다</strong>는 뜻이에요. Factory·Link·Tray·Page의 하위 클래스를 만들고 각 추상 메서드를 구현하면 돼요. 아무리 구체적인 공장을 추가하거나 그 버그를 고쳐도 <strong>추상적인 공장이나 Main은 수정할 필요가 전혀 없어요.</strong></p>
<h3>부품을 새로 추가하는 것은 어렵다</h3>
<p>factory 패키지에 이미지를 나타내는 부품 Picture를 추가하면, 이미 있는 구체적인 공장 <strong>전부</strong>를 Picture에 대응하도록 고쳐야 해요. listfactory라면 ListFactory에 createPicture를 추가하고 ListPicture를 새로 만들어야 해요. 이미 만든 구체적인 공장이 많을수록 힘든 작업이 돼요.</p>
<div class="tw"><table>
<thead>
<tr><th>추가하는 것</th><th>난이도</th><th>고칠 곳</th></tr>
</thead>
<tbody>
<tr><td>새 구체적인 공장 (예: TableFactory)</td><td>쉬움</td><td>새 패키지에 하위 클래스 4개만 추가. 기존 코드는 그대로</td></tr>
<tr><td>새 부품 (예: Picture)</td><td>어려움</td><td>Factory에 createPicture 추가 + <strong>모든</strong> 구체적인 공장과 부품 추가</td></tr>
</tbody>
</table></div>


<h2 id="g-af6">8.6 관련 패턴 · 보강 · 연습 문제</h2>
<div class="tw"><table>
<thead>
<tr><th>패턴</th><th>관계</th></tr>
</thead>
<tbody>
<tr><td>Builder (Part 7)</td><td>Abstract Factory는 API가 정해진 추상 부품을 조합해 복잡한 인스턴스를 만들고, Builder는 <strong>단계적으로</strong> 큰 인스턴스를 만든다</td></tr>
<tr><td>Factory Method (Part 4)</td><td>제품이나 부품을 만드는 부분이 Factory Method가 되는 경우가 있다</td></tr>
<tr><td>Composite (Part 11)</td><td>Abstract Factory로 만들어지는 제품이 Composite가 되는 경우가 있다 (예제의 Item·Link·Tray가 바로 그 모양)</td></tr>
<tr><td>Singleton (Part 5)</td><td>구체적인 공장은 Singleton이 되는 경우가 있다</td></tr>
</tbody>
</table></div>

<h3>보강: 인스턴스를 만드는 다양한 방법</h3>
<div class="tw"><table>
<thead>
<tr><th>방법</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code>new</code></td><td><code>Something obj = new Something();</code> 클래스 이름(Something)을 소스 안에 적어야 함</td></tr>
<tr><td><code>clone</code></td><td>Prototype(Part 6)처럼 이미 있는 인스턴스(this)를 바탕으로 새 인스턴스를 만듦. 생성자는 호출되지 않음</td></tr>
<tr><td><code>newInstance</code></td><td>Class의 인스턴스를 바탕으로 그 클래스의 인스턴스를 만듦 (리스트 8-5의 getFactory)</td></tr>
</tbody>
</table></div>

<p>💡 지은이는 디자인 패턴을 처음 배울 때 Abstract Factory가 가장 어려웠다고 해요. 클래스가 단 하나뿐인 Singleton이 ‘일인극’이라면, Abstract Factory는 ‘군무’ 같은 느낌이래요.</p>
<ul>
<li><strong>문제 8-1</strong>: Tray의 tray 필드를 private으로 바꾸면? 장점은 하위 클래스가 tray에 의존하지 않아 Tray 내부를 바꾸기 쉬워진다는 것, 단점은 항목을 꺼낼 메서드를 따로 만들어야 한다는 것이에요. 그대로 바꾸면 ListTray에서 ‘<code>tray has private access in Tray</code>’ 컴파일 에러가 나요(Java로 확인).</li>
<li><strong>문제 8-2</strong>: Factory에 구상 메서드 <code>createNaverPage()</code>를 추가해요. 안에서 추상 메서드 createLink·createPage만 쓰므로 <strong>구체적인 공장이나 부품은 고칠 필요가 없어요</strong>(DivFactory로 실행해 확인).</li>
<li><strong>문제 8-3</strong>: ListLink의 생성자가 super만 부르는데도 필요한 이유 → Java에서 <strong>생성자는 상속되지 않고</strong>, Link에는 인수 없는 생성자가 없기 때문이에요. 지우면 컴파일 에러가 나요(Java로 확인).</li>
<li><strong>문제 8-4</strong>: Page를 Tray의 하위 클래스로 하지 않은 이유 → Page는 부품이 아니라 <strong>제품</strong>이기 때문이에요. Tray의 하위 클래스면 Item이 되어 Tray 안에 Page를 넣을 수 있게 돼요.</li>
</ul>
<pre><code><span class="hl-com">// 문제 8-2: Factory에 추가하는 구상 메서드</span>
<span class="hl-kw">public</span> Page createNaverPage() {
    Link link = createLink(<span class="hl-str">"Naver"</span>, <span class="hl-str">"https://www.naver.com/"</span>);
    Page page = createPage(<span class="hl-str">"Naver"</span>, <span class="hl-str">"Naver"</span>);
    page.add(link);
    <span class="hl-kw">return</span> page;
}</code></pre>
<blockquote><p>⭐ 정리: 추상적인 부품을 조합하여 추상적인 제품을 만드는 <strong>추상적인 공장</strong>, Abstract Factory 패턴을 배웠어요. 공장을 바꾸면 부품 세트 전체가 함께 바뀌어요.</p></blockquote>
<hr />

<h1 id="g-ch-6">Part 9. Bridge: 기능 계층과 구현 계층을 나눈다</h1>
<h2 id="g-br1">9.1 Bridge 패턴이란 ⭐ <small>p.172</small></h2>
<p>bridge는 <strong>‘다리’</strong>라는 뜻이에요. 현실의 다리가 강 양쪽을 연결하듯, Bridge 패턴도 두 장소를 연결해요. 그 두 장소는 <strong>‘기능의 클래스 계층’</strong>과 <strong>‘구현의 클래스 계층’</strong>이에요. 강 양쪽 땅을 이해하지 않으면 다리의 의의도 이해할 수 없으니, 두 계층부터 볼게요.</p>

<h3>새로운 ‘기능’을 추가하고 싶을 때 → 기능의 클래스 계층</h3>
<pre><code>Something
 └ SomethingGood
    └ SomethingBetter</code></pre>
<p>어떤 클래스 Something에 새 기능(메서드)을 추가하고 싶으면 하위 클래스 SomethingGood을 만들어요. SomethingGood에 기능을 더 추가하고 싶으면 SomethingBetter를 만들어 계층이 한층 더 깊어져요.</p>
<ul>
<li>상위 클래스는 <strong>기본적인 기능</strong>을 가지고 있다.</li>
<li>하위 클래스에서 <strong>새로운 기능을 추가</strong>한다.</li>
</ul>
<p>⚠️ 일반적으로 클래스 계층을 너무 깊게 하지 않는 편이 좋아요.</p>

<h3>새로운 ‘구현’을 추가하고 싶을 때 → 구현의 클래스 계층</h3>
<pre><code>AbstractClass
 ├ ConcreteClass
 └ AnotherConcreteClass</code></pre>
<p>Template Method 패턴(Part 3)에서 배운 역할 분담이에요. 상위 클래스는 일련의 메서드를 추상 메서드로 선언해 인터페이스(API)를 규정하고, 하위 클래스는 그 추상 메서드를 실제로 구현해요. 이런 역할 분담 덕분에 <strong>부품으로서의 가치(교체 가능성)</strong>가 높은 클래스를 만들 수 있어요. 여기서 계층은 기능을 추가하려는 게 아니에요.</p>
<ul>
<li>상위 클래스는 추상 메서드로 인터페이스(API)를 <strong>규정</strong>한다.</li>
<li>하위 클래스는 구상 메서드로 그 인터페이스(API)를 <strong>구현</strong>한다.</li>
</ul>

<h3>클래스 계층의 혼재와 분리 ⭐</h3>
<p>하위 클래스를 만들 때는 자신의 의도를 확인해야 해요. <strong>‘나는 기능을 추가하려고 하는가? 아니면 구현하려고 하는가?’</strong> 📝 필기: ‘어떻게 구분하나? 기능 vs 구현’</p>
<p>클래스 계층이 하나라면 기능 계층과 구현 계층이 하나의 계층 구조 안에 혼재하게 되고, 하위 클래스를 어디에 만들면 좋을지 망설여져요. 그래서 두 계층을 <strong>두 개의 독립된 클래스 계층으로 나눠요</strong>. 단순히 나누기만 하면 흩어지므로, 그 사이에 <strong>다리</strong>를 놓아요. 이 다리를 놓아 주는 패턴이 Bridge예요.</p>

<h2 id="g-br2">9.2 예제 프로그램: ‘무언가를 표시하기’ <small>p.174~179</small></h2>
<div class="tw"><table>
<thead>
<tr><th>다리의 어느 쪽?</th><th>이름</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td>기능의 클래스 계층</td><td><code>Display</code></td><td>‘표시한다’ 클래스</td></tr>
<tr><td>기능의 클래스 계층</td><td><code>CountDisplay</code></td><td>‘지정 횟수만큼 표시한다’ 기능을 추가한 클래스</td></tr>
<tr><td>구현의 클래스 계층</td><td><code>DisplayImpl</code></td><td>‘표시한다’ 클래스</td></tr>
<tr><td>구현의 클래스 계층</td><td><code>StringDisplayImpl</code></td><td>‘문자열을 사용해서 표시한다’ 클래스</td></tr>
<tr><td></td><td><code>Main</code></td><td>동작 테스트용 클래스</td></tr>
</tbody>
</table></div>
<pre><code>┌───────────┐  ◇────▶  ┌─────────────┐
│  Display  │          │ DisplayImpl │ (추상)
│ impl      │          │ rawOpen     │
│ open      │          │ rawPrint    │
│ print     │          │ rawClose    │
│ close     │          └──────△──────┘
│ display   │                 │
└─────△─────┘                 │
      │                ┌──────┴────────────┐
┌─────┴────────┐       │ StringDisplayImpl │
│ CountDisplay │       │ rawOpen rawPrint  │
│ multiDisplay │       │ rawClose          │
└──────────────┘       └───────────────────┘
  기능의 클래스 계층         구현의 클래스 계층</code></pre>
<h3>기능의 클래스 계층: Display 클래스 (리스트 9-1)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> Display {
    <span class="hl-kw">private</span> DisplayImpl impl;

    <span class="hl-kw">public</span> Display(DisplayImpl impl) {
        <span class="hl-kw">this</span>.impl = impl;
    }

    <span class="hl-kw">public</span> <span class="hl-kw">void</span> open() {
        impl.rawOpen();
    }

    <span class="hl-kw">public</span> <span class="hl-kw">void</span> print() {
        impl.rawPrint();
    }

    <span class="hl-kw">public</span> <span class="hl-kw">void</span> close() {
        impl.rawClose();
    }

    <span class="hl-kw">public</span> <span class="hl-kw">final</span> <span class="hl-kw">void</span> display() {
        open();
        print();
        close();
    }
}</code></pre>
<ul>
<li>Display는 추상적인 <strong>‘무엇인가를 표시하는 것’</strong>이에요. 기능의 클래스 계층 최상위 클래스예요.</li>
<li>⭐ <code>impl</code> 필드는 Display의 <strong>‘구현’</strong>을 나타내는 인스턴스예요(impl = implementation의 줄임말). 생성자에서 구현 클래스의 인스턴스를 전달받아 impl 필드에 저장하고 이후 처리에 써요. <strong>이 필드가 두 클래스 계층의 ‘다리’</strong>가 돼요. 📝</li>
<li><code>open</code>, <code>print</code>, <code>close</code>는 Display가 제공하는 인터페이스(API)로, 표시를 실행하는 절차예요. open은 <strong>표시의 전처리</strong>, print는 <strong>표시 그 자체</strong>, close는 <strong>표시의 후처리</strong>예요.</li>
<li>이 메서드를 실현하려고 impl 필드의 구현 메서드를 이용해요. 여기서 Display의 API가 DisplayImpl의 API로 <strong>변환</strong>돼요.</li>
<li><code>display</code>는 open, print, close라는 Display의 API를 이용해 ‘표시한다’는 처리를 실현해요. final이라 하위 클래스에서 오버라이드할 수 없어요(Java로 확인).</li>
</ul>

<h3>기능의 클래스 계층: CountDisplay 클래스 (리스트 9-2)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> CountDisplay <span class="hl-kw">extends</span> Display {
    <span class="hl-kw">public</span> CountDisplay(DisplayImpl impl) {
        <span class="hl-kw">super</span>(impl);
    }

    <span class="hl-kw">public</span> <span class="hl-kw">void</span> multiDisplay(<span class="hl-kw">int</span> times) {
        open();
        <span class="hl-kw">for</span> (<span class="hl-kw">int</span> i = <span class="hl-num">0</span>; i &lt; times; i++) {
            print();
        }
        close();
    }
}</code></pre>
<p>Display에 기능을 추가한 것이 CountDisplay예요. Display에는 ‘표시하는’ 기능밖에 없었는데 CountDisplay에서는 <strong>‘지정 횟수만큼 표시하는’</strong> 기능(<code>multiDisplay</code>)을 추가했어요. 상속받은 open, print, close만 써서 만들었어요. 여기까지가 ‘기능의 클래스 계층’이에요.</p>

<h3>구현의 클래스 계층: DisplayImpl 클래스 (리스트 9-3)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">class</span> DisplayImpl {
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> rawOpen();
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> rawPrint();
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> rawClose();
}</code></pre>
<p>구현의 클래스 계층 최상위에 있는 추상 클래스예요. rawOpen, rawPrint, rawClose는 Display의 open, print, close에 <strong>각각 대응</strong>하며 전처리, 표시, 후처리를 실행해요.</p>

<h3>구현의 클래스 계층: StringDisplayImpl 클래스 (리스트 9-4)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> StringDisplayImpl <span class="hl-kw">extends</span> DisplayImpl {
    <span class="hl-kw">private</span> String string;
    <span class="hl-kw">private</span> <span class="hl-kw">int</span> width;

    <span class="hl-kw">public</span> StringDisplayImpl(String string) {
        <span class="hl-kw">this</span>.string = string;
        <span class="hl-kw">this</span>.width = string.length();
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> rawOpen() {
        printLine();
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> rawPrint() {
        System.out.println(<span class="hl-str">"|"</span> + string + <span class="hl-str">"|"</span>);
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> rawClose() {
        printLine();
    }

    <span class="hl-kw">private</span> <span class="hl-kw">void</span> printLine() {
        System.out.print(<span class="hl-str">"+"</span>);
        <span class="hl-kw">for</span> (<span class="hl-kw">int</span> i = <span class="hl-num">0</span>; i &lt; width; i++) {
            System.out.print(<span class="hl-str">"-"</span>);
        }
        System.out.println(<span class="hl-str">"+"</span>);
    }
}</code></pre>
<p>드디어 진정한 ‘구현’이에요. 문자열을 표시하는 클래스인데, 그냥 표시하는 게 아니라 DisplayImpl의 하위 클래스로서 rawOpen, rawPrint, rawClose를 사용해 표시해요. 테두리 폭은 문자열 길이(width)에 맞춰요(교안 각주: 한 문자가 화면에서 한 열을 차지한다고 가정).</p>

<h3>Main 클래스 (리스트 9-5)와 실행 결과</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> Main {
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> main(String[] args) {
        Display d1 = <span class="hl-kw">new</span> Display(<span class="hl-kw">new</span> StringDisplayImpl(<span class="hl-str">"Hello, Korea."</span>));
        Display d2 = <span class="hl-kw">new</span> CountDisplay(<span class="hl-kw">new</span> StringDisplayImpl(<span class="hl-str">"Hello, World."</span>));
        CountDisplay d3 = <span class="hl-kw">new</span> CountDisplay(<span class="hl-kw">new</span> StringDisplayImpl(<span class="hl-str">"Hello, Universe."</span>));
        d1.display();
        d2.display();
        d3.display();
        d3.multiDisplay(<span class="hl-num">5</span>);
    }
}</code></pre><pre><code>+-------------+          ← d1.display()가 표시
|Hello, Korea.|
+-------------+
+-------------+          ← d2.display()가 표시
|Hello, World.|
+-------------+
+----------------+       ← d3.display()가 표시
|Hello, Universe.|
+----------------+
+----------------+       ← d3.multiDisplay(5)가 표시
|Hello, Universe.|
|Hello, Universe.|
|Hello, Universe.|
|Hello, Universe.|
|Hello, Universe.|
+----------------+</code></pre>
<p>d1에는 Display, d2와 d3에는 CountDisplay 인스턴스를 넣었고, 모두 StringDisplayImpl 인스턴스가 구현을 맡았어요. d1, d2, d3 모두 Display의 인스턴스이므로 display를 호출할 수 있어요. d3은 CountDisplay형 변수라 multiDisplay도 호출할 수 있어요. 💡 d2도 실제로는 CountDisplay지만 변수 타입이 Display라 multiDisplay는 부를 수 없어요. (Java로 실행해 그림 9-2와 같은 결과를 확인했어요.)</p>

<h2 id="g-br3">9.3 Bridge 패턴의 등장인물 ⭐ <small>p.180</small></h2>
<div class="tw"><table>
<thead>
<tr><th>역할</th><th>하는 일</th><th>교안 예제</th></tr>
</thead>
<tbody>
<tr><td><strong>Abstraction</strong>(추상화)</td><td>‘기능의 클래스 계층’의 최상위 클래스. Implementor의 메서드를 사용해 <strong>기본 기능만</strong> 기술. 이 인스턴스는 Implementor 역을 가짐</td><td><code>Display</code></td></tr>
<tr><td><strong>RefinedAbstraction</strong>(개선된 추상화)</td><td>Abstraction에 기능을 추가</td><td><code>CountDisplay</code></td></tr>
<tr><td><strong>Implementor</strong>(구현자)</td><td>‘구현의 클래스 계층’의 최상위 클래스. Abstraction의 API를 구현하기 위한 메서드를 규정</td><td><code>DisplayImpl</code></td></tr>
<tr><td><strong>ConcreteImplementor</strong>(구체적인 구현자)</td><td>구체적으로 Implementor의 API를 구현</td><td><code>StringDisplayImpl</code></td></tr>
</tbody>
</table></div>
<pre><code>┌────────────────┐ ◇────▶ ┌──────────────────┐
│  Abstraction   │        │   Implementor    │
│ impl           │        │ implMethodX      │
│ method1~3      │        │ implMethodY      │
└───────△────────┘        └────────△─────────┘
        │                          │
┌───────┴────────────┐   ┌─────────┴──────────┐
│ RefinedAbstraction │   │ ConcreteImplementor│
│ refinedMethodA·B   │   │ implMethodX·Y      │
└────────────────────┘   └────────────────────┘
 기능의 클래스 계층           구현의 클래스 계층
         (두 계층을 impl 필드가 중개)</code></pre>

<h2 id="g-br4">9.4 독자의 사고를 넓혀 주는 힌트 <small>p.181~182</small></h2>
<h3>분리해 두면 확장이 편해진다 ⭐</h3>
<p>Bridge 패턴의 특징은 ‘기능의 클래스 계층’과 ‘구현의 클래스 계층’을 <strong>분리</strong>하는 거예요. 두 계층을 분리해 두면 <strong>각각을 독립적으로 확장</strong>할 수 있어요.</p>
<p>기능을 추가하고 싶으면 기능의 클래스 계층에 클래스를 추가해요. 이때 구현의 클래스 계층은 전혀 수정할 필요가 없어요. 게다가 <strong>새로 추가한 기능은 ‘모든 구현’에서 이용할 수 있어요</strong>. ★</p>
<p>예를 들어 실행 환경(OS 등)에 의존하는 부분이 있어 A·B·C 버전으로 나뉜다면, 실행 환경에 공통된 API를 Implementor로 정하고 A·B·C 버전 세 개의 ConcreteImplementor를 만들어요. 그러면 기능의 클래스 계층 쪽에서 아무리 기능을 추가해도 세 가지 실행 환경에 동시에 대응할 수 있어요.</p>
<p>💡 조합으로 생각해 보세요. 기능 m개 × 구현 n개를 상속만으로 만들면 m × n개의 클래스가 필요하지만, Bridge로 나누면 m + n개면 돼요.</p>

<h3>상속은 강한 결합이고 위임은 약한 결합이다 ⭐</h3>
<p>‘상속’은 클래스를 확장하는 편리한 방법이지만, 클래스 간의 연결을 강하게 고정해요.</p>
<pre><code><span class="hl-kw">class</span> SomethingGood <span class="hl-kw">extends</span> Something {
    ...
}</code></pre>
<p>이 관계는 <strong>소스 코드를 다시 쓰지 않는 한 바꿀 수 없어요</strong>. 매우 강하게 결합된다는 뜻이에요. 필요에 따라 클래스 간 관계를 척척 전환하고 싶을 때 상속을 쓰는 건 부적절해요. 전환할 때마다 소스를 바꿀 수는 없으니까요. 이럴 때는 상속이 아니라 <strong>‘위임’</strong>을 사용해요.</p>
<p>예제의 Display 클래스 impl 필드에는 구현의 인스턴스가 저장되어 다음과 같이 <strong>‘일을 떠넘기고’</strong> 있어요.</p>
<ul>
<li>open을 실행할 때에는 <code>impl.rawOpen()</code>을 호출한다.</li>
<li>print를 실행할 때에는 <code>impl.rawPrint()</code>를 호출한다.</li>
<li>close를 실행할 때에는 <code>impl.rawClose()</code>를 호출한다.</li>
</ul>
<p>‘일을 하라’고 했더니 ‘모두 impl에 떠넘기고’ 있어요. 이것이 <strong>위임</strong>이에요. 📝</p>
<p>상속은 견고한 연결이지만, 위임은 느슨한 연결이에요. Display의 인스턴스를 만드는 단계에서 인수로 넘어온 것과 연결되기 때문이에요. 예제에서는 Main(리스트 9-5)에서 Display 및 CountDisplay의 인스턴스를 만들고 그때 StringDisplayImpl의 인스턴스를 인수로 넘겼어요. 이는 <strong>의존성 주입</strong>(p.140)의 한 예예요.</p>
<p>StringDisplayImpl 이외의 ConcreteImplementor가 있어서 그 인스턴스를 넘겨 주면 구현이 확실하게 전환돼요. 전환할 때 수정한 것은 <strong>Main 클래스뿐</strong>이고, Display나 DisplayImpl 등의 소스 코드는 전혀 건드릴 필요가 없어요.</p>
<blockquote><p>⭐ 상속은 강한 결합이며, 위임은 약한 결합이에요. 복수의 클래스를 설계할 때는 이런 클래스 간의 결합 관계를 이해해 둘 필요가 있어요. (상속과 위임의 관계는 Adapter 패턴(p.68)에서도 등장했어요.)</p></blockquote>

<h3>📝 세미나: Bridge – 상속 &amp; 주입을 동시에</h3>
<p>세미나 슬라이드는 Bridge를 <strong>상속</strong>과 <strong>주입(포함)</strong>을 동시에 쓰는 패턴으로 정리해요.</p>
<div class="tw"><table>
<thead>
<tr><th>부분</th><th>연결 방식</th><th>필기</th></tr>
</thead>
<tbody>
<tr><td>Display ← CountDisplay</td><td><strong>상속</strong>(<code>extends Display</code>, <code>super(impl)</code>)</td><td>Display의 open·print·close·display = <strong>Template Method</strong></td></tr>
<tr><td>Display ◇→ DisplayImpl</td><td><strong>주입(포함)</strong>(생성자로 받아 <code>impl</code> 필드에)</td><td>DisplayImpl 쪽 = <strong>Strategy</strong>, ‘IV에 저장’, ‘밖에서 안으로’</td></tr>
</tbody>
</table></div>

<p>필기 ‘코드는 별로 중요치 X’처럼, 코드 한 줄 한 줄보다 <strong>무엇을 상속으로 늘리고 무엇을 주입으로 받는지</strong>라는 구조를 보는 게 핵심이에요. 즉 Bridge ≈ Template Method(기능 쪽) + Strategy(구현 쪽)예요.</p>

<h2 id="g-br5">9.5 연습 문제 정리 <small>p.184</small></h2>
<ul>
<li><strong>문제 9-1</strong> ‘랜덤 횟수만큼 표시하는 처리’ → ‘어떻게 표시하나’는 <strong>기능</strong>이라 기능 계층에 추가. CountDisplay를 확장한 <code>RandomCountDisplay</code>에 <code>randomDisplay(int times)</code>를 만들고 <code>multiDisplay(random.nextInt(times))</code>.</li>
<li><strong>문제 9-2</strong> ‘텍스트 파일 내용을 표시하는 처리’ → ‘무엇을 출력하나’는 <strong>구현</strong>이라 구현 계층에 추가. DisplayImpl을 확장한 <code>FileDisplayImpl</code>에서 rawPrint가 파일을 읽어 출력. Display·CountDisplay는 그대로 써요.</li>
<li><strong>문제 9-3</strong> 그림 9-4(<code>&lt;&gt;</code>, <code>&lt;*&gt;</code>, …)·9-5(<code>|-</code>, <code>|##-</code>, …) 모양 → ‘문자를 사용한 표시’는 구현 계층(<code>CharDisplayImpl(head, body, foot)</code>), ‘점점 늘려 가며 표시’는 기능 계층(<code>IncreaseDisplay(impl, step)</code>의 <code>increaseDisplay(level)</code>)으로 <strong>둘로 나눠</strong> 각 계층에 하나씩 넣어요. Java로 실행해 그림과 같은 모양이 나오는 것을 확인했어요.</li>
</ul>

<h2 id="g-br6">9.6 관련 패턴과 학습 정리 <small>p.182~183</small></h2>
<div class="tw"><table>
<thead>
<tr><th>패턴</th><th>관계</th></tr>
</thead>
<tbody>
<tr><td>Template Method (part 3)</td><td>Template Method 패턴에서는 <strong>구현의 클래스 계층</strong>을 이용해요. 상위 클래스에서는 추상 메서드를 사용해 프로그래밍하고 하위 클래스에서는 그 추상 메서드를 구현해요</td></tr>
<tr><td>Abstract Factory (part 8)</td><td>Bridge에 등장하는 ConcreteImplementor 역을 환경에 맞게 적절히 구축하려고 Abstract Factory를 이용하는 경우가 있어요</td></tr>
<tr><td>Adapter (part 2)</td><td>Bridge는 기능 계층과 구현 계층을 확실히 <strong>분리한 다음 결합</strong>하는 패턴이에요. Adapter는 기능은 비슷하지만 <strong>인터페이스(API)가 다른</strong> 클래스끼리 결합하는 패턴이에요</td></tr>
</tbody>
</table></div>

<blockquote><p>⭐ 정리: 두 종류의 클래스 계층에 다리를 놓는 Bridge 패턴을 배웠어요. 두 종류의 클래스 계층을 분리함으로써 클래스의 확장을 쉽게 예측할 수 있어요. 또한 클래스를 느슨하게 연결하는 위임에 대해서도 배웠어요.</p></blockquote>
<hr />

<h1 id="g-ch-7">Part 10. Strategy: 알고리즘을 모두 바꾼다</h1>
<h2 id="g-st1">10.1 Strategy 패턴이란 ⭐ <small>p.186</small></h2>
<p>strategy란 <strong>‘전략’</strong>이라는 뜻이에요. 적을 해치우는 작전, 군대를 움직이는 방안, 문제를 풀어나가는 방법 등의 의미가 있어요. 프로그래밍에서는 <strong>‘알고리즘’</strong>이라고 생각해도 좋아요.</p>
<p>모든 프로그램은 문제를 해결하고자 만들어지며, 문제를 풀기 위한 특정 알고리즘으로 구현돼요. Strategy 패턴에서는 <strong>구현한 알고리즘을 보조리 교환</strong>할 수 있어요. 스위치를 전환하듯 알고리즘(전략, 작전, 방안)을 바꿔서, 같은 문제를 다른 방법으로 해결하기 쉽게 만들어 주는 패턴이에요.</p>
<p>💡 표지 그림처럼, 머리(Context)에 꽂는 <strong>플러그(전략)</strong>를 갈아 끼우면 같은 머리로 다른 방식으로 생각할 수 있어요.</p>

<h3>📝 세미나: 변하는 것의 분리 #2 – Strategy</h3>
<p>세미나 슬라이드는 Strategy를 이렇게 그려요. 하나의 클래스 안에 <strong>가변</strong>(바뀌는 부분)과 <strong>불변</strong>(바뀌지 않는 부분)이 섞여 있을 때, 가변 부분을 <strong>분리</strong>해서 밖으로 빼내요. 그리고 필요할 때 <strong>주입</strong>으로 다시 합쳐요. 📝 필기: ‘가변을 빼내고 필요할 때 주입으로 합침’, 주입 = <strong>‘포함’ 관계</strong>.</p>
<pre><code>┌──────────┐            ┌──────┐   주입   ┌──────────┐
│ ┌──────┐ │   분리 ──▶  │ 가변 │ ───────▶ │ ┌──────┐ │
│ │ 가변 │ │            └──────┘          │ │ (빈칸)│ │
│ └──────┘ │                              │ └──────┘ │
│   불변   │                              │   불변   │
└──────────┘                              └──────────┘</code></pre>

<h2 id="g-st2">10.2 예제 프로그램: 컴퓨터 가위바위보 <small>p.186~196</small></h2>
<p>가위바위보 ‘전략’으로 두 가지를 생각했어요. 하나는 이기면 다음에도 같은 손을 내는 다소 어리석은 방법(<code>WinningStrategy</code>), 다른 하나는 직전 손에서 다음 손을 확률적으로 계산하는 방법(<code>ProbStrategy</code>)이에요.</p>
<div class="tw"><table>
<thead>
<tr><th>이름</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code>Hand</code></td><td>가위바위보의 ‘손’을 나타내는 클래스</td></tr>
<tr><td><code>Strategy</code></td><td>가위바위보의 ‘전략’을 나타내는 인터페이스</td></tr>
<tr><td><code>WinningStrategy</code></td><td>이기면 다음에도 같은 손을 내는 전략을 나타내는 클래스</td></tr>
<tr><td><code>ProbStrategy</code></td><td>직전 손에서 다음 손을 확률적으로 계산하는 전략을 나타내는 클래스</td></tr>
<tr><td><code>Player</code></td><td>가위바위보를 하는 플레이어를 나타내는 클래스</td></tr>
<tr><td><code>Main</code></td><td>동작 테스트용 클래스</td></tr>
</tbody>
</table></div>
<pre><code>┌──────────┐ ◇────▶ ┌───────────────┐
│  Player  │        │ &lt;&lt;interface&gt;&gt; │
│ strategy │        │   Strategy    │
│ nextHand │        │ nextHand      │
│ win      │        │ study         │
│ lose     │        └───────△───────┘
│ even     │                ┆ (구현)
└──────────┘     ┌──────────┴──────────┐
         ┌───────┴─────────┐  ┌────────┴──────┐
         │ WinningStrategy │  │ ProbStrategy  │
         │ nextHand study  │  │ nextHand study│
         └─────────────────┘  └───────────────┘</code></pre>
<h3>Hand형 (리스트 10-1)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">enum</span> Hand {
    <span class="hl-com">// 가위 바위 보를 나타내는 세 개의 enum 상수</span>
    ROCK(<span class="hl-str">"바위"</span>, <span class="hl-num">0</span>),
    SCISSORS(<span class="hl-str">"가위"</span>, <span class="hl-num">1</span>),
    PAPER(<span class="hl-str">"보"</span>, <span class="hl-num">2</span>);

    <span class="hl-com">// enum이 가진 필드</span>
    <span class="hl-kw">private</span> String name;      <span class="hl-com">// 가위 바위 보 손의 이름</span>
    <span class="hl-kw">private</span> <span class="hl-kw">int</span> handvalue;    <span class="hl-com">// 가위 바위 보 손의 값</span>

    <span class="hl-com">// 손의 값으로 상수를 얻기 위한 배열</span>
    <span class="hl-kw">private</span> <span class="hl-kw">static</span> Hand[] hands = {
        ROCK, SCISSORS, PAPER
    };

    <span class="hl-com">// 생성자</span>
    <span class="hl-kw">private</span> Hand(String name, <span class="hl-kw">int</span> handvalue) {
        <span class="hl-kw">this</span>.name = name;
        <span class="hl-kw">this</span>.handvalue = handvalue;
    }

    <span class="hl-com">// 손의 값으로 enum 상수를 가져온다</span>
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> Hand getHand(<span class="hl-kw">int</span> handvalue) {
        <span class="hl-kw">return</span> hands[handvalue];
    }

    <span class="hl-com">// this가 h보다 강할 때 true</span>
    <span class="hl-kw">public</span> <span class="hl-kw">boolean</span> isStrongerThan(Hand h) {
        <span class="hl-kw">return</span> fight(h) == <span class="hl-num">1</span>;
    }

    <span class="hl-com">// this가 h보다 약할 때 true</span>
    <span class="hl-kw">public</span> <span class="hl-kw">boolean</span> isWeakerThan(Hand h) {
        <span class="hl-kw">return</span> fight(h) == -<span class="hl-num">1</span>;
    }

    <span class="hl-com">// 무승부는 0, this가 이기면 1, h가 이기면 -1</span>
    <span class="hl-kw">private</span> <span class="hl-kw">int</span> fight(Hand h) {
        <span class="hl-kw">if</span> (<span class="hl-kw">this</span> == h) {
            <span class="hl-kw">return</span> <span class="hl-num">0</span>;
        } <span class="hl-kw">else</span> <span class="hl-kw">if</span> ((<span class="hl-kw">this</span>.handvalue + <span class="hl-num">1</span>) % <span class="hl-num">3</span> == h.handvalue) {
            <span class="hl-kw">return</span> <span class="hl-num">1</span>;
        } <span class="hl-kw">else</span> {
            <span class="hl-kw">return</span> -<span class="hl-num">1</span>;
        }
    }

    <span class="hl-com">// 가위 바위 보의 문자열 표현</span>
    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> String toString() {
        <span class="hl-kw">return</span> name;
    }
}</code></pre>
<ul>
<li>Hand는 가위바위보의 ‘손’을 나타내는 <strong>enum형</strong>이에요. 가위, 바위, 보를 각각 SCISSORS, ROCK, PAPER라는 enum 상수로 나타내요. Java의 enum형은 가위바위보의 ‘손’처럼 열거된 상수(enumerated constant)를 표현하는 구조예요.</li>
<li>Hand형을 클래스의 일종으로 보고, enum 상수 SCISSORS, ROCK, PAPER를 Hand의 인스턴스로 봐도 무방해요. 각 인스턴스에는 ‘손 이름’ <code>name</code>과 ‘손의 값’ <code>handvalue</code> 필드가 있어요(바위 0, 가위 1, 보 2).</li>
<li>Hand형 enum 상수는 3개뿐이고 그 인스턴스는 배열 <code>hands</code>에 저장돼요. <code>getHand</code>에 값(0, 1, 2)을 주면 대응하는 인스턴스가 반환돼요. ⭐ 이 구조는 <strong>Singleton 패턴(part 5)의 일종</strong>이고, getHand는 <strong>static Factory Method</strong>(p.96)라고 할 수 있어요. 📝 필기 ‘어떻게 쓰였을까? ①②’의 답이에요.</li>
<li><code>isStrongerThan</code>과 <code>isWeakerThan</code>은 손의 강약을 비교해요(<code>hand1.isStrongerThan(hand2)</code>). 실제로 판정하는 것은 <code>fight</code>이고, 손의 값을 이용해요.</li>
</ul>
<p>⭐ <code>(this.handvalue + 1) % 3 == h.handvalue</code>는 this가 h보다 강한 손일 때(this가 바위면 h는 가위, 가위면 보, 보면 바위) true가 돼요. %는 나머지 연산자예요. 손의 값이 바위 0, 가위 1, 보 2이므로 1을 더해 3으로 나눈 나머지를 구하면 0은 1, 1은 2, 2는 0이 돼요. this.handvalue와 this를 명시한 것은 h.handvalue와 대비가 뚜렷하게 보이도록 하기 위해서예요(this를 생략해도 같은 의미).</p>
<p>⚠️ Hand형은 다른 클래스(Player, WinningStrategy, ProbStrategy)에서 쓰이지만 <strong>Strategy 패턴의 등장인물에는 포함되지 않아요</strong>. 📝 필기: ‘그렇다면 일반 클래스로 해도 될 듯?’ → 일반 클래스로도 만들 수 있지만, 그러면 손이 세 개뿐이라는 보장을 직접 지켜야 해요(private 생성자, 미리 만든 배열 등). enum은 그걸 언어가 보장해 줘요.</p>

<h3>Strategy 인터페이스 (리스트 10-2)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">interface</span> Strategy {
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> Hand nextHand();
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> study(<span class="hl-kw">boolean</span> win);
}</code></pre>
<p>가위바위보 ‘전략’을 위한 추상 메서드를 모은 거예요. <code>nextHand</code>는 <strong>‘다음에 낼 손을 얻기 위한’</strong> 메서드예요. 호출하면 Strategy를 구현하는 클래스는 지혜를 짜내서 ‘다음에 낼 손’을 결정해요. <code>study</code>는 <strong>‘직전에 낸 손으로 이겼는지 졌는지’를 학습</strong>하는 메서드예요. 직전 nextHand에서 이긴 경우에는 study(true), 진 경우에는 study(false)로 호출해요. 이에 따라 구현 클래스는 자신의 내부 상태를 변화시키고 다음 nextHand의 반환값을 결정하는 재료로 써요.</p>

<h3>WinningStrategy 클래스 (리스트 10-3)</h3>
<pre><code><span class="hl-kw">import</span> java.util.Random;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> WinningStrategy <span class="hl-kw">implements</span> Strategy {
    <span class="hl-kw">private</span> Random random;
    <span class="hl-kw">private</span> <span class="hl-kw">boolean</span> won = <span class="hl-kw">false</span>;
    <span class="hl-kw">private</span> Hand prevHand;

    <span class="hl-kw">public</span> WinningStrategy(<span class="hl-kw">int</span> seed) {
        random = <span class="hl-kw">new</span> Random(seed);
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> Hand nextHand() {
        <span class="hl-kw">if</span> (!won) {
            prevHand = Hand.getHand(random.nextInt(<span class="hl-num">3</span>));
        }
        <span class="hl-kw">return</span> prevHand;
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> study(<span class="hl-kw">boolean</span> win) {
        won = win;
    }
}</code></pre>
<p>Strategy 인터페이스를 구현한다는 것은 nextHand와 study라는 두 메서드를 구현하는 거예요. 이 클래스는 이전 승부에 이겼다면 다음에도 같은 손(‘바위’라면 ‘바위’, ‘보’라면 ‘보’)을 내는 <strong>어리석은 전략</strong>을 취해요. 만약 이전 승부에 졌다면 다음 손은 난수로 결정해요.</p>
<ul>
<li><code>random</code>: 난수가 필요할 때 쓸 java.util.Random 인스턴스. 즉 WinningStrategy 인스턴스가 사용하는 난수 생성기예요.</li>
<li><code>won</code>: 이전 승부의 결과(이겼으면 true, 졌으면 false).</li>
<li><code>prevHand</code>: 이전 승부에서 낸 손.</li>
</ul>

<h3>ProbStrategy 클래스 (리스트 10-4)</h3>
<pre><code><span class="hl-kw">import</span> java.util.Random;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> ProbStrategy <span class="hl-kw">implements</span> Strategy {
    <span class="hl-kw">private</span> Random random;
    <span class="hl-kw">private</span> <span class="hl-kw">int</span> prevHandValue = <span class="hl-num">0</span>;
    <span class="hl-kw">private</span> <span class="hl-kw">int</span> currentHandValue = <span class="hl-num">0</span>;
    <span class="hl-kw">private</span> <span class="hl-kw">int</span>[][] history = {
        { <span class="hl-num">1</span>, <span class="hl-num">1</span>, <span class="hl-num">1</span>, },
        { <span class="hl-num">1</span>, <span class="hl-num">1</span>, <span class="hl-num">1</span>, },
        { <span class="hl-num">1</span>, <span class="hl-num">1</span>, <span class="hl-num">1</span>, },
    };

    <span class="hl-kw">public</span> ProbStrategy(<span class="hl-kw">int</span> seed) {
        random = <span class="hl-kw">new</span> Random(seed);
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> Hand nextHand() {
        <span class="hl-kw">int</span> bet = random.nextInt(getSum(currentHandValue));
        <span class="hl-kw">int</span> handvalue = <span class="hl-num">0</span>;
        <span class="hl-kw">if</span> (bet &lt; history[currentHandValue][<span class="hl-num">0</span>]) {
            handvalue = <span class="hl-num">0</span>;
        } <span class="hl-kw">else</span> <span class="hl-kw">if</span> (bet &lt; history[currentHandValue][<span class="hl-num">0</span>] + history[currentHandValue][<span class="hl-num">1</span>]) {
            handvalue = <span class="hl-num">1</span>;
        } <span class="hl-kw">else</span> {
            handvalue = <span class="hl-num">2</span>;
        }
        prevHandValue = currentHandValue;
        currentHandValue = handvalue;
        <span class="hl-kw">return</span> Hand.getHand(handvalue);
    }

    <span class="hl-kw">private</span> <span class="hl-kw">int</span> getSum(<span class="hl-kw">int</span> handvalue) {
        <span class="hl-kw">int</span> sum = <span class="hl-num">0</span>;
        <span class="hl-kw">for</span> (<span class="hl-kw">int</span> i = <span class="hl-num">0</span>; i &lt; <span class="hl-num">3</span>; i++) {
            sum += history[handvalue][i];
        }
        <span class="hl-kw">return</span> sum;
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> study(<span class="hl-kw">boolean</span> win) {
        <span class="hl-kw">if</span> (win) {
            history[prevHandValue][currentHandValue]++;
        } <span class="hl-kw">else</span> {
            history[prevHandValue][(currentHandValue + <span class="hl-num">1</span>) % <span class="hl-num">3</span>]++;
            history[prevHandValue][(currentHandValue + <span class="hl-num">2</span>) % <span class="hl-num">3</span>]++;
        }
    }
}</code></pre>
<p>또 하나의 구체적인 ‘전략’이에요. 다음 손을 항상 난수로 결정하는데, <strong>과거의 이기고 진 이력을 활용해서 각각의 손을 낼 확률을 바꿔요</strong>.</p>
<p><code>history</code>는 과거 승패를 반영한 확률 계산용 표예요. 2차원 int 배열로, <code>history[직전에 낸 손][이번에 낼 손]</code>을 뜻하고 값이 클수록 과거 승률이 높아요. 예를 들어 history[0][0]은 바위, 바위를 내가 냈을 때 과거의 승수, history[0][1]은 바위, 가위, history[0][2]는 바위, 보예요.</p>
<p>직전에 바위를 냈다면 history[0][0], [0][1], [0][2] 값으로 확률을 계산해요. 세 값을 더하고(getSum) 0부터 그 수까지의 난수를 계산한 뒤 결과로 다음 손을 정해요(nextHand). 예를 들어 값이 3, 5, 7이면 바위·가위·보를 내는 비율을 3:5:7로 하고, 0 이상 15 미만의 난수가</p>
<ul>
<li>0 이상 3 미만이면 바위(확률 3/15)</li>
<li>3 이상 8(=3+5) 미만이면 가위(확률 5/15)</li>
<li>8 이상 15(=3+5+7) 미만이면 보(확률 7/15)</li>
</ul>
<p><code>study</code>는 nextHand에서 반환한 손의 승패를 바탕으로 history 필드의 내용을 갱신해요. 이기면 이번 손의 칸을, 지면 나머지 두 손의 칸을 1씩 늘려요. ⚠️ 이 전략은 대전 상대의 가위바위보 방법에 <strong>일종의 패턴이 있다</strong>는 것이 대전제예요.</p>

<h3>Player 클래스 (리스트 10-5)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> Player {
    <span class="hl-kw">private</span> String name;
    <span class="hl-kw">private</span> Strategy strategy;
    <span class="hl-kw">private</span> <span class="hl-kw">int</span> wincount;
    <span class="hl-kw">private</span> <span class="hl-kw">int</span> losecount;
    <span class="hl-kw">private</span> <span class="hl-kw">int</span> gamecount;

    <span class="hl-com">// 이름과 전략을 받아서 플레이어를 만든다</span>
    <span class="hl-kw">public</span> Player(String name, Strategy strategy) {
        <span class="hl-kw">this</span>.name = name;
        <span class="hl-kw">this</span>.strategy = strategy;
    }

    <span class="hl-com">// 전략에 따라 다음 손을 결정한다</span>
    <span class="hl-kw">public</span> Hand nextHand() {
        <span class="hl-kw">return</span> strategy.nextHand();
    }

    <span class="hl-com">// 승리</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> win() {
        strategy.study(<span class="hl-kw">true</span>);
        wincount++;
        gamecount++;
    }

    <span class="hl-com">// 패배</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> lose() {
        strategy.study(<span class="hl-kw">false</span>);
        losecount++;
        gamecount++;
    }

    <span class="hl-com">// 무승부</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> even() {
        gamecount++;
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> String toString() {
        <span class="hl-kw">return</span> <span class="hl-str">"["</span>
            + name + <span class="hl-str">":"</span>
            + gamecount + <span class="hl-str">" games, "</span>
            + wincount + <span class="hl-str">" win, "</span>
            + losecount + <span class="hl-str">" lose"</span>
            + <span class="hl-str">"]"</span>;
    }
}</code></pre>
<p>Player는 주어진 <strong>‘이름’과 ‘전략’</strong>으로 인스턴스를 만들어요. nextHand는 다음 손을 얻는 메서드인데, 실제로 다음 손을 결정하는 것은 자신의 ‘전략’이에요. 전략의 nextHand 반환값이 그대로 Player의 nextHand 반환값이 돼요. nextHand는 자신이 해야 할 처리를 Strategy에 맡기고 있어요. 다시 말해 <strong>‘위임’</strong>하고 있어요.</p>
<p>이기거나(win), 지거나(lose), 비기거나(even) 한 승부 결과를 다음 승부에 활용하고자 Player는 strategy 필드를 통해 study를 호출해요. study로 전략의 내부 상태를 변화시켜요. wincount, losecount, gamecount는 플레이어의 승수를 기록해요.</p>

<h3>Main 클래스 (리스트 10-6)와 실행 결과</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> Main {
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> main(String[] args) {
        <span class="hl-kw">if</span> (args.length != <span class="hl-num">2</span>) {
            System.out.println(<span class="hl-str">"Usage: java Main randomseed1 randomseed2"</span>);
            System.out.println(<span class="hl-str">"Example: java Main 314 15"</span>);
            System.exit(<span class="hl-num">0</span>);
        }
        <span class="hl-kw">int</span> seed1 = Integer.parseInt(args[<span class="hl-num">0</span>]);
        <span class="hl-kw">int</span> seed2 = Integer.parseInt(args[<span class="hl-num">1</span>]);
        Player player1 = <span class="hl-kw">new</span> Player(<span class="hl-str">"KIM"</span>, <span class="hl-kw">new</span> WinningStrategy(seed1));
        Player player2 = <span class="hl-kw">new</span> Player(<span class="hl-str">"LEE"</span>, <span class="hl-kw">new</span> ProbStrategy(seed2));
        <span class="hl-kw">for</span> (<span class="hl-kw">int</span> i = <span class="hl-num">0</span>; i &lt; <span class="hl-num">10000</span>; i++) {
            Hand nextHand1 = player1.nextHand();
            Hand nextHand2 = player2.nextHand();
            <span class="hl-kw">if</span> (nextHand1.isStrongerThan(nextHand2)) {
                System.out.println(<span class="hl-str">"Winner:"</span> + player1);
                player1.win();
                player2.lose();
            } <span class="hl-kw">else</span> <span class="hl-kw">if</span> (nextHand2.isStrongerThan(nextHand1)) {
                System.out.println(<span class="hl-str">"Winner:"</span> + player2);
                player1.lose();
                player2.win();
            } <span class="hl-kw">else</span> {
                System.out.println(<span class="hl-str">"Even..."</span>);
                player1.even();
                player2.even();
            }
        }
        System.out.println(<span class="hl-str">"Total result:"</span>);
        System.out.println(player1);
        System.out.println(player2);
    }
}</code></pre><pre><code>java Main 314 15
Even...                                       ← 무승부
Winner:[LEE:1 games, 0 win, 0 lose]           ← LEE 승
Winner:[KIM:2 games, 0 win, 1 lose]           ← KIM 승
Even...                                       ← 무승부
Winner:[LEE:4 games, 1 win, 1 lose]           ← LEE 승
(중략)
Total result:
[KIM:10000 games, 3167 win, 3490 lose]        ← KIM 3167승 3490패
[LEE:10000 games, 3490 win, 3167 lose]        ← LEE 3490승 3167패</code></pre>
<p>이름 "KIM"(전략: WinningStrategy)과 "LEE"(전략: ProbStrategy) 두 플레이어를 10,000회 대전시켜요. 커맨드 라인의 두 정수는 난수를 생성하는 <strong>시드</strong>예요. <code>"Winner:" + player1</code>은 <code>"Winner:" + player1.toString()</code>과 같은 의미예요.</p>
<p>💡 Java로 직접 실행해 보니 <code>java Main 314 15</code>의 결과가 교안 그림 10-2와 <strong>한 줄도 다르지 않게</strong> 똑같이 나왔어요. 같은 시드의 Random은 같은 난수열을 만들기 때문이에요. 또 ‘Winner:’를 출력한 <strong>다음에</strong> win()을 부르므로, 출력된 승수는 이번 판이 반영되기 전 기록이에요(LEE가 이겼는데 ‘0 win’).</p>

<h2 id="g-st3">10.3 Strategy 패턴의 등장인물 ⭐ <small>p.197</small></h2>
<div class="tw"><table>
<thead>
<tr><th>역할</th><th>하는 일</th><th>교안 예제</th></tr>
</thead>
<tbody>
<tr><td><strong>Strategy</strong>(전략)</td><td>전략을 이용하기 위한 인터페이스(API)를 결정</td><td><code>Strategy</code> 인터페이스</td></tr>
<tr><td><strong>ConcreteStrategy</strong>(구체적인 전략)</td><td>Strategy의 API를 실제로 구현. 구체적인 전략(작전·방안·방법·알고리즘)을 실제로 프로그래밍</td><td><code>WinningStrategy</code>, <code>ProbStrategy</code></td></tr>
<tr><td><strong>Context</strong>(문맥)</td><td>Strategy를 이용. ConcreteStrategy의 인스턴스를 가지고 있다가 필요에 따라 이용(어디까지나 호출하는 것은 Strategy의 API)</td><td><code>Player</code></td></tr>
</tbody>
</table></div>
<pre><code>┌───────────────┐ ◇────▶ ┌────────────────┐
│    Context    │        │    Strategy    │
│ strategy      │        │ strategyMethod │
│ contextMethod │        └───────△────────┘
└───────────────┘                │
                   ┌─────────────┴─────────────┐
          ┌────────┴─────────┐       ┌─────────┴────────┐
          │ ConcreteStrategy1│       │ ConcreteStrategy2│
          │ strategyMethod   │       │ strategyMethod   │
          └──────────────────┘       └──────────────────┘</code></pre>

<h2 id="g-st4">10.4 독자의 사고를 넓혀 주는 힌트 <small>p.198~199</small></h2>
<h3>일부러 Strategy 역할을 만들 필요가 있을까? ⭐</h3>
<p>보통 프로그래밍을 하다 보면 메서드 안에 녹아드는 형태로 알고리즘을 구현해 버리기 쉬워요. 하지만 Strategy 패턴에서는 알고리즘 부분을 다른 부분과 <strong>의도적으로 분리</strong>해요. 알고리즘의 인터페이스(API) 부분만 규정해 두고, 프로그램에서 <strong>위임</strong>을 통해 알고리즘을 이용해요.</p>
<p>이 방식이 프로그램을 복잡하게 만드는 것처럼 보이지만 그렇지 않아요. 예를 들어 알고리즘을 개량해서 더 빠르게 만들고 싶다면, Strategy의 API를 변경하지 않도록 주의하고 <strong>ConcreteStrategy만 수정</strong>하면 돼요. 게다가 위임이라는 <strong>약한 결합</strong>을 사용하므로 알고리즘을 용이하게 전환할 수 있어요. 원래 알고리즘과 개량한 알고리즘의 속도를 비교하고 싶을 때도 간단히 전환해서 시험해 볼 수 있어요.</p>
<p>사용자와 대전하는 게임에서 Strategy를 쓰면, 사용자의 선택에 맞게 사고 루틴 레벨도 손쉽게 전환할 수 있어요.</p>

<h3>실행 중 교체도 가능</h3>
<p>Strategy 패턴을 사용하면 <strong>프로그램 동작 중에</strong> ConcreteStrategy를 전환할 수도 있어요. 예를 들어 메모리가 적은 환경에서는 <code>SlowButLessMemoryStrategy</code>(속도는 느리지만 메모리를 절약하는 전략), 메모리가 많은 환경에서는 <code>FastButMoreMemoryStrategy</code>(속도는 빠르지만 메모리를 더 쓰는 전략)를 쓰는 식이에요.</p>
<p>한쪽 알고리즘을 다른 쪽 알고리즘의 ‘검산’에 쓸 수도 있어요. 예를 들어 표 계산 소프트웨어의 디버그 버전에서 ‘버그가 있을지도 모르는 빠른 알고리즘’과 ‘느리지만 확실하게 계산하는 알고리즘’을 준비해 두고, 전자의 검산을 후자로 실시하게 하는 방식이에요.</p>

<h3>다양한 난수 생성기 (Java)</h3>
<div class="tw"><table>
<thead>
<tr><th>클래스</th><th>특징</th><th>보안 용도</th></tr>
</thead>
<tbody>
<tr><td><code>java.util.Random</code></td><td>일반적으로 쓰는 난수 생성기. 선형합동법(linear congruential method). 스레드 세이프하지만 ThreadLocalRandom 쪽이 고성능</td><td>✗ 안 됨</td></tr>
<tr><td><code>java.util.concurrent.ThreadLocalRandom</code></td><td>멀티스레드 환경에서도 고성능. 다른 스레드의 영향을 받지 않음</td><td>✗ 안 됨</td></tr>
<tr><td><code>java.security.SecureRandom</code></td><td>암호학적으로 강한 난수 생성기. 스레드 세이프</td><td>○ 보안 용도</td></tr>
</tbody>
</table></div>


<h3>📝 세미나: Strategy – 주입 받아서 완성 (Comparator)</h3>
<p>Java 표준 라이브러리에서 가장 흔한 Strategy는 <strong>Comparator(비교 기준)</strong>예요. TreeMap·TreeSet은 요소를 넣을 때마다 <strong>반복적인 비교</strong>로 저장할 위치를 찾아요(7, 4, 9, 1, 5를 넣으면 7이 뿌리, 4는 왼쪽, 9는 오른쪽…). 무엇이 ‘작은지’를 정하는 비교 기준을 밖에서 <strong>주입</strong>받으면, 같은 TreeMap으로 오름차순·내림차순·길이순 등을 모두 만들 수 있어요.</p>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> MyTreeMapTest {
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> main(String[] args) {
        <span class="hl-com">// 매번 다른 Comparator를 주입 가능</span>
        MyTreeMap map = <span class="hl-kw">new</span> MyTreeMap(Comparator.naturalOrder());
        map.put(<span class="hl-str">"1"</span>, <span class="hl-str">"aaa"</span>);
    }
}

<span class="hl-kw">public</span> <span class="hl-kw">class</span> MyTreeMap <span class="hl-kw">implements</span> Map {
    <span class="hl-kw">private</span> <span class="hl-kw">final</span> Comparator comparator;

    <span class="hl-kw">public</span> MyTreeMap(Comparator comparator) {
        <span class="hl-kw">this</span>.comparator = comparator;      <span class="hl-com">// 주입</span>
    }
}</code></pre>
<p>📝 필기: Comparator ← <strong>비교 기준</strong>. <strong>‘IV에 넣음 = 계속 쓰겠다는 의미’</strong>, <strong>‘IV = 일관성’</strong>. 한 번 정한 비교 기준으로 끝까지 비교해야 트리 구조가 망가지지 않으므로 final 인스턴스 변수에 담아 둬요. Strategy 예제의 Player도 생성자로 받은 strategy를 필드에 담아 계속 써요.</p>
<pre><code>new TreeSet&lt;&gt;()                               → [1, 4, 5, 7, 9]
new TreeSet&lt;&gt;(Comparator.reverseOrder())      → [9, 7, 5, 4, 1]
new TreeMap&lt;&gt;(Comparator.reverseOrder())      → {3=ccc, 2=bbb, 1=aaa}
(7, 4, 9, 1, 5 / "1","3","2" 순서로 넣었을 때, Java로 실행해 확인)</code></pre>

<h2 id="g-st5">10.5 연습 문제 정리 <small>p.200~202</small></h2>
<ul>
<li><strong>문제 10-1</strong> 무작위로 다음 손을 내는 <code>RandomStrategy</code> → Strategy를 구현하고 nextHand에서 <code>Hand.getHand(random.nextInt(3))</code>, study는 비워 둬요. Player·Hand는 그대로예요.</li>
<li><strong>문제 10-2</strong> fight에서 <code>this.handvalue == h.handvalue</code> 대신 <code>this == h</code>로 무승부를 판정해도 되는 이유 → enum 상수는 손마다 <strong>인스턴스가 하나뿐</strong>(Singleton의 일종)이고 getHand도 그 인스턴스를 돌려주므로, 같은 손이면 반드시 같은 인스턴스예요.</li>
<li><strong>문제 10-3</strong> <code>private boolean won = false;</code> 대신 <code>private boolean won;</code>이라고 써도 같은 이유 → 필드는 명시적으로 초기화하지 않으면 <strong>기본값</strong>으로 초기화되고 boolean의 기본값은 false예요. ⚠️ 지역 변수는 기본값이 없어 초기화 없이 쓰면 컴파일 에러예요(Java로 확인).</li>
<li><strong>문제 10-4</strong> <code>list.sort( /* 미구현 */ )</code> 완성 → 작은 순서 <code>(a, b) -&gt; a.compareTo(b)</code>, 큰 순서 <code>(a, b) -&gt; b.compareTo(a)</code>(또는 <code>Comparator.naturalOrder()</code>, <code>Comparator.reverseOrder()</code>). sort(c)에 넘기는 비교기 c가 순서 관계를 결정하는 ‘전략’이에요. 결과는 그림 10-4처럼 <code>[A, B, C, D, E]</code>, <code>[E, D, C, B, A]</code>예요.</li>
</ul>

<h2 id="g-st6">10.6 관련 패턴과 학습 정리 <small>p.199</small></h2>
<div class="tw"><table>
<thead>
<tr><th>패턴</th><th>관계</th></tr>
</thead>
<tbody>
<tr><td>Flyweight (part 20)</td><td>ConcreteStrategy 역은 Flyweight 패턴을 사용해 여러 곳에서 공유할 수도 있어요</td></tr>
<tr><td>Abstract Factory (part 8)</td><td>Strategy에서는 <strong>알고리즘</strong>을 완전히 전환할 수 있어요. Abstract Factory에서는 구체적인 <strong>공장, 부품, 제품</strong>을 완전히 전환할 수 있어요</td></tr>
<tr><td>State (part 19)</td><td>둘 다 위임하는 곳을 전환하는 패턴이고 클래스 관계도 매우 비슷하지만 목적이 달라요. Strategy는 ‘알고리즘’을 표현하는 클래스를 ConcreteStrategy로 하고, <strong>필요 없으면 바꾸지 않아도 돼요</strong>. State는 ‘상태’를 표현하는 클래스를 ConcreteState로 하고, 상태가 변할 때마다 위임하는 곳의 클래스가 <strong>반드시 전환</strong>돼요</td></tr>
</tbody>
</table></div>

<blockquote><p>⭐ 정리: 알고리즘을 쉽게 전환할 수 있는 Strategy 패턴을 배웠어요. 위임 덕분에 알고리즘 전환, 특히 <strong>동적 전환</strong>이 가능해졌어요.</p></blockquote>
<hr />

<h1 id="g-ch-8">Part 11. Composite: 그릇과 내용물을 동일시한다</h1>
<h2 id="g-cp1">11.1 Composite 패턴이란 ⭐</h2>
<p>컴퓨터의 파일 시스템에는 디렉터리(폴더)가 있어요. 디렉터리 안에는 파일이나 다른 디렉터리(하위 디렉터리)가 들어가고, 그 안에 또 파일이나 디렉터리가 들어가요. 이렇게 ‘중첩된’ 구조, <strong>재귀적인 구조</strong>가 만들어져요.</p>
<p>디렉터리와 파일은 서로 다르지만, 둘 다 ‘디렉터리 안에 넣을 수 있는 것’이에요. 그래서 둘을 합쳐 <strong>디렉터리 엔트리</strong>라고 부르기도 해요. 이 이름으로 디렉터리와 파일을 같은 종류로 간주(동일시)하는 거예요.</p>
<blockquote><p>⭐ 한 줄 정리: <strong>그릇과 내용물을 동일시</strong>하여 재귀적인 구조를 만든다. 그릇 안에는 내용물도, 더 작은 그릇도 넣을 수 있다. composite는 ‘혼합물’, ‘복합물’이라는 뜻이다.</p></blockquote>
<p>💡 비유: 택배 상자. 상자 안에 물건을 넣을 수도, 더 작은 상자를 넣을 수도 있어요. ‘무게를 재 줘’라고 하면 물건은 자기 무게를, 상자는 안에 든 것의 무게를 모두 더해서 알려 줘요.</p>

<h2 id="g-cp2">11.2 예제 프로그램: 파일과 디렉터리</h2>
<div class="tw"><table>
<thead>
<tr><th>이름</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code>Entry</code></td><td>File과 Directory를 동일시하는 추상 클래스</td></tr>
<tr><td><code>File</code></td><td>파일을 나타내는 클래스</td></tr>
<tr><td><code>Directory</code></td><td>디렉터리를 나타내는 클래스</td></tr>
<tr><td><code>Main</code></td><td>동작 테스트용 클래스</td></tr>
</tbody>
</table></div>
<pre><code>        Entry (추상)
  getName · getSize · printList
           △          ◁──────────┐
     ┌─────┴─────┐               │ (여러 개를 가짐)
   File       Directory ◇────────┘
 name, size   name, directory
              add</code></pre>
<h3>Entry 클래스 (리스트 11-1)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">class</span> Entry {
    <span class="hl-com">// 이름을 얻는다</span>
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> String getName();

    <span class="hl-com">// 크기를 얻는다</span>
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">int</span> getSize();

    <span class="hl-com">// 목록을 표시한다</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> printList() {
        printList(<span class="hl-str">""</span>);
    }

    <span class="hl-com">// prefix를 앞에 붙여서 목록을 표시한다</span>
    <span class="hl-kw">protected</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> printList(String prefix);

    <span class="hl-com">// 문자열 표시</span>
    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> String toString() {
        <span class="hl-kw">return</span> getName() + <span class="hl-str">" ("</span> + getSize() + <span class="hl-str">")"</span>;
    }
}</code></pre>
<ul>
<li>getName·getSize는 추상 메서드로, 구현을 하위 클래스에 맡겨요(subclass responsibility).</li>
<li>인수 없는 <code>printList()</code>와 인수 있는 <code>printList(String)</code>처럼 이름이 같고 인수가 다른 메서드를 두는 것을 <strong>오버로드(다중정의)</strong>라고 해요. printList()는 public, printList(String)은 protected로 하위 클래스에서만 써요.</li>
<li>toString은 아직 구현되지 않은 getName·getSize를 호출해요. 하위 클래스가 구현하기를 기대하는 이 모양이 <strong>Template Method 패턴</strong>이에요.</li>
</ul>

<h3>File 클래스 (리스트 11-2)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> File <span class="hl-kw">extends</span> Entry {
    <span class="hl-kw">private</span> String name;
    <span class="hl-kw">private</span> <span class="hl-kw">int</span> size;

    <span class="hl-kw">public</span> File(String name, <span class="hl-kw">int</span> size) {
        <span class="hl-kw">this</span>.name = name;
        <span class="hl-kw">this</span>.size = size;
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> String getName() {
        <span class="hl-kw">return</span> name;
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">int</span> getSize() {
        <span class="hl-kw">return</span> size;
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">protected</span> <span class="hl-kw">void</span> printList(String prefix) {
        System.out.println(prefix + <span class="hl-str">"/"</span> + <span class="hl-kw">this</span>);
    }
}</code></pre>
<p><code>new File("readme.txt", 1000)</code>처럼 이름과 크기로 만들어요(가상의 파일이에요). <code>prefix + "/" + this</code>처럼 문자열과 객체를 +로 이으면 그 객체의 <strong>toString이 자동으로 호출</strong>돼요. 추상 메서드를 모두 구현했으므로 File은 추상 클래스가 아니에요.</p>

<h3>Directory 클래스 (리스트 11-3) ⭐</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> Directory <span class="hl-kw">extends</span> Entry {
    <span class="hl-kw">private</span> String name;
    <span class="hl-kw">private</span> List&lt;Entry&gt; directory = <span class="hl-kw">new</span> ArrayList&lt;&gt;();

    <span class="hl-kw">public</span> Directory(String name) {
        <span class="hl-kw">this</span>.name = name;
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> String getName() {
        <span class="hl-kw">return</span> name;
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">int</span> getSize() {
        <span class="hl-kw">int</span> size = <span class="hl-num">0</span>;
        <span class="hl-kw">for</span> (Entry entry: directory) {
            size += entry.getSize();     <span class="hl-com">// File이든 Directory든 같은 메서드로</span>
        }
        <span class="hl-kw">return</span> size;
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">protected</span> <span class="hl-kw">void</span> printList(String prefix) {
        System.out.println(prefix + <span class="hl-str">"/"</span> + <span class="hl-kw">this</span>);
        <span class="hl-kw">for</span> (Entry entry: directory) {
            entry.printList(prefix + <span class="hl-str">"/"</span> + name);
        }
    }

    <span class="hl-com">// 디렉터리 엔트리를 디렉터리에 추가한다</span>
    <span class="hl-kw">public</span> Entry add(Entry entry) {
        directory.add(entry);
        <span class="hl-kw">return</span> <span class="hl-kw">this</span>;
    }
}</code></pre>
<ul>
<li>size 필드가 없어요. 디렉터리 크기는 <strong>그때그때 계산</strong>해서 구하기 때문이에요.</li>
<li><code>new ArrayList&lt;&gt;()</code>의 &lt;&gt;는 <strong>다이아몬드 연산자</strong>예요. 컴파일러가 ArrayList&lt;Entry&gt;로 추론해 줘요.</li>
<li>⭐ <code>size += entry.getSize();</code>에서 entry는 File일지 Directory일지 몰라요. 그래도 <strong>같은 메서드 getSize</strong>로 크기를 얻을 수 있어요. 이것이 ‘그릇과 내용물을 같은 것으로 본다’는 의미예요. 나중에 Entry의 하위 클래스가 새로 생겨도 Directory는 고칠 필요가 없어요.</li>
<li>entry가 Directory면 그 안에서 다시 getSize가 불려요. <strong>Composite의 재귀적 구조가 그대로 getSize의 재귀적 호출에 대응</strong>해요. printList도 마찬가지예요.</li>
<li>add는 entry가 File인지 Directory인지 <strong>조사하지 않고</strong> 추가해요.</li>
<li>⚠️ add는 <code>this</code>를 돌려주지만 반환 타입이 Entry라서 <code>rootdir.add(bindir).add(tmpdir)</code>처럼 이어 쓰면 컴파일 에러가 나요(Entry에는 add가 없어요. Java로 확인).</li>
</ul>

<h3>Main 클래스 (리스트 11-4)와 실행 결과</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> Main {
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> main(String[] args) {
        System.out.println(<span class="hl-str">"Making root entries..."</span>);
        Directory rootdir = <span class="hl-kw">new</span> Directory(<span class="hl-str">"root"</span>);
        Directory bindir = <span class="hl-kw">new</span> Directory(<span class="hl-str">"bin"</span>);
        Directory tmpdir = <span class="hl-kw">new</span> Directory(<span class="hl-str">"tmp"</span>);
        Directory usrdir = <span class="hl-kw">new</span> Directory(<span class="hl-str">"usr"</span>);
        rootdir.add(bindir);
        rootdir.add(tmpdir);
        rootdir.add(usrdir);
        bindir.add(<span class="hl-kw">new</span> File(<span class="hl-str">"vi"</span>, <span class="hl-num">10000</span>));
        bindir.add(<span class="hl-kw">new</span> File(<span class="hl-str">"latex"</span>, <span class="hl-num">20000</span>));
        rootdir.printList();
        System.out.println();

        System.out.println(<span class="hl-str">"Making user entries..."</span>);
        Directory youngjin = <span class="hl-kw">new</span> Directory(<span class="hl-str">"youngjin"</span>);
        Directory gildong = <span class="hl-kw">new</span> Directory(<span class="hl-str">"gildong"</span>);
        Directory dojun = <span class="hl-kw">new</span> Directory(<span class="hl-str">"dojun"</span>);
        usrdir.add(youngjin);
        usrdir.add(gildong);
        usrdir.add(dojun);
        youngjin.add(<span class="hl-kw">new</span> File(<span class="hl-str">"diary.html"</span>, <span class="hl-num">100</span>));
        youngjin.add(<span class="hl-kw">new</span> File(<span class="hl-str">"Composite.java"</span>, <span class="hl-num">200</span>));
        gildong.add(<span class="hl-kw">new</span> File(<span class="hl-str">"memo.tex"</span>, <span class="hl-num">300</span>));
        dojun.add(<span class="hl-kw">new</span> File(<span class="hl-str">"game.doc"</span>, <span class="hl-num">400</span>));
        dojun.add(<span class="hl-kw">new</span> File(<span class="hl-str">"junk.mail"</span>, <span class="hl-num">500</span>));
        rootdir.printList();
    }
}</code></pre><pre><code>실행 결과 (Java로 확인, 그림 11-2와 같아요)
Making root entries...
/root (30000)
/root/bin (30000)
/root/bin/vi (10000)
/root/bin/latex (20000)
/root/tmp (0)
/root/usr (0)

Making user entries...
/root (31500)
/root/bin (30000)
/root/bin/vi (10000)
/root/bin/latex (20000)
/root/tmp (0)
/root/usr (1500)
/root/usr/youngjin (300)
/root/usr/youngjin/diary.html (100)
/root/usr/youngjin/Composite.java (200)
/root/usr/gildong (300)
/root/usr/gildong/memo.tex (300)
/root/usr/dojun (900)
/root/usr/dojun/game.doc (400)
/root/usr/dojun/junk.mail (500)</code></pre>
<p>💡 사용자 파일을 만든 뒤 root 크기가 30000 → 31500으로 정확히 늘었어요. usr = youngjin 300 + gildong 300 + dojun 900 = 1500이에요.</p>

<h2 id="g-cp3">11.3 Composite 패턴의 등장인물</h2>
<div class="tw"><table>
<thead>
<tr><th>역할</th><th>하는 일</th><th>예제</th></tr>
</thead>
<tbody>
<tr><td>Leaf(잎)</td><td>‘내용물’. 이 안에는 다른 것을 넣을 수 없음</td><td><code>File</code></td></tr>
<tr><td>Composite(복합체)</td><td>‘그릇’. Leaf나 Composite를 넣을 수 있음</td><td><code>Directory</code></td></tr>
<tr><td>Component</td><td>Leaf와 Composite를 동일시하기 위한 공통 상위 클래스</td><td><code>Entry</code></td></tr>
<tr><td>Client(의뢰자)</td><td>Composite 패턴의 사용자</td><td><code>Main</code></td></tr>
</tbody>
</table></div>

<p>그림 11-3에서는 Composite가 포함하는 Component(Leaf나 Composite)를 ‘자식’으로 보고, <code>getChild</code>는 Component로부터 자식을 얻는 메서드예요.</p>

<h2 id="g-cp4">11.4 사고 넓히기 ⭐</h2>
<h3>복수와 단수 동일시하기</h3>
<p>Composite는 그릇과 내용물을 동일시하는데, 이를 <strong>복수와 단수의 동일시</strong>라고도 해요. 여러 개를 모아서 마치 하나처럼 다루는 거예요.</p>
<ul>
<li>테스트: KeyboardTest·FileTest·NetworkTest를 모아 InputTest라는 ‘입력 테스트’ 하나로, 출력 테스트를 모아 OutputTest로, 둘을 합쳐 InputOutputTest까지 만들 수 있어요.</li>
<li>그래픽 툴: 삼각형·원 같은 도형 여러 개를 묶어 ‘그룹’을 만들고, 그룹을 하나의 도형처럼 편집해요. 그룹을 묶어 더 큰 그룹도 만들어요.</li>
</ul>
<h3>add는 어디에 두어야 할까</h3>
<p>예제는 디렉터리 엔트리를 추가할 수 있는 것이 디렉터리뿐이라서 add를 <strong>Directory(Composite)</strong>에 두었고, 이 판단은 타당해요. 그림 11-3도 add·remove·getChild를 Composite에 두었어요. 반면 GoF 책은 자식을 조작하는 메서드를 <strong>Component</strong>에 두는데, 그 경우 Leaf에 자식 조작 요청이 오면 <strong>오류 처리</strong>가 필요해요.</p>
<div class="tw"><table>
<thead>
<tr><th>add를 두는 곳</th><th>장점</th><th>단점</th></tr>
</thead>
<tbody>
<tr><td>Composite (예제)</td><td>Leaf에 add를 부르는 실수가 컴파일 단계에서 막힘</td><td>Component 타입 변수로는 add를 부를 수 없음 (add 연쇄 호출 불가)</td></tr>
<tr><td>Component (GoF 책)</td><td>모든 노드를 같은 타입으로 다루기 더 쉬움</td><td>Leaf에서 add가 오면 실행 중 오류 처리 필요</td></tr>
</tbody>
</table></div>

<p>💡 결국 이것은 ‘<strong>Entry 클래스란 무엇인가?</strong>’라는 질문에 답하는 일이에요. 그 클래스가 가져야 할 메서드를 정하는 것은 그 클래스의 <strong>책무</strong>를 명확히 하는 일이에요.</p>
<h3>재귀적 구조는 모든 장면에서 등장한다</h3>
<p>윈도 시스템의 자식 윈도, 문장의 글머리 기호 항목 안의 하위 항목, 명령을 모은 매크로 명령(매크로의 매크로)이 모두 재귀적 구조예요. 일반적으로 <strong>트리 구조로 된 데이터 구조</strong>는 Composite에 해당해요.</p>

<h2 id="g-cp5">11.5 관련 패턴 · 연습 문제</h2>
<div class="tw"><table>
<thead>
<tr><th>패턴</th><th>관계</th></tr>
</thead>
<tbody>
<tr><td>Command (Part 22)</td><td>Command로 ‘매크로 명령’을 만들 때 Composite가 사용된다</td></tr>
<tr><td>Visitor (Part 13)</td><td>Composite를 돌아다니며 처리하는 데 사용한다</td></tr>
<tr><td>Decorator (Part 12)</td><td>Composite는 그릇(Composite)과 내용(Leaf)을 Component로, Decorator는 장식 틀과 내용물을 동일시한다</td></tr>
<tr><td>Abstract Factory (Part 8)</td><td>Abstract Factory로 만든 제품이 Composite가 되기도 한다 (Item·Link·Tray)</td></tr>
</tbody>
</table></div>

<ul>
<li><strong>문제 11-1</strong>: 파일 시스템 말고 Composite가 맞는 예 → 메뉴와 하위 메뉴, HTML 문서(DOM), 회사 조직도(부서 안에 팀), 그래픽 툴의 도형 그룹, 테스트 묶음 등이에요. ‘그릇 안에 그릇’이 들어가고 둘을 같은 메서드로 다룰 수 있으면 돼요.</li>
<li><strong>문제 11-2</strong>: 전체 경로(<code>"/root/usr/youngjin/Composite.java"</code>)를 얻는 기능 → Entry에 부모를 기억하는 <code>parent</code> 필드와 <code>getFullName()</code>을 추가하고, Directory의 add에서 <code>entry.parent = this;</code>로 부모를 설정해요.</li>
</ul>
<pre><code><span class="hl-com">// 문제 11-2: Entry에 추가</span>
<span class="hl-kw">protected</span> Entry parent;

<span class="hl-kw">public</span> String getFullName() {
    StringBuilder fullname = <span class="hl-kw">new</span> StringBuilder();
    Entry entry = <span class="hl-kw">this</span>;
    <span class="hl-kw">do</span> {
        fullname.insert(<span class="hl-num">0</span>, entry.getName());
        fullname.insert(<span class="hl-num">0</span>, <span class="hl-str">"/"</span>);
        entry = entry.parent;
    } <span class="hl-kw">while</span> (entry != <span class="hl-kw">null</span>);
    <span class="hl-kw">return</span> fullname.toString();
}

<span class="hl-com">// Directory의 add</span>
<span class="hl-kw">public</span> Entry add(Entry entry) {
    directory.add(entry);
    entry.parent = <span class="hl-kw">this</span>;
    <span class="hl-kw">return</span> <span class="hl-kw">this</span>;
}</code></pre><pre><code>실행해 본 결과 (Java로 확인)
file = /root/usr/youngjin/Composite.java
youngjin = /root/usr/youngjin</code></pre>
<blockquote><p>⭐ 정리: 그릇과 내용물을 동일시하여 재귀적인 구조를 만드는 Composite 패턴을 배웠어요. 그릇이든 내용물이든 <strong>같은 메서드로 부르면</strong>, 나머지는 재귀가 알아서 처리해요.</p></blockquote>
<hr />

<h1 id="g-ch-9">Part 15. Facade: 단순한 창구를 만든다</h1>
<h2 id="g-fa1">15.1 Facade 패턴이란 ⭐</h2>
<p>facade는 프랑스어 façade에서 온 말로 <strong>‘건물의 정면’</strong>이라는 뜻이에요(‘파사드’라고 읽어요). 건물 뒤편이 아무리 복잡해도 손님은 정면 입구로 들어가면 돼요.</p>
<p>프로그램은 점점 커지고, 많은 클래스가 서로 얽혀 복잡해져요. 이 클래스들을 쓰려면 관계를 이해하고 <strong>올바른 순서로</strong> 메서드를 호출해야 해요. 그래서 처리를 위한 <strong>‘창구’</strong>를 하나 두면, 많은 클래스를 하나하나 제어하지 않고 창구에 요청만 하면 돼요.</p>
<blockquote><p>⭐ Facade를 한 줄로: 복잡하게 얽힌 내부를 정리해 <strong>높은 수준의 인터페이스(API)</strong>를 제공한다. Facade 역은 외부에 간단한 API를 보여 주고, 안에서는 각 클래스의 역할과 의존 관계를 고려해 올바른 순서로 클래스를 사용한다.</p></blockquote>
<p>💡 비유: 여행사 창구에 ‘제주도 2박 3일’이라고만 말하면 항공권·숙소·렌터카 예약을 순서대로 대신 처리해 줘요. 손님은 각 회사에 따로 연락하지 않아도 돼요.</p>

<h2 id="g-fa2">15.2 예제 프로그램: 사용자 웹 페이지 만들기</h2>
<p>사용자의 웹 페이지를 만드는 프로그램이에요. 원래 Facade 패턴은 수많은 클래스가 있어야 실감 나지만, 예제는 짧게 하려고 클래스 3개로 된 간단한 시스템을 생각해요.</p>
<div class="tw"><table>
<thead>
<tr><th>패키지</th><th>이름</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td>pagemaker</td><td><code>Database</code></td><td>이메일 주소에서 사용자 이름을 얻는 클래스</td></tr>
<tr><td>pagemaker</td><td><code>HtmlWriter</code></td><td>HTML 파일을 작성하는 클래스</td></tr>
<tr><td>pagemaker</td><td><code>PageMaker</code></td><td>이메일 주소로 사용자의 웹 페이지를 작성하는 클래스 (Facade)</td></tr>
<tr><td>이름 없음</td><td><code>Main</code></td><td>동작 테스트용 클래스</td></tr>
</tbody>
</table></div>
<pre><code>pagemaker 패키지
┌──────────────────┐    ┌──────────────┐
│ PageMaker        │───▶│ Database     │  getProperties
│ makeWelcomePage  │    └──────────────┘
│ (Facade)         │    ┌──────────────┐
│                  │───▶│ HtmlWriter   │  title · paragraph · link
└────────▲─────────┘    │              │  mailto · close
         │ 이용          └──────────────┘
      ┌──┴───┐
      │ Main │  (패키지 밖)
      └──────┘</code></pre>
<h3>Database 클래스 (리스트 15-1)</h3>
<p>데이터베이스 이름을 지정해 <code>Properties</code>를 만드는 클래스예요. 인스턴스를 만들지 않고 static 메서드 <code>getProperties</code>로 얻으므로, 생성자를 <code>private</code>으로 막아 두었어요. 데이터 파일 <code>maildata.txt</code>에는 ‘이메일 주소=이름’이 한 줄씩 들어 있어요.</p>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> Database {
    <span class="hl-kw">private</span> Database() {
    }

    <span class="hl-com">// 데이터베이스 이름에서 Properties를 얻는다</span>
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> Properties getProperties(String dbname) <span class="hl-kw">throws</span> IOException {
        String filename = dbname + <span class="hl-str">".txt"</span>;
        Properties prop = <span class="hl-kw">new</span> Properties();
        prop.load(<span class="hl-kw">new</span> FileReader(filename));
        <span class="hl-kw">return</span> prop;
    }
}</code></pre><pre><code>maildata.txt
hyuki@example.com=Hiroshi Yuki
youngjin@example.com=Kim Youngjin
dojun@example.com=dojun
gildong@example.com=Hong Gildong</code></pre>

<h3>HtmlWriter 클래스 (리스트 15-2)</h3>
<p>간단한 웹 페이지를 만드는 클래스예요. 인스턴스를 만들 때 <code>Writer</code>를 받고, 그 Writer에 HTML을 출력해요.</p>
<div class="tw"><table>
<thead>
<tr><th>메서드</th><th>하는 일</th></tr>
</thead>
<tbody>
<tr><td><code>title(String title)</code></td><td><code>&lt;!DOCTYPE html&gt;&lt;html&gt;&lt;head&gt;&lt;title&gt;…&lt;/title&gt;&lt;/head&gt;&lt;body&gt;</code>와 <code>&lt;h1&gt;</code> 제목 출력</td></tr>
<tr><td><code>paragraph(String msg)</code></td><td><code>&lt;p&gt;msg&lt;/p&gt;</code> 출력</td></tr>
<tr><td><code>link(String href, String caption)</code></td><td>링크를 만들어 <strong>paragraph로</strong> 출력</td></tr>
<tr><td><code>mailto(String mailaddr, String username)</code></td><td><code>link("mailto:" + mailaddr, username)</code> 호출</td></tr>
<tr><td><code>close()</code></td><td><code>&lt;/body&gt;&lt;/html&gt;</code>을 쓰고 Writer를 닫음</td></tr>
</tbody>
</table></div>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">void</span> link(String href, String caption) <span class="hl-kw">throws</span> IOException {
    paragraph(<span class="hl-str">"&lt;a href=\""</span> + href + <span class="hl-str">"\"&gt;"</span> + caption + <span class="hl-str">"&lt;/a&gt;"</span>);
}

<span class="hl-kw">public</span> <span class="hl-kw">void</span> mailto(String mailaddr, String username) <span class="hl-kw">throws</span> IOException {
    link(<span class="hl-str">"mailto:"</span> + mailaddr, username);
}</code></pre>
<blockquote><p>⚠️ HtmlWriter에는 <strong>숨은 제약</strong>이 있어요. <code>title</code>을 <strong>가장 먼저</strong> 불러야 올바른 HTML이 돼요. 이 제약은 코드에 드러나 있지 않아요. 창구인 PageMaker가 이 순서를 지키도록 만들어져 있어서, 쓰는 쪽은 몰라도 돼요.</p></blockquote>

<h3>PageMaker 클래스 (리스트 15-3) — Facade ⭐</h3>
<p>Database와 HtmlWriter를 조합해 지정한 사용자의 웹 페이지를 만들어요. 외부에 공개된 메서드는 <strong><code>makeWelcomePage</code> 하나뿐</strong>이에요. 주소와 파일 이름만 주면 페이지가 만들어져요.</p>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> PageMaker {
    <span class="hl-kw">private</span> PageMaker() {
    }

    <span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> makeWelcomePage(String mailaddr, String filename) {
        <span class="hl-kw">try</span> {
            Properties mailprop = Database.getProperties(<span class="hl-str">"maildata"</span>);
            String username = mailprop.getProperty(mailaddr);
            HtmlWriter writer = <span class="hl-kw">new</span> HtmlWriter(<span class="hl-kw">new</span> FileWriter(filename));
            writer.title(username + <span class="hl-str">"'s web page"</span>);
            writer.paragraph(<span class="hl-str">"Welcome to "</span> + username + <span class="hl-str">"'s web page!"</span>);
            writer.paragraph(<span class="hl-str">"Nice to meet you!"</span>);
            writer.mailto(mailaddr, username);
            writer.close();
            System.out.println(filename + <span class="hl-str">" is created for "</span> + mailaddr + <span class="hl-str">" ("</span> + username + <span class="hl-str">")"</span>);
        } <span class="hl-kw">catch</span> (IOException e) {
            e.printStackTrace();
        }
    }
}</code></pre>
<h3>Main 클래스 (리스트 15-4)</h3>
<pre><code><span class="hl-kw">import</span> pagemaker.PageMaker;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> Main {
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> main(String[] args) {
        PageMaker.makeWelcomePage(<span class="hl-str">"hyuki@example.com"</span>, <span class="hl-str">"welcome.html"</span>);
    }
}</code></pre><pre><code>실행 결과 (Java로 확인)
welcome.html is created for hyuki@example.com (Hiroshi Yuki)

welcome.html
&lt;!DOCTYPE html&gt;&lt;html&gt;&lt;head&gt;&lt;title&gt;Hiroshi Yuki's web page&lt;/title&gt;&lt;/head&gt;&lt;body&gt;
&lt;h1&gt;Hiroshi Yuki's web page&lt;/h1&gt;
&lt;p&gt;Welcome to Hiroshi Yuki's web page!&lt;/p&gt;
&lt;p&gt;Nice to meet you!&lt;/p&gt;
&lt;p&gt;&lt;a href="mailto:hyuki@example.com"&gt;Hiroshi Yuki&lt;/a&gt;&lt;/p&gt;
&lt;/body&gt;&lt;/html&gt;</code></pre>
<p>💡 Main은 pagemaker 패키지에서 <strong>PageMaker만</strong> 알아요. Database나 HtmlWriter를 import하지도 않아요.</p>
<p>⚠️ maildata.txt에 없는 주소를 주면 <code>getProperty</code>가 <code>null</code>을 돌려줘서 ‘null's web page’가 만들어져요(예외는 안 나요). 이런 경우의 처리도 창구 안에 넣어 두면 쓰는 쪽이 편해요.</p>

<h2 id="g-fa3">15.3 Facade 패턴의 등장인물</h2>
<div class="tw"><table>
<thead>
<tr><th>역할</th><th>하는 일</th><th>예제</th></tr>
</thead>
<tbody>
<tr><td>Facade(정면)</td><td>시스템을 구성하는 많은 역을 위한 <strong>단순한 창구</strong>. 높은 수준의 간단한 API를 외부에 제공</td><td><code>PageMaker</code></td></tr>
<tr><td>시스템을 구성하는 그 밖의 많은 배역</td><td>각자의 일을 함. Facade를 신경 쓰지 않으며 Facade로부터 호출받을 뿐, Facade를 <strong>호출하지 않음</strong></td><td><code>Database</code>, <code>HtmlWriter</code></td></tr>
<tr><td>Client(의뢰인)</td><td>Facade를 이용 (GoF 책에서는 패턴에 포함하지 않음)</td><td><code>Main</code></td></tr>
</tbody>
</table></div>

<h2 id="g-fa4">15.4 사고 넓히기 ⭐</h2>
<h3>Facade 역할이 하는 일은 무엇일까?</h3>
<p>핵심은 <strong>인터페이스(API) 수를 줄이는 것</strong>이에요. 클래스·메서드가 많이 보이면 무엇을 써야 할지 망설이고, 호출 순서에도 주의해야 해요. 주의해야 한다는 건 <strong>틀리기 쉽다</strong>는 뜻이기도 해요.</p>
<p>API 수가 적다는 것은 <strong>외부와의 결합이 느슨하다</strong>고도 표현해요. 결합이 느슨하면 패키지(클래스 묶음)를 부품으로 재사용하기 쉬워져요.</p>
<p>⚠️ 메서드나 필드를 너무 많이 <code>public</code>으로 두면 다른 클래스가 마음대로 쓰거나 바꿔서 클래스 내부를 고치기 어려워져요. 패키지에서 어느 클래스를 public으로 할지도 잘 생각해야 해요.</p>
<h3>재귀적인 Facade 패턴의 적용</h3>
<p>Facade를 가진 클래스 집합이 여러 개 있으면, 그것들을 모아 그 위에 <strong>새로운 Facade</strong>를 둘 수 있어요. 큰 시스템에서 요소요소에 창구를 두면 전체가 훨씬 쓰기 편해져요.</p>
<h3>프로그래머가 Facade를 만들지 않는 이유 — 심리적 요인</h3>
<p>숙련된 프로그래머는 시스템이 머릿속에 다 들어 있어서 창구가 필요 없다고 느끼거나, 다른 사람에게 ‘아는 척’을 하려고 창구를 만들지 않기도 해요. ‘이 클래스를 부르기 전에 저걸 먼저 불러야 해’라고 말로 설명하고 있다면 Facade를 도입할 신호예요. 노하우는 머릿속이 아니라 <strong>코드로</strong> 남겨야 해요.</p>

<h2 id="g-fa5">15.5 관련 패턴 · 연습 문제</h2>
<div class="tw"><table>
<thead>
<tr><th>패턴</th><th>관계</th></tr>
</thead>
<tbody>
<tr><td>Abstract Factory (Part 8)</td><td>‘객체를 만들려면 이것만 부르면 OK’라는 API를 제공 → <strong>객체 생성에 대한 Facade</strong>로 볼 수 있음</td></tr>
<tr><td>Singleton (Part 5)</td><td>창구는 하나면 충분한 경우가 많아 Facade 역을 Singleton으로 만들기도 함</td></tr>
<tr><td>Mediator (Part 16)</td><td>Facade는 <strong>단방향</strong>(Facade → 내부), Mediator는 <strong>양방향</strong>(Colleague ↔ Mediator)</td></tr>
</tbody>
</table></div>

<ul>
<li><strong>문제 15-1</strong>: Database와 HtmlWriter를 패키지 밖에서 못 쓰게 하려면 → 클래스 선언에서 <code>public</code>을 뗀다(package-private). 패키지 밖에서 import하면 ‘<code>Database is not public in pagemaker; cannot be accessed from outside package</code>’ 컴파일 에러가 나요(Java로 확인).</li>
<li><strong>문제 15-2</strong>: maildata.txt의 모든 사용자 링크 페이지를 만드는 <code>makeLinkPage</code>를 PageMaker에 추가 → <code>title</code> 후 <code>propertyNames()</code>로 돌며 <code>mailto</code>, 마지막에 <code>close</code>. ⚠️ Properties는 해시 기반이라 링크 순서가 파일 순서와 다를 수 있어요.</li>
</ul>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> makeLinkPage(String filename) {
    <span class="hl-kw">try</span> {
        HtmlWriter writer = <span class="hl-kw">new</span> HtmlWriter(<span class="hl-kw">new</span> FileWriter(filename));
        writer.title(<span class="hl-str">"Link page"</span>);
        Properties mailprop = Database.getProperties(<span class="hl-str">"maildata"</span>);
        Enumeration en = mailprop.propertyNames();
        <span class="hl-kw">while</span> (en.hasMoreElements()) {
            String mailaddr = (String) en.nextElement();
            String username = mailprop.getProperty(mailaddr, <span class="hl-str">"(unknown)"</span>);
            writer.mailto(mailaddr, username);
        }
        writer.close();
        System.out.println(filename + <span class="hl-str">" is created."</span>);
    } <span class="hl-kw">catch</span> (IOException e) {
        e.printStackTrace();
    }
}</code></pre>
<blockquote><p>⭐ 정리: 많은 클래스를 올바른 순서로 다루는 일을 <strong>창구 하나</strong>에 맡겨, 외부가 알아야 할 API를 줄이는 Facade 패턴을 배웠어요.</p></blockquote>
<hr />

<h1 id="g-ch-10">Part 16. Mediator: 중재자를 통해 처리한다</h1>
<h2 id="g-md1">16.1 Mediator 패턴이란 ⭐</h2>
<p>mediator는 <strong>‘중재자, 조정자’</strong>라는 뜻이에요. 멤버 10명이 함께 일하는데 서로 지시를 주고받으면 대혼란이 생겨요. 그래서 중재자가 나서서 이렇게 정해요.</p>
<blockquote><p>“모두 저에게 상황을 보고하세요. 그러면 제가 모든 것을 고려해 지시를 내리겠습니다.”</p></blockquote>
<p>이제 멤버는 <strong>중재자에게만 보고</strong>하고, <strong>중재자만 멤버에게 지시</strong>해요. 멤버끼리 서로 살피거나 지시하는 일은 없어요. GoF 책에서는 중재자를 <strong>mediator(조정자)</strong>, 각 멤버를 <strong>colleague(동료)</strong>라고 불러요.</p>
<p>💡 비유: 공항 관제탑. 비행기끼리 직접 무전하지 않고 관제탑하고만 통신해요. 관제탑이 전체를 보고 ‘이륙하세요/기다리세요’를 지시해요.</p>

<h2 id="g-md2">16.2 예제 프로그램: 로그인 대화상자</h2>
<p>이름과 패스워드를 입력하는 로그인 대화상자예요. 화면 요소들의 <strong>활성/비활성</strong>이 서로의 상태에 따라 바뀌어요.</p>
<div class="tw"><table>
<thead>
<tr><th>상황</th><th>사용자 이름</th><th>패스워드</th><th>OK</th><th>그림</th></tr>
</thead>
<tbody>
<tr><td>Guest 선택(초기)</td><td>비활성</td><td>비활성</td><td>활성</td><td>16-2</td></tr>
<tr><td>Login 선택, 이름 비어 있음</td><td>활성</td><td>비활성</td><td>비활성</td><td></td></tr>
<tr><td>Login, 이름만 입력</td><td>활성</td><td>활성</td><td>비활성</td><td>16-3</td></tr>
<tr><td>Login, 이름·패스워드 입력</td><td>활성</td><td>활성</td><td><strong>활성</strong></td><td>16-4</td></tr>
<tr><td>다시 Guest 선택</td><td>비활성</td><td>비활성</td><td>활성</td><td>16-5</td></tr>
<tr><td>Login, 패스워드는 있는데 이름을 지움</td><td>활성</td><td>비활성</td><td>비활성</td><td>16-6</td></tr>
</tbody>
</table></div>

<p>Cancel 버튼은 언제나 활성이에요. 위 표는 예제를 가상 화면에서 직접 실행해 단계별로 확인한 결과예요.</p>
<p>⚠️ 이런 판단 로직을 라디오 버튼·텍스트 필드·버튼 클래스에 <strong>나눠 쓰면</strong> 객체들이 서로를 통제하게 되고, 비슷한 코드가 여기저기 흩어져 만들기도 디버깅하기도 어려워요. 입력란 하나(예: 이메일 주소)만 늘어도 큰일이에요. 그래서 판단은 <strong>중재자 한 곳</strong>에 모아요.</p>
<div class="tw"><table>
<thead>
<tr><th>이름</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code>Mediator</code></td><td>‘중재자’의 API를 정하는 인터페이스</td></tr>
<tr><td><code>Colleague</code></td><td>‘멤버’의 API를 정하는 인터페이스</td></tr>
<tr><td><code>ColleagueButton</code></td><td>Colleague를 구현한 버튼 (<code>extends Button</code>)</td></tr>
<tr><td><code>ColleagueTextField</code></td><td>Colleague를 구현한 텍스트 입력 (<code>extends TextField implements TextListener</code>)</td></tr>
<tr><td><code>ColleagueCheckbox</code></td><td>Colleague를 구현한 체크 박스(예제에선 라디오 버튼) (<code>extends Checkbox implements ItemListener</code>)</td></tr>
<tr><td><code>LoginFrame</code></td><td>Mediator를 구현한 로그인 대화상자</td></tr>
<tr><td><code>Main</code></td><td>동작 테스트용 클래스</td></tr>
</tbody>
</table></div>
<pre><code>          보고 colleagueChanged()
 ColleagueButton ─┐            ┌───────────────────┐
 ColleagueTextField ──────────▶│ LoginFrame        │
 ColleagueCheckbox ─┘          │ (ConcreteMediator)│
        ▲                      └─────────┬─────────┘
        └──── 지시 setColleagueEnabled() ─┘</code></pre>
<h3>Mediator · Colleague 인터페이스 (리스트 16-1, 16-2)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">interface</span> Mediator {
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> createColleagues();   <span class="hl-com">// 관리할 멤버 생성</span>
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> colleagueChanged();   <span class="hl-com">// 멤버가 ‘상담’을 요청</span>
}

<span class="hl-kw">public</span> <span class="hl-kw">interface</span> Colleague {
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> setMediator(Mediator mediator);   <span class="hl-com">// “내가 중재자니까 기억해 주세요”</span>
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> setColleagueEnabled(<span class="hl-kw">boolean</span> enabled);   <span class="hl-com">// 중재자의 ‘지시’</span>
}</code></pre>
<p>⭐ <code>setColleagueEnabled</code>는 중재자에게서 내려오는 지시예요. 멤버가 활성일지 <strong>스스로 판단하지 않고</strong> 중재자의 판단을 따라요.</p>

<h3>ConcreteColleague 클래스들 (리스트 16-3 ~ 16-5)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> ColleagueTextField <span class="hl-kw">extends</span> TextField <span class="hl-kw">implements</span> TextListener, Colleague {
    <span class="hl-kw">private</span> Mediator mediator;

    <span class="hl-kw">public</span> ColleagueTextField(String text, <span class="hl-kw">int</span> columns) {
        <span class="hl-kw">super</span>(text, columns);
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> setMediator(Mediator mediator) {
        <span class="hl-kw">this</span>.mediator = mediator;
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> setColleagueEnabled(<span class="hl-kw">boolean</span> enabled) {
        setEnabled(enabled);
        setBackground(enabled ? Color.white : Color.lightGray);
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> textValueChanged(TextEvent e) {
        <span class="hl-com">// 문자열이 바뀌면 중재자에게 알린다</span>
        mediator.colleagueChanged();
    }
}</code></pre>
<ul>
<li><strong>ColleagueButton</strong>: <code>setColleagueEnabled</code>에서 <code>setEnabled</code>만 불러요. 버튼은 상태가 바뀌지 않으므로 중재자에게 알리지 않아요(<code>mediator</code> 필드는 갖고 있지만 쓰지 않아요).</li>
<li><strong>ColleagueTextField</strong>: 활성이면 배경 흰색, 비활성이면 밝은 회색. 글자가 바뀌면 <code>textValueChanged</code>에서 중재자에게 알려요.</li>
<li><strong>ColleagueCheckbox</strong>: <code>CheckboxGroup</code>으로 묶여 라디오 버튼(Guest/Login)으로 쓰여요. 선택이 바뀌면 <code>itemStateChanged</code>에서 중재자에게 알려요.</li>
</ul>
<p>💡 Java는 클래스를 하나만 extends할 수 있지만 인터페이스는 여러 개 implements할 수 있어요. 그래서 AWT 부품 기능을 물려받으면서 Colleague도 될 수 있어요.</p>

<h3>LoginFrame 클래스 (리스트 16-6) — ConcreteMediator ⭐</h3>
<p>생성자에서 배경색·레이아웃(4×2 GridLayout)을 정하고, <code>createColleagues()</code>로 멤버를 만들어 배치한 뒤, <code>colleagueChanged()</code>를 한 번 불러 초기 상태를 맞추고 화면에 표시해요.</p>
<pre><code><span class="hl-com">@Override</span>
<span class="hl-kw">public</span> <span class="hl-kw">void</span> createColleagues() {
    CheckboxGroup g = <span class="hl-kw">new</span> CheckboxGroup();
    checkGuest = <span class="hl-kw">new</span> ColleagueCheckbox(<span class="hl-str">"Guest"</span>, g, <span class="hl-kw">true</span>);
    checkLogin = <span class="hl-kw">new</span> ColleagueCheckbox(<span class="hl-str">"Login"</span>, g, <span class="hl-kw">false</span>);
    textUser = <span class="hl-kw">new</span> ColleagueTextField(<span class="hl-str">""</span>, <span class="hl-num">10</span>);
    textPass = <span class="hl-kw">new</span> ColleagueTextField(<span class="hl-str">""</span>, <span class="hl-num">10</span>);
    textPass.setEchoChar(<span class="hl-str">'*'</span>);
    buttonOk = <span class="hl-kw">new</span> ColleagueButton(<span class="hl-str">"OK"</span>);
    buttonCancel = <span class="hl-kw">new</span> ColleagueButton(<span class="hl-str">"Cancel"</span>);
    <span class="hl-com">// Mediator 설정: “내가 중재자야”</span>
    checkGuest.setMediator(<span class="hl-kw">this</span>);
    checkLogin.setMediator(<span class="hl-kw">this</span>);
    textUser.setMediator(<span class="hl-kw">this</span>);
    textPass.setMediator(<span class="hl-kw">this</span>);
    buttonOk.setMediator(<span class="hl-kw">this</span>);
    buttonCancel.setMediator(<span class="hl-kw">this</span>);
    <span class="hl-com">// Listener 설정</span>
    checkGuest.addItemListener(checkGuest);
    checkLogin.addItemListener(checkLogin);
    textUser.addTextListener(textUser);
    textPass.addTextListener(textPass);
    buttonOk.addActionListener(<span class="hl-kw">this</span>);
    buttonCancel.addActionListener(<span class="hl-kw">this</span>);
}

<span class="hl-com">// Colleague의 상태가 바뀌면 호출된다 — 표시 로직은 모두 여기에</span>
<span class="hl-com">@Override</span>
<span class="hl-kw">public</span> <span class="hl-kw">void</span> colleagueChanged() {
    <span class="hl-kw">if</span> (checkGuest.getState()) {
        <span class="hl-com">// 게스트 로그인</span>
        textUser.setColleagueEnabled(<span class="hl-kw">false</span>);
        textPass.setColleagueEnabled(<span class="hl-kw">false</span>);
        buttonOk.setColleagueEnabled(<span class="hl-kw">true</span>);
    } <span class="hl-kw">else</span> {
        <span class="hl-com">// 사용자 로그인</span>
        textUser.setColleagueEnabled(<span class="hl-kw">true</span>);
        userpassChanged();
    }
}

<span class="hl-com">// textUser 또는 textPass의 변경 → 각 Colleague의 활성/비활성 판정</span>
<span class="hl-kw">private</span> <span class="hl-kw">void</span> userpassChanged() {
    <span class="hl-kw">if</span> (textUser.getText().length() &gt; <span class="hl-num">0</span>) {
        textPass.setColleagueEnabled(<span class="hl-kw">true</span>);
        <span class="hl-kw">if</span> (textPass.getText().length() &gt; <span class="hl-num">0</span>) {
            buttonOk.setColleagueEnabled(<span class="hl-kw">true</span>);
        } <span class="hl-kw">else</span> {
            buttonOk.setColleagueEnabled(<span class="hl-kw">false</span>);
        }
    } <span class="hl-kw">else</span> {
        textPass.setColleagueEnabled(<span class="hl-kw">false</span>);
        buttonOk.setColleagueEnabled(<span class="hl-kw">false</span>);
    }
}

<span class="hl-com">@Override</span>
<span class="hl-kw">public</span> <span class="hl-kw">void</span> actionPerformed(ActionEvent e) {
    System.out.println(e.toString());
    System.exit(<span class="hl-num">0</span>);
}</code></pre>
<p>⭐ 가장 중요한 메서드는 <code>colleagueChanged</code>예요. 모든 멤버의 상태 변화가 이 메서드 하나로 <strong>모이고</strong>, 여기서 전체를 보고 지시를 내려요. <code>userpassChanged</code>는 중재자 내부에서만 쓰는 공통 처리라 <code>private</code>이에요.</p>

<h2 id="g-md3">16.3 Mediator 패턴의 등장인물</h2>
<div class="tw"><table>
<thead>
<tr><th>역할</th><th>하는 일</th><th>예제</th></tr>
</thead>
<tbody>
<tr><td>Mediator(조정자)</td><td>Colleague와 통신하고 조정하기 위한 API를 정의</td><td><code>Mediator</code></td></tr>
<tr><td>ConcreteMediator(구체적인 조정자)</td><td>Mediator API를 구현해 실제로 조정</td><td><code>LoginFrame</code></td></tr>
<tr><td>Colleague(동료)</td><td>Mediator와 통신하기 위한 API를 정의</td><td><code>Colleague</code></td></tr>
<tr><td>ConcreteColleague(구체적인 동료)</td><td>Colleague API를 구현</td><td><code>ColleagueButton</code>, <code>ColleagueTextField</code>, <code>ColleagueCheckbox</code></td></tr>
</tbody>
</table></div>

<h2 id="g-md4">16.4 사고 넓히기 ⭐</h2>
<h3>분산이 오히려 화를 부를 때</h3>
<p>객체지향에서는 보통 처리를 여러 클래스로 나눠요. 하지만 분산할 것은 분산하고, <strong>집중할 것은 집중</strong>해야 해요. 표시의 활성/비활성 로직이 <code>colleagueChanged</code>에만 있으면 버그가 나도 <strong>여기만 디버깅</strong>하면 돼요.</p>
<h3>통신 경로가 늘어난다</h3>
<p>인스턴스끼리 서로 직접 통신하면 경로는 방향까지 세어 n×(n−1)개예요.</p>
<div class="tw"><table>
<thead>
<tr><th>인스턴스 수</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
</thead>
<tbody>
<tr><td>통신 경로</td><td>2</td><td>6</td><td>12</td><td>20</td><td>30</td></tr>
</tbody>
</table></div>

<p>중재자를 두면 각 멤버는 중재자하고만 통신하므로 이렇게 가파르게 늘지 않아요.</p>
<h3>재사용할 수 있는 것은 무엇인가?</h3>
<p>ConcreteColleague(버튼·텍스트 필드·체크 박스)에는 특정 대화상자에 기대는 코드가 없어서 다른 화면에서도 재사용할 수 있어요. 반면 애플리케이션에 의존하는 부분은 ConcreteMediator(LoginFrame)에 모여 있어 <strong>재사용하기 어려워요</strong>. 의존성이 높다는 건 재사용성이 낮다는 뜻이에요.</p>
<h3>GUI 프로그래밍을 할 때 주의점</h3>
<p>예제는 패턴 설명이 목적이라 조금 번거롭게 만들어졌어요. 실제로는 Mediator·Colleague 인터페이스를 거치지 않고 <strong>Listener 설정만으로</strong> 같은 기능을 만들 수 있어요. GUI 툴킷마다 방식이 있으니 패턴을 <strong>무리하게 적용하지 말라</strong>고 해요.</p>

<h2 id="g-md5">16.5 관련 패턴</h2>
<div class="tw"><table>
<thead>
<tr><th>패턴</th><th>관계</th></tr>
</thead>
<tbody>
<tr><td>Facade (Part 15)</td><td>Facade는 일방적으로 내부를 이용하는 <strong>단방향</strong>, Mediator는 보고와 지시를 주고받는 <strong>양방향</strong></td></tr>
<tr><td>Observer (Part 17)</td><td>Mediator와 Colleague의 통신은 Observer 패턴으로 이루어질 수 있음</td></tr>
</tbody>
</table></div>

<p>⚠️ 직접 만든 응용 문제로 연습해 보세요: ‘두 칸 모두 4자 이상일 때만 OK 활성’ 규칙을 넣으려면 어디를 고쳐야 할까요? 답: <strong>LoginFrame의 userpassChanged만</strong> 고치면 되고, Colleague 클래스들은 그대로예요.</p>
<blockquote><p>⭐ 정리: 여러 객체가 서로 직접 얽히지 않고 <strong>중재자 하나와만</strong> 통신하게 해서, 조정 로직을 한곳에 모으는 Mediator 패턴을 배웠어요.</p></blockquote>
<hr />

<h1 id="g-ch-11">Part 17. Observer: 상태 변화를 알려 준다</h1>
<h2 id="g-o1">17.1 Observer 패턴이란 ⭐ <small>p.308</small></h2>
<p>observer란 관찰(observe)하는 사람, 즉 <strong>‘관찰자’</strong>라는 뜻이에요. Observer 패턴에서는 <strong>관찰 대상의 상태가 변화하면 관찰자에게 알려요</strong>. 그래서 상태 변화에 따른 처리를 기술할 때 효과적이에요.</p>
<p>💡 유튜브 채널 ‘구독’을 떠올려 보세요. 구독자(Observer)는 채널(Subject)을 계속 들여다보지 않아요. 새 영상이 올라오면 채널이 구독자 모두에게 알림을 보내 줘요.</p>

<h2 id="g-o2">17.2 예제 프로그램 <small>p.308~313</small></h2>
<p>수를 많이 생성하는 객체를 관찰자가 관찰하고 그 값을 표시하는 단순한 프로그램이에요. 표시 방법은 관찰자마다 달라요. DigitObserver는 값을 <strong>숫자</strong>로, GraphObserver는 <strong>간단한 그래프</strong>(<code>*****</code>)로 표시해요.</p>
<div class="tw"><table>
<thead>
<tr><th>이름</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code>Observer</code></td><td>관찰자를 나타내는 <strong>인터페이스</strong></td></tr>
<tr><td><code>NumberGenerator</code></td><td>수를 생성하는 객체를 나타내는 <strong>추상 클래스</strong></td></tr>
<tr><td><code>RandomNumberGenerator</code></td><td>랜덤하게 수를 생성하는 클래스</td></tr>
<tr><td><code>DigitObserver</code></td><td>숫자로 수를 표시하는 클래스</td></tr>
<tr><td><code>GraphObserver</code></td><td>간이 그래프로 수를 표시하는 클래스</td></tr>
<tr><td><code>Main</code></td><td>동작 테스트용 클래스</td></tr>
</tbody>
</table></div>
<pre><code>┌──────────────────┐   Notifies ▶   ┌───────────────┐
│ NumberGenerator  │◇──────────────▶│ &lt;&lt;interface&gt;&gt; │
├──────────────────┤                 │   Observer    │
│ observers        │                 ├───────────────┤
├──────────────────┤                 │ update        │
│ addObserver      │                 └───────△───────┘
│ deleteObserver   │                         ┆ (구현)
│ notifyObservers  │              ┌──────────┴──────────┐
│ getNumber (추상)  │     ┌────────┴──────┐     ┌────────┴──────┐
│ execute   (추상)  │     │ DigitObserver │     │ GraphObserver │
└────────△─────────┘     │ update        │     │ update        │
         │                └───────────────┘     └───────────────┘
┌────────┴──────────────┐
│ RandomNumberGenerator │
│ random, number        │
│ getNumber, execute    │
└───────────────────────┘</code></pre>
<h3>Observer 인터페이스 (리스트 17-1)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">interface</span> Observer {
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> update(NumberGenerator generator);
}</code></pre>
<p>‘관찰자’를 나타내는 인터페이스예요. 구체적인 관찰자가 이 인터페이스를 구현해요. <code>update</code>를 호출하는 쪽은 수를 생성하는 NumberGenerator예요(generator = ‘생성하는 것’). update는 NumberGenerator가 <strong>‘내용이 갱신되었어요. 표시하는 쪽도 갱신해 주세요’</strong>라고 Observer에 전달하기 위한 메서드예요.</p>
<p>⚠️ 이 Observer는 예제용으로 만든 것이고, Java 라이브러리의 <code>java.util.Observer</code>와는 달라요. <code>java.util.Observer</code>는 <strong>비추천(deprecated)</strong> 인터페이스라 새 프로그램에는 쓰지 않아요. 📝</p>

<h3>NumberGenerator 클래스 (리스트 17-2) ⭐</h3>
<pre><code><span class="hl-kw">import</span> java.util.ArrayList;
<span class="hl-kw">import</span> java.util.List;

<span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">class</span> NumberGenerator {
    <span class="hl-com">// Observer를 저장한다</span>
    <span class="hl-kw">private</span> List&lt;Observer&gt; observers = <span class="hl-kw">new</span> ArrayList&lt;&gt;();

    <span class="hl-com">// Observer를 추가한다</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> addObserver(Observer observer) {
        observers.add(observer);
    }

    <span class="hl-com">// Observer를 제거한다</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> deleteObserver(Observer observer) {
        observers.remove(observer);
    }

    <span class="hl-com">// Observer에 통지한다</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> notifyObservers() {
        <span class="hl-kw">for</span> (Observer o: observers) {
            o.update(<span class="hl-kw">this</span>);
        }
    }

    <span class="hl-com">// 수를 취득한다</span>
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">int</span> getNumber();

    <span class="hl-com">// 수를 생성한다</span>
    <span class="hl-kw">public</span> <span class="hl-kw">abstract</span> <span class="hl-kw">void</span> execute();
}</code></pre><div class="tw"><table>
<thead>
<tr><th>요소</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code>abstract class</code></td><td>수를 생성하는 추상 클래스(📝 ‘추상’). 실제로 수를 생성하는 부분(execute)과 수를 얻는 부분(getNumber)은 하위 클래스에서 구현해야 하는 <strong>추상 메서드</strong>예요(subclass responsibility)</td></tr>
<tr><td><code>observers</code></td><td>NumberGenerator를 관찰하는 Observer들을 저장하는 필드. 형은 <code>List</code>, 실제 객체는 <code>ArrayList</code>예요(📝 ‘구현체 저장, List’)</td></tr>
<tr><td><code>addObserver</code> / <code>deleteObserver</code></td><td>Observer를 추가·제거</td></tr>
<tr><td><code>notifyObservers</code></td><td>모든 Observer에 ‘내용이 바뀌었으니 표시를 갱신하라’고 알려요. 저장된 Observer <strong>하나하나의 update</strong>를 호출하고, 인수로 <code>this</code>(관찰 대상 자신)를 넘겨요</td></tr>
</tbody>
</table></div>

<h3>RandomNumberGenerator 클래스 (리스트 17-3)</h3>
<pre><code><span class="hl-kw">import</span> java.util.Random;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> RandomNumberGenerator <span class="hl-kw">extends</span> NumberGenerator {
    <span class="hl-kw">private</span> Random random = <span class="hl-kw">new</span> Random();   <span class="hl-com">// 난수 생성기</span>
    <span class="hl-kw">private</span> <span class="hl-kw">int</span> number;                     <span class="hl-com">// 현재 수</span>

    <span class="hl-com">// 수를 취득한다</span>
    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">int</span> getNumber() {
        <span class="hl-kw">return</span> number;
    }

    <span class="hl-com">// 수를 생성한다</span>
    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> execute() {
        <span class="hl-kw">for</span> (<span class="hl-kw">int</span> i = <span class="hl-num">0</span>; i &lt; <span class="hl-num">20</span>; i++) {
            number = random.nextInt(<span class="hl-num">50</span>);
            notifyObservers();
        }
    }
}</code></pre>
<p>NumberGenerator의 하위 클래스로 난수를 생성해요. <code>random</code>에는 <code>java.util.Random</code> 인스턴스(난수 생성기), <code>number</code>에는 현재 난수 값이 저장돼요. <code>execute</code>는 난수(0~49)를 20개 만들고, <strong>만들 때마다 notifyObservers로 관찰자에게 통지</strong>해요. <code>nextInt(50)</code>은 0 이상, 인수로 지정한 수 미만의 정수를 반환해요.</p>

<h3>DigitObserver · GraphObserver 클래스 (리스트 17-4, 17-5)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> DigitObserver <span class="hl-kw">implements</span> Observer {
    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> update(NumberGenerator generator) {
        System.out.println(<span class="hl-str">"DigitObserver:"</span> + generator.getNumber());
        <span class="hl-kw">try</span> {
            Thread.sleep(<span class="hl-num">100</span>);
        } <span class="hl-kw">catch</span> (InterruptedException e) {
        }
    }
}

<span class="hl-kw">public</span> <span class="hl-kw">class</span> GraphObserver <span class="hl-kw">implements</span> Observer {
    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> update(NumberGenerator generator) {
        System.out.print(<span class="hl-str">"GraphObserver:"</span>);
        <span class="hl-kw">int</span> count = generator.getNumber();
        <span class="hl-kw">for</span> (<span class="hl-kw">int</span> i = <span class="hl-num">0</span>; i &lt; count; i++) {
            System.out.print(<span class="hl-str">"*"</span>);
        }
        System.out.println(<span class="hl-str">""</span>);
        <span class="hl-kw">try</span> {
            Thread.sleep(<span class="hl-num">100</span>);
        } <span class="hl-kw">catch</span> (InterruptedException e) {
        }
    }
}</code></pre>
<p>둘 다 Observer 인터페이스를 <strong>구현(implements)</strong>해요. update 안에서 인수로 받은 NumberGenerator의 <code>getNumber</code>로 수를 얻어 표시해요. 표시되는 모습을 잘 볼 수 있도록 <code>Thread.sleep</code>으로 속도를 늦췄어요.</p>

<h3>Main 클래스 (리스트 17-6)와 실행 결과</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> Main {
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> main(String[] args) {
        NumberGenerator generator = <span class="hl-kw">new</span> RandomNumberGenerator();
        Observer observer1 = <span class="hl-kw">new</span> DigitObserver();
        Observer observer2 = <span class="hl-kw">new</span> GraphObserver();
        generator.addObserver(observer1);
        generator.addObserver(observer2);
        generator.execute();
    }
}</code></pre><pre><code>DigitObserver:24
GraphObserver:************************
DigitObserver:23
GraphObserver:***********************
DigitObserver:39
GraphObserver:***************************************
(이하 생략)</code></pre>
<p>RandomNumberGenerator 인스턴스를 1개, 관찰자를 2개 만들어요. addObserver로 관찰자를 등록한 뒤 execute로 수를 생성해요. 수 하나마다 <strong>먼저 등록한 DigitObserver → GraphObserver</strong> 순서로 출력돼요.</p>

<h2 id="g-o3">17.3 Observer 패턴의 등장인물 ⭐ <small>p.314</small></h2>
<div class="tw"><table>
<thead>
<tr><th>역할</th><th>하는 일</th><th>교안 예제</th></tr>
</thead>
<tbody>
<tr><td><strong>Subject</strong>(관찰 대상)</td><td>‘관찰되는 대상’. Observer를 <strong>등록·삭제</strong>하는 메서드와 ‘현재 상태를 가져오는’ 메서드를 가짐</td><td><code>NumberGenerator</code></td></tr>
<tr><td><strong>ConcreteSubject</strong>(구체적인 관찰 대상)</td><td>구체적인 관찰 대상. 상태가 변경되면 <strong>등록된 Observer에 알림</strong></td><td><code>RandomNumberGenerator</code></td></tr>
<tr><td><strong>Observer</strong>(관찰자)</td><td>Subject로부터 ‘상태가 변화했어요’라고 전달받음. 전달받는 메서드가 <code>update</code></td><td><code>Observer</code> 인터페이스</td></tr>
<tr><td><strong>ConcreteObserver</strong>(구체적인 관찰자)</td><td>update가 호출되면 그 안에서 <strong>Subject의 현재 상태를 취득</strong></td><td><code>DigitObserver</code>, <code>GraphObserver</code></td></tr>
</tbody>
</table></div>
<pre><code>┌─────────────────┐   Notifies ▶   ┌──────────┐
│     Subject     │◇──────────────▶│ Observer │
│ observers       │                 │ update   │
│ addObserver     │                 └────△─────┘
│ deleteObserver  │                      │
│ notifyObservers │              ┌───────┴────────┐
│ getSubjectStatus│              │ConcreteObserver│
└───────△─────────┘              │ update         │
        │                         └────────────────┘
┌───────┴─────────┐
│ ConcreteSubject │
│ getSubjectStatus│
└─────────────────┘</code></pre>

<h2 id="g-o4">17.4 독자의 사고를 넓혀 주는 힌트 <small>p.315~318</small></h2>
<h3>여기에도 교환 가능성이 등장한다 ⭐</h3>
<p>디자인 패턴의 목적 중 하나는 클래스를 <strong>재사용 가능한 부품</strong>으로 만드는 거예요. Observer 패턴에는 상태를 가진 ConcreteSubject와 상태 변화를 통보받는 ConcreteObserver가 등장하고, 둘을 연결하는 것이 인터페이스(API)로서의 <strong>Subject와 Observer</strong>예요.</p>
<ul>
<li>RandomNumberGenerator는 지금 관찰하는 것이 DigitObserver인지 GraphObserver인지 모르고 신경 쓰지도 않아요. 다만 observers에 저장된 인스턴스가 <strong>Observer 인터페이스를 구현</strong>한다는 것, 즉 update를 호출할 수 있다는 것만 알아요.</li>
<li>DigitObserver도 관찰 대상이 RandomNumberGenerator인지 다른 XXXXNumberGenerator인지 신경 쓰지 않아요. NumberGenerator의 하위 클래스이고 getNumber를 가진다는 것만 알아요.</li>
</ul>
<blockquote><p>📝 ★ <strong>추상 클래스나 인터페이스를 사용하여 구상 클래스로부터 추상 메서드를 분리한다.</strong><br>★ <strong>인수로 인스턴스를 전달할 때나 필드로 인스턴스를 저장할 때는 구상 클래스형으로 하지 않고 추상 클래스나 인터페이스형으로 해 둔다.</strong><br>→ 이렇게 하면 구상 클래스 부분을 쉽게 교환할 수 있어요.</p></blockquote>

<h3>Observer의 순서 ⚠️</h3>
<p>예제의 notifyObservers는 <strong>먼저 등록한 Observer의 update가 먼저</strong> 호출돼요. 하지만 일반적으로 ConcreteObserver는 update가 호출되는 순서가 바뀌어도 문제가 없도록 설계해야 해요. ‘DigitObserver의 update 다음이 아니면 GraphObserver가 제대로 동작하지 않는다’ 같은 일은 없어야 해요. 각 클래스의 독립성이 유지되면 의존성의 혼란은 일어나지 않아요.</p>

<h3>Observer의 행위가 Subject에 영향을 미칠 때 ⚠️</h3>
<p>예제에서는 RandomNumberGenerator가 내부에서 데이터를 만들고 notifyObservers를 거쳐 update를 불렀어요. 일반적으로는 update를 부르는 계기가 다른 클래스에서 오기도 해요(예: GUI에서 사용자가 버튼을 누르는 이벤트). 그런데 그 계기가 <strong>해당 Observer 자신</strong>이면 조심해서 설계하지 않을 경우 메서드 호출이 영원히 계속될 수 있어요.</p>
<pre><code>Subject 상태 변화
  ↓
Observer로 통지
  ↓
Observer가 Subject의 메서드 호출
  ↓
그에 따라 Subject 상태 변화
  ↓
Observer로 통지
  ↓
…</code></pre>
<p>대책: 현재 통지 처리 중인지 아닌지를 <strong>Observer가 판단</strong>하거나, 통지하는 <strong>타이밍을 Subject가 고려</strong>해요.</p>

<h3>갱신을 위한 힌트 정보 다루기</h3>
<pre><code><span class="hl-kw">void</span> update(NumberGenerator generator);               <span class="hl-com">// (1)</span>
<span class="hl-kw">void</span> update(NumberGenerator generator, <span class="hl-kw">int</span> number);   <span class="hl-com">// (2)</span>
<span class="hl-kw">void</span> update(<span class="hl-kw">int</span> number);                              <span class="hl-com">// (3)</span></code></pre><div class="tw"><table>
<thead>
<tr><th>형태</th><th>넘겨주는 것</th><th>특징</th></tr>
</thead>
<tbody>
<tr><td>(1)</td><td>Subject만</td><td>Observer가 필요에 따라 Subject에서 정보를 얻음(예제 방식)</td></tr>
<tr><td>(2)</td><td>Subject + <strong>힌트 정보</strong>(갱신 정보 전체)</td><td>Observer가 정보를 얻어 오는 수고를 줄임. 다만 Subject가 Observer의 처리 내용을 <strong>의식</strong>하게 됨. 복잡한 프로그램에서는 어느 정도의 힌트를 줄지 잘 판단해야 함</td></tr>
<tr><td>(3)</td><td>힌트 정보만</td><td>예제에서는 동작하지만, 하나의 Observer가 <strong>여러 Subject를 관찰</strong>하면 부적절. 넘어온 수가 어느 Subject의 정보인지 모름</td></tr>
</tbody>
</table></div>

<h3>‘관찰’하기보다 ‘전달’받기를 기다린다</h3>
<p>observer의 본래 의미는 ‘관찰자’지만, 실제로 Observer 역은 능동적으로 관찰하지 않고 Subject 역에서 ‘알려 주는 것’을 <strong>수동적으로 기다려요</strong>. 그래서 <strong>Publish-Subscribe</strong> 패턴으로도 불려요. publish(발행)와 subscribe(구독)라는 표현이 더 실체에 맞을지도 몰라요.</p>

<h3>Model / View / Controller (MVC)</h3>
<p>MVC 구조에서 Model과 View의 관계는 Observer 패턴의 <strong>Subject와 Observer 관계</strong>에 대응해요. Model은 ‘표시 형식에 의존하지 않는 내부 모델’을 조작하는 부분, View는 Model을 ‘어떻게 보여 줄지’ 관리하는 부분이에요. 일반적으로 <strong>하나의 Model에 여러 View</strong>가 대응해요.</p>

<h2 id="g-o5">17.5 연습 문제 정리 <small>p.319~320</small></h2>
<ul>
<li><strong>문제 17-1</strong> 수가 점점 증가하는 <code>IncrementalNumberGenerator</code>(시작하는 수, 종료하는 수(포함 안 함), 증갓값) 만들기 → NumberGenerator를 상속해 getNumber와 execute만 구현. execute에서 <code>while (number &lt; end) { notifyObservers(); number += inc; }</code>. <code>new IncrementalNumberGenerator(10, 50, 5)</code>면 10, 15, …, 45가 표시돼요(그림 17-4).</li>
<li><strong>문제 17-2</strong> 새로운 ConcreteObserver를 자유롭게 만들어 Main에서 활용 → Observer를 구현하고 update에서 getNumber로 값을 얻어 원하는 방식으로 표시. NumberGenerator는 고칠 필요 없이 addObserver만 추가해요.</li>
</ul>

<h2 id="g-o6">17.6 관련 패턴과 학습 정리 <small>p.318</small></h2>
<div class="tw"><table>
<thead>
<tr><th>패턴</th><th>관계</th></tr>
</thead>
<tbody>
<tr><td>Mediator (part 16)</td><td>Mediator 역과 Colleague 역의 통신에 Observer 패턴을 쓰기도 해요. 둘 다 ‘상태 변화를 알린다’는 점은 비슷하지만 목적과 관점이 달라요. Mediator의 통지는 Colleague를 조정하려는 목적의 일부이고, Observer는 Subject의 상태 변화를 (여러) Observer에 <strong>통지하고 동기화</strong>하는 것에 주안점이 있어요</td></tr>
</tbody>
</table></div>

<blockquote><p>⭐ 정리: 객체의 상태 변화를 다른 객체에 알려 주는 Observer 패턴을 배웠어요.</p></blockquote>
<hr />

<h1 id="g-ch-12">Part 18. Memento: 상태를 저장한다</h1>
<h2 id="g-m1">18.1 Memento 패턴이란 ⭐ <small>p.322</small></h2>
<p>텍스트 에디터에서 실수로 필요한 텍스트를 지워도 <strong>실행 취소(undo)</strong>를 쓰면 지우기 전 상태로 되돌릴 수 있어요. 반복하면 얼마든지 과거로 되돌릴 수 있어요.</p>
<p>객체지향 프로그램으로 실행 취소를 만들려면 인스턴스가 가진 정보를 저장해 두어야 해요. 저장만으로는 안 되고, <strong>저장해 둔 정보로 인스턴스를 원래 상태로 복원</strong>할 수 있어야 해요.</p>
<p>그런데 복원하려면 인스턴스 내부 정보에 자유롭게 접근할 수 있어야 해요. 부주의하게 접근을 허락하면 그 클래스의 내부 구조에 의존하는 코드가 프로그램 곳곳에 흩어져 클래스를 수정하기 곤란해져요. 이것을 <strong>캡슐화의 파괴</strong>라고 해요.</p>
<blockquote><p>⭐ 인스턴스의 상태를 나타내는 역할을 도입해, <strong>캡슐화의 파괴에 빠지지 않고 저장과 복원</strong>을 하는 것이 Memento 패턴이에요.</p></blockquote>
<p>Memento 패턴으로 할 수 있는 일: <strong>실행 취소(undo) · 다시 실행(redo) · 작업 이력 작성(history) · 현재 상태 저장(snapshot)</strong></p>
<p>memento는 <strong>‘기념품’, ‘유품’, ‘추억거리’</strong>라는 뜻이에요. 서랍에서 추억의 사진을 찾으면 그 시절로 돌아간 기분이 들죠. Memento 패턴도 어느 시점의 인스턴스 상태를 확실하게 기록해 두고, 나중에 그 시점의 상태로 되돌려 줘요.</p>

<h2 id="g-m2">18.2 예제 프로그램: 과일 모으기 주사위 게임 <small>p.322~331</small></h2>
<ul>
<li>게임은 자동으로 진행되고, 주인공이 던진 주사위 수가 다음 상태를 결정해요.</li>
<li>좋은 수 → 돈이 늘어남 · 나쁜 수 → 돈이 줄어듦 · 특히 좋은 수 → 과일을 받음 · 돈이 없어지면 종료</li>
</ul>
<p>돈이 모였을 때 미래를 위해 Memento 인스턴스를 만들어 ‘현재 상태’를 <strong>저장(save)</strong>해요. 저장할 것은 현재 가진 <strong>돈과 과일</strong>이에요. 돈이 계속 줄어들면 종료되지 않도록 저장해 둔 Memento로 이전 상태를 <strong>복원(restore)</strong>해요.</p>
<div class="tw"><table>
<thead>
<tr><th>패키지</th><th>이름</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td>game</td><td><code>Memento</code></td><td>Gamer의 상태를 나타내는 클래스</td></tr>
<tr><td>game</td><td><code>Gamer</code></td><td>게임을 하는 주인공. Memento의 인스턴스를 생성</td></tr>
<tr><td>이름 없음</td><td><code>Main</code></td><td>게임을 진행. Memento의 인스턴스를 저장해 두고, 필요에 따라 Gamer의 상태를 복원</td></tr>
</tbody>
</table></div>
<pre><code>                          ┌──────────── game ─────────────┐
┌──────┐   Requests ▶      │  ┌──────────────────┐         │
│ Main │──────────────────▶│  │      Gamer       │         │
└──◇───┘                   │  │ -money -fruits   │         │
   │                       │  │ -random          │         │
   │                       │  │ -fruitsName(static)│       │
   │                       │  │ +getMoney +bet   │         │
   │                       │  │ +createMemento   │         │
   │                       │  │ +restoreMemento  │         │
   │                       │  │ +toString -getFruit│       │
   │                       │  └────────┬─────────┘         │
   │                       │           │ Creates ▼         │
   │                       │  ┌────────▼─────────┐         │
   └──────────────────────▶│  │     Memento      │         │
                           │  │ -money -fruits   │         │
                           │  │ +getMoney        │         │
                           │  │ ~Memento ~addFruit│        │
                           │  └──────────────────┘         │
                           └───────────────────────────────┘
  (+ public, - private, ~ 접근 제한자 없음(default))</code></pre>
<h3>Memento 클래스 (리스트 18-1) ⭐</h3>
<pre><code><span class="hl-kw">package</span> game;

<span class="hl-kw">import</span> java.util.ArrayList;
<span class="hl-kw">import</span> java.util.List;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> Memento {
    <span class="hl-kw">private</span> <span class="hl-kw">int</span> money;               <span class="hl-com">// 소지금</span>
    <span class="hl-kw">private</span> List&lt;String&gt; fruits;     <span class="hl-com">// 과일</span>

    <span class="hl-com">// 소지금을 얻는다(narrow interface)</span>
    <span class="hl-kw">public</span> <span class="hl-kw">int</span> getMoney() {
        <span class="hl-kw">return</span> money;
    }

    <span class="hl-com">// 생성자(wide interface)</span>
    Memento(<span class="hl-kw">int</span> money) {
        <span class="hl-kw">this</span>.money = money;
        <span class="hl-kw">this</span>.fruits = <span class="hl-kw">new</span> ArrayList&lt;&gt;();
    }

    <span class="hl-com">// 과일을 추가한다(wide interface)</span>
    <span class="hl-kw">void</span> addFruit(String fruit) {
        fruits.add(fruit);
    }

    <span class="hl-com">// 과일을 얻는다(wide interface)</span>
    List&lt;String&gt; getFruits() {
        <span class="hl-kw">return</span> <span class="hl-kw">new</span> ArrayList&lt;&gt;(fruits);
    }
}</code></pre>
<ul>
<li>주인공(Gamer)의 상태를 나타내는 클래스예요. Memento와 Gamer는 공통 패키지 <code>game</code>에 넣어요.</li>
<li>필드는 <code>money</code>(현재 소지금)와 <code>fruits</code>(현재 가진 과일). <code>getMoney</code>는 현재 소지금을 얻는 메서드예요.</li>
<li>⭐ <strong>Memento의 생성자에는 public이 없어요.</strong> 그래서 아무나 인스턴스를 만들 수 없고, 같은 패키지(game)의 클래스에서만 쓸 수 있어요. 구체적으로 Memento 인스턴스는 game 패키지의 Gamer가 만들어요.</li>
<li><code>addFruit</code>도 public이 아니에요. 과일을 추가할 수 있는 건 같은 패키지의 클래스뿐이라 <strong>game 패키지 외부에서 Memento 내부를 변경할 수 없어요</strong>.</li>
<li>💡 <code>getFruits</code>는 <code>new ArrayList&lt;&gt;(fruits)</code>로 <strong>복사본</strong>을 돌려줘요. 받은 쪽이 리스트를 바꿔도 저장된 스냅샷은 그대로예요.</li>
</ul>

<h3>Gamer 클래스 (리스트 18-2)</h3>
<pre><code><span class="hl-kw">package</span> game;

<span class="hl-kw">import</span> java.util.ArrayList;
<span class="hl-kw">import</span> java.util.List;
<span class="hl-kw">import</span> java.util.Random;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> Gamer {
    <span class="hl-kw">private</span> <span class="hl-kw">int</span> money;                                  <span class="hl-com">// 소지금</span>
    <span class="hl-kw">private</span> List&lt;String&gt; fruits = <span class="hl-kw">new</span> ArrayList&lt;&gt;();    <span class="hl-com">// 과일</span>
    <span class="hl-kw">private</span> Random random = <span class="hl-kw">new</span> Random();               <span class="hl-com">// 난수 생성기</span>
    <span class="hl-kw">private</span> <span class="hl-kw">static</span> String[] fruitsName = {              <span class="hl-com">// 과일 이름 표</span>
        <span class="hl-str">"사과"</span>, <span class="hl-str">"포도"</span>, <span class="hl-str">"바나나"</span>, <span class="hl-str">"오렌지"</span>,
    };

    <span class="hl-kw">public</span> Gamer(<span class="hl-kw">int</span> money) {
        <span class="hl-kw">this</span>.money = money;
    }

    <span class="hl-kw">public</span> <span class="hl-kw">int</span> getMoney() {
        <span class="hl-kw">return</span> money;
    }

    <span class="hl-com">// 내기한다 … 게임 진행</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> bet() {
        <span class="hl-kw">int</span> dice = random.nextInt(<span class="hl-num">6</span>) + <span class="hl-num">1</span>;   <span class="hl-com">// 주사위를 던진다</span>
        <span class="hl-kw">if</span> (dice == <span class="hl-num">1</span>) {
            money += <span class="hl-num">100</span>;                   <span class="hl-com">// 1의 눈 … 소지금이 증가한다</span>
            System.out.println(<span class="hl-str">"소지금이 증가했습니다."</span>);
        } <span class="hl-kw">else</span> <span class="hl-kw">if</span> (dice == <span class="hl-num">2</span>) {
            money /= <span class="hl-num">2</span>;                     <span class="hl-com">// 2의 눈 … 소지금이 절반이 된다</span>
            System.out.println(<span class="hl-str">"소지금이 절반으로 줄었습니다."</span>);
        } <span class="hl-kw">else</span> <span class="hl-kw">if</span> (dice == <span class="hl-num">6</span>) {
            String f = getFruit();          <span class="hl-com">// 6의 눈 … 과일을 받는다</span>
            System.out.println(<span class="hl-str">"과일("</span> + f + <span class="hl-str">")를 받았습니다."</span>);
            fruits.add(f);
        } <span class="hl-kw">else</span> {
            System.out.println(<span class="hl-str">"변동 사항이 없습니다."</span>);   <span class="hl-com">// 그 밖의 눈</span>
        }
    }

    <span class="hl-com">// 스냅샷을 찍는다</span>
    <span class="hl-kw">public</span> Memento createMemento() {
        Memento m = <span class="hl-kw">new</span> Memento(money);
        <span class="hl-kw">for</span> (String f: fruits) {
            <span class="hl-kw">if</span> (f.startsWith(<span class="hl-str">"맛있는 "</span>)) {   <span class="hl-com">// 과일은 맛있는 것만 저장한다</span>
                m.addFruit(f);
            }
        }
        <span class="hl-kw">return</span> m;
    }

    <span class="hl-com">// 복원한다</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> restoreMemento(Memento memento) {
        <span class="hl-kw">this</span>.money = memento.getMoney();
        <span class="hl-kw">this</span>.fruits = memento.getFruits();
    }

    <span class="hl-com">@Override</span>
    <span class="hl-kw">public</span> String toString() {
        <span class="hl-kw">return</span> <span class="hl-str">"[money = "</span> + money + <span class="hl-str">", fruits = "</span> + fruits + <span class="hl-str">"]"</span>;
    }

    <span class="hl-com">// 과일을 하나 얻는다</span>
    <span class="hl-kw">private</span> String getFruit() {
        String f = fruitsName[random.nextInt(fruitsName.length)];
        <span class="hl-kw">if</span> (random.nextBoolean()) {
            <span class="hl-kw">return</span> <span class="hl-str">"맛있는 "</span> + f;
        } <span class="hl-kw">else</span> {
            <span class="hl-kw">return</span> f;
        }
    }
}</code></pre><div class="tw"><table>
<thead>
<tr><th>메서드</th><th>하는 일</th></tr>
</thead>
<tbody>
<tr><td><code>bet</code>(내기하다)</td><td>게임의 중심. 파산하지 않았다면 주사위를 던지고 그 눈에 따라 소지금과 과일 개수를 바꿔요. 1 → +100, 2 → 절반, 6 → 과일, 그 밖 → 변동 없음</td></tr>
<tr><td><code>createMemento</code></td><td>현재 상태를 저장(<strong>스냅샷을 찍는</strong>) 메서드. 현 시점의 소지금과 과일로 Memento를 하나 만들어 반환해요. 사진을 찍듯 현재 상태를 Memento에 넣어 둔 것. 과일은 <strong>‘맛있는’ 것만</strong> 저장해요</td></tr>
<tr><td><code>restoreMemento</code></td><td>createMemento와 반대로 실행을 취소(undo)해요. 주어진 Memento로 자신의 상태를 복원해요. 게임에서 ‘부활의 주문’을 외우는 것과 같아요</td></tr>
</tbody>
</table></div>

<h3>Main 클래스 (리스트 18-3)</h3>
<pre><code><span class="hl-kw">import</span> game.Memento;
<span class="hl-kw">import</span> game.Gamer;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> Main {
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> main(String[] args) {
        Gamer gamer = <span class="hl-kw">new</span> Gamer(<span class="hl-num">100</span>);                 <span class="hl-com">// 최초 소지금은 100</span>
        Memento memento = gamer.createMemento();      <span class="hl-com">// 최초 상태를 저장해 둔다</span>

        <span class="hl-kw">for</span> (<span class="hl-kw">int</span> i = <span class="hl-num">0</span>; i &lt; <span class="hl-num">100</span>; i++) {
            System.out.println(<span class="hl-str">"==== "</span> + i);
            System.out.println(<span class="hl-str">"상태:"</span> + gamer);

            gamer.bet();                               <span class="hl-com">// 게임을 진행한다</span>

            System.out.println(<span class="hl-str">"소지금은 "</span> + gamer.getMoney() + <span class="hl-str">"원이 되었습니다."</span>);

            <span class="hl-com">// Memento 취급 방법 결정</span>
            <span class="hl-kw">if</span> (gamer.getMoney() &gt; memento.getMoney()) {
                System.out.println(<span class="hl-str">"※많이 늘었으니 현재 상태를 저장하자!"</span>);
                memento = gamer.createMemento();
            } <span class="hl-kw">else</span> <span class="hl-kw">if</span> (gamer.getMoney() &lt; memento.getMoney() / <span class="hl-num">2</span>) {
                System.out.println(<span class="hl-str">"※많이 줄었으니 이전 상태를 복원하자!"</span>);
                gamer.restoreMemento(memento);
            }

            <span class="hl-kw">try</span> {                                      <span class="hl-com">// 잠시 대기</span>
                Thread.sleep(<span class="hl-num">1000</span>);
            } <span class="hl-kw">catch</span> (InterruptedException e) {
            }
            System.out.println();
        }
    }
}</code></pre>
<p>변수 <code>memento</code>에는 ‘어떤 시점의 Gamer 상태’가 저장돼요. 운 좋게 소지금이 늘어나면 createMemento로 현재 상태를 저장하고, 소지금이 (저장된 돈의 절반 미만으로) 부족해지면 restoreMemento에 memento를 넘겨 소지금을 원래대로 되돌려요.</p>
<pre><code>==== 10
상태:[money = 300, fruits = []]
소지금이 증가했습니다.
소지금은 400원이 되었습니다.
※많이 늘었으니 현재 상태를 저장하자!          ← Memento 작성
(중략)
==== 27
상태:[money = 400, fruits = [맛있는 사과, 맛있는 사과, 맛있는 오렌지, 맛있는 사과]]
소지금이 절반으로 줄었습니다.
소지금은 200원이 되었습니다.
※많이 줄었으니 이전 상태를 복원하자!          ← Memento에 의한 상태 복원

==== 28
상태:[money = 400, fruits = [맛있는 사과, 맛있는 사과, 맛있는 오렌지]]</code></pre>
<p>💡 시퀀스 다이어그램(그림 18-2): Main → Gamer.createMemento → (Gamer가) new Memento, addFruit → Main에 반환. 나중에 Main → Gamer.restoreMemento(memento).</p>

<h2 id="g-m3">18.3 Memento 패턴의 등장인물 ⭐ <small>p.331~332</small></h2>
<div class="tw"><table>
<thead>
<tr><th>역할</th><th>하는 일</th><th>교안 예제</th></tr>
</thead>
<tbody>
<tr><td><strong>Originator</strong>(작성자)</td><td>현재 상태를 저장하고 싶을 때 Memento를 만들고, 이전 Memento를 넘겨받으면 그 Memento를 만든 시점의 상태로 되돌림</td><td><code>Gamer</code></td></tr>
<tr><td><strong>Memento</strong>(기념품)</td><td>Originator의 내부 정보를 정리. 내부 정보를 가지고 있지만 누구에게나 공개하지는 않음</td><td><code>Memento</code></td></tr>
<tr><td><strong>Caretaker</strong>(관리인)</td><td>현재 상태를 저장하고 싶을 때 Originator에 요청. 받은 Memento를 미래에 대비해 저장해 둠. 좁은 인터페이스만 쓸 수 있어 Memento를 <strong>한 덩어리의 블랙박스로 통째로 보관</strong>만 함</td><td><code>Main</code></td></tr>
</tbody>
</table></div>

<h3>두 종류의 인터페이스(API) ⭐</h3>
<div class="tw"><table>
<thead>
<tr><th>구분</th><th>뜻</th><th>누가 쓰나</th><th>예제</th></tr>
</thead>
<tbody>
<tr><td><strong>wide interface</strong>(넓은)</td><td>오브젝트의 상태를 되돌리는 데 필요한 정보를 모두 얻을 수 있는 메서드 집합. 내부 상태를 드러냄</td><td><strong>Originator</strong>뿐</td><td>생성자 <code>Memento</code>, <code>addFruit</code>, <code>getFruits</code> (default)</td></tr>
<tr><td><strong>narrow interface</strong>(좁은)</td><td>외부 Caretaker에 보여 주는 것. 할 수 있는 일에 한계가 있어 내부 상태가 외부에 공개되는 것을 방지</td><td>Caretaker</td><td><code>getMoney</code> (public)</td></tr>
</tbody>
</table></div>

<p>이 두 인터페이스를 구별해 사용함으로써 객체의 <strong>캡슐화 파괴를 막을 수 있어요</strong>. Originator와 Memento는 넓은 인터페이스로(매우 친밀한 관계), Caretaker와 Memento는 좁은 인터페이스로 연결돼요. Memento는 Caretaker에 대해 정보를 은폐해요.</p>
<pre><code>┌───────────┐   Requests ▶    ┌────────── package ──────────┐
│ Caretaker │────────────────▶│  ┌────────────────┐         │
└─────◇─────┘                 │  │   Originator   │         │
      │                       │  │ createMemento  │         │
      │                       │  │ restoreMemento │         │
      │                       │  └───────┬────────┘         │
      │                       │          │ Creates ▼        │
      │                       │  ┌───────▼────────────────┐ │
      └──────────────────────▶│  │        Memento         │ │
                              │  │ &lt;&lt;wide interface&gt;&gt;     │ │
                              │  │ ~getProtectedInfo      │ │
                              │  │ &lt;&lt;narrow interface&gt;&gt;   │ │
                              │  │ +getPublicInfo         │ │
                              │  └────────────────────────┘ │
                              └─────────────────────────────┘</code></pre>

<h2 id="g-m4">18.4 독자의 사고를 넓혀 주는 힌트 <small>p.333~336</small></h2>
<h3>두 개의 인터페이스(API)와 액세스 제어 ⭐</h3>
<p>두 인터페이스를 실현하려고 예제는 Java의 <strong>접근 제한자</strong>를 썼어요.</p>
<div class="tw"><table>
<thead>
<tr><th>접근 제한자</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code>public</code></td><td>모든 클래스에서 접근할 수 있다</td></tr>
<tr><td><code>protected</code></td><td>그 패키지 및 하위 클래스에서 접근할 수 있다</td></tr>
<tr><td>default(없음)</td><td>그 패키지에서만 접근할 수 있다</td></tr>
<tr><td><code>private</code></td><td>그 클래스에서만 접근할 수 있다</td></tr>
</tbody>
</table></div>
<div class="tw"><table>
<thead>
<tr><th>Memento의 요소</th><th>접근 제한자</th><th>누구에게 보이나?</th></tr>
</thead>
<tbody>
<tr><td><code>money</code></td><td>private</td><td>Memento 클래스</td></tr>
<tr><td><code>fruits</code></td><td>private</td><td>Memento 클래스</td></tr>
<tr><td><code>getMoney</code></td><td>public</td><td>Memento, Gamer, <strong>Main</strong></td></tr>
<tr><td>생성자 <code>Memento</code></td><td>default(없음)</td><td>Memento, Gamer</td></tr>
<tr><td><code>addFruit</code></td><td>default(없음)</td><td>Memento, Gamer</td></tr>
</tbody>
</table></div>

<p>public이 붙어 있는데 ‘좁다’는 게 이상하게 들릴 수 있어요. 여기서 ‘좁다’는 <strong>내부 상태를 조작할 수 있는 정도가 적다</strong>는 뜻이에요. Memento에서 public은 getMoney 하나뿐이고, 할 수 있는 일은 소지금을 얻는 것뿐이에요.</p>
<p>Caretaker인 Main은 game 패키지에 속하지 않으므로 getMoney밖에 쓸 수 없어요. Main은 Memento의 내용을 마음대로 바꿀 수 없고, 할 수 있는 일은 소지금을 얻는 것과 Memento 인스턴스를 변수 등에 저장해 두는 것뿐이에요. 생성자도 보이지 않으니 다음 코드는 <strong>컴파일 에러</strong>예요.</p>
<pre><code><span class="hl-kw">new</span> Memento(<span class="hl-num">100</span>)   <span class="hl-com">// ✗ Main에서는 컴파일 에러: Memento(int) is not public in Memento</span></code></pre>
<p>Main은 Memento가 필요하면 createMemento를 불러 ‘현재 상태를 저장하고 싶으니 Memento를 만들어 주세요’라고 Gamer에 부탁하는 수밖에 없어요. 이렇게 접근 제한을 이용하면 ‘이 클래스에는 이 메서드를 보여 주지만 저 클래스에는 보여 주지 않는다’를 프로그램으로 표현할 수 있어요. (대규모 프로그램에서는 Java 모듈과 조합해 더 세밀하게 제한하기도 해요.)</p>

<h3>Memento를 몇 개 가질까?</h3>
<p>예제의 Main은 Memento를 하나만 가졌어요. 배열 등으로 <strong>여러 개</strong> 가지면 다양한 시점의 상태를 저장해 둘 수 있어요(여러 단계 undo).</p>
<h3>Memento의 유효기한은?</h3>
<p>메모리에서만 보관하면 큰 문제가 없지만, 연습 문제 18-4처럼 <strong>파일로 영속 저장</strong>하면 ‘유효기한’이 문제가 돼요. 저장 후 프로그램 버전이 올라가면 예전 Memento와 맞지 않을 우려가 있어요.</p>
<h3>Caretaker 역할과 Originator 역할을 나누는 이유</h3>
<p>‘undo가 필요하면 Originator에 그 기능을 넣으면 되지 않을까?’ 싶을 수 있어요. 하지만 Caretaker는 <strong>언제</strong> 스냅샷을 찍을지·undo할지 결정하고 Memento를 저장해요. Originator는 Memento를 <strong>만들고</strong> 주어진 Memento로 자신을 되돌려요. 이렇게 역할을 분담해 두면 다음처럼 바꾸고 싶을 때도 <strong>Originator를 변경할 필요가 전혀 없어요</strong>.</p>
<ul>
<li>여러 단계의 실행 취소를 할 수 있게 바꾸고 싶다</li>
<li>실행 취소뿐 아니라 현재 상태를 파일에 저장하고 싶다</li>
</ul>

<h2 id="g-m5">18.5 연습 문제 정리 <small>p.337~338</small></h2>
<ul>
<li><strong>문제 18-1</strong> Caretaker가 Memento를 자유롭게 조작할 수 있다면? → 저장된 상태가 망가질 수 있고, Caretaker가 내부 구조에 의존하게 돼(캡슐화의 파괴) Originator·Memento를 고칠 때 Caretaker도 고쳐야 해요.</li>
<li><strong>문제 18-2</strong> 저장할 정보가 많아 메모리·디스크가 부족하다면? → 전체가 아니라 <strong>달라진 부분(증분)만</strong> 저장하는 Memento를 생각해요(GoF 책 참고).</li>
<li><strong>문제 18-3</strong> <code>int number</code>를 Memento는 읽고 쓰고, Gamer는 읽기만, Main은 둘 다 못 하게 → 필드는 <code>private</code>, 읽기 메서드는 접근 제한자 없음(default), 쓰기 메서드는 두지 않기.</li>
<li><strong>문제 18-4</strong> <code>saveToFile(String filename, Memento memento)</code>와 <code>loadFromFile(String filename)</code>을 Memento의 클래스 메서드로 만들고, 시작할 때 game.dat이 없으면 100원부터, 있으면 그 상태부터. 소지금이 ‘상당히’ 늘면 game.dat에 저장.</li>
</ul>
<p>⚠️ Java 인스턴스를 파일에 보존할 때 <strong>직렬화(serialization)</strong>가 자주 쓰이지만, 신뢰할 수 없는 데이터를 복원할 때 보안상 큰 문제를 일으킬 수 있어요(<code>java.io.Serializable</code> 문서, Secure Coding Guidelines for Java SE 참고). 『Effective Java』에는 ‘새로운 시스템에서 Java 직렬화를 사용할 이유는 없다’라고까지 적혀 있어요. 문제 18-4 해답은 직렬화 대신 Memento 정보를 <strong>줄 바꿈으로 구분한 문자열</strong>로 저장해요.</p>

<h2 id="g-m6">18.6 관련 패턴과 학습 정리 <small>p.335~336</small></h2>
<div class="tw"><table>
<thead>
<tr><th>패턴</th><th>관계</th></tr>
</thead>
<tbody>
<tr><td>Command (part 22)</td><td>Command 패턴으로 명령을 처리할 때 Memento로 실행 취소(undo)나 다시 실행(redo)을 할 수 있어요</td></tr>
<tr><td>Prototype (part 6)</td><td>Memento는 스냅샷과 undo를 위해 현재 상태를 저장하며 <strong>복원에 필요한 정보만</strong> 저장해요. Prototype은 현재 인스턴스와 같은 상태의 다른 인스턴스를 만들고, <strong>내용이 모두 복사</strong>돼요</td></tr>
<tr><td>State (part 19)</td><td>Memento에서는 <strong>인스턴스</strong>가 ‘상태’를 나타내요. State에서는 <strong>클래스</strong>가 ‘상태’를 나타내요</td></tr>
</tbody>
</table></div>

<blockquote><p>⭐ 정리: 현재 객체의 상태를 기록하고 저장하기 위한 Memento 패턴을 배웠어요. 객체 내부 상태를 최대한 공개하지 않고 상태를 저장하는 방법도 생각했어요. Caretaker는 Originator에 부탁해 ‘현재 상태’를 나타내는 Memento를 만들고(기념 사진을 찰칵), 내부는 모른 채 소중히 보관했다가 필요할 때 Originator에 넘겨 확실하게 복원해요. 정보를 보이게/보이지 않게 하려고 <code>public</code>, <code>protected</code>, <code>private</code> 등으로 접근을 제한하는 방법도 확인했어요.</p></blockquote>
<hr />

<h1 id="g-ch-13">Part 20. Flyweight: 같은 것은 공유해서 낭비를 없앤다</h1>
<h2 id="g-f1">20.1 Flyweight 패턴이란 ⭐ <small>p.364</small></h2>
<p>flyweight는 복싱에서 가장 체중이 가벼운 체급인 <strong>‘플라이급’</strong>이에요. 이 패턴은 객체를 <strong>‘가볍게’</strong> 만들기 위한 거예요.</p>
<p>오브젝트는 컴퓨터 안에 가상으로 존재하니 실제 무게가 있는 건 아니에요. 여기서 말하는 무게는 <strong>‘메모리 사용량’</strong>이에요. 메모리를 많이 쓰는 객체는 ‘무겁다’, 적게 쓰는 객체는 ‘가볍다’고 표현해요.</p>
<p><code>new Something()</code>을 하면 그 인스턴스를 유지하기 위해 메모리가 확보돼요. 인스턴스가 많이 필요해서 new를 잔뜩 쓰면 메모리 사용량이 커져요.</p>
<blockquote><p>⭐ Flyweight를 한 줄로: <strong>‘인스턴스를 최대한 공유하고 쓸데없이 new하지 않는다’</strong>. 필요할 때 항상 new하는 게 아니라, 이미 만든 인스턴스를 쓸 수 있다면 그걸 공유해서 사용해요.</p></blockquote>
<p>💡 표지 그림처럼 <code>Mississippi</code>의 11글자는 실제로는 <strong>M, i, s, p 네 개</strong>의 글자 객체를 돌려 쓰면 충분해요.</p>

<h2 id="g-f2">20.2 예제 프로그램 <small>p.364~372</small></h2>
<p>무거운 인스턴스를 만드는 클래스로 ‘큰 문자’를 표현하는 클래스를 생각해요. 숫자 '0'~'9'와 '-'의 큰 문자 모양을 <code>.</code>, <code>#</code>으로 그린 텍스트 파일(big0.txt ~ big9.txt, big-.txt)로 준비했어요.</p>
<pre><code>big3.txt
....######......
..##......##....
..........##....
......####......
..........##....
..##......##....
....######......
................</code></pre><div class="tw"><table>
<thead>
<tr><th>이름</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code>BigChar</code></td><td>‘큰 문자’를 나타내는 클래스</td></tr>
<tr><td><code>BigCharFactory</code></td><td>BigChar의 인스턴스를 <strong>공유하면서 생성</strong>하는 클래스</td></tr>
<tr><td><code>BigString</code></td><td>BigChar를 모아서 만든 ‘큰 문자열’을 나타내는 클래스</td></tr>
<tr><td><code>Main</code></td><td>동작 테스트용 클래스</td></tr>
</tbody>
</table></div>
<pre><code>           Uses ▶ ┌─────────────┐
       ┌────────▶│   BigChar   │
       │          │ -charname   │
       │          │ -fontdata   │
       │          │ print       │
       │          └──────△──────┘
       │                 │ Creates ▲
       │          ┌──────◇─────────────┐
       │          │  BigCharFactory    │
       │          │ -pool              │
       │          │ -singleton (static)│
       │          │ -BigCharFactory    │
       │          │ getInstance (static)│
       │          │ getBigChar         │
       │          └──────△─────────────┘
       │                 │ Uses ▲
       │          ┌──────┴──────┐  ◀ Uses  ┌──────┐
       └─────────◇│  BigString  │◀─────────│ Main │
                  │ -bigchars   │          └──────┘
                  │ print       │
                  └─────────────┘</code></pre>
<h3>BigChar 클래스 (리스트 20-12)</h3>
<pre><code><span class="hl-kw">import</span> java.io.IOException;
<span class="hl-kw">import</span> java.nio.file.Files;
<span class="hl-kw">import</span> java.nio.file.Path;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> BigChar {
    <span class="hl-com">// 문자의 이름</span>
    <span class="hl-kw">private</span> <span class="hl-kw">char</span> charname;
    <span class="hl-com">// 큰 문자를 표현하는 문자열('#' '.' '\n'으로 이루어진 열)</span>
    <span class="hl-kw">private</span> String fontdata;

    <span class="hl-com">// 생성자</span>
    <span class="hl-kw">public</span> BigChar(<span class="hl-kw">char</span> charname) {
        <span class="hl-kw">this</span>.charname = charname;
        <span class="hl-kw">try</span> {
            String filename = <span class="hl-str">"big"</span> + charname + <span class="hl-str">".txt"</span>;
            StringBuilder sb = <span class="hl-kw">new</span> StringBuilder();
            <span class="hl-kw">for</span> (String line: Files.readAllLines(Path.of(filename))) {
                sb.append(line);
                sb.append(<span class="hl-str">"\n"</span>);
            }
            <span class="hl-kw">this</span>.fontdata = sb.toString();
        } <span class="hl-kw">catch</span> (IOException e) {
            <span class="hl-kw">this</span>.fontdata = charname + <span class="hl-str">"?"</span>;
        }
    }

    <span class="hl-com">// 큰 문자를 표시한다</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> print() {
        System.out.print(fontdata);
    }
}</code></pre>
<ul>
<li>생성자에서 인수로 받은 문자의 큰 문자 버전을 만들어 <code>fontdata</code>에 저장해요. 파일 이름은 문자 앞에 "big", 뒤에 ".txt"를 붙여 만들어요('3' → "big3.txt").</li>
<li>파일이 없으면 문자 뒤에 "?"를 붙인 것(예: "3?")을 폰트 데이터로 써요.</li>
<li>이 클래스에는 ‘공유’와 관련된 코드가 아직 없어요. 공유를 제어하는 건 BigCharFactory예요.</li>
</ul>

<h3>BigCharFactory 클래스 (리스트 20-13) ⭐</h3>
<pre><code><span class="hl-kw">import</span> java.util.HashMap;
<span class="hl-kw">import</span> java.util.Map;

<span class="hl-kw">public</span> <span class="hl-kw">class</span> BigCharFactory {
    <span class="hl-com">// 이미 만든 BigChar 인스턴스를 관리</span>
    <span class="hl-kw">private</span> Map&lt;String,BigChar&gt; pool = <span class="hl-kw">new</span> HashMap&lt;&gt;();
    <span class="hl-com">// Singleton 패턴</span>
    <span class="hl-kw">private</span> <span class="hl-kw">static</span> BigCharFactory singleton = <span class="hl-kw">new</span> BigCharFactory();

    <span class="hl-com">// 생성자</span>
    <span class="hl-kw">private</span> BigCharFactory() {
    }

    <span class="hl-com">// 유일한 인스턴스를 얻는다</span>
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> BigCharFactory getInstance() {
        <span class="hl-kw">return</span> singleton;
    }

    <span class="hl-com">// BigChar 인스턴스 생성(공유)</span>
    <span class="hl-kw">public</span> <span class="hl-kw">synchronized</span> BigChar getBigChar(<span class="hl-kw">char</span> charname) {
        BigChar bc = pool.get(String.valueOf(charname));
        <span class="hl-kw">if</span> (bc == <span class="hl-kw">null</span>) {
            <span class="hl-com">// 여기서 BigChar 인스턴스를 생성</span>
            bc = <span class="hl-kw">new</span> BigChar(charname);
            pool.put(String.valueOf(charname), bc);
        }
        <span class="hl-kw">return</span> bc;
    }
}</code></pre>
<div class="tw"><table>
<thead>
<tr><th>요소</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code>pool</code></td><td>기존에 만든 BigChar 인스턴스를 관리해요. pool은 수영장 풀처럼 무언가 모여 있는 장소예요. 형은 <code>Map&lt;String,BigChar&gt;</code>(String→BigChar 대응), 실제 객체는 <code>HashMap</code>이에요. <code>put</code>으로 키에 값을 대응시키고 <code>get</code>으로 키에 대응하는 값을 얻어요</td></tr>
<tr><td>키 만들기</td><td>문자 '3'의 BigChar를 얻고 싶으면 <code>String.valueOf('3')</code>으로 얻은 "3"이 키, big3.txt로 만든 BigChar가 값이에요</td></tr>
<tr><td>Singleton</td><td>BigCharFactory는 <strong>하나만 존재하면 되기 때문에</strong> Singleton 패턴(part 5)으로 구현했어요. <code>getInstance</code>는 BigCharFactory의 인스턴스(BigChar 인스턴스가 아니에요)를 얻어요</td></tr>
<tr><td><code>getBigChar</code></td><td>Flyweight의 중심. <code>pool.get</code>으로 확인 → <strong>null이면</strong> 지금까지 만든 적이 없으니 <code>new</code> 후 <code>pool.put</code>으로 등록 → <strong>null이 아니면</strong> 이미 만든 인스턴스를 반환</td></tr>
<tr><td><code>synchronized</code></td><td>여러 스레드에서 동시에 불려도 같은 문자의 BigChar가 두 번 만들어지지 않게(연습 문제 20-3)</td></tr>
</tbody>
</table></div>


<h3>BigString 클래스 (리스트 20-14)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> BigString {
    <span class="hl-com">// '큰 문자'의 배열</span>
    <span class="hl-kw">private</span> BigChar[] bigchars;

    <span class="hl-com">// 생성자</span>
    <span class="hl-kw">public</span> BigString(String string) {
        BigCharFactory factory = BigCharFactory.getInstance();
        bigchars = <span class="hl-kw">new</span> BigChar[string.length()];
        <span class="hl-kw">for</span> (<span class="hl-kw">int</span> i = <span class="hl-num">0</span>; i &lt; bigchars.length; i++) {
            bigchars[i] = factory.getBigChar(string.charAt(i));   <span class="hl-com">// ◀ 공유됨</span>
        }
    }

    <span class="hl-com">// 표시</span>
    <span class="hl-kw">public</span> <span class="hl-kw">void</span> print() {
        <span class="hl-kw">for</span> (BigChar bc: bigchars) {
            bc.print();
        }
    }
}</code></pre>
<p>⚠️ 다음처럼 <code>new</code>를 쓰면 <strong>공유되지 않아요</strong>.</p>
<pre><code>bigchars[i] = <span class="hl-kw">new</span> BigChar(string.charAt(i));   <span class="hl-com">// ◀ 공유되지 않음</span></code></pre>
<p>BigCharFactory를 쓰므로 같은 문자에서 생성되는 BigChar는 제대로 공유돼요. 예를 들어 "1212123"으로 BigString을 만들면 bigchars 필드는 다음과 같아요.</p>
<pre><code>bigchars:  [1] [2] [1] [2] [1] [2] [3]
             \   \  /   /   /   /   |
              ↓    ↓        ↓        ↓
            BigChar('1')  BigChar('2')  BigChar('3')
           → 글자는 7개지만 BigChar 인스턴스는 3개</code></pre>
<h3>Main 클래스 (리스트 20-15)</h3>
<pre><code><span class="hl-kw">public</span> <span class="hl-kw">class</span> Main {
    <span class="hl-kw">public</span> <span class="hl-kw">static</span> <span class="hl-kw">void</span> main(String[] args) {
        <span class="hl-kw">if</span> (args.length == <span class="hl-num">0</span>) {
            System.out.println(<span class="hl-str">"Usage: java Main digits"</span>);
            System.out.println(<span class="hl-str">"Example: java Main 1212123"</span>);
            System.exit(<span class="hl-num">0</span>);
        }
        BigString bs = <span class="hl-kw">new</span> BigString(args[<span class="hl-num">0</span>]);
        bs.print();
    }
}</code></pre>
<p>인수로 받은 문자열로 BigString을 만들어 표시할 뿐이에요.</p>

<h2 id="g-f3">20.3 Flyweight 패턴의 등장인물 ⭐ <small>p.373</small></h2>
<div class="tw"><table>
<thead>
<tr><th>역할</th><th>하는 일</th><th>교안 예제</th></tr>
</thead>
<tbody>
<tr><td><strong>Flyweight</strong>(플라이급)</td><td>평소처럼 다루면 프로그램이 무거워지기 때문에 <strong>공유하는 편이 나은 것</strong></td><td><code>BigChar</code></td></tr>
<tr><td><strong>FlyweightFactory</strong>(플라이급 공장)</td><td>Flyweight를 만드는 공장. 이 공장으로 만들면 인스턴스가 <strong>공유</strong>됨</td><td><code>BigCharFactory</code></td></tr>
<tr><td><strong>Client</strong>(의뢰자)</td><td>FlyweightFactory로 Flyweight를 만들어 내고 이용</td><td><code>BigString</code></td></tr>
</tbody>
</table></div>
<pre><code>          Uses ▶ ┌────────────┐
      ┌─────────▶│ Flyweight  │
      │          │ methodA    │
      │          │ methodB    │
      │          └─────△──────┘
      │                │ Creates ▲
      │          ┌─────◇───────────┐
      │          │ FlyweightFactory│
      │          │ pool            │
      │          │ getFlyweight    │
      │          └─────△───────────┘
      │                │ Uses ▲
      │          ┌─────┴──┐
      └──────────│ Client │
                 └────────┘</code></pre>
<p>⚠️ <strong>주의</strong>: 교안은 GoF 책과 조금 다르게 분류했어요. GoF 책에는 <strong>ConcreteFlyweight</strong>와 <strong>UnsharedConcreteFlyweight</strong>가 나와요. GoF의 ConcreteFlyweight가 이 장의 Flyweight에 해당하고, UnsharedConcreteFlyweight는 이번 예제에 등장하지 않아요.</p>

<h2 id="g-f4">20.4 독자의 사고를 넓혀 주는 힌트 <small>p.374~376</small></h2>
<h3>여러 장소에 영향을 미친다 ⚠️</h3>
<p>‘공유하고 있는 것을 변경하면 <strong>여러 곳에 영향을 미친다</strong>’는 점에 주의해야 해요. 예를 들어 BigChar에서 '3'의 fontdata를 바꾸면 BigString에서 쓰이는 '3'의 글꼴이 모두 바뀌어요. 이게 항상 나쁜 건 아니고 문제에 따라 좋을 수도 있어요. 그래서 <strong>Flyweight 역이 가질 정보는 정말 여러 곳에서 공유해야 할 것만</strong> 골라야 해요.</p>
<p>예) ‘색이 있는 큰 문자열’을 만들 때 색 정보를 어디에 둘까?</p>
<ul>
<li><strong>BigChar에 둔다</strong> → BigChar는 공유되므로 색도 공유돼요. 같은 BigChar는 반드시 같은 색.</li>
<li><strong>BigString에 둔다</strong> → ‘세 번째 글자는 빨간색’처럼 BigString이 관리. 같은 BigChar라도 다른 색 가능.</li>
</ul>
<p>둘 중 어느 쪽이 옳다고 단언할 수 없어요. 어떤 정보를 공유할지는 클래스 사용 목적에 달려 있으니 설계자가 잘 생각해야 해요.</p>

<h3>intrinsic과 extrinsic ⭐</h3>
<div class="tw"><table>
<thead>
<tr><th>구분</th><th>뜻</th><th>공유</th><th>예제에서</th></tr>
</thead>
<tbody>
<tr><td><strong>intrinsic</strong>한 정보</td><td>‘본래 갖춰진’, ‘본질적인’. 인스턴스를 어디에 가지고 가도 어떤 상황에서도 변하지 않는 정보, 상태에 의존하지 않는 정보</td><td>장소나 상황에 의존하지 않으므로 <strong>공유 가능</strong></td><td>BigChar의 폰트 데이터(BigString 어디에 나와도 같음)</td></tr>
<tr><td><strong>extrinsic</strong>한 정보</td><td>‘외부에서 온’, ‘비본질적인’. 배치 장소에 따라 변하는 정보, 상황에 따라 변하는 정보, 상태에 의존하는 정보</td><td>장소나 상황에 의존하므로 <strong>공유 불가능</strong></td><td>BigChar가 BigString의 <strong>몇 번째 문자인가</strong></td></tr>
</tbody>
</table></div>

<p>앞의 ‘색’ 이야기는 ‘색을 intrinsic한 정보로 다룰 것인가, extrinsic한 정보로 다룰 것인가’로 바꿔 말할 수 있어요.</p>

<h3>관리되는 인스턴스는 가비지 컬렉션되지 않는다 (Java)</h3>
<p>Java 프로그램은 new로 메모리를 확보해요. 메모리가 부족해지면 JVM은 <strong>가비지 컬렉션</strong>을 시작해요. 힙 영역을 조사해 사용되지 않는 인스턴스를 해제하고 빈 영역을 늘리는 처리예요(garbage = 쓰레기, collection = 수집). 덕분에 Java에서는 new한 인스턴스를 내버려 둘 수 있어요. Java에는 new로 만든 인스턴스를 삭제할 방법이 없고 할 필요도 없어요.</p>
<p>핵심은 가비지 컬렉션이 <strong>‘사용되지 않는 인스턴스’를 해제</strong>한다는 점이에요. 다른 곳에서 참조되고 있으면 ‘사용 중’으로 간주해 쓰레기로 판정하지 않아요.</p>
<p>⚠️ 예제에서는 pool 필드가 BigChar를 관리해요. BigString에서 BigChar를 참조하지 않더라도 <strong>pool이 참조하고 있으므로 쓰레기로 간주되지 않아요</strong>. 한 번 만든 BigChar는 계속 메모리에 남아요. 장시간 동작하는 프로그램이나 적은 메모리로 동작하는 프로그램이라면 기억해야 해요.</p>
<p>인스턴스를 명시적으로 삭제할 수는 없지만 <strong>참조를 없앨 수는</strong> 있어요. 예를 들어 HashMap에서 그 인스턴스를 포함한 엔트리를 삭제하면 참조가 사라져요.</p>

<h3>메모리 이외의 리소스</h3>
<p>인스턴스를 공유하면 인스턴스 생성에 필요한 <strong>리소스</strong>를 줄일 수 있어요. 메모리는 리소스의 일종이에요.</p>
<ul>
<li><strong>시간</strong>: new에 시간이 걸린다면 공유로 생성 횟수를 줄여 프로그램 속도를 높일 수 있어요.</li>
<li><strong>파일 핸들(파일 디스크립터)·윈도 핸들</strong>: OS에 따라 동시에 쓸 수 있는 수에 제한이 있어요. 공유하지 않으면 이 제한에 걸려 프로그램이 동작하지 않을 위험이 있어요.</li>
</ul>

<h3>static Factory Method</h3>
<p>BigCharFactory에는 인스턴스를 얻기 위한 클래스 메서드(static 메서드)가 몇 개 나와요. <code>getInstance</code>는 유일한 인스턴스를 얻고(Singleton), <code>String.valueOf</code>는 특정 문자(char)에 대응하는 문자열 표현(String)을 얻어요. 이들을 <strong>static Factory Method</strong>라고 할 수 있어요.</p>
<p>💡 자바 표준 라이브러리에도 Flyweight가 있어요. <code>Integer.valueOf</code>는 -128~127의 Integer를 캐시해 공유하고(<code>Integer.valueOf(127) == Integer.valueOf(127)</code>은 true, 128은 false), 문자열 리터럴은 상수 풀에서 공유돼요(<code>"hi" == "hi"</code>는 true, <code>new String("hi")</code>는 새 인스턴스).</p>

<h2 id="g-f5">20.5 연습 문제 정리 <small>p.378</small></h2>
<ul>
<li><strong>문제 20-1</strong> BigString에 <code>BigString(String string, boolean shared)</code> 생성자 추가 → shared가 true면 <code>factory.getBigChar(…)</code>, false면 <code>new BigChar(…)</code>.</li>
<li><strong>문제 20-2</strong> 공유할 때와 안 할 때 메모리 비교 → BigString을 많이(예: 1000개) 만들어 배열에 붙잡아 둔 뒤 측정. 측정 코드:</li>
</ul>
<pre><code>Runtime.getRuntime().gc();
<span class="hl-kw">long</span> used = Runtime.getRuntime().totalMemory() - Runtime.getRuntime().freeMemory();
System.out.println(<span class="hl-str">"사용 메모리 = "</span> + used);</code></pre>
<ul>
<li><strong>문제 20-3</strong> getBigChar가 synchronized인 이유 → 여러 스레드가 동시에 같은 문자를 요청하면 둘 다 <code>pool.get</code>에서 null을 보고 각자 new해서 같은 문자의 BigChar가 2개 생길 수 있어요(공유가 깨짐). synchronized면 ‘찾기 → 없으면 만들어 등록’이 한 스레드씩 실행돼요. (Singleton 문제 5-3과 같은 구조!)</li>
</ul>

<h2 id="g-f6">20.6 관련 패턴과 학습 정리 <small>p.377</small></h2>
<div class="tw"><table>
<thead>
<tr><th>패턴</th><th>관계</th></tr>
</thead>
<tbody>
<tr><td>Proxy (part 21)</td><td>Flyweight는 인스턴스 생성에 시간이 오래 걸릴 때 <strong>인스턴스 공유</strong>로 처리 속도를 높여요. Proxy는 <strong>대리인</strong>을 설정해 처리 속도를 높여요</td></tr>
<tr><td>Composite (part 11)</td><td>Flyweight를 사용해 Composite 패턴의 <strong>Leaf 역</strong>을 공유할 수 있어요</td></tr>
<tr><td>Singleton (part 5)</td><td>FlyweightFactory 역은 Singleton이 되는 경우가 있어요. 또 Singleton 역은 인스턴스를 하나만 만들어 모든 곳에서 공유되므로 Singleton 역의 인스턴스에는 <strong>intrinsic한 정보만</strong> 있어요</td></tr>
</tbody>
</table></div>

<blockquote><p>⭐ 정리: 메모리 소비를 줄이고자 인스턴스를 공유(share)하는 Flyweight 패턴을 배웠어요. 공유하는 인스턴스를 변경하면 여러 곳에 영향을 미치므로, 공유해야 할 <strong>intrinsic</strong>한 정보와 공유하면 안 되는 <strong>extrinsic</strong>한 정보를 의식해서 구별해야 해요.</p></blockquote>
<hr />

<h1 id="g-ch-14">종합: 패턴 비교하기</h1>
<h2 id="g-c1">어떤 상황에 어떤 패턴? ⭐</h2>
<div class="tw"><table>
<thead>
<tr><th>이런 상황이면</th><th>패턴</th><th>이유</th></tr>
</thead>
<tbody>
<tr><td>시스템 설정·전체 시스템처럼 둘 이상 생기면 안 되는 객체</td><td>Singleton</td><td>유일성을 <strong>보장</strong>하고 표현</td></tr>
<tr><td>사용자가 마우스로 그린 도형을 하나 더 만들고 싶다</td><td>Prototype</td><td>클래스로부터 만들기 어려운 인스턴스를 <strong>복사</strong></td></tr>
<tr><td>원형 종류가 너무 많아 클래스로 다 만들 수 없다</td><td>Prototype</td><td>인스턴스를 원형으로 등록해 두고 복사</td></tr>
<tr><td>프레임워크가 구체 클래스 이름을 몰라도 인스턴스를 만들게 하고 싶다</td><td>Prototype</td><td>문자열 이름 + createCopy로 클래스 이름의 속박에서 분리</td></tr>
<tr><td>같은 내용의 무거운 객체(글꼴, 이미지 등)가 아주 많이 반복된다</td><td>Flyweight</td><td>intrinsic 정보를 <strong>공유</strong>해 메모리 절약</td></tr>
<tr><td>공유 객체를 만드는 공장은 하나면 된다</td><td>Flyweight + Singleton</td><td>FlyweightFactory를 Singleton으로</td></tr>
<tr><td>데이터가 바뀌면 표·그래프·알림 창이 함께 갱신돼야 한다</td><td>Observer</td><td>Subject가 상태 변화를 등록된 Observer 모두에게 <strong>통지</strong></td></tr>
<tr><td>표시 방법(관찰자)을 앞으로 계속 늘리고 싶다</td><td>Observer</td><td>Observer 인터페이스만 구현해 addObserver하면 Subject는 그대로</td></tr>
<tr><td>실수했을 때 이전 상태로 되돌리고(undo) 싶은데, 내부 필드는 공개하기 싫다</td><td>Memento</td><td>넓은/좁은 인터페이스로 캡슐화를 지키며 <strong>저장·복원</strong></td></tr>
<tr><td>여러 시점으로 돌아가거나 상태를 파일에 저장하고 싶다</td><td>Memento</td><td>Caretaker가 Memento를 여러 개 보관하거나 파일로 저장. Originator는 그대로</td></tr>
<tr><td>생성 절차(만들고 → 등록)는 고정하고, 만들 제품 클래스는 계속 늘어난다</td><td>Factory Method</td><td>상위 <code>create</code>가 절차를, 하위 <code>createProduct</code>가 구체 클래스를 정함. 프레임워크는 그대로</td></tr>
<tr><td>같은 내용을 텍스트·HTML·PDF 등 여러 형식으로 만들어야 한다</td><td>Builder</td><td>Director가 내용·순서를, ConcreteBuilder가 형식을 맡음</td></tr>
<tr><td>생성자 인수가 많고 선택 항목이 많아 생성 코드가 읽기 어렵다</td><td>Builder(실무형)</td><td><code>.cheese(true).topping(…).build()</code>처럼 이어 불러 조립(교안 밖)</td></tr>
<tr><td>‘무엇을 할지(기능)’도 늘고 ‘어떤 환경에서 할지(구현)’도 늘어 조합이 폭발한다</td><td>Bridge</td><td>두 계층을 나눠 m×n개 대신 m+n개 클래스로. 새 기능은 모든 구현에서 사용</td></tr>
<tr><td>OS(실행 환경)마다 다른 부분만 갈아 끼우고 싶다</td><td>Bridge</td><td>환경 공통 API = Implementor, 환경별 ConcreteImplementor</td></tr>
<tr><td>같은 문제를 푸는 알고리즘을 바꿔 가며 비교·교체하고 싶다</td><td>Strategy</td><td>Strategy API만 지키면 ConcreteStrategy를 위임으로 갈아 끼움</td></tr>
<tr><td>게임 난이도, 정렬 기준처럼 실행 중에 방법을 바꾸고 싶다</td><td>Strategy</td><td>Context가 가진 strategy만 바꾸면 됨(Comparator가 대표 예)</td></tr>
<tr><td>서로 잘 맞물려야 하는 부품 세트(링크·묶음·페이지)를 디자인별로 통째로 바꾸고 싶다</td><td>Abstract Factory</td><td>공장 하나가 한 디자인의 부품을 모두 만듦. Main은 공장 이름만 바꿈</td></tr>
<tr><td>폴더 안의 폴더, 메뉴 안의 메뉴처럼 그릇 안에 그릇이 들어가는 트리 구조를 다룬다</td><td>Composite</td><td>그릇과 내용물을 같은 상위 클래스로 동일시하고 재귀 호출</td></tr>
<tr><td>여러 클래스를 정해진 순서로 불러야 하는데, 쓰는 쪽은 간단히 쓰게 하고 싶다</td><td>Facade</td><td>창구 클래스가 순서를 책임지고 외부에는 메서드 몇 개만 공개</td></tr>
<tr><td>화면 요소·참가자들이 서로의 상태에 따라 움직여야 해서 관계가 거미줄처럼 얽힌다</td><td>Mediator</td><td>모두 중재자에게만 보고하고 중재자가 지시 → 조정 로직이 한곳에</td></tr>
</tbody>
</table></div>

<h2 id="g-c2">세 패턴의 공통점과 차이점</h2>
<ul>
<li><strong>공통점</strong>: 사용하는 쪽이 <code>new 구체클래스()</code>를 직접 쓰지 않아요. static 메서드(<code>getInstance</code>), 관리자(<code>Manager.create</code>), 공장(<code>getBigChar</code>)을 거쳐 인스턴스를 얻어요.</li>
<li><strong>Singleton vs Flyweight</strong>: 둘 다 ‘이미 있는 인스턴스를 다시 돌려줘요’. Singleton은 클래스 전체에 1개, Flyweight는 키(문자 등)마다 1개예요. Flyweight 공장 자체가 Singleton인 경우가 많아요.</li>
<li><strong>Prototype vs Flyweight</strong>: Prototype은 같은 상태의 <strong>별도 인스턴스</strong>(<code>p1 != p2</code>), Flyweight는 <strong>같은 인스턴스를 공유</strong>(<code>arr[0] == arr[2]</code>).</li>
<li><strong>멀티스레드 함정</strong>: lazy Singleton(문제 5-3)과 Flyweight 공장(문제 20-3)은 모두 ‘null 확인 → new’ 사이에 다른 스레드가 끼어드는 문제가 있어요. 해결은 <code>synchronized</code> 등.</li>
</ul>
<h2 id="g-c3">Observer · Memento와 다른 패턴</h2>
<ul>
<li><strong>Memento vs Prototype</strong>: Memento는 <strong>복원에 필요한 정보만</strong> 저장하고(예: ‘맛있는’ 과일만), Prototype은 현재 인스턴스와 같은 상태의 다른 인스턴스를 만들며 <strong>내용이 모두 복사</strong>돼요.</li>
<li><strong>‘상태’를 다루는 방식</strong>: Observer는 상태가 <strong>바뀐 사실을 알리고</strong>, Memento는 상태를 <strong>기록했다가 되돌려요</strong>. Flyweight는 장소에 의존하지 않는 intrinsic한 상태만 <strong>공유</strong>해요.</li>
<li><strong>인터페이스로 연결</strong>: Observer는 Subject–Observer를 인터페이스로 이어 구상 클래스를 교환할 수 있게 하고, Memento는 접근 제한자로 Originator와 Caretaker에게 <strong>서로 다른 인터페이스</strong>를 보여 줘요. Prototype의 Manager도 Product 인터페이스 이름만 써요. 모두 ‘구상 클래스에 묶이지 않기’라는 같은 생각이에요.</li>
<li><strong>Observer는 ‘관찰’하지 않는다</strong>: Observer는 Subject가 알려 주기를 수동적으로 기다려요(Publish-Subscribe).</li>
</ul>
<h2 id="g-c5">Bridge · Strategy와 다른 패턴 ⭐</h2>
<ul>
<li><strong>📝 세미나의 큰 그림 – 분리하고 다시 붙이기</strong>: 하나의 클래스에 <strong>가변(바뀌는 것)</strong>과 <strong>불변(바뀌지 않는 것)</strong>이 섞여 있으면, 바뀔 때마다 그 클래스를 고쳐야 하고 비슷한 코드가 복사돼요(중복 코드). 그래서 가변을 떼어 내요(<strong>분리</strong>). 떼어 낸 것을 다시 붙이는 방법은 둘이에요. <strong>상속</strong>(Template Method·Factory Method: 상위가 불변, 하위가 가변)과 <strong>주입</strong>(Strategy·Builder: 가변을 객체로 받아 IV에 저장). ‘잘 나누고 잘 붙이는 것이 설계’예요.</li>
<li><strong>SRP와 OCP로 보면</strong>: 분리하면 클래스마다 바뀌는 이유가 하나가 되고(단일 책임 원칙, SRP), 새 전략·새 구현을 <strong>추가</strong>할 뿐 기존 코드는 <strong>수정</strong>하지 않아도 돼요(개방-폐쇄 원칙, OCP).</li>
<li><strong>Bridge = Template Method + Strategy</strong>: Display의 display()는 open·print·close 순서를 정한 템플릿이고(상속으로 CountDisplay가 기능 추가), impl 필드는 생성자로 주입받은 전략이에요(구현 교체).</li>
<li><strong>Bridge vs Strategy</strong>: 구조(필드로 위임)는 거의 같아요. Bridge는 <strong>양쪽 모두 계층</strong>으로 키우는 것(기능도 늘고 구현도 늘어남)이 목적이고, Strategy는 <strong>알고리즘 하나를 교체</strong>하는 것이 목적이에요. Context 쪽은 보통 하위 클래스를 늘리지 않아요.</li>
<li><strong>Strategy vs State</strong>: 둘 다 위임 대상을 전환하지만 Strategy는 필요 없으면 바꾸지 않아도 되고, State는 상태가 변할 때마다 <strong>반드시</strong> 바뀌어요.</li>
<li><strong>Strategy vs Template Method</strong>: 알고리즘의 일부를 바꾸는 방법이 Template Method는 <strong>상속</strong>(컴파일 시 고정), Strategy는 <strong>위임</strong>(실행 중 교체 가능)이에요. ‘상속은 강한 결합, 위임은 약한 결합’.</li>
<li><strong>Strategy와 Builder</strong>: Director가 생성자로 Builder를 받아 쓰는 모습은 Strategy와 같은 ‘주입’이에요. 다만 Builder는 무엇을 <strong>만들지(생성)</strong>, Strategy는 어떻게 <strong>계산할지(행위)</strong>를 맡겨요.</li>
<li><strong>Hand 속 다른 패턴</strong>: Strategy 예제의 Hand enum은 손마다 인스턴스가 하나뿐인 Singleton의 일종이고, <code>getHand</code>는 static Factory Method예요. 공유되는 인스턴스라는 점에서 Flyweight와도 닮았고, ConcreteStrategy 자체를 Flyweight로 공유할 수도 있어요.</li>
</ul>
<h2 id="g-c6">Facade · Mediator와 다른 패턴 ⭐</h2>
<ul>
<li><strong>Facade vs Mediator</strong>: 둘 다 ‘사이에 하나를 둔다’는 점은 같아요. Facade는 창구가 일방적으로 내부를 이용하고 내부는 창구를 모르는 <strong>단방향</strong>, Mediator는 멤버가 보고하고 중재자가 지시하는 <strong>양방향</strong>이에요. Facade의 목적은 <strong>쓰기 쉽게</strong>, Mediator의 목적은 <strong>얽힘을 풀기</strong>예요.</li>
<li><strong>Facade와 Abstract Factory · Singleton</strong>: Abstract Factory는 ‘이것만 부르면 객체가 만들어진다’는 생성용 Facade로 볼 수 있어요. 창구는 하나면 되니 Facade를 Singleton으로 만들기도 해요.</li>
<li><strong>Mediator와 Observer</strong>: 멤버가 상태 변화를 중재자에게 알리는 부분은 Observer의 통지와 같아요. 다만 Observer는 알리고 끝나지만, Mediator는 알림을 받은 뒤 전체를 보고 <strong>다른 멤버에게 지시</strong>해요.</li>
<li><strong>Mediator의 위험</strong>: 로직을 모으는 대신 중재자가 너무 커지면 모든 걸 아는 ‘거대 클래스’가 될 수 있어요. 교안도 ConcreteMediator는 재사용이 어렵다고 해요.</li>
</ul>
<h2 id="g-c7">Abstract Factory · Composite와 다른 패턴 ⭐</h2>
<ul>
<li><strong>생성 패턴 세 가지</strong>: Factory Method는 제품 <strong>하나</strong>를 무엇으로 만들지 하위 클래스에 맡기고, Builder는 <strong>단계적으로</strong> 큰 인스턴스를 조립하고, Abstract Factory는 서로 맞물리는 <strong>부품 세트</strong>를 한 공장에서 만들어요. Abstract Factory의 createLink 같은 메서드 하나하나가 Factory Method 모양이에요.</li>
<li><strong>Abstract Factory 예제 속 Composite</strong>: Item(Component)·Link(Leaf)·Tray(Composite) 구조예요. ListTray의 makeHTML이 <code>item.makeHTML()</code>을 재귀적으로 부르는 것은 Directory의 getSize와 같은 모양이에요.</li>
<li><strong>Abstract Factory와 Singleton</strong>: 구체적인 공장은 하나면 충분해서 Singleton이 되는 경우가 있어요. Facade 관련 패턴에서는 Abstract Factory를 ‘생성을 위한 Facade’로 보기도 했어요.</li>
<li><strong>Composite와 Template Method</strong>: Entry의 toString이 하위 클래스가 구현할 getName·getSize를 부르는 것은 Template Method예요.</li>
<li><strong>Composite와 Decorator</strong>: Composite는 그릇과 내용물을, Decorator는 장식 틀과 내용물을 동일시해요. Composite는 Command(매크로 명령)와 Visitor(돌아다니며 처리)에도 쓰여요.</li>
<li><strong>if/switch 대신 다형성</strong>: ListTray와 Directory 모두 안에 든 것이 무엇인지 조사하지 않고 같은 메서드만 불러요. 새 종류가 생겨도 고칠 곳이 없어요.</li>
</ul>
<h2 id="g-c4">Factory Method · Builder와 다른 패턴</h2>
<ul>
<li><strong>Factory Method vs Builder</strong>: Factory Method는 <strong>무엇을</strong> 만들지(어떤 클래스를 new할지)를 하위 클래스에 맡겨요. Builder는 <strong>어떻게</strong> 조립할지(부분을 어떤 순서로 붙일지)를 Director가 지휘해요. 제어 방식도 상속(FM) vs 위임(Builder)으로 달라요.</li>
<li><strong>둘 다 Template Method와 닮았다</strong>: ‘절차(뼈대)’와 ‘구체적인 처리’를 나누는 생각은 같아요. Factory Method는 Template Method를 생성에 그대로 응용했고, Builder는 그 절차를 Director라는 <strong>별도 객체</strong>로 꺼냈어요.</li>
<li><strong>Singleton과 함께</strong>: Factory Method의 Creator(공장)는 하나면 충분해서 Singleton으로 만들 수 있어요. Flyweight의 BigCharFactory도 Singleton인 ‘공장’이었어요.</li>
<li><strong>교체 가능성은 어디에나</strong>: framework는 idcard를 모르고(Factory Method), Director는 TextBuilder를 모르고(Builder), NumberGenerator는 DigitObserver를 몰라요(Observer). 모두 <strong>추상 클래스·인터페이스에만 의존</strong>해서 구체 클래스를 갈아 끼울 수 있어요.</li>
<li><strong>static Factory Method도 생성을 감춘다</strong>: <code>getInstance</code>(Singleton), <code>String.valueOf</code>, <code>List.of</code>처럼 <code>new</code> 대신 메서드로 인스턴스를 얻으면, 실제로 어떤 클래스를 만들지·새로 만들지 재사용할지를 메서드 쪽이 정할 수 있어요.</li>
</ul>
`;
