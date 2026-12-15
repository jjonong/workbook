// 디자인 패턴 핵심 정리 탭 (HTML) · Part 4 Factory Method · Part 5 Singleton · Part 6 Prototype · Part 7 Builder · Part 8 Abstract Factory · Part 9 Bridge · Part 10 Strategy · Part 11 Composite · Part 15 Facade · Part 16 Mediator · Part 17 Observer · Part 18 Memento · Part 20 Flyweight
var WGF = window.WGF = window.WGF || {};
WGF.cheat = String.raw`
<h1 id="gc-0">디자인 패턴 핵심 정리</h1>
<p>스터디 직전에 훑어보는 용어·코드 모음이에요. 위 검색창에 낱말(예: create, construct, private, clone, update, wide, pool, mailto, colleague, makeHTML, getSize)을 넣으면 맞는 줄만 남아요. 자세한 설명은 <a href="#gof" data-goto="gof">개념 정리</a> 탭을 보세요.</p>
<h1 id="gc-ch-1">Factory Method</h1>
<h2 id="gc-fm1">Factory Method 핵심</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>정의</td><td>인스턴스를 생성하는 공장을 <strong>Template Method 패턴으로 구성</strong>한 것</td><td>p.88</td></tr>
<tr><td>이름 뜻</td><td>factory = 공장</td><td></td></tr>
<tr><td>핵심</td><td>생성 방법은 상위가 결정, <strong>구체적인 클래스 이름은 결정하지 않음</strong> → 살은 하위가</td><td></td></tr>
<tr><td>framework 패키지</td><td>Product, Factory — 인스턴스를 생성하는 뼈대(프레임워크)</td><td>📝</td></tr>
<tr><td>idcard 패키지</td><td>IDCard, IDCardFactory — 구체적인 내용</td><td>📝</td></tr>
<tr><td>패키지 이름 규칙</td><td>공개용은 도메인을 뒤집어(com.example) 세상에 하나뿐인 이름으로</td><td>주의</td></tr>
<tr><td>Product</td><td><code>public abstract class Product { public abstract void use(); }</code> ‘use할 수 있는 것’이 제품</td><td>리스트 4-1</td></tr>
<tr><td>Factory.create</td><td><code>public final Product create(String owner) { Product p = createProduct(owner); registerProduct(p); return p; }</code></td><td>템플릿 메서드</td></tr>
<tr><td>createProduct</td><td><code>protected abstract Product createProduct(String owner);</code> 제품을 만든다</td><td></td></tr>
<tr><td>registerProduct</td><td><code>protected abstract void registerProduct(Product product);</code> 제품을 등록한다</td><td></td></tr>
<tr><td>final create</td><td>하위 클래스에서 오버라이드 불가 → 생성 절차 보장</td><td>컴파일 에러</td></tr>
<tr><td>protected</td><td>하위만 구현·호출. Main에서 createProduct를 부르면 컴파일 에러</td><td></td></tr>
<tr><td>IDCard</td><td><code>IDCard(String owner)</code> 생성자 default, use: <code>this + "을 사용합니다."</code>, toString: <code>[IDCard:owner]</code></td><td>리스트 4-3</td></tr>
<tr><td>IDCardFactory</td><td>createProduct: <code>return new IDCard(owner);</code> · registerProduct: <code>"을 등록했습니다."</code> 출력</td><td>리스트 4-4</td></tr>
<tr><td>Main</td><td><code>Factory factory = new IDCardFactory(); Product card1 = factory.create("Youngjin Kim");</code></td><td>리스트 4-5</td></tr>
<tr><td>출력 순서</td><td>만든다 → 등록했습니다 (create마다) → 모두 끝나고 사용합니다</td><td>그림 4-2</td></tr>
<tr><td>Product 역</td><td>생성될 인스턴스의 API를 정하는 추상 클래스 → <code>Product</code></td><td>p.93</td></tr>
<tr><td>Creator 역</td><td>Product를 생성하는 추상 클래스. ConcreteProduct는 모름 → <code>Factory</code></td><td></td></tr>
<tr><td>ConcreteProduct 역</td><td>구체적인 제품 → <code>IDCard</code></td><td>p.94</td></tr>
<tr><td>ConcreteCreator 역</td><td>구체적인 제품을 만들 클래스를 결정 → <code>IDCardFactory</code></td><td></td></tr>
<tr><td>new 대신 메서드</td><td>인스턴스 생성 메서드를 호출 → 구체적인 클래스 이름의 속박에서 상위 클래스를 자유롭게</td><td>⭐</td></tr>
</tbody>
</table></div>

<h2 id="gc-fm2">Factory Method 설계 힌트</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>의존하지 않는다</td><td>framework는 idcard를 import하지 않음 → TV·TV 공장도 framework 수정 없이 추가</td><td>p.95</td></tr>
<tr><td>추상 메서드로 기술</td><td>하위가 반드시 구현, 안 하면 컴파일 때 검출(예제 방식)</td><td></td></tr>
<tr><td>디폴트 구현</td><td><code>return new Product(name);</code> → Product를 추상 클래스로 둘 수 없음</td><td>p.96</td></tr>
<tr><td>의사소통</td><td>하나의 클래스만 읽어선 이해 어려움 → 패턴 이름·의도를 주석·문서에</td><td></td></tr>
<tr><td>static Factory Method</td><td>인스턴스 생성용 static 메서드. GoF 패턴과는 다름. create·newInstance·getInstance 등</td><td></td></tr>
<tr><td>SecureRandom.getInstance</td><td>알고리즘 이름으로 SecureRandom 생성</td><td>p.97</td></tr>
<tr><td>List.of</td><td>요소로 List 생성. 변경 불가(set·add 모두 예외)</td><td></td></tr>
<tr><td>Arrays.asList</td><td>배열·요소로 List 생성. set은 되고 add는 예외</td><td></td></tr>
<tr><td>String.valueOf / Instant.now</td><td>문자열 표현 / 현재 시간</td><td></td></tr>
<tr><td>문제 4-1</td><td>IDCard 생성자 default → 같은 패키지에서만 new → IDCardFactory를 통해서만 생성</td><td></td></tr>
<tr><td>문제 4-2</td><td>IDCard에 serial, IDCardFactory에 Map&lt;Integer,String&gt;. 번호는 createProduct, 대응표는 registerProduct</td><td></td></tr>
<tr><td>문제 4-3</td><td>생성자는 상속·오버라이드 안 됨 → abstract 불가(modifier abstract not allowed here)</td><td></td></tr>
<tr><td>관련 패턴</td><td>Template Method(전형적 응용) · Singleton(Creator) · Composite(Product) · Iterator(iterator 메서드)</td><td>p.98</td></tr>
<tr><td>백설공주</td><td>하나의 클래스만 보고 단정 금지, 상호 관계를 볼 것</td><td></td></tr>
</tbody>
</table></div>

<h1 id="gc-ch-2">Singleton</h1>
<h2 id="gc-1">Singleton 핵심</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>목적</td><td>인스턴스가 <strong>반드시 1개만</strong> 존재함을 보장하고 프로그램으로 표현</td><td>p.102</td></tr>
<tr><td>이름 뜻</td><td>singleton = 요소가 하나뿐인 집합</td><td></td></tr>
<tr><td>유일한 인스턴스 필드</td><td><code>private static Singleton singleton = new Singleton();</code></td><td>클래스 초기화 때 한 번</td></tr>
<tr><td>생성자</td><td><code>private Singleton() { }</code> → 외부 new 금지(컴파일 에러)</td><td>비어 있어도 꼭 써야 함</td></tr>
<tr><td>생성자를 안 쓰면?</td><td>자바가 <strong>public 기본 생성자</strong>를 자동 생성 → new 가능 → 싱글톤 깨짐</td><td>📝 수업 필기</td></tr>
<tr><td>new의 두 단계</td><td>① 메모리에 객체 공간 생성 ② 생성자 호출 → 생성자 못 부르면 new 불가</td><td>📝 수업 필기</td></tr>
<tr><td>인스턴스 얻기</td><td><code>public static Singleton getInstance() { return singleton; }</code></td><td>static Factory Method의 일종</td></tr>
<tr><td>getInstance 이름</td><td>꼭 이 이름일 필요는 없지만 유일한 인스턴스를 얻을 방법은 필요</td><td></td></tr>
<tr><td>사용</td><td><code>Singleton obj = Singleton.getInstance();</code> (new 안 함)</td><td></td></tr>
<tr><td>같은지 확인</td><td><code>obj1 == obj2</code> → true (참조 비교)</td><td></td></tr>
<tr><td>UML 기호</td><td><code>-</code> private · <code>+</code> public · 밑줄 static</td><td>p.103</td></tr>
<tr><td>언제 생성?</td><td>처음 <code>getInstance</code>를 호출할 때 클래스 초기화 → static 필드 초기화 → 생성</td><td>Start. 다음에 출력</td></tr>
<tr><td>등장인물</td><td>Singleton 역만. 항상 같은 인스턴스를 반환하는 static 메서드를 가짐</td><td>p.105</td></tr>
<tr><td>제한하는 이유</td><td>전제 조건을 늘림. 여러 개면 서로 영향 → 버그</td><td>p.105</td></tr>
<tr><td>enum Singleton</td><td><code>enum Singleton { INSTANCE; … }</code> · 사용 <code>Singleton.INSTANCE.hello();</code></td><td>enum 요소는 유일성 보장 (Month.APRIL)</td></tr>
<tr><td>관련 패턴</td><td>Abstract Factory · Builder · Facade · Flyweight · Prototype · State</td><td>p.106</td></tr>
</tbody>
</table></div>

<h2 id="gc-2">멀티스레드와 Singleton</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>lazy 초기화의 문제</td><td><code>if (singleton == null) singleton = new Singleton();</code> → 두 스레드가 동시에 null을 보면 인스턴스 2개</td><td>문제 5-3</td></tr>
<tr><td>해결 1: eager</td><td>필드 선언에서 바로 new (교안 리스트 5-1)</td><td>가장 간단</td></tr>
<tr><td>해결 2: synchronized</td><td><code>public static synchronized Singleton getInstance()</code></td><td>호출마다 잠금</td></tr>
<tr><td>해결 3: 이중 검사 잠금</td><td>필드에 <code>volatile</code> + synchronized 블록 안팎에서 null 검사</td><td>volatile 필수</td></tr>
<tr><td>해결 4: 홀더 클래스</td><td><code>private static class Lazy { static final Singleton INSTANCE = new Singleton(); }</code></td><td>lazy + 안전</td></tr>
<tr><td>해결 5: enum</td><td><code>enum Singleton { INSTANCE }</code></td><td>언어가 보장</td></tr>
<tr><td>TicketMaker</td><td>Singleton + <code>synchronized int getNextTicketNumber() { return ticket++; }</code> → 1000, 1001, 1002…</td><td>문제 5-1</td></tr>
<tr><td>Triple</td><td>private 생성자 + 클래스 안에서 ALPHA·BETA·GAMMA 3개 생성·보관 + <code>getInstance(String name)</code></td><td>문제 5-2</td></tr>
</tbody>
</table></div>

<h1 id="gc-ch-3">Prototype</h1>
<h2 id="gc-3">Prototype 핵심</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>목적</td><td>클래스에서가 아니라 <strong>인스턴스를 복사해서</strong> 새 인스턴스를 만든다</td><td>p.112</td></tr>
<tr><td>이름 뜻</td><td>prototype = 원형, 모범</td><td></td></tr>
<tr><td>쓰는 경우 (1)</td><td>종류가 너무 많아 클래스로 정리할 수 없을 때</td><td></td></tr>
<tr><td>쓰는 경우 (2)</td><td>클래스로부터 인스턴스 생성이 어려울 때 (마우스로 그린 도형)</td><td></td></tr>
<tr><td>쓰는 경우 (3)</td><td>프레임워크와 생성하는 인스턴스를 분리하고 싶을 때</td><td></td></tr>
<tr><td>비유</td><td>복사기로 문서 복사: 원본을 어떻게 만들었는지 몰라도 복사 가능</td><td></td></tr>
<tr><td>Product</td><td><code>public interface Product extends Cloneable { void use(String s); Product createCopy(); }</code></td><td>framework 패키지</td></tr>
<tr><td>Manager.showcase</td><td><code>Map&lt;String,Product&gt;</code> 이름 → 원형</td><td>진열장</td></tr>
<tr><td>Manager.register</td><td><code>showcase.put(name, prototype)</code></td><td></td></tr>
<tr><td>Manager.create</td><td><code>showcase.get(name).createCopy()</code> → 매번 새 복사본</td><td>p1 == p2는 false</td></tr>
<tr><td>클래스 이름이 없다</td><td>Manager·Product 소스에 MessageBox·UnderlinePen 이름이 없음 → 독립적으로 수정 가능</td><td>인터페이스가 다리</td></tr>
<tr><td>createCopy 구현</td><td><code>try { p = (Product)clone(); } catch (CloneNotSupportedException e) { … }</code></td><td></td></tr>
<tr><td>MessageBox</td><td>decochar로 테두리. decolen = 1 + s.length() + 1</td><td>'*' + Hello → *Hello*</td></tr>
<tr><td>UnderlinePen</td><td>문자열 출력 후 길이만큼 ulchar로 밑줄</td><td>'-' + Hello → -----</td></tr>
<tr><td>Main 등록</td><td>"strong message"=UnderlinePen('-') · "warning box"=MessageBox('*') · "slash box"=MessageBox('/')</td><td>표 6-2</td></tr>
<tr><td>Prototype 역</td><td>복사 메서드를 결정 → <code>Product</code></td><td>p.120</td></tr>
<tr><td>ConcretePrototype 역</td><td>복사 메서드를 구현 → <code>MessageBox</code>, <code>UnderlinePen</code></td><td></td></tr>
<tr><td>Client 역</td><td>복사 메서드로 새 인스턴스 생성 → <code>Manager</code></td><td></td></tr>
<tr><td>클래스 이름은 속박</td><td>소스에 클래스 이름이 있으면 분리해 재사용 불가. <strong>.java 없이 .class만으로</strong> 재사용 가능한가가 포인트</td><td>p.122</td></tr>
</tbody>
</table></div>

<h2 id="gc-4">clone과 Cloneable</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>clone 정의 위치</td><td><code>java.lang.Object</code> (모든 클래스가 상속)</td><td>p.123</td></tr>
<tr><td>Cloneable 필수</td><td>복사 대상 클래스는 Cloneable을 구현해야 함(직접·상위 클래스·상위 인터페이스 모두 OK)</td><td></td></tr>
<tr><td>구현 안 하면</td><td><code>CloneNotSupportedException</code> 발생</td><td></td></tr>
<tr><td>Cloneable의 메서드</td><td><strong>없음</strong> → 마커 인터페이스(marker interface)</td><td></td></tr>
<tr><td>import</td><td>java.lang은 자동 import → <code>Cloneable</code>만 써도 됨</td><td></td></tr>
<tr><td>얕은 복사</td><td>필드 대 필드 복사(shallow copy). 배열 필드는 <strong>참조만</strong> 복사</td><td>p.124</td></tr>
<tr><td>깊은 복사</td><td>clone 오버라이드: <code>super.clone()</code> 후 참조형 필드를 따로 복사 (예: <code>copy.items = items.clone();</code>)</td><td></td></tr>
<tr><td>super.clone()</td><td>clone을 오버라이드할 때 상위 clone 호출을 잊지 말 것</td><td></td></tr>
<tr><td>생성자</td><td>clone은 <strong>생성자를 호출하지 않음</strong></td><td>특수 초기화는 clone 안에</td></tr>
<tr><td>protected</td><td>Object.clone은 protected → 다른 클래스 요청으로 복제하려면 createCopy 같은 메서드로 감싸야 함</td><td></td></tr>
<tr><td>clone은 어렵다</td><td>실무에선 <strong>복사 생성자</strong>나 <strong>복사 팩토리</strong> 권장</td><td></td></tr>
<tr><td>복사 생성자</td><td><code>public MessageBox(MessageBox prototype) { this.decochar = prototype.decochar; }</code> · <code>return new MessageBox(this);</code></td><td>문제 6-2</td></tr>
<tr><td>createCopy 공유</td><td>Product를 구현한 추상 클래스에 createCopy를 한 번만 구현하고 상속</td><td>문제 6-1</td></tr>
<tr><td>관련 패턴</td><td>Flyweight(공유 vs 별도) · Memento(스냅샷·undo) · Composite·Decorator · Command</td><td>p.122</td></tr>
</tbody>
</table></div>

<h1 id="gc-ch-4">Builder</h1>
<h2 id="gc-b1">Builder 핵심</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>정의</td><td>구조를 가진 인스턴스를 <strong>단계를 밟아</strong> 조립해 가는 패턴</td><td>p.128</td></tr>
<tr><td>이름 뜻</td><td>build = 구조를 갖춘 큰 구조물을 건축·구축하다</td><td></td></tr>
<tr><td>문서 구조</td><td>타이틀 한 개 · 문자열 몇 개 · 항목 몇 개</td><td></td></tr>
<tr><td>Builder</td><td><code>makeTitle</code>, <code>makeString</code>, <code>makeItems</code>, <code>close</code> 추상 메서드</td><td>리스트 7-1</td></tr>
<tr><td>Director</td><td><code>private Builder builder;</code> + 생성자로 받음 + <code>construct()</code></td><td>리스트 7-2</td></tr>
<tr><td>construct</td><td>Builder에서 선언된 메서드만 사용해 문서 구축(construct = 구축하다)</td><td></td></tr>
<tr><td>생성자 인수</td><td>Builder형이지만 실제로는 하위 클래스 인스턴스(Builder는 추상)</td><td></td></tr>
<tr><td>TextBuilder</td><td><code>StringBuilder sb</code>에 ‘=’ 줄, <code>[제목]</code>, <code>■문자열</code>, <code> ·항목</code> → <code>getTextResult()</code>로 String</td><td>리스트 7-3</td></tr>
<tr><td>HTMLBuilder</td><td>makeTitle에서 <code>filename = title + ".html"</code>, close에서 FileWriter로 저장 → <code>getHTMLResult()</code>로 파일 이름</td><td>리스트 7-4</td></tr>
<tr><td>Main</td><td><code>java Main text</code> → TextBuilder / <code>java Main html</code> → HTMLBuilder를 Director에 전달</td><td>리스트 7-5</td></tr>
<tr><td>html 실행 결과</td><td>HTML파일 Greeting.html이 작성되었습니다.</td><td>그림 7-3</td></tr>
<tr><td>Builder의 메서드</td><td>구축에 필요하고 충분하게. 텍스트·HTML 고유 메서드는 넣지 않음</td><td></td></tr>
<tr><td>Builder 역</td><td>인스턴스 생성 API 결정, 각 부분을 만드는 메서드 → <code>Builder</code></td><td>p.137</td></tr>
<tr><td>ConcreteBuilder 역</td><td>Builder API 구현 + 최종 결과를 얻는 메서드 → <code>TextBuilder</code>, <code>HTMLBuilder</code></td><td></td></tr>
<tr><td>Director 역</td><td>Builder API로 인스턴스 생성. ConcreteBuilder에 의존하지 않고 Builder 메서드만 → <code>Director</code></td><td></td></tr>
<tr><td>Client 역</td><td>Builder 패턴 이용 → <code>Main</code> (GoF 책에서는 패턴에 포함 안 됨)</td><td></td></tr>
<tr><td>시퀀스</td><td>Client: new ConcreteBuilder → construct → Director: buildPart1~3 → Client: getResult</td><td>그림 7-7</td></tr>
</tbody>
</table></div>

<h2 id="gc-b2">Builder 설계 힌트</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>누가 무엇을 아는가</td><td>Main은 Builder 메서드를 모름(construct만) · Director는 Builder 하위 클래스를 모름</td><td>p.139</td></tr>
<tr><td>교체 가능성</td><td>모르기에 교체할 수 있고, 교체되기에 부품 가치가 높다</td><td>⭐</td></tr>
<tr><td>의존성 주입(DI)</td><td>소스엔 안 쓰여 있지만 이 인스턴스에 의존해 동작하라며 건네는 것 → 결합도↓ 재사용성↑</td><td>p.140</td></tr>
<tr><td>DI 비유</td><td>‘필기구’(Builder)는 정해져 있고 연필·볼펜(Text·HTMLBuilder)은 건네는 시점에 결정</td><td></td></tr>
<tr><td>결정할 수 없는 것</td><td>미래의 모든 형식은 예상 불가. 가까운 미래의 변화에 견디게 설계</td><td></td></tr>
<tr><td>소스 읽는 순서</td><td>Director로 Builder 사용법 이해 → ConcreteBuilder로 기대 동작 파악(@Override 단서)</td><td>p.141</td></tr>
<tr><td>잘못 고치면</td><td>Director가 TextBuilder 고유 메서드를 호출하면 HTMLBuilder로 교체 시 오동작</td><td></td></tr>
<tr><td>문제 7-1</td><td>Builder를 interface로, extends → implements, 구현 메서드는 public 유지</td><td></td></tr>
<tr><td>문제 7-2</td><td>construct만 고쳐 다른 문서. TextBuilder·HTMLBuilder는 수정 불필요</td><td></td></tr>
<tr><td>문제 7-3</td><td>새 ConcreteBuilder(예: MarkdownBuilder) — 네 메서드 + 결과 메서드</td><td></td></tr>
<tr><td>문제 7-4</td><td>String은 불변 → 덧붙일 때마다 새 인스턴스. StringBuilder는 같은 인스턴스에 append</td><td></td></tr>
<tr><td>관련 패턴</td><td>Template Method(Director가 Builder 제어 vs 상위가 하위 제어) · Composite · Abstract Factory · Facade</td><td>p.139</td></tr>
<tr><td>실무 Builder(교안 밖)</td><td><code>new Pizza.Builder("L").cheese(true).build()</code> — Director 없이 Client가 조립</td><td>Effective Java</td></tr>
</tbody>
</table></div>

<h1 id="gc-ch-5">Abstract Factory</h1>
<h2 id="gc-af1">Abstract Factory 핵심</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>목적</td><td>추상적인 공장에서 추상적인 부품을 조합해 추상적인 제품을 만든다</td><td>관련 부품을 조합하여 제품을 만든다</td></tr>
<tr><td>‘추상적’의 뜻</td><td>구현은 생각하지 않고 인터페이스(API)에만 주목하는 상태</td><td></td></tr>
<tr><td>factory 패키지</td><td>Factory(공장) · Item · Link · Tray(부품) · Page(제품)</td><td>모두 추상 클래스</td></tr>
<tr><td>listfactory 패키지</td><td>ListFactory · ListLink · ListTray · ListPage</td><td>&lt;ul&gt;·&lt;li&gt;</td></tr>
<tr><td>divfactory 패키지</td><td>DivFactory · DivLink · DivTray · DivPage</td><td>&lt;div&gt;·CSS</td></tr>
<tr><td>Item</td><td>Link와 Tray를 동일시. caption(표제어), 추상 makeHTML</td><td>리스트 8-1</td></tr>
<tr><td>Link · Tray가 추상인 이유</td><td>makeHTML을 구현하지 않았기 때문</td><td></td></tr>
<tr><td>Tray.add(Item)</td><td>‘Link나 Tray’를 받으려고 Item으로 받음</td><td>tray = 쟁반</td></tr>
<tr><td>Page.output</td><td><code>Files.writeString(Path.of(filename), makeHTML(), CREATE, TRUNCATE_EXISTING, WRITE)</code></td><td>리스트 8-4</td></tr>
<tr><td>getFactory</td><td><code>Class.forName(classname).getDeclaredConstructor().newInstance()</code> = 리플렉션</td><td>반환 타입은 Factory</td></tr>
<tr><td>없는 클래스 이름</td><td>‘클래스가 발견되지 않았습니다.’ 출력 후 null → Main에서 NullPointerException</td><td>Java로 확인</td></tr>
<tr><td>create 메서드</td><td>createLink · createTray · createPage 모두 추상 (subclass responsibility)</td><td></td></tr>
<tr><td>Main</td><td><code>import factory.*;</code>만. 구체적인 부품·제품·공장은 전혀 안 씀</td><td>공장 이름은 args[1]</td></tr>
<tr><td>컴파일</td><td><code>javac Main.java listfactory/ListFactory.java</code></td><td>Main만 컴파일하면 List 계열이 안 됨</td></tr>
<tr><td>실행</td><td><code>java Main list.html listfactory.ListFactory</code> → ‘list.html 파일을 작성했습니다.’</td><td></td></tr>
<tr><td>ListTray 금지 사항</td><td>item 종류를 if/switch로 조사하지 말고 <code>item.makeHTML()</code>만 부른다</td><td>다형성</td></tr>
<tr><td>볼트와 너트</td><td>ListPage의 for는 &lt;ul&gt; 안: ListLink·ListTray 출력이 &lt;li&gt;로 시작하므로</td><td></td></tr>
<tr><td>AbstractProduct 역</td><td>Link · Tray · Page</td><td></td></tr>
<tr><td>AbstractFactory 역</td><td>Factory</td><td></td></tr>
<tr><td>Client 역</td><td>Main (그림 8-9에서는 생략)</td><td></td></tr>
<tr><td>ConcreteProduct 역</td><td>ListLink·ListTray·ListPage / DivLink·DivTray·DivPage</td><td></td></tr>
<tr><td>ConcreteFactory 역</td><td>ListFactory / DivFactory</td><td></td></tr>
</tbody>
</table></div>

<h2 id="gc-af2">Abstract Factory 설계 힌트 · 연습 문제</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>공장 추가</td><td><strong>쉬움</strong>: 만들 클래스와 구현할 메서드가 분명. 추상 공장·Main 수정 없음</td><td></td></tr>
<tr><td>부품 추가</td><td><strong>어려움</strong>: Picture를 추가하면 모든 구체적인 공장을 고쳐야 함</td><td>공장이 많을수록 힘듦</td></tr>
<tr><td>관련 패턴</td><td>Builder(단계적 vs 부품 조합) · Factory Method(생성 부분) · Composite(제품) · Singleton(구체적인 공장)</td><td></td></tr>
<tr><td>인스턴스 만드는 법</td><td>new(클래스 이름을 소스에) · clone(생성자 호출 안 됨) · newInstance(Class로부터)</td><td>보강</td></tr>
<tr><td>문제 8-1</td><td>tray를 private으로: 결합↓·내부 변경 쉬움 / 꺼낼 메서드 필요. 그대로면 컴파일 에러</td><td>Java로 확인</td></tr>
<tr><td>문제 8-2</td><td>Factory에 <code>createNaverPage()</code> 구상 메서드. createLink·createPage만 사용 → 구체 쪽 수정 불필요</td><td>Java로 확인</td></tr>
<tr><td>문제 8-3</td><td>생성자는 상속되지 않음. Link에 인수 없는 생성자가 없어 ListLink 생성자 필요</td><td>Java로 확인</td></tr>
<tr><td>문제 8-4</td><td>Page는 부품이 아니라 제품. Tray 하위면 Item이 되어 Tray에 넣을 수 있게 됨</td><td>is-a</td></tr>
</tbody>
</table></div>

<h1 id="gc-ch-6">Bridge</h1>
<h2 id="gc-br1">Bridge 핵심</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>정의</td><td><strong>기능의 클래스 계층</strong>과 <strong>구현의 클래스 계층</strong>을 분리하고 다리를 놓는다</td><td>p.172</td></tr>
<tr><td>이름 뜻</td><td>bridge = 다리</td><td></td></tr>
<tr><td>기능의 클래스 계층</td><td>상위는 기본 기능, 하위가 새 기능(메서드)을 추가. Something → SomethingGood → SomethingBetter</td><td>계층은 너무 깊지 않게</td></tr>
<tr><td>구현의 클래스 계층</td><td>상위는 추상 메서드로 API 규정, 하위가 구현. AbstractClass → ConcreteClass</td><td>Template Method의 역할 분담</td></tr>
<tr><td>자신의 의도 확인</td><td>‘기능을 추가하려 하는가? 구현하려 하는가?’</td><td>📝 기능 vs 구현</td></tr>
<tr><td>혼재의 문제</td><td>한 계층에 섞이면 복잡해지고 하위 클래스를 어디에 만들지 망설여짐 → 두 계층으로 나누고 다리를 놓음</td><td>p.174</td></tr>
<tr><td>Display</td><td><code>private DisplayImpl impl;</code> + 생성자로 받음. open·print·close는 impl.raw…()에 위임</td><td>리스트 9-1</td></tr>
<tr><td>impl 필드</td><td>Display의 ‘구현’ 인스턴스. <strong>두 계층의 다리</strong>(impl = implementation)</td><td>📝 IV에 저장</td></tr>
<tr><td>open / print / close</td><td>표시의 전처리 / 표시 그 자체 / 표시의 후처리</td><td></td></tr>
<tr><td>display</td><td><code>public final void display() { open(); print(); close(); }</code></td><td>Template Method</td></tr>
<tr><td>CountDisplay</td><td><code>extends Display</code>, <code>super(impl)</code>, <code>multiDisplay(int times)</code> 추가</td><td>리스트 9-2</td></tr>
<tr><td>DisplayImpl</td><td>추상 클래스: rawOpen, rawPrint, rawClose (open·print·close에 각각 대응)</td><td>리스트 9-3</td></tr>
<tr><td>StringDisplayImpl</td><td>rawOpen·rawClose = printLine(+---+), rawPrint = <code>"|" + string + "|"</code>, width = 문자열 길이</td><td>리스트 9-4</td></tr>
<tr><td>Main</td><td><code>Display d2 = new CountDisplay(new StringDisplayImpl("Hello, World."));</code></td><td>리스트 9-5</td></tr>
<tr><td>d2.multiDisplay?</td><td>변수 타입이 Display라 못 부름. d3(CountDisplay형)만 가능</td><td></td></tr>
<tr><td>Abstraction 역</td><td>기능 계층 최상위. Implementor 메서드로 기본 기능만 기술, Implementor를 가짐 → <code>Display</code></td><td>p.180</td></tr>
<tr><td>RefinedAbstraction 역</td><td>Abstraction에 기능 추가 → <code>CountDisplay</code></td><td></td></tr>
<tr><td>Implementor 역</td><td>구현 계층 최상위. Abstraction의 API를 구현할 메서드 규정 → <code>DisplayImpl</code></td><td></td></tr>
<tr><td>ConcreteImplementor 역</td><td>Implementor의 API를 구체적으로 구현 → <code>StringDisplayImpl</code></td><td></td></tr>
</tbody>
</table></div>

<h2 id="gc-br2">Bridge 설계 힌트</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>분리하면 확장이 편하다</td><td>기능 추가 시 구현 계층은 수정 불필요, 새 기능은 <strong>모든 구현</strong>에서 이용 가능</td><td>p.181 ★</td></tr>
<tr><td>실행 환경 대응</td><td>환경 공통 API = Implementor, A·B·C 버전 = ConcreteImplementor 3개</td><td></td></tr>
<tr><td>조합 수</td><td>기능 m × 구현 n → 상속만이면 m×n개, Bridge면 m+n개</td><td>💡</td></tr>
<tr><td>상속</td><td><code>class SomethingGood extends Something</code> — 소스를 다시 쓰지 않는 한 못 바꿈 → <strong>강한 결합</strong></td><td></td></tr>
<tr><td>위임</td><td>‘일을 하라’고 했더니 모두 impl에 떠넘김. 인스턴스를 넘기는 시점에 연결 → <strong>약한 결합</strong></td><td>p.182</td></tr>
<tr><td>구현 전환</td><td>다른 ConcreteImplementor를 넘기면 끝. 고칠 곳은 Main뿐(의존성 주입)</td><td></td></tr>
<tr><td>📝 세미나</td><td>Bridge = 상속(기능 쪽, Template Method) &amp; 주입(구현 쪽, Strategy)을 동시에</td><td>코드는 별로 중요치 X</td></tr>
<tr><td>문제 9-1</td><td>랜덤 횟수 표시 = 기능 → CountDisplay 확장, <code>randomDisplay(int times)</code></td><td></td></tr>
<tr><td>문제 9-2</td><td>텍스트 파일 표시 = 구현 → DisplayImpl 확장, FileDisplayImpl</td><td></td></tr>
<tr><td>문제 9-3</td><td>문자 표시(CharDisplayImpl) = 구현 + 점점 늘리기(IncreaseDisplay) = 기능 → 둘로 나눔</td><td>그림 9-4·9-5</td></tr>
<tr><td>관련 패턴</td><td>Template Method(구현 계층 이용) · Abstract Factory(ConcreteImplementor 구축) · Adapter(API 다른 클래스 결합)</td><td>p.182</td></tr>
</tbody>
</table></div>

<h1 id="gc-ch-7">Strategy</h1>
<h2 id="gc-st1">Strategy 핵심</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>정의</td><td>구현한 <strong>알고리즘(전략)을 보조리 교환</strong>해 같은 문제를 다른 방법으로 해결</td><td>p.186</td></tr>
<tr><td>이름 뜻</td><td>strategy = 전략(작전, 방안, 방법) ≈ 알고리즘</td><td></td></tr>
<tr><td>📝 세미나</td><td>가변을 빼내고(분리) 필요할 때 <strong>주입</strong>으로 합침. 주입 = ‘포함’ 관계</td><td>변하는 것의 분리 #2</td></tr>
<tr><td>두 전략</td><td>WinningStrategy(이기면 같은 손) · ProbStrategy(직전 손에서 확률 계산)</td><td></td></tr>
<tr><td>Hand</td><td>enum: ROCK("바위",0), SCISSORS("가위",1), PAPER("보",2), 필드 name·handvalue</td><td>리스트 10-1</td></tr>
<tr><td>getHand</td><td><code>return hands[handvalue];</code> → Singleton의 일종 + static Factory Method</td><td>📝 어떻게 쓰였을까?</td></tr>
<tr><td>fight</td><td>같으면 0, <code>(this.handvalue + 1) % 3 == h.handvalue</code>면 1(this 승), 아니면 -1</td><td></td></tr>
<tr><td>강약 규칙</td><td>바위(0)→가위(1)→보(2)→바위: ‘다음 값’을 이긴다</td><td></td></tr>
<tr><td>isStrongerThan / isWeakerThan</td><td>fight(h) == 1 / fight(h) == -1</td><td></td></tr>
<tr><td>Hand는 등장인물?</td><td>Player·전략들이 쓰지만 Strategy 패턴의 등장인물은 <strong>아님</strong></td><td>📝 일반 클래스도 가능</td></tr>
<tr><td>Strategy 인터페이스</td><td><code>Hand nextHand();</code> 다음 손 · <code>void study(boolean win);</code> 승패 학습</td><td>리스트 10-2</td></tr>
<tr><td>WinningStrategy</td><td><code>if (!won) prevHand = Hand.getHand(random.nextInt(3)); return prevHand;</code> study: <code>won = win;</code></td><td>어리석은 전략</td></tr>
<tr><td>ProbStrategy history</td><td><code>history[직전 손][이번 손]</code>, 처음엔 모두 1. 값이 클수록 과거 승률 높음</td><td>리스트 10-4</td></tr>
<tr><td>ProbStrategy nextHand</td><td>getSum만큼 난수 → 3:5:7이면 0~2 바위, 3~7 가위, 8~14 보</td><td></td></tr>
<tr><td>ProbStrategy study</td><td>이기면 이번 손 칸++, 지면 나머지 두 손 칸++</td><td>상대에 패턴이 있다는 전제</td></tr>
<tr><td>Player</td><td>이름과 전략으로 생성. nextHand → <code>strategy.nextHand()</code>(위임)</td><td>리스트 10-5</td></tr>
<tr><td>win / lose / even</td><td>study(true)+wincount / study(false)+losecount / gamecount만</td><td></td></tr>
<tr><td>Main</td><td>KIM=WinningStrategy(seed1), LEE=ProbStrategy(seed2), 10,000회 대전</td><td>리스트 10-6</td></tr>
<tr><td>314 15 결과</td><td>KIM 3167승 3490패, LEE 3490승 3167패(같은 시드면 항상 같은 결과)</td><td>Java로 재현 확인</td></tr>
<tr><td>Winner 출력 시점</td><td>출력한 뒤 win()을 부르므로 이번 판 반영 전 기록이 찍힘</td><td></td></tr>
<tr><td>Strategy 역</td><td>전략을 이용하기 위한 API 결정 → <code>Strategy</code></td><td>p.197</td></tr>
<tr><td>ConcreteStrategy 역</td><td>Strategy API를 실제로 구현(작전·방안·방법·알고리즘) → <code>WinningStrategy</code>, <code>ProbStrategy</code></td><td></td></tr>
<tr><td>Context 역</td><td>ConcreteStrategy 인스턴스를 가지고 필요에 따라 이용(호출은 Strategy API) → <code>Player</code></td><td></td></tr>
</tbody>
</table></div>

<h2 id="gc-st2">Strategy 설계 힌트</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>일부러 분리하는 이유</td><td>알고리즘 개량 시 API를 지키고 ConcreteStrategy만 수정. 위임(약한 결합)이라 전환 쉬움</td><td>p.198</td></tr>
<tr><td>게임 사고 루틴</td><td>사용자 선택에 맞게 난이도(사고 루틴 레벨)를 손쉽게 전환</td><td></td></tr>
<tr><td>실행 중 교체</td><td>SlowButLessMemoryStrategy ↔ FastButMoreMemoryStrategy</td><td></td></tr>
<tr><td>검산</td><td>빠르지만 버그가 있을지 모르는 알고리즘을 느리지만 확실한 알고리즘으로 검산</td><td></td></tr>
<tr><td>java.util.Random</td><td>선형합동법. 스레드 세이프. 보안 용도 ✗</td><td>p.199</td></tr>
<tr><td>ThreadLocalRandom</td><td>멀티스레드에서 고성능. 보안 용도 ✗</td><td></td></tr>
<tr><td>SecureRandom</td><td>암호학적으로 강함. 보안 용도 ○, 스레드 세이프</td><td></td></tr>
<tr><td>Comparator</td><td>비교 기준 = 정렬 전략. TreeMap·TreeSet·List.sort에 주입</td><td>📝 세미나</td></tr>
<tr><td>IV에 저장</td><td>‘IV에 넣음 = 계속 쓰겠다는 의미’, ‘IV = 일관성’ → <code>private final Comparator comparator;</code></td><td>📝</td></tr>
<tr><td>TreeSet + reverseOrder</td><td>7,4,9,1,5 → <code>[9, 7, 5, 4, 1]</code>(기본은 [1, 4, 5, 7, 9])</td><td></td></tr>
<tr><td>문제 10-1</td><td>RandomStrategy: nextHand = <code>Hand.getHand(random.nextInt(3))</code>, study는 빈 메서드</td><td></td></tr>
<tr><td>문제 10-2</td><td><code>this == h</code>로 충분: enum 상수는 손마다 인스턴스 하나</td><td></td></tr>
<tr><td>문제 10-3</td><td>필드는 기본값(boolean=false)으로 초기화. 지역 변수는 초기화 안 하면 컴파일 에러</td><td></td></tr>
<tr><td>문제 10-4</td><td><code>list.sort((a, b) -&gt; a.compareTo(b))</code> / <code>(a, b) -&gt; b.compareTo(a)</code></td><td>그림 10-4</td></tr>
<tr><td>관련 패턴</td><td>Flyweight(ConcreteStrategy 공유) · Abstract Factory(공장·부품·제품 전환) · State(상태마다 반드시 전환)</td><td>p.199</td></tr>
<tr><td>Strategy vs State</td><td>Strategy: 필요 없으면 안 바꿔도 됨 / State: 상태가 변할 때마다 위임 대상이 반드시 바뀜</td><td></td></tr>
</tbody>
</table></div>

<h1 id="gc-ch-8">Composite</h1>
<h2 id="gc-cp1">Composite 핵심</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>목적</td><td>그릇과 내용물을 동일시해 재귀적인 구조를 만든다</td><td>그릇과 내용물을 동일시한다</td></tr>
<tr><td>이름 뜻</td><td>composite = 혼합물, 복합물</td><td></td></tr>
<tr><td>디렉터리 엔트리</td><td>디렉터리와 파일을 합친 말 = 둘을 같은 종류로 간주</td><td></td></tr>
<tr><td>Entry</td><td>getName · getSize(추상) · printList() public · printList(String) protected 추상 · toString</td><td>리스트 11-1</td></tr>
<tr><td>오버로드</td><td>printList()와 printList(String): 이름 같고 인수 다름</td><td>다중정의</td></tr>
<tr><td>toString</td><td><code>getName() + " (" + getSize() + ")"</code> → Template Method</td><td></td></tr>
<tr><td>File</td><td>name · size. <code>prefix + "/" + this</code> (toString 자동 호출). 추상 아님</td><td>리스트 11-2</td></tr>
<tr><td>Directory</td><td>name · <code>List&lt;Entry&gt; directory = new ArrayList&lt;&gt;()</code> (다이아몬드 연산자). size 필드 없음</td><td>리스트 11-3</td></tr>
<tr><td>getSize</td><td><code>size += entry.getSize();</code> File이든 Directory든 같은 메서드 → 재귀 호출</td><td>⭐</td></tr>
<tr><td>printList</td><td>자신 출력 후 <code>entry.printList(prefix + "/" + name)</code></td><td></td></tr>
<tr><td>add</td><td>종류를 조사하지 않고 <code>directory.add(entry); return this;</code></td><td>반환 타입 Entry → 연쇄 호출 불가</td></tr>
<tr><td>실행 결과</td><td>root 30000 → 31500, usr 1500, youngjin 300, gildong 300, dojun 900</td><td>Java로 확인</td></tr>
<tr><td>Leaf 역</td><td>내용물 → <code>File</code></td><td></td></tr>
<tr><td>Composite 역</td><td>그릇 → <code>Directory</code></td><td></td></tr>
<tr><td>Component 역</td><td>둘을 동일시하는 상위 클래스 → <code>Entry</code></td><td></td></tr>
<tr><td>Client 역</td><td>사용자 → <code>Main</code></td><td></td></tr>
</tbody>
</table></div>

<h2 id="gc-cp2">Composite 설계 힌트 · 연습 문제</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>복수와 단수 동일시</td><td>여러 개를 모아 하나처럼: InputTest, 도형 그룹</td><td></td></tr>
<tr><td>add의 위치</td><td>예제: Composite(Directory) / GoF: Component에 두고 Leaf는 오류 처리</td><td>클래스의 책무</td></tr>
<tr><td>재귀 구조 예</td><td>윈도 시스템 · 글머리 기호 · 매크로 명령 · 트리 구조 데이터 전반</td><td></td></tr>
<tr><td>관련 패턴</td><td>Command(매크로) · Visitor(돌아다니며 처리) · Decorator(장식 틀과 내용물 동일시)</td><td></td></tr>
<tr><td>문제 11-1</td><td>메뉴, DOM, 조직도, 도형 그룹, 테스트 묶음 등</td><td></td></tr>
<tr><td>문제 11-2</td><td>Entry에 <code>parent</code> + <code>getFullName()</code>, Directory.add에서 <code>entry.parent = this</code></td><td>Java로 확인</td></tr>
</tbody>
</table></div>

<h1 id="gc-ch-9">Facade</h1>
<h2 id="gc-fa1">Facade 핵심</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>목적</td><td>복잡한 내부를 정리해 <strong>높은 수준의 간단한 API(창구)</strong>를 제공</td><td>단순한 창구를 만든다</td></tr>
<tr><td>이름 뜻</td><td>facade = 건물의 정면(파사드)</td><td>프랑스어 façade</td></tr>
<tr><td>필요한 때</td><td>클래스가 많고 얽혀서 <strong>올바른 순서로</strong> 호출하기 어려울 때</td><td></td></tr>
<tr><td>Database</td><td><code>getProperties("maildata")</code> → maildata.txt를 Properties로 읽음. 생성자 <code>private</code></td><td>리스트 15-1</td></tr>
<tr><td>HtmlWriter</td><td><code>title</code> · <code>paragraph</code> · <code>link</code> · <code>mailto</code> · <code>close</code></td><td>리스트 15-2</td></tr>
<tr><td>숨은 제약</td><td><code>title</code>을 <strong>가장 먼저</strong> 호출해야 함 → PageMaker가 지켜 줌</td><td></td></tr>
<tr><td>mailto 출력</td><td><code>&lt;p&gt;&lt;a href="mailto:주소"&gt;이름&lt;/a&gt;&lt;/p&gt;</code> (mailto → link → paragraph)</td><td>Java로 확인</td></tr>
<tr><td>PageMaker</td><td>public 메서드는 <code>makeWelcomePage(mailaddr, filename)</code> <strong>하나</strong>. 생성자 <code>private</code></td><td>리스트 15-3</td></tr>
<tr><td>호출 순서</td><td>getProperties → new HtmlWriter → title → paragraph ×2 → mailto → close</td><td></td></tr>
<tr><td>Main</td><td><code>PageMaker.makeWelcomePage("hyuki@example.com", "welcome.html");</code> 한 줄</td><td>리스트 15-4</td></tr>
<tr><td>실행 결과</td><td><code>welcome.html is created for hyuki@example.com (Hiroshi Yuki)</code></td><td></td></tr>
<tr><td>없는 주소</td><td>getProperty → <code>null</code> → ‘null's web page’ 생성(예외 없음)</td><td>Java로 확인</td></tr>
<tr><td>Facade 역</td><td>단순한 창구 → <code>PageMaker</code></td><td></td></tr>
<tr><td>그 밖의 많은 배역</td><td>각자 일함. Facade를 <strong>호출하지 않음</strong> → <code>Database</code>, <code>HtmlWriter</code></td><td></td></tr>
<tr><td>Client 역</td><td>Facade를 이용 → <code>Main</code> (GoF 책: 패턴에 포함 안 함)</td><td></td></tr>
</tbody>
</table></div>

<h2 id="gc-fa2">Facade 설계 힌트 · 연습 문제</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>핵심</td><td><strong>API 수를 줄인다</strong> = 외부와의 결합이 느슨 → 패키지 재사용 쉬움</td><td></td></tr>
<tr><td>public 주의</td><td>메서드·필드·클래스를 함부로 public으로 두면 내부를 고치기 어려움</td><td></td></tr>
<tr><td>재귀적 Facade</td><td>Facade를 가진 클래스 집합 여럿을 모아 그 위에 다시 Facade</td><td></td></tr>
<tr><td>심리적 요인</td><td>숙련자는 머릿속에 있어서, 아는 척하려고 창구를 안 만듦 → 노하우는 <strong>코드로</strong></td><td></td></tr>
<tr><td>문제 15-1</td><td>Database·HtmlWriter 선언에서 <code>public</code> 삭제(package-private) → 밖에서 쓰면 컴파일 에러</td><td>Java로 확인</td></tr>
<tr><td>문제 15-2</td><td><code>makeLinkPage(filename)</code>: title("Link page") → propertyNames로 mailto 반복 → close → "is created."</td><td>순서는 해시 순</td></tr>
<tr><td>관련 패턴</td><td>Abstract Factory(생성의 Facade) · Singleton(창구는 하나) · Mediator(단방향 vs 양방향)</td><td></td></tr>
</tbody>
</table></div>

<h1 id="gc-ch-10">Mediator</h1>
<h2 id="gc-md1">Mediator 핵심</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>목적</td><td>멤버끼리 직접 통신하지 않고 <strong>중재자하고만</strong> 통신. 조정 로직은 중재자에만</td><td>중재자를 통해 처리한다</td></tr>
<tr><td>용어</td><td>mediator = 조정자(중재자) · colleague = 동료(멤버)</td><td>GoF 용어</td></tr>
<tr><td>규칙</td><td>멤버는 중재자에게 <strong>보고</strong>, 중재자만 멤버에게 <strong>지시</strong></td><td></td></tr>
<tr><td>Mediator</td><td><code>createColleagues()</code> 멤버 생성 · <code>colleagueChanged()</code> 상담 요청</td><td>리스트 16-1</td></tr>
<tr><td>Colleague</td><td><code>setMediator(m)</code> 중재자 기억 · <code>setColleagueEnabled(b)</code> 중재자의 지시</td><td>리스트 16-2</td></tr>
<tr><td>ColleagueButton</td><td><code>extends Button implements Colleague</code>. 상태 변화를 알리지 않음</td><td>리스트 16-3</td></tr>
<tr><td>ColleagueTextField</td><td>+ TextListener. 활성 흰색/비활성 lightGray. <code>textValueChanged</code> → <code>mediator.colleagueChanged()</code></td><td>리스트 16-4</td></tr>
<tr><td>ColleagueCheckbox</td><td>+ ItemListener. CheckboxGroup으로 <strong>라디오 버튼</strong>. <code>itemStateChanged</code> → 알림</td><td>리스트 16-5</td></tr>
<tr><td>LoginFrame 생성자</td><td>배경색 · 4×2 GridLayout · createColleagues · 배치 · colleagueChanged(초기 상태) · 표시</td><td>리스트 16-6</td></tr>
<tr><td>setMediator(this)</td><td>this = LoginFrame(중재자)</td><td></td></tr>
<tr><td>colleagueChanged</td><td>Guest면 이름·패스워드 비활성, OK 활성 / Login이면 이름 활성 + <code>userpassChanged()</code></td><td>⭐ 로직이 모이는 곳</td></tr>
<tr><td>userpassChanged</td><td>이름 있음 → 패스워드 활성, 패스워드도 있으면 OK 활성 / 이름 없음 → 둘 다 비활성. <code>private</code></td><td></td></tr>
<tr><td>Cancel</td><td>항상 활성</td><td></td></tr>
<tr><td>Mediator 역</td><td>API 정의 → <code>Mediator</code></td><td></td></tr>
<tr><td>ConcreteMediator 역</td><td>실제 조정 → <code>LoginFrame</code></td><td></td></tr>
<tr><td>Colleague 역</td><td>API 정의 → <code>Colleague</code></td><td></td></tr>
<tr><td>ConcreteColleague 역</td><td>구현 → <code>ColleagueButton</code>, <code>ColleagueTextField</code>, <code>ColleagueCheckbox</code></td><td></td></tr>
</tbody>
</table></div>

<h2 id="gc-md2">Mediator 설계 힌트</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>분산이 화를 부를 때</td><td>표시 로직을 colleagueChanged 한곳에 → 버그도 <strong>여기만</strong> 디버깅</td><td></td></tr>
<tr><td>통신 경로</td><td>n×(n−1): 2→2, 3→6, 4→12, 5→20, 6→30</td><td></td></tr>
<tr><td>재사용</td><td>ConcreteColleague는 쉬움 / ConcreteMediator는 앱 의존이라 어려움</td><td></td></tr>
<tr><td>GUI 주의</td><td>Listener만으로도 같은 기능 가능 → 무리하게 적용하지 말 것</td><td></td></tr>
<tr><td>규칙 추가</td><td>‘4자 이상일 때 OK’ 같은 규칙은 LoginFrame(userpassChanged)만 수정</td><td>응용</td></tr>
<tr><td>관련 패턴</td><td>Facade(단방향 vs 양방향) · Observer(Mediator–Colleague 통신)</td><td></td></tr>
</tbody>
</table></div>

<h1 id="gc-ch-11">Observer</h1>
<h2 id="gc-o1">Observer 핵심</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>목적</td><td>관찰 대상의 상태가 변하면 <strong>관찰자에게 알려 준다</strong>. 상태 변화에 따른 처리를 기술할 때 효과적</td><td>p.308</td></tr>
<tr><td>이름 뜻</td><td>observer = 관찰(observe)하는 사람, 관찰자</td><td></td></tr>
<tr><td>Observer 인터페이스</td><td><code>public abstract void update(NumberGenerator generator);</code></td><td>리스트 17-1</td></tr>
<tr><td>java.util.Observer</td><td>교안의 Observer와 다름. <strong>비추천(deprecated)</strong>이라 새 프로그램에 쓰지 않음</td><td>📝</td></tr>
<tr><td>NumberGenerator</td><td>수를 생성하는 <strong>추상 클래스</strong>. 관찰자 관리 + 추상 메서드 getNumber·execute</td><td>subclass responsibility</td></tr>
<tr><td>observers</td><td><code>private List&lt;Observer&gt; observers = new ArrayList&lt;&gt;();</code></td><td>형은 List, 구현체는 ArrayList</td></tr>
<tr><td>addObserver / deleteObserver</td><td><code>observers.add(observer)</code> / <code>observers.remove(observer)</code></td><td></td></tr>
<tr><td>notifyObservers</td><td><code>for (Observer o: observers) { o.update(this); }</code></td><td>모든 관찰자에게 통지</td></tr>
<tr><td>RandomNumberGenerator</td><td><code>execute</code>: <code>number = random.nextInt(50);</code> 후 <code>notifyObservers();</code>를 20번</td><td>0~49</td></tr>
<tr><td>nextInt(n)</td><td>0 이상 n <strong>미만</strong>의 정수</td><td></td></tr>
<tr><td>DigitObserver</td><td><code>"DigitObserver:" + generator.getNumber()</code> 숫자로 표시</td><td>implements Observer</td></tr>
<tr><td>GraphObserver</td><td>getNumber 개수만큼 <code>*</code>를 찍어 간이 그래프</td><td>3 → GraphObserver:***</td></tr>
<tr><td>Thread.sleep(100)</td><td>표시되는 모습을 잘 보려고 속도를 늦춤</td><td></td></tr>
<tr><td>Main</td><td>Generator 1개 + Observer 2개, addObserver로 등록 후 execute</td><td>리스트 17-6</td></tr>
<tr><td>Subject 역</td><td>관찰되는 대상. Observer 등록·삭제 + 현재 상태를 가져오는 메서드 → <code>NumberGenerator</code></td><td>p.314</td></tr>
<tr><td>ConcreteSubject 역</td><td>상태가 변경되면 등록된 Observer에 알림 → <code>RandomNumberGenerator</code></td><td></td></tr>
<tr><td>Observer 역</td><td>Subject로부터 ‘상태가 변화했어요’를 전달받음(update) → <code>Observer</code></td><td></td></tr>
<tr><td>ConcreteObserver 역</td><td>update 안에서 Subject의 현재 상태를 취득 → <code>DigitObserver</code>, <code>GraphObserver</code></td><td></td></tr>
</tbody>
</table></div>

<h2 id="gc-o2">Observer 설계 힌트</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>교환 가능성</td><td>Subject는 관찰자가 Observer를 구현했다는 것만, Observer는 대상이 NumberGenerator 하위 클래스라는 것만 앎</td><td>p.315</td></tr>
<tr><td>★ 추상으로 분리</td><td>추상 클래스·인터페이스로 구상 클래스에서 추상 메서드를 분리</td><td>📝 ★</td></tr>
<tr><td>★ 인수·필드의 형</td><td>인수·필드는 구상 클래스형이 아니라 추상 클래스·인터페이스형으로</td><td>📝 ★</td></tr>
<tr><td>Observer의 순서</td><td>먼저 등록한 Observer의 update가 먼저 호출. 그래도 순서가 바뀌어도 문제없게 설계</td><td></td></tr>
<tr><td>무한 통지</td><td>Observer가 update에서 Subject 상태를 바꾸면 통지가 영원히 반복될 수 있음</td><td>p.316</td></tr>
<tr><td>무한 통지 대책</td><td>통지 처리 중인지 Observer가 판단 / 통지 타이밍을 Subject가 고려</td><td></td></tr>
<tr><td>update (1)</td><td><code>update(NumberGenerator generator)</code> Subject만 넘김</td><td>p.317</td></tr>
<tr><td>update (2)</td><td><code>update(NumberGenerator generator, int number)</code> 힌트 정보도 넘김 → Subject가 Observer 처리를 의식</td><td></td></tr>
<tr><td>update (3)</td><td><code>update(int number)</code> → 여러 Subject를 관찰하면 부적절</td><td></td></tr>
<tr><td>Publish-Subscribe</td><td>Observer는 능동적 관찰이 아니라 ‘전달’받기를 수동적으로 기다림. publish(발행)·subscribe(구독)</td><td></td></tr>
<tr><td>MVC</td><td>Model–View 관계 = Subject–Observer 관계. 보통 Model 하나에 View 여럿</td><td></td></tr>
<tr><td>IncrementalNumberGenerator</td><td><code>while (number &lt; end) { notifyObservers(); number += inc; }</code> (10, 50, 5) → 10~45</td><td>문제 17-1</td></tr>
<tr><td>새 ConcreteObserver</td><td>Observer 구현 + update에서 getNumber + Main에서 addObserver</td><td>문제 17-2</td></tr>
<tr><td>관련 패턴</td><td>Mediator(Colleague 통신에 Observer 사용. Observer는 통지·동기화가 주안점)</td><td>p.318</td></tr>
</tbody>
</table></div>

<h1 id="gc-ch-12">Memento</h1>
<h2 id="gc-m1">Memento 핵심</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>목적</td><td><strong>캡슐화의 파괴에 빠지지 않고</strong> 인스턴스의 상태를 저장·복원</td><td>p.322</td></tr>
<tr><td>이름 뜻</td><td>memento = 기념품, 유품, 추억거리</td><td></td></tr>
<tr><td>캡슐화의 파괴</td><td>내부 정보에 부주의하게 접근을 허락 → 내부 구조에 의존하는 코드가 곳곳에 흩어져 수정이 곤란</td><td></td></tr>
<tr><td>할 수 있는 일</td><td>실행 취소(undo) · 다시 실행(redo) · 작업 이력(history) · 현재 상태 저장(snapshot)</td><td></td></tr>
<tr><td>게임 규칙</td><td>1의 눈 +100 · 2의 눈 절반 · 6의 눈 과일 · 그 밖 변동 없음 · 돈이 없어지면 종료</td><td>bet</td></tr>
<tr><td>패키지</td><td>Memento·Gamer는 <code>game</code> 패키지, Main은 이름 없는 패키지</td><td>표 18-1</td></tr>
<tr><td>Memento 필드</td><td><code>private int money;</code> <code>private List&lt;String&gt; fruits;</code></td><td></td></tr>
<tr><td>getMoney</td><td><code>public</code> → narrow interface</td><td></td></tr>
<tr><td>생성자 Memento(int)</td><td>접근 제한자 없음(default) → wide interface. game 밖에서 new 불가</td><td>컴파일 에러</td></tr>
<tr><td>addFruit / getFruits</td><td>default → wide interface. getFruits는 <code>new ArrayList&lt;&gt;(fruits)</code> 복사본 반환</td><td></td></tr>
<tr><td>createMemento</td><td>현재 상태 저장(스냅샷). <code>new Memento(money)</code> + ‘맛있는 ’ 과일만 addFruit</td><td>Gamer</td></tr>
<tr><td>restoreMemento</td><td><code>this.money = memento.getMoney(); this.fruits = memento.getFruits();</code> undo, ‘부활의 주문’</td><td>Gamer</td></tr>
<tr><td>Main 저장 조건</td><td><code>gamer.getMoney() &gt; memento.getMoney()</code> → createMemento</td><td>많이 늘면</td></tr>
<tr><td>Main 복원 조건</td><td><code>gamer.getMoney() &lt; memento.getMoney() / 2</code> → restoreMemento</td><td>많이 줄면</td></tr>
<tr><td>Originator 역</td><td>Memento를 만들고, 넘겨받은 Memento로 그 시점 상태로 되돌림 → <code>Gamer</code></td><td>p.331</td></tr>
<tr><td>Memento 역</td><td>Originator의 내부 정보를 정리하지만 누구에게나 공개하지 않음 → <code>Memento</code></td><td></td></tr>
<tr><td>Caretaker 역</td><td>언제 저장·복원할지 정하고 Memento를 <strong>블랙박스로 통째로 보관</strong> → <code>Main</code></td><td>p.332</td></tr>
<tr><td>wide interface</td><td>복원에 필요한 정보를 모두 얻는 메서드 집합. <strong>Originator만</strong> 사용</td><td></td></tr>
<tr><td>narrow interface</td><td>Caretaker에 보여 주는 것. 내부 상태 공개를 방지</td><td></td></tr>
<tr><td>연결</td><td>Originator–Memento: 넓은 인터페이스(친밀) · Caretaker–Memento: 좁은 인터페이스</td><td>그림 18-4</td></tr>
</tbody>
</table></div>

<h2 id="gc-m2">접근 제어와 설계 힌트</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>public</td><td>모든 클래스에서 접근</td><td>표 18-2</td></tr>
<tr><td>protected</td><td>그 패키지 및 하위 클래스에서 접근</td><td></td></tr>
<tr><td>default(없음)</td><td>그 패키지에서만 접근</td><td></td></tr>
<tr><td>private</td><td>그 클래스에서만 접근</td><td></td></tr>
<tr><td>‘좁다’의 뜻</td><td>내부 상태를 조작할 수 있는 정도가 적다(getMoney로 소지금만 얻음)</td><td>p.334</td></tr>
<tr><td>Main이 할 수 있는 일</td><td>getMoney로 소지금 얻기 + Memento를 변수에 저장해 두기뿐</td><td></td></tr>
<tr><td>Memento 여러 개</td><td>배열 등으로 여러 개 가지면 여러 시점의 상태 저장 가능</td><td></td></tr>
<tr><td>유효기한</td><td>파일로 영속 저장하면 프로그램 버전 업 후 맞지 않을 수 있음</td><td>문제 18-4</td></tr>
<tr><td>역할을 나누는 이유</td><td>Caretaker = 언제 저장·undo / Originator = 만들고 되돌림 → 여러 단계 undo·파일 저장으로 바꿔도 Originator는 그대로</td><td>p.335</td></tr>
<tr><td>Caretaker가 자유 조작하면</td><td>캡슐화 파괴, 저장 상태 훼손, Originator 수정 시 Caretaker도 수정</td><td>문제 18-1</td></tr>
<tr><td>정보가 많을 때</td><td>달라진 부분(증분)만 저장</td><td>문제 18-2</td></tr>
<tr><td>number 접근 제어</td><td>필드 private + 읽기 메서드 default + 쓰기 메서드 없음</td><td>문제 18-3</td></tr>
<tr><td>파일 저장</td><td>Memento의 static <code>saveToFile</code>·<code>loadFromFile</code>. 실패하면 false / null</td><td>문제 18-4</td></tr>
<tr><td>직렬화 주의</td><td>신뢰할 수 없는 데이터 복원은 보안 문제. 해답은 줄 바꿈 구분 문자열로 저장</td><td>Serializable</td></tr>
<tr><td>관련 패턴</td><td>Command(undo·redo) · Prototype(전부 복사 vs 필요한 정보만) · State(클래스가 상태 vs 인스턴스가 상태)</td><td>p.335</td></tr>
</tbody>
</table></div>

<h1 id="gc-ch-13">Flyweight</h1>
<h2 id="gc-5">Flyweight 핵심</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>목적</td><td>인스턴스를 최대한 <strong>공유</strong>하고 쓸데없이 <strong>new하지 않는다</strong></td><td>p.364</td></tr>
<tr><td>이름 뜻</td><td>flyweight = 복싱의 가장 가벼운 체급(플라이급). 무게 = <strong>메모리 사용량</strong></td><td></td></tr>
<tr><td>BigChar</td><td>큰 문자. 생성자에서 "big" + charname + ".txt" 파일을 읽어 fontdata에 저장</td><td>없으면 charname + "?"</td></tr>
<tr><td>BigCharFactory</td><td>BigChar를 공유하면서 생성. Singleton으로 구현</td><td></td></tr>
<tr><td>pool</td><td><code>private Map&lt;String,BigChar&gt; pool = new HashMap&lt;&gt;();</code></td><td>수영장 풀</td></tr>
<tr><td>키</td><td><code>String.valueOf(charname)</code> → "3"</td><td></td></tr>
<tr><td>getBigChar</td><td><code>pool.get</code> → null이면 new + <code>pool.put</code> → 반환</td><td>공유의 중심</td></tr>
<tr><td>synchronized getBigChar</td><td>동시 호출 시 같은 문자의 BigChar가 2개 생기는 것 방지</td><td>문제 20-3</td></tr>
<tr><td>BigString</td><td><code>bigchars[i] = factory.getBigChar(string.charAt(i));</code> ◀ 공유됨</td><td></td></tr>
<tr><td>공유 안 되는 코드</td><td><code>bigchars[i] = new BigChar(string.charAt(i));</code></td><td></td></tr>
<tr><td>"1212123"</td><td>글자 7개, BigChar 인스턴스는 3개(1, 2, 3)</td><td>그림 20-2</td></tr>
<tr><td>Flyweight 역</td><td>공유하는 편이 나은 것 → <code>BigChar</code></td><td>p.373</td></tr>
<tr><td>FlyweightFactory 역</td><td>Flyweight를 만드는 공장, 만들면 공유됨 → <code>BigCharFactory</code></td><td></td></tr>
<tr><td>Client 역</td><td>공장으로 Flyweight를 만들어 이용 → <code>BigString</code></td><td></td></tr>
<tr><td>GoF와의 차이</td><td>GoF의 ConcreteFlyweight = 이 장의 Flyweight. UnsharedConcreteFlyweight는 예제에 없음</td><td></td></tr>
</tbody>
</table></div>

<h2 id="gc-6">공유할 때 주의할 점</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>내용</th><th>메모</th></tr>
</thead>
<tbody>
<tr><td>여러 곳에 영향</td><td>공유하는 것을 바꾸면 그것을 쓰는 모든 곳이 바뀜 → 정말 공유할 정보만 Flyweight에</td><td>p.374</td></tr>
<tr><td>색 정보</td><td>BigChar에 두면 같은 문자는 같은 색 · BigString에 두면 위치마다 다른 색. 정답은 사용 목적에 따라</td><td></td></tr>
<tr><td>intrinsic</td><td>본래 갖춰진·본질적인. 장소·상황에 의존하지 않음 → <strong>공유 가능</strong> (폰트 데이터)</td><td>p.375</td></tr>
<tr><td>extrinsic</td><td>외부에서 온·비본질적인. 장소·상황에 의존 → <strong>공유 불가능</strong> (몇 번째 문자인가)</td><td></td></tr>
<tr><td>가비지 컬렉션</td><td>사용되지 않는(참조 없는) 인스턴스를 해제해 힙의 빈 영역을 늘리는 처리</td><td></td></tr>
<tr><td>관리되는 인스턴스</td><td>pool이 참조하므로 <strong>GC되지 않음</strong> → 한 번 만든 BigChar는 계속 메모리에</td><td></td></tr>
<tr><td>참조 없애기</td><td>명시적 삭제는 불가. HashMap에서 엔트리를 삭제(<code>pool.remove</code>)하면 참조가 사라짐</td><td></td></tr>
<tr><td>메모리 이외의 리소스</td><td>시간(생성 횟수↓ → 속도↑), 파일 핸들(파일 디스크립터), 윈도 핸들</td><td>p.376</td></tr>
<tr><td>static Factory Method</td><td><code>getInstance</code>(Singleton), <code>String.valueOf</code></td><td>p.377</td></tr>
<tr><td>자바 속 Flyweight</td><td><code>Integer.valueOf</code>는 -128~127 캐시 공유, 문자열 리터럴은 상수 풀 공유</td><td>127 == true, 128 == false</td></tr>
<tr><td>메모리 측정</td><td><code>Runtime.getRuntime().gc();</code> 후 <code>totalMemory() - freeMemory()</code></td><td>문제 20-2</td></tr>
<tr><td>shared 생성자</td><td><code>BigString(String string, boolean shared)</code> → true면 getBigChar, false면 new</td><td>문제 20-1</td></tr>
<tr><td>관련 패턴</td><td>Proxy(대리인으로 속도↑) · Composite(Leaf 공유) · Singleton(공장, intrinsic만)</td><td>p.377</td></tr>
</tbody>
</table></div>

<h1 id="gc-ch-14">패턴 비교</h1>
<h2 id="gc-7">한 줄 비교</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>Singleton</th><th>Prototype / Flyweight</th></tr>
</thead>
<tbody>
<tr><td>핵심 동작</td><td>하나만 만들고 그것만 돌려줌</td><td>Prototype: 복사본을 새로 / Flyweight: 같은 것을 공유</td></tr>
<tr><td>인스턴스 수</td><td>클래스당 1개</td><td>Prototype: 요청마다 새로 / Flyweight: 키마다 1개</td></tr>
<tr><td>== 비교</td><td><code>getInstance() == getInstance()</code> → true</td><td>Prototype: <code>create() == create()</code> → false / Flyweight: 같은 문자 → true</td></tr>
<tr><td>핵심 코드</td><td><code>private</code> 생성자 + <code>static getInstance</code></td><td>Prototype: <code>clone()</code>, <code>createCopy</code> / Flyweight: <code>pool.get</code>, <code>pool.put</code></td></tr>
<tr><td>GoF 분류</td><td>생성 패턴</td><td>Prototype: 생성 / Flyweight: 구조</td></tr>
<tr><td>멀티스레드 함정</td><td>lazy 초기화의 null 검사 (문제 5-3)</td><td>Flyweight: getBigChar의 null 검사 (문제 20-3)</td></tr>
<tr><td>비유</td><td>회사 대표 전화번호</td><td>Prototype: 복사기 / Flyweight: 도서관 책</td></tr>
</tbody>
</table></div>

<h2 id="gc-8">Observer · Memento 비교</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>Observer</th><th>Memento</th></tr>
</thead>
<tbody>
<tr><td>핵심 동작</td><td>상태가 바뀌면 관찰자 모두에게 통지</td><td>상태를 저장해 두었다가 그 시점으로 복원</td></tr>
<tr><td>핵심 코드</td><td><code>notifyObservers()</code> → <code>o.update(this)</code></td><td><code>createMemento()</code> / <code>restoreMemento(memento)</code></td></tr>
<tr><td>등장인물</td><td>Subject · ConcreteSubject · Observer · ConcreteObserver</td><td>Originator · Memento · Caretaker</td></tr>
<tr><td>인터페이스의 역할</td><td>Subject와 Observer를 이어 구상 클래스를 교환 가능하게</td><td>wide(Originator용) / narrow(Caretaker용)로 캡슐화 보호</td></tr>
<tr><td>주의할 점</td><td>update 호출 순서에 의존 금지, 무한 통지</td><td>Memento 유효기한(파일 저장), 직렬화 보안</td></tr>
<tr><td>관련 패턴</td><td>Mediator</td><td>Command · Prototype · State</td></tr>
<tr><td>비유</td><td>유튜브 구독 알림</td><td>게임 세이브 파일</td></tr>
</tbody>
</table></div>

<h2 id="gc-9">Factory Method · Builder 비교</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>Factory Method</th><th>Builder</th></tr>
</thead>
<tbody>
<tr><td>핵심 동작</td><td>상위가 생성 절차, 하위가 구체 클래스를 정함</td><td>Director가 조립 순서, ConcreteBuilder가 각 부분을 만듦</td></tr>
<tr><td>핵심 코드</td><td><code>create()</code> → <code>createProduct()</code> + <code>registerProduct()</code></td><td><code>construct()</code> → <code>makeTitle()</code> · <code>makeString()</code> · <code>makeItems()</code> · <code>close()</code></td></tr>
<tr><td>제어 방식</td><td>상속(상위 → 하위, Template Method 응용)</td><td>위임(Director → builder 필드)</td></tr>
<tr><td>등장인물</td><td>Product · Creator · ConcreteProduct · ConcreteCreator</td><td>Builder · ConcreteBuilder · Director · Client</td></tr>
<tr><td>결과 얻기</td><td><code>create()</code>의 반환값(Product)</td><td>ConcreteBuilder의 getResult(getTextResult, getHTMLResult)</td></tr>
<tr><td>모르는 것</td><td>framework는 idcard 패키지를 모름</td><td>Director는 Builder의 하위 클래스를 모름</td></tr>
<tr><td>비유</td><td>붕어빵 틀</td><td>건축 감독과 시공사</td></tr>
</tbody>
</table></div>

<h2 id="gc-12">Factory Method · Builder · Abstract Factory 비교</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>Factory Method</th><th>Builder</th><th>Abstract Factory</th></tr>
</thead>
<tbody>
<tr><td>만드는 것</td><td>제품 하나</td><td>복잡한 인스턴스 하나</td><td>서로 맞물리는 부품 세트</td></tr>
<tr><td>핵심 코드</td><td><code>create()</code> → <code>createProduct()</code></td><td><code>construct()</code> → <code>makeTitle()</code>…</td><td><code>getFactory(이름)</code> → <code>createLink · createTray · createPage</code></td></tr>
<tr><td>구체 클래스를 고르는 법</td><td>하위 클래스(ConcreteCreator)</td><td>Director에 넘기는 ConcreteBuilder</td><td>명령줄 문자열 + 리플렉션(<code>newInstance</code>)</td></tr>
<tr><td>추가하기 쉬운 것</td><td>새 제품 종류</td><td>새 출력 형식</td><td>새 구체적인 공장 (새 부품은 어려움)</td></tr>
<tr><td>비유</td><td>붕어빵 틀</td><td>건축 감독과 시공사</td><td>가구 브랜드</td></tr>
</tbody>
</table></div>

<h2 id="gc-13">Composite 한눈에</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>Composite</th><th>비교 대상</th></tr>
</thead>
<tbody>
<tr><td>핵심 동작</td><td>그릇(Directory)과 내용물(File)을 Entry로 동일시, 같은 메서드로 재귀 호출</td><td>Abstract Factory의 Item·Link·Tray도 같은 구조</td></tr>
<tr><td>핵심 코드</td><td><code>size += entry.getSize();</code></td><td><code>sb.append(item.makeHTML());</code></td></tr>
<tr><td>등장인물</td><td>Leaf · Composite · Component · Client</td><td>Decorator: 장식 틀과 내용물을 동일시</td></tr>
<tr><td>GoF 분류</td><td>구조 패턴</td><td></td></tr>
<tr><td>비유</td><td>택배 상자</td><td></td></tr>
</tbody>
</table></div>

<h2 id="gc-11">Facade · Mediator 비교</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>Facade</th><th>Mediator</th></tr>
</thead>
<tbody>
<tr><td>핵심 동작</td><td>복잡한 내부를 순서대로 불러 주는 창구</td><td>멤버의 보고를 받아 판단하고 지시하는 중재자</td></tr>
<tr><td>핵심 코드</td><td><code>PageMaker.makeWelcomePage(addr, file)</code></td><td><code>colleagueChanged()</code> · <code>setColleagueEnabled(b)</code></td></tr>
<tr><td>통신 방향</td><td>단방향 (Client → Facade → 내부)</td><td>양방향 (Colleague ↔ Mediator)</td></tr>
<tr><td>등장인물</td><td>Facade · 그 밖의 많은 배역 · Client</td><td>Mediator · ConcreteMediator · Colleague · ConcreteColleague</td></tr>
<tr><td>목적</td><td>API 수를 줄여 쓰기 쉽게, 결합 느슨하게</td><td>조정 로직을 한곳에, 통신 경로 줄이기</td></tr>
<tr><td>GoF 분류</td><td>구조 패턴</td><td>행위 패턴</td></tr>
<tr><td>비유</td><td>여행사 창구</td><td>공항 관제탑</td></tr>
</tbody>
</table></div>

<h2 id="gc-10">Bridge · Strategy 비교</h2>
<div class="tw"><table>
<thead>
<tr><th>찾는 것</th><th>Bridge</th><th>Strategy</th></tr>
</thead>
<tbody>
<tr><td>핵심 동작</td><td>기능 계층과 구현 계층을 나누고 impl 필드로 다리를 놓음</td><td>알고리즘을 분리하고 strategy 필드로 갈아 끼움</td></tr>
<tr><td>핵심 코드</td><td><code>impl.rawOpen()</code> · <code>impl.rawPrint()</code> · <code>impl.rawClose()</code></td><td><code>strategy.nextHand()</code> · <code>strategy.study(win)</code></td></tr>
<tr><td>연결 방식</td><td>상속(기능 쪽) + 주입(구현 쪽)</td><td>주입(위임)</td></tr>
<tr><td>등장인물</td><td>Abstraction · RefinedAbstraction · Implementor · ConcreteImplementor</td><td>Strategy · ConcreteStrategy · Context</td></tr>
<tr><td>확장하는 곳</td><td>기능 계층·구현 계층 양쪽 독립적으로</td><td>ConcreteStrategy만 추가</td></tr>
<tr><td>GoF 분류</td><td>구조 패턴</td><td>행위 패턴</td></tr>
<tr><td>비유</td><td>리모컨과 TV</td><td>머리에 꽂는 플러그</td></tr>
</tbody>
</table></div>
`;
