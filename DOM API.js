// DOM API
// axios를 사용하면 편하기 때문에 원형인 ajax를 사용해서 진행할 예정
// 1) 태그
/*
-- 메소드
    document.querySelector() : 하나의 태그 선택
    document.querySelectorAll() : 여러개의 태그 선택 // 배열로 return됨 => 인덱스로 접근 가능

    이때의 selector는 CSS 선택자 문법을 따름 => 특정 태그를 기준으로 관계를 선택 가능(부모, 자식, 형제 등등)
    -- 관계 관련 속성 => 단순 필드
    parentElement : 부모 태그 선택
    children : 자식 태그 선택(배열로 return)
    firstElementChild : 첫 번째 자식 태그 선택
    lastElementChild : 마지막 자식 태그 선택
    previousElementSibling : 이전 형제 태그 선택
    nextElementSibling : 다음 형제 태그 선택

    -- 아래의 getElement는 자주 사용 안 함
    document.getElementById() : ID로 선택
    document.getElementsByTagName() : 태그 이름으로 선택
    document.getElementsByClassName() : 클래스 이름으로 선택
*/

// 2) Event
/*
-1) 이벤트 버블링
    : 이벤트가 발생한 태그에서 상위 태그로 이벤트가 전달되는 현상
    // 캡쳐링 : 브라우저의 DOM 이벤트 흐름에서 위에서 아래로 내려오는 단계
-2) document.addEventListener('이벤트명', 이벤트 핸들러) // 이벤트 핸들러는 이벤트와 관련된 함수 , 이벤트 핸들러만 이벤트 객체를 받음
-3) 이벤트 객체의 정보 // 어디에서 발생하는 지, 어디로 전달되는 지, 해당 태그가 가지고 있는 이벤트 제어
  1. target : 이벤트가 발생한 태그(고정값)
  2. currentTarget : 이벤트가 전달된 태그(유동값) => 이벤트 버블링 시에 유용 // 현재 이벤트가 동작하고 있는 태그
  3. preventDefault() : 기본 이벤트 동작 막기 => a 태그의 이동, form 태그의 제출 등등 (중간 프로젝트 쇼핑몰 장바구니에서 해봄)
    // form 태그는 submit - return은 페이지, 데이터 => 새로고침이 됨
    // ajax는 페이지 새로고침 없이 데이터를 주고받음
    // => ajax와 form 태그는 상극임 // form 태그의 submit을 막고, ajax로 데이터를 주고받음
  4. stopPropagation() : 이벤트 버블링 막기  // Propagation : 전파 / 프로파간다 생각해보면 될 듯
    // => 이벤트가 발생한 태그에서 상위 태그로 이벤트가 전달되는 현상 막기

*/

/*
java -jar restServer.jar // jar 파일 실행
http://localhost:9090
=> 접속 후 하이퍼 링크 클릭하면 각자 DB의 정보를 불러옴

사원 관리 페이지를 만들어 볼 예정
express는 restServer.jar 파일과 통신하는 용도로 사용
uri를 구성하는 방식이 다름 / 기능적인 부분이 빠짐 , method로 구분함(get(조회), post(등록), put(수정), delete(삭제)) 
=> get, delete는 body가 없음 / post, put은 body가 있음 
=> put과 delete는 uri에 id를 포함시키는 것이 일반적(지정해야 함)
=> 사용하는 데이터 포맷이 기본 JSON임
=> network - header - content-type : application/json => body를 통해 주고받는 데이터 포맷이 JSON이라는 의미
form urlencoded는 url 인코딩 방식으로 데이터를 주고받음, form도 url 인코딩 방식을 사용

AJAX(Asynchronous JavaScript And XML) : 비동기 방식으로 서버와 데이터를 주고받는 기술
API는 rest 서버와 통신하는 용도로 사용
*/
