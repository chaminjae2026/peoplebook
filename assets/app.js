/* 도서출판 피플 — 화면 동작 */
(function () {
  "use strict";

  var BLOG = "https://blog.naver.com/peoplebook_kr";
  var SITE = "https://chaminjae.or.kr/peoplebook/";

  var BOOKS = {
    maeum1: {
      kicker: "마음 씨앗 ① · 초등 저학년 인성·글쓰기",
      title: "나를 사랑하는 첫걸음",
      shareTitle: "마음 씨앗 ① 나를 사랑하는 첫걸음",
      sub: "매일 한 줄 쓰고 마음 키우기",
      cover: "assets/img/cover-maeum1.jpg",
      coverAlt: "《마음 씨앗 ① 나를 사랑하는 첫걸음》 표지",
      meta: [
        ["판형", "176 × 248mm"],
        ["쪽수", "120쪽"],
        ["대상", "초등 저학년(1·2학년)"],
        ["구성", "주 2회 · 26주 · 52회차"],
        ["지은이", "한사람"],
        ["감수", "참인재미래교육협회"]
      ],
      body: [
        "하루 10분, 아이와 마주 앉아 짧은 동화를 읽고 오늘의 문장을 따라 씁니다. 세상에서 하나뿐인 나를 아는 일에서 시작해, 내 마음을 알고 다독이는 법, 스스로 해내는 힘, 실수를 두려워하지 않는 용기를 26주 동안 차곡차곡 쌓습니다.",
        "한 회마다 동화 한 편과 ‘오늘의 문장’, 따라 쓰기, ‘나의 한 줄 마음 일기’가 이어집니다. 아이는 쓰는 동안 자기 마음을 읽는 법을 배우고, 어른은 아이가 쓴 한 줄에서 그날의 마음을 만납니다. 26주를 마치면 마음 씨앗 1권 완주 인증서가 남습니다."
      ],
      tocTitle: "이 책의 구성",
      toc: [
        "1부 세상에서 하나뿐인 소중한 나",
        "2부 내 마음을 알고 다독이기",
        "3부 스스로 해내는 힘",
        "4부 실수를 두려워하지 않는 용기",
        "부록 마음 씨앗 1권을 마치며",
        "한 회 = 52편의 짧은 동화 · 오늘의 문장 · 따라 쓰기 · 나의 한 줄"
      ]
    },

    maeum2: {
      kicker: "마음 씨앗 ② · 초등 저학년 인성·글쓰기",
      title: "너와 함께 웃는 하루",
      shareTitle: "마음 씨앗 ② 너와 함께 웃는 하루",
      sub: "매일 한 줄 쓰고 마음 키우기",
      cover: "assets/img/cover-maeum2.jpg",
      coverAlt: "《마음 씨앗 ② 너와 함께 웃는 하루》 표지",
      meta: [
        ["판형", "176 × 248mm"],
        ["쪽수", "120쪽"],
        ["대상", "초등 저학년(1·2학년)"],
        ["구성", "주 2회 · 26주 · 52회차"],
        ["지은이", "한사람"],
        ["감수", "참인재미래교육협회"]
      ],
      body: [
        "1권에서 나를 사랑하는 마음의 씨앗을 심었다면, 2권은 그 마음을 곁의 사람에게 건네는 연습입니다. 친구와 가족, 이웃과 함께 웃고 함께 서운해하는 하루들을 동화와 문장으로 만납니다.",
        "1권과 같은 호흡으로, 동화 한 편과 오늘의 문장, 따라 쓰기, 나의 한 줄이 이어집니다. 1·2권을 모두 마치면 52회차의 기록이 남고, 《엄마와 함께 읽는 마음 씨앗》 가이드북이 그 기록을 가정의 대화로 이어 줍니다."
      ],
      tocTitle: "이 책의 구성",
      toc: [
        "1권과 같은 4부 구성, 주 2회 · 26주 · 52회차",
        "동화 · 오늘의 문장 · 따라 쓰기 · 나의 한 줄",
        "《엄마와 함께 읽는 마음 씨앗》과 1:1 매칭",
        "초등 저학년 1·2학년, 매일 10분"
      ]
    },

    guide: {
      kicker: "마음 씨앗 시리즈 · 가이드북",
      title: "엄마와 함께 읽는 마음 씨앗",
      sub: "1·2권 통합 가이드북 — 하루 3분, 잠자리에서 들려주는 지혜 동화와 엄마의 편지",
      cover: "assets/img/cover-guide.jpg",
      coverAlt: "《엄마와 함께 읽는 마음 씨앗》 표지",
      meta: [
        ["판형", "176 × 248mm"],
        ["쪽수", "116쪽"],
        ["대상", "초등 저학년 자녀를 둔 부모"],
        ["구성", "《마음 씨앗》 1·2권 104회차 1:1 매칭"],
        ["지은이", "한사람"],
        ["감수", "참인재미래교육협회"]
      ],
      body: [
        "아이가 잠들기 전, 하루 3분. 그날 아이가 읽은 《마음 씨앗》의 회차와 같은 번호의 지혜 동화를 들려주고, 이어서 엄마의 편지를 읽어 줍니다. 《마음 씨앗 ①·②》 1~104회차 전 회차를 1:1로 잇는 통합 가이드북입니다.",
        "동화는 옛이야기의 결로 다시 쓴 짧은 이야기이고, 편지는 오늘 아이의 하루를 그대로 안아 주는 말로 쓰였습니다. 책과 가이드북을 나란히 펼치면, 아이의 필사 노트와 엄마의 목소리가 같은 문장을 만납니다."
      ],
      tocTitle: "이 책의 구성",
      toc: [
        "1권 연계 1~52회차 · 2권 연계 1~52회차",
        "회차마다 — 아이 책 속 한 문장",
        "회차마다 — 엄마가 들려주는 두 번째 이야기",
        "회차마다 — 잠자리에서 읽어 주는 엄마의 편지"
      ]
    },

    phonics: {
      kicker: "파닉스 완결 시리즈 · 초등 고학년~중등",
      title: "한 권으로 끝내는 고학년 파닉스",
      sub: "1권 완결 풀버전 — 중등 필수 어휘 · 테스트 · 노트 부록 126쪽",
      cover: "assets/img/cover-phonics.jpg",
      coverAlt: "《한 권으로 끝내는 고학년 파닉스》 표지",
      meta: [
        ["판형", "176 × 248mm"],
        ["쪽수", "126쪽"],
        ["구성", "6파트 24유닛 · 테스트 8회 · 노트 부록 3종"],
        ["대상", "초등 고학년 ~ 중등"],
        ["지은이", "도서출판 피플 교육개발원"],
        ["감수", "참인재미래교육협회"]
      ],
      body: [
        "중학교, 고등학교로 올라갈수록 영어가 갑자기 어려워지는 이유는 단어가 길어지기 때문입니다. information, experience, environment — 외워서는 닿을 수 없는 단어들의 소리 규칙을 익히면 영단어가 다시 손에 잡힙니다. 이 책은 24유닛 동안 같은 원리를 반복해, 처음 보는 단어도 스스로 읽는 힘을 만듭니다.",
        "유닛마다 중등 내신 필수 단어 10개를 발음기호·뜻과 함께 배치했습니다. 한 유닛이 끝나면 철자 빈칸, 10초 스피드 읽기, 받아쓰기와 문장 빈칸, 자가 테스트로 같은 단어를 네 번 더 만납니다."
      ],
      tocTitle: "6파트 24유닛",
      toc: [
        "PART 01 움직이는 단모음",
        "PART 02 장모음과 마법 e",
        "PART 03 자음과 이중자음",
        "PART 04 이중모음 · 겹모음",
        "PART 05 R통제 · 불규칙 · 복수형",
        "PART 06 음절과 강세 어휘",
        "Part Review 6회 · Final Mastery Test 2회",
        "부록 3종 — 단어 3회 쓰기 노트 · 혼동 철자 3회 쓰기 노트 · 규칙 총정리표"
      ]
    },

    gh1932: {
      kicker: "증보 완결본 · 역사 소설",
      title: "1932 경성, 이름 없는 밀정들의 기록",
      sub: "100일의 거짓말 — 살아남기 위해 쓴 가면, 끝내 선택한 신념",
      cover: "assets/img/cover-1932.jpg",
      coverAlt: "《1932 경성, 이름 없는 밀정들의 기록》 표지",
      meta: [
        ["판형", "152 × 225mm (신국판)"],
        ["쪽수", "46쪽 (종이책)"],
        ["형태", "종이책 + EPUB 전자책"],
        ["분야", "역사 소설 · 증보 완결본"],
        ["지은이", "한사람"],
        ["감수", "참인재미래교육협회"]
      ],
      body: [
        "1932년 경성. 화려한 본정 거리 뒤편, 비밀 전당포에 이름 없는 사람들이 오갔습니다. 총독부 동양척식회사의 비밀 자금이 오가던 곳에서, 조선인 소작인이었던 주인공은 강제로 빼앗긴 땅을 되찾기 위해 위험한 거래를 시작합니다.",
        "그 거래의 대가로 그는 조선총독부 동기금고의 비밀 전당포를 들여다보게 됩니다. 이 책은 영웅담이 아니라, 한 끼의 밤과 내일의 생존을 고민하던 평범한 사람들이 시대의 방향이 바뀌는 자리에 서 있던 순간들의 기록입니다.",
        "각 장 끝에는 당시의 실제 역사와 제도를 더 깊이 이해할 수 있는 ‘역사 깊이 읽기’를 덧붙였습니다. 증보 완결본은 표지와 내지의 인쇄 기준을 새로 잡아 다시 만든 판본입니다."
      ],
      tocTitle: "이 책의 흐름",
      toc: [
        "프롤로그 — 사건을 마주친 어느 말단 경찰의 기록",
        "1장 ~ 13장 — 본정의 비밀 전당포와 조선총독부 동기금고",
        "각 장 끝 ‘역사 깊이 읽기’ — 당시 제도와 사건 사료",
        "부록 — 1932년 연표와 사건 사료"
      ]
    }
  };

  BOOKS.aimath1 = {
    kicker: "1권 [입문편] · 수학 개념 교양서",
    title: "AI를 지휘하는 수학 1",
    shareTitle: "AI를 지휘하는 수학 1 : 계산을 넘어 개념으로",
    sub: "계산을 넘어 개념으로 — 수학 학원 가기 전에 먼저 읽는 한 권",
    cover: "assets/img/cover-aimath1.jpg",
    coverAlt: "《AI를 지휘하는 수학 1 : 계산을 넘어 개념으로》 표지",
    meta: [
      ["판형", "152 × 225mm (신국판)"],
      ["쪽수", "209쪽 (종이책)"],
      ["형태", "종이책 · 교보문고 퍼플(POD)"],
      ["시리즈", "전 3권 중 1권 [입문편]"],
      ["정가", "17,000원"],
      ["대상", "수학을 개념부터 다시 세우고 싶은 학생과 어른"],
      ["지은이", "도서출판 피플 교육개발원"],
      ["감수", "참인재미래교육협회"]
    ],
    body: [
      "계산은 AI가 합니다. 그러나 AI에게 무엇을 계산시킬지 문제를 정의하고, 기계가 내놓은 답이 옳은지 검증하는 일은 개념을 아는 사람만이 할 수 있습니다. 이 책은 문제 풀이 요령을 가르치는 참고서가 아니라, 수학이 어떤 필요와 이야기 속에서 태어났는지 그 뿌리를 짚는 지적 안내서입니다.",
      "1권은 수, 분수, 비율, 도형을 다룹니다. 조약돌 하나에서 태어난 수의 개념과 자릿값·십진법, 0과 음수의 사회사, 약수·배수·소수와 분수의 탄생, 어림과 근삿값, 비율과 도형·원주율까지 — 오늘날 교과서에 나오는 개념들이 왜 그 모습으로 생겼는지를 이야기로 풀어냅니다.",
      "각 장 끝에는 AI 시대의 생각 한 스푼과 용어의 재발견을 두었고, 부록으로 교과 연결 지도, AI 지휘 프롬프트 30선, 스스로 확인하는 70문제, 수학사 연표, 개념을 만든 사람들, 1권 핵심 카드, AI 시대 핵심 수학 개념 사전을 담았습니다."
    ],
    tocTitle: "이 책의 흐름",
    toc: [
      "프롤로그 — 수학 학원 가기 전에, 우리가 가장 먼저 물어야 할 질문",
      "1부 수와 연산의 탄생 — 수와 진법, 사칙연산과 구구단",
      "2부 쪼개고 나누는 정밀한 세계 — 약수·배수·소수, 분수와 소수, 어림과 근삿값",
      "3부 관계와 공간을 읽는 눈 — 비·비율·백분율, 도형과 원주율",
      "에필로그 — 이제 여러분은 수학의 언어를 읽는 지휘자입니다",
      "부록 — 교과 연결 지도 · AI 지휘 프롬프트 30선 · 확인 문제 70 · 수학사 연표 · 개념 사전"
    ]
  };

  BOOKS.aimath2 = {
    kicker: "《AI를 지휘하는 수학》 2권 [기본편] · 수학 개념 교양서",
    title: "AI를 지휘하는 수학 2",
    shareTitle: "AI를 지휘하는 수학 2 : 숫자를 넘어 논리로",
    sub: "숫자를 넘어 논리로 — 문자와 함수, 증명과 확률로 세우는 중등 수학의 뼈대",
    cover: "assets/img/cover-aimath2.jpg",
    coverAlt: "《AI를 지휘하는 수학 2 : 숫자를 넘어 논리로》 표지 — 네이비 바탕에 금색 이중 테두리와 수학 2",
    meta: [
      ["판형", "152 × 225mm (신국판)"],
      ["쪽수", "202쪽 (종이책)"],
      ["형태", "종이책 · 출력용 PDF · EPUB"],
      ["시리즈", "전 3권 중 2권 [기본편]"],
      ["정가", "17,000원"],
      ["대상", "중등 수학에서 처음 벽을 만난 학생과 학부모, 고등을 앞둔 예비고"],
      ["지은이", "도서출판 피플 교육개발원"],
      ["감수", "참인재미래교육협회"]
    ],
    body: [
      "초등 수학까지는 제법 하던 아이가 중학교에 올라가 갑자기 벽에 부딪히는 자리는 대개 문자식입니다. 영하 5도의 아침, 지하 1층 주차장의 B1 — 눈으로 셀 수 있던 수의 세계에서 보이지 않는 규칙을 문자로 추론하는 세계로 건너가는 다리에서 아이는 길을 잃습니다. 이 책은 그 다리를 이야기로 놓습니다.",
      "0보다 작은 수를 왜 오랫동안 ‘수’로 인정하지 않았는지, 방정식은 왜 2,000년 전 중국의 바둑판 모양 산가지에서 태어났는지, 데카르트는 천장의 파리를 보며 어떻게 좌표평면을 그렸는지. 각 장 끝에는 ‘AI 시대의 생각 한 스푼’과 ‘생각의 지휘봉’ 질문을 두어, 배운 개념이 AI의 가중치와 함수 상자 위에서 어떻게 움직이는지 확인합니다.",
      "부록으로 확인 문제 50문항과 서술형 20문항(모범 답안), AI 지휘 프롬프트 모음, 핵심 카드와 공식 정리, 개념 사전을 담았습니다. 1권 [입문편]에서 수의 언어를 익히고, 이 2권에서 논리의 뼈대를 세운 뒤 3권 [심화편]의 변화와 무한으로 이어집니다."
    ],
    tocTitle: "이 책의 흐름",
    toc: [
      "감수의 글 — 숫자를 넘어 논리로 가는 고비에서",
      "프롤로그 — 숫자가 문자로 변신하는 순간, 진짜 사고력이 시작된다",
      "1부 보이지 않는 수의 영토 — 1장 거울 너머의 숫자(음수·무리수), 2장 방정식과 부등식",
      "2부 관계를 그리는 언어 — 3장 함수와 그래프, 4장 증명과 피타고라스 정리",
      "3부 불확실성의 수학 — 5장 경우의 수·확률·통계",
      "에필로그 — 기계가 답할 때, 사람은 무엇을 묻는가",
      "부록 — 확인 문제 50문항 · 서술형 20문항 · AI 지휘 프롬프트 · 핵심 카드 · 공식 정리 · 개념 사전"
    ],
    shots: [
      ["assets/img/aimath2-toc.jpg", "차례", "감수의 글과 프롤로그, 3부 5장 차례"],
      ["assets/img/aimath2-open.jpg", "1장 열기", "1장 거울 너머의 숫자 — 음수와 무리수의 발견"],
      ["assets/img/aimath2-chart.jpg", "도해", "5장 확률나무 — 경우의 수를 나무 모양으로 펼치기"]
    ],
    statusTitle: "홈페이지 공개 · 교보문고 퍼플·스마트스토어 등록 준비 중",
    status:
      "종이책(신국판 202쪽, 17,000원)은 교보문고 퍼플(POD)과 스마트스토어 등록을 준비하고 있고, 출력용 PDF와 EPUB도 함께 만들어 두었습니다. 1권 [입문편]·3권 [심화편]과 함께 전 3권이 완결되었습니다. 채널이 열리면 공식 블로그에서 가장 먼저 알려 드립니다."
  };

  BOOKS.aimath3 = {
    kicker: "《AI를 지휘하는 수학》 3권 [심화편] · 수학 개념 교양서",
    title: "AI를 지휘하는 수학 3",
    shareTitle: "AI를 지휘하는 수학 3 : 멈춤이 아닌 변화로",
    sub: "멈춤이 아닌 변화로 — 지수에서 미적분, 벡터·행렬까지 변화와 무한을 읽는 눈",
    cover: "assets/img/cover-aimath3.jpg",
    coverAlt: "《AI를 지휘하는 수학 3 : 멈춤이 아닌 변화로》 표지 — 버건디 바탕에 금색 이중 테두리와 수학 3",
    meta: [
      ["판형", "152 × 225mm (신국판)"],
      ["쪽수", "200쪽 (종이책)"],
      ["형태", "종이책 · 출력용 PDF · EPUB"],
      ["시리즈", "전 3권 중 3권 [심화편] · 완결"],
      ["정가", "17,000원"],
      ["대상", "고등 수학을 앞둔 중·고등학생, 미적분과 AI 원리를 잇고 싶은 성인"],
      ["지은이", "도서출판 피플 교육개발원"],
      ["감수", "참인재미래교육협회"]
    ],
    body: [
      "체스판 위의 쌀알 이야기로 시작합니다. 한 칸에 두 톨, 다음 칸에 네 톨 — 64번째 칸에는 922경 톨이 놓입니다. 숫자가 ‘더하기’로만 커지는 게 아니라 ‘두 배’로 커지는 순간, 우리의 직관은 가장 크게 배신당합니다. 지수는 그 배신을 읽는 언어입니다.",
      "무한과 극한, 찰나를 재는 미분, 조각을 모아 전체를 빚는 적분, 세상을 숫자로 번역하는 벡터와 행렬까지 — 고등 수학의 이름들은 거창하지만 뜻은 놀랄 만큼 명쾌합니다. 미분은 ‘지금 얼마나 빠르게 변하고 있나’를 보는 현미경이고, 적분은 ‘흩어진 변화를 다 쌓으면 전체가 얼마인가’를 재는 망원경입니다.",
      "오늘날 챗GPT와 자율주행차의 심장부도 이 미분(경사하강법)과 적분, 벡터·행렬의 원리로 뛰고 있습니다. 각 장의 ‘AI 시대의 생각 한 스푼’과 ‘생각의 지휘봉’이 그 연결을 짚어 주고, 부록에는 확인 문제 50문항·서술형 20문항, AI 지휘 프롬프트, 공식 정리, 개념 사전, 수학사 연표를 담았습니다."
    ],
    tocTitle: "이 책의 흐름",
    toc: [
      "감수의 글 — 변화를 읽는 아이는 세상에 덜 놀란다",
      "프롤로그 — 챗GPT와 자율주행차의 심장, 그곳에 미적분이 있다",
      "1부 폭발하는 숫자의 질서 — 1장 지수·로그·수열의 발견",
      "2부 끝없이 다가가는 세계 — 2장 무한과 극한의 발견",
      "3부 찰나를 재는 현미경 — 3장 미분의 발견",
      "4부 조각을 모아 전체를 빚다 — 4장 적분의 발견",
      "5부 세상을 숫자로 번역하는 렌즈 — 5장 벡터와 행렬",
      "에필로그 — 이 책이 그 마지막 권입니다",
      "부록 — 확인 문제 50문항 · 서술형 20문항 · AI 지휘 프롬프트 · 핵심 카드 · 공식 정리 · 개념 사전 · 수학사 연표 · 시리즈 안내"
    ],
    shots: [
      ["assets/img/aimath3-toc.jpg", "차례", "감수의 글과 프롤로그, 5부 5장 차례"],
      ["assets/img/aimath3-open.jpg", "1장 열기", "1장 폭발하는 숫자의 질서 — 지수가 필요한 순간"],
      ["assets/img/aimath3-chart.jpg", "도해", "3장 평균변화율에서 미분으로 — 두 점을 잇는 직선"]
    ],
    statusTitle: "홈페이지 공개 · 교보문고 퍼플·스마트스토어 등록 준비 중",
    status:
      "종이책(신국판 200쪽, 17,000원)은 교보문고 퍼플(POD)과 스마트스토어 등록을 준비하고 있고, 출력용 PDF와 EPUB도 함께 만들어 두었습니다. 이 책으로 《AI를 지휘하는 수학》 전 3권이 완결됩니다. 채널이 열리면 공식 블로그에서 가장 먼저 알려 드립니다."
  };

  BOOKS.science1 = {
    kicker: "예비중 학습 교재 · 겨울방학 8주 완성",
    title: "겨울방학 8주 완성! 이야기로 먼저 만나는 중1 과학",
    sub: "1·2학기 전 단원을 한 권으로 훑는 예비중 맞춤 개념 & 빈칸 워크북",
    cover: "assets/img/cover-science1.jpg",
    coverAlt: "《겨울방학 8주 완성! 이야기로 먼저 만나는 중1 과학》 표지 — 아이보리 바탕에 청록 띠, 플라스크 삽화와 남색 제목",
    meta: [
      ["판형", "188 × 254mm (46배판)"],
      ["쪽수", "50쪽 · 컬러"],
      ["대상", "초등 6학년(예비중) ~ 중1, 학부모"],
      ["구성", "1~7단원 + 8주차 총정리 모의고사 20문항"],
      ["정가", "실물 13,000원"],
      ["출력용 PDF", "가정용 5,900원 · 학원·수업용 11,800원"],
      ["지은이", "도서출판 피플 교육개발원"]
    ],
    pdfNote: "가정용 5,900원(본책) · 학원·수업용 11,800원(본책 + 정답·해설). 주문을 확인한 뒤 적어 주신 이메일로 파일을 보내 드립니다.",
    body: [
      "중학교에 올라가면 가장 먼저 당황하는 과목이 과학입니다. 초등학교까지는 관찰과 실험 위주였는데, 중1 교과서를 펼치면 전도·대류·융해·보일 법칙·연주 운동 같은 낯선 한자어와 복잡한 그래프가 한꺼번에 쏟아집니다. 이 책은 그 낯섦을 겨울방학 8주에 미리 풀어 두는 예습서입니다.",
      "한 단원은 ‘초등 과학 연결 고리 → 이야기로 여는 과학 → 한눈에 쏙 핵심 개념 요약 → 개념 확인 빈칸 채우기와 미니 퀴즈’ 순서로 이어집니다. 페트리 접시의 푸른곰팡이에서 페니실린이 태어난 이야기, 얼음을 가열할 때 온도가 멈추는 까닭, 수영장에서 몸이 가벼워지는 이유까지 — 원리를 이야기로 먼저 만나고 나면 어려운 용어는 저절로 따라옵니다.",
      "2022 개정 교육과정 중1 과학 1~7단원을 모두 담았고, 8주차에는 전 단원 총정리 미니 모의고사 20문항과 취약 단원 점검을 두었습니다. 교과서 출판사별 단원 순서 대조표와 8주 학습 체크리스트, 정답 및 친절한 해설도 함께 실었습니다."
    ],
    tocTitle: "1~7단원 + 8주차 총정리",
    toc: [
      "1주차 [1단원] 과학과 인류의 지속가능한 삶 — 탐구 과정, 변인 통제, 지속가능한 발전",
      "2주차 [2단원] 생물의 구성과 다양성 — 동물·식물 세포, 구성 단계, 5계 분류",
      "3주차 [3단원] 열 — 온도와 입자 운동, 전도·대류·복사, 비열과 열팽창",
      "4주차 [4단원] 물질의 상태 변화 — 상태 변화 6가지, 열에너지 출입, 상태 변화 그래프",
      "5주차 [5단원] 힘의 작용 — 중력·탄성력·마찰력·부력, 질량과 무게, 힘의 합성과 평형",
      "6주차 [6단원] 기체의 성질 — 확산과 증발, 보일 법칙, 샤를 법칙",
      "7주차 [7단원] 태양계 — 지구·달 크기 측정, 자전과 공전, 달의 위상, 일식·월식",
      "8주차 전 단원 총정리 미니 모의고사 20문항 · 취약 단원 재점검",
      "부록 정답 및 친절한 해설 · 교과서 단원 대조표 · 8주 학습 체크리스트"
    ],
    shots: [
      ["assets/img/science1-toc.jpg", "차례", "1~7단원 차례와 8주 학습 안내"],
      ["assets/img/science1-body.jpg", "본문", "1단원 이야기로 여는 과학 — 페니실린과 변인 통제"],
      ["assets/img/science1-work.jpg", "워크북", "개념 확인 빈칸 채우기와 미니 테스트"]
    ],
    statusTitle: "홈페이지 공개 · 교보문고 퍼플·스마트스토어 등록 준비 중",
    status:
      "실물책(46배판 50쪽, 13,000원)은 교보문고 퍼플(POD)과 스마트스토어 등록을 준비하고 있습니다. 출력용 PDF는 가정용 5,900원·학원·수업용 11,800원으로 준비되어 있습니다. 채널이 열리면 공식 블로그에서 가장 먼저 알려 드립니다."
  };

  BOOKS.nogachi = {
    kicker: "신간 · 에세이 · 자기 성찰",
    title: "AI 시대, 무가치함과 싸우는 법",
    sub: "완벽한 대답 앞에서 자꾸만 작아지는 당신에게 — 프롤로그부터 에필로그까지 3부 12장",
    cover: "assets/img/cover-nogachi.jpg",
    coverAlt: "《AI 시대, 무가치함과 싸우는 법》 표지 — 카디프 그린 바탕에 금빛 아치 창문과 새벽 빛",
    meta: [
      ["판형", "152 × 225mm"],
      ["쪽수", "64쪽"],
      ["분야", "에세이"],
      ["정가", "15,000원"],
      ["지은이", "한사람"],
      ["펴낸곳", "도서출판 피플"]
    ],
    body: [
      "AI가 10초 만에 완벽한 기획안을 쏟아내던 밤, 나는 가슴 한복판이 서늘해지는 것을 느꼈습니다. 몇 시간을 끙끙대던 일을 순식간에 해내는 화면 앞에서 처음에는 감탄했지만, 이내 ‘이건 내가 쓴 글인가, 기계가 쓴 글인가’라는 질문이 남았습니다. 편리함이 당연해질수록 내가 직접 할 줄 아는 일은 하나씩 지워지고, 남들은 여전히 나를 유능하다고 보는데 정작 내 속은 텅 비어 가는 듯했습니다.",
      "이 책은 AI 사용법도, 미래 기술의 전망서도 아닙니다. 거대한 기술의 파도 앞에서 문득 자신이 작고 보잘것없게 느껴져 밤잠을 설쳤던 한 평범한 어른의 솔직한 고백록입니다. 빈 교실과 학부모의 편지, 화면 너머로는 닿지 않는 사람들의 온기를 거쳐, 결국 ‘기계가 절대 흉내 낼 수 없는 나만의 가치’를 다시 찾아 나선 기록입니다."
    ],
    tocTitle: "3부 12장 — 이 책의 흐름",
    toc: [
      "프롤로그 — 화면이 꺼진 밤, 나는 내가 바보처럼 느껴졌다",
      "1부 기계가 똑똑해질수록 나는 자꾸 작아졌다 (1~4장)",
      "2부 그래도 사람이 사람에게 건네는 온기 (5~8장)",
      "3부 잘나지도 못나지도 않은, 고유한 나로 서기 (9~12장)",
      "11장 2절 ‘내면의 고백 : 성벽 너머의 숨결’ — 산문시로 쓰인 한 장",
      "에필로그 — 결국, 살아있다는 것의 눈부신 가치"
    ],
    statusTitle: "교보문고 퍼플 판매 신청 완료 · 검수 중",
    status:
      "종이책(신국판 64쪽, 15,000원)은 교보문고 퍼플(POD)을 통해 인쇄·판매됩니다. 교보 검수 2~3영업일 뒤 온라인 서점에서 만날 수 있고, 전자책(9,900원)은 유페이퍼에서 순차적으로 엽니다. 채널이 열리면 공식 블로그에서 가장 먼저 알려 드립니다."
  };

  BOOKS.gugeo = {
    kicker: "예비중 학습 교재 · 국어 12주 완성",
    title: "예비중을 위한 중등국어 길라잡이",
    sub: "12주 완성 워크북 — 겨울방학에 미리 세우는 중등 국어 3년의 뼈대",
    cover: "assets/img/cover-gugeo.jpg",
    coverAlt: "《예비중을 위한 중등국어 길라잡이》 표지 — 짙은 초록 바탕에 아이보리 띠, 국어 12주 완성 워크북",
    meta: [
      ["판형", "182 × 254mm (46배판)"],
      ["쪽수", "64쪽 (부록 정답지·수료증 포함)"],
      ["대상", "초등 6학년 ~ 중1, 학부모"],
      ["구성", "12주 · 주 3회 · 개념 → 용어 → 따라 쓰기 → 실전 지문"],
      ["정가", "실물 13,000원"],
      ["출력용 PDF", "가정용 5,900원 · 학원·수업용 11,800원"],
      ["지은이", "도서출판 피플 교육개발원 · 감수 참인재미래교육협회"]
    ],
    pdfNote: "가정용 5,900원(본책) · 학원·수업용 11,800원(본책 + 해설지). 주문을 확인한 뒤 적어 주신 이메일로 파일을 보내 드립니다.",
    body: [
      "중학교 국어는 초등 국어와 결이 다릅니다. 시와 소설을 감상하는 문학, 근거를 찾아 읽고 쓰는 읽기·쓰기, 품사와 문장 성분을 다루는 문법, 상황에 맞게 말하고 듣는 듣기·말하기까지 — 낯선 용어가 한꺼번에 쏟아집니다. 교과서에 실린 작품은 학교마다 달라도 개념의 뼈대는 같습니다.",
      "이 교재는 그 낯섦을 겨울방학 12주에 미리 풀어 두는 워크북입니다. 한 주에 네 쪽, 개념을 읽고, 핵심 용어 다섯 개를 익히고, 손으로 따라 쓰고, 짧은 실전 지문으로 확인합니다. 12월 1주부터 2월 4주까지 주 3회를 권하고, 정답은 책 뒤 부록에 모았습니다.",
      "12주를 끝까지 해낸 아이는 3월 첫 국어 수업에서 낯선 용어를 만나도 겁먹지 않습니다. 빈칸과 밑줄은 지우지 말고 그대로 두세요. 12주 뒤에 남은 자국이 아이가 어디까지 왔는지 보여 주는 지도가 됩니다."
    ],
    tocTitle: "12주 목차",
    toc: [
      "1주 [문학 1] 문학의 4대 갈래와 시의 화자·운율",
      "2주 [문학 2] 시의 심상과 표현법 — 비유·상징·반어·역설",
      "3주 [문학 3] 소설의 갈등과 시점 — 1인칭과 3인칭",
      "4주 [문학 4] 극(희곡·시나리오)과 수필의 특징",
      "5주 [읽기·쓰기 1] 설명문의 전개 방식 5가지",
      "6주 [읽기·쓰기 2] 중심 문장 찾기와 요약하기 3원칙",
      "7주 [읽기·쓰기 3] 논설문의 주장·근거와 논증(귀납·연역·유추)",
      "8주 [읽기·쓰기 4] 통일성·응집성 있는 글쓰기와 매체 읽기",
      "9주 [문법 1] 언어의 본질과 9품사 — 체언·용언",
      "10주 [문법 2] 9품사 — 수식언·관계언·독립언과 어휘의 체계",
      "11주 [문법 3] 중2~중3 미리보기 — 한글 창제 원리·음운·문장 성분",
      "12주 [듣기·말하기] 공감적 듣기, 토의, 토론, 협상 총정리",
      "부록 12주 완성 워크북 전체 정답지",
      "부록 12주 완주 점검표 · 수료증"
    ],
    statusTitle: "스마트스토어 판매 중 · 교보문고 퍼플 판매 신청 완료",
    status:
      "실물책(46배판 64쪽, 13,000원)은 스마트스토어에서 바로 만나실 수 있고, 교보문고 퍼플(POD)에는 판매 신청을 마쳤습니다(검수 2~3영업일). 출력용 PDF는 가정용 5,900원·학원·수업용 11,800원으로 준비되어 있습니다. 채널이 열리면 공식 블로그에서 가장 먼저 알려 드립니다."
  };


  BOOKS.suneungA = {
    kicker: "수능국어 워크북 ① · 유형 A 기초·입문",
    title: "수능국어 워크북 : 비문학편(통합) — 유형 A",
    sub: "비문학의 높은 벽을 무너뜨리다 — 고2·정시 첫걸음, 18단원 · 문장 끊어 읽기 훈련실",
    cover: "assets/img/cover-suneung-a.jpg",
    coverAlt: "《수능국어 워크북 : 비문학편(통합)》 유형 A 표지 — 딥 크림슨 바탕에 금색 테두리, 크림색 배지",
    meta: [
      ["판형", "46배판 188 × 254mm"],
      ["쪽수", "70쪽 (본책 59쪽 + 해설지 7쪽)"],
      ["구성", "18단원 · 6대 핵심 영역"],
      ["대상", "고2 · 정시 첫걸음"],
      ["정가", "13,000원"],
      ["출력용 PDF", "가정용 5,900원 · 학원·수업용 11,800원"],
      ["지은이", "도서출판 피플 교육개발원 · 펴낸곳 도서출판 피플"]
    ],
    pdfNote: "가정용 5,900원(본책) · 학원·수업용 11,800원(본책 + 해설지 합본). 주문을 확인한 뒤 적어 주신 이메일로 파일을 보내 드립니다.",
    body: [
      "비문학이 어렵게 느껴지는 까닭은 지문이 길어서만이 아닙니다. 영어처럼 문장이 끊어지지 않아, 어디까지가 주어이고 어디부터가 결론인지 놓치기 때문입니다. 이 워크북은 그 자리에서 시작합니다. 경제·인문·과학·기술·법·예술·매체의 6대 핵심 영역을 18개 주제로 나누고, 수업 전 10분 예열로 지문의 배경지식을 먼저 세웁니다.",
      "단원마다 3단계로 배경지식을 채우고, 핵심 어휘와 3컷 상황 그림으로 장면을 그린 뒤, 각 단원 끝의 ‘문장 끊어 읽기 훈련실’에서 직접 슬래시(/)를 그으며 문장을 해부합니다. 모르는 어휘가 나와도 문장의 뼈대를 잡으면 뜻이 잡힙니다.",
      "권말에는 18단원 전체의 정답과 상세 해설을 모았습니다. 문장 배대 모범 답안까지 실어, 혼자 공부하는 학생도 교사도 같은 기준으로 확인할 수 있습니다."
    ],
    tocTitle: "18단원 — 6대 핵심 영역",
    toc: [
      "1단원 [경제 01] 금리와 물가",
      "2단원 [경제 02] 수요와 공급",
      "3단원 [경제 03] 환율과 무역",
      "4단원 [인문 01] 의무론과 공리주의",
      "5단원 [인문 02] 합리론과 경험론",
      "6단원 [인문 03] 사회계약론",
      "7단원 [과학 01] 항상성과 음성 피드백",
      "8단원 [과학 02] 면역 반응",
      "9단원 [과학 03] 엔트로피와 열역학",
      "10단원 [기술 01] 인공지능과 기계학습",
      "11단원 [기술 02] 블록체인과 암호화",
      "12단원 [기술 03] GPS와 삼변측량",
      "13단원 [법 01] 계약의 성립과 채무불이행",
      "14단원 [법 02] 죄형법정주의와 정당방위",
      "15단원 [법 03] 지식재산권과 저작권",
      "16단원 [예술 01] 원근법과 추상화",
      "17단원 [예술 02] 아우라와 복제 예술",
      "18단원 [매체 03] 확증 편향과 알고리즘",
      "권말 — 정답 및 상세 해설지 (문장 배대 모범 답안 포함)"
    ],
    shots: [
      ["assets/img/suneung-a-toc.jpg", "차례", "18단원 차례와 이 책의 활용 안내"],
      ["assets/img/suneung-a-body.jpg", "본문", "1단원 금리와 물가 — 3단계 배경지식"],
      ["assets/img/suneung-a-key.jpg", "해설지", "권말 정답 및 상세 해설지"]
    ],
    statusTitle: "교보문고 퍼플(POD) 등록 진행 중",
    status:
      "실물책(46배판 70쪽, 13,000원)은 교보문고 퍼플(POD) 등록을 진행하고 있습니다. 등록이 끝나면 스마트스토어와 공식 블로그에서 가장 먼저 알려 드립니다."
  };

  BOOKS.suneungAplus = {
    kicker: "수능국어 워크북 ② · 유형 A+ 기본·실전",
    title: "수능국어 워크북 : 비문학편(통합) — 유형 A+",
    sub: "비문학의 높은 벽을 무너뜨리다 — 본책 입문 직전, 18단원 · 실전 문장 해부실",
    cover: "assets/img/cover-suneung-aplus.jpg",
    coverAlt: "《수능국어 워크북 : 비문학편(통합)》 유형 A+ 표지 — 딥 크림슨 바탕에 금색 테두리, 샴페인 골드 배지",
    meta: [
      ["판형", "46배판 188 × 254mm"],
      ["쪽수", "70쪽 (본책 60쪽 + 해설지 6쪽)"],
      ["구성", "18단원 · 6대 핵심 영역"],
      ["대상", "본책 입문 직전"],
      ["정가", "13,000원"],
      ["출력용 PDF", "가정용 5,900원 · 학원·수업용 11,800원"],
      ["지은이", "도서출판 피플 교육개발원 · 펴낸곳 도서출판 피플"]
    ],
    pdfNote: "가정용 5,900원(본책) · 학원·수업용 11,800원(본책 + 해설지 합본). 주문을 확인한 뒤 적어 주신 이메일로 파일을 보내 드립니다.",
    body: [
      "유형 A에서 문장을 끊어 읽는 눈을 만들었다면, 유형 A+는 그 눈으로 실전 지문을 해부합니다. 개념을 정복하고, 5분 배경지식 스토리로 맥락을 세우고, 단원마다 맞춤형 도형 구조도로 글의 뼈대를 한눈에 잡습니다.",
      "문장 배대 훈련에서 주체·설명·결과를 찾아내고, 각 단원 말미의 ‘실전 문장 해부실’에서 괄호 치기와 접속어 분석, 직접 도식화까지 완주합니다. 배경지식·문장 배대·도형 구조도·고난도 끊어 읽기를 한 권에 통합한 실전 워크북입니다.",
      "권말 정답 및 상세 해설지에는 18단원 전체 문항의 풀이와 문장 배대 모범 답안, 끊어 읽기 연구실 해설을 담았습니다."
    ],
    tocTitle: "18단원 — 6대 핵심 영역",
    toc: [
      "1단원 [경제 01] 금리와 물가",
      "2단원 [경제 02] 수요와 공급",
      "3단원 [경제 03] 환율과 무역",
      "4단원 [인문 01] 의무론과 공리주의",
      "5단원 [인문 02] 합리론과 경험론",
      "6단원 [인문 03] 사회계약론",
      "7단원 [과학 01] 항상성과 음성 피드백",
      "8단원 [과학 02] 면역 반응",
      "9단원 [과학 03] 엔트로피와 열역학",
      "10단원 [기술 01] 인공지능과 기계학습",
      "11단원 [기술 02] 블록체인과 암호화",
      "12단원 [기술 03] GPS와 삼변측량",
      "13단원 [법 01] 계약의 성립과 채무불이행",
      "14단원 [법 02] 죄형법정주의와 정당방위",
      "15단원 [법 03] 지식재산권과 저작권",
      "16단원 [예술 01] 원근법과 추상화",
      "17단원 [예술 02] 아우라와 복제 예술",
      "18단원 [매체 03] 확증 편향과 알고리즘",
      "권말 — 정답 및 상세 해설지 (문장 배대 모범 답안 포함)"
    ],
    shots: [
      ["assets/img/suneung-aplus-toc.jpg", "차례", "18단원 차례와 이 책의 활용 안내"],
      ["assets/img/suneung-aplus-body.jpg", "본문", "1단원 금리와 물가 — 개념 정복과 구조도"],
      ["assets/img/suneung-aplus-key.jpg", "해설지", "권말 정답 및 상세 해설지"]
    ],
    statusTitle: "교보문고 퍼플(POD) 등록 진행 중",
    status:
      "실물책(46배판 70쪽, 13,000원)은 교보문고 퍼플(POD) 등록을 진행하고 있습니다. 유형 A와 함께 세트로 보시면 기초에서 실전까지 이어집니다. 등록이 끝나면 스마트스토어와 공식 블로그에서 가장 먼저 알려 드립니다."
  };

  BOOKS.shooter = {
    kicker: "신간 · 에세이 · 김연재",
    title: "사격이 가르쳐준 멈춤의 기술",
    sub: "과녁은 늘 제자리에 있었다, 흔들리는 것은 언제나 나였다 — 골키퍼 장갑에서 사격복까지, 인생의 전반전을 되짚은 208쪽",
    cover: "assets/img/cover-shooter.jpg",
    coverAlt: "《사격이 가르쳐준 멈춤의 기술》 표지 — 흑백 사진, 공기소총을 겨누는 선수의 옆얼굴과 총열",
    meta: [
      ["판형", "152 × 225mm (신국판)"],
      ["쪽수", "208쪽 · 흑백 화보 9컷"],
      ["형태", "종이책 · 출력용 PDF · EPUB"],
      ["정가", "17,000원"],
      ["출력용 PDF", "가정용 7,900원 · 기관·수업용 15,800원"],
      ["지은이", "김연재"],
      ["펴낸곳", "도서출판 피플"]
    ],
    pdfNote: "가정용 7,900원(본책) · 기관·수업용 15,800원(본책 + 부록·화보). 주문을 확인한 뒤 적어 주신 이메일로 파일을 보내 드립니다.",
    body: [
      "“과녁은 단 한 번도 움직인 적이 없다. 흔들리는 것은 언제나 총을 쥔 나였다.”",
      "격렬하게 움직여야 이기는 여타 스포츠와 달리, 사격은 ‘움직이지 않기 위해’ 전신의 근육과 호흡, 심장 박동까지 극한으로 통제하는 ‘멈춤의 스포츠’다.",
      "《사격이 가르쳐준 멈춤의 기술》은 작은 체구로 거대한 골대를 막아서던 유소년 축구 골키퍼에서 중학교 3학년이라는 늦은 나이에 소총을 잡고, 손목 부상의 위기를 딛고 국제대회 메달리스트와 실업 선수로 성장한 김연재 작가가 사선(射線) 위에서 길어 올린 고독하고 치열한 성찰의 기록이다.",
      "10m 앞, 지름 0.5mm의 바늘구멍 같은 10.9점을 향해 숨을 멈추는 15초의 정적. 잘 쏘려는 욕심이 오히려 방아쇠를 무겁게 만들던 순간과 9점대의 늪에서 총을 내려놓고 한 걸음 물러서던 용기까지—. 사격이라는 극한의 몰입을 통과하며 저자가 깨달은 단 하나의 진실은 ‘크기가 아니라 태도가 나를 만든다’는 것이다.",
      "불확실한 일상 속에서 방향을 잃고 흔들리는 이들에게, 오늘 내 마음의 영점을 다시 맞추고 담담하게 삶의 방아쇠를 당길 수 있도록 돕는 단단하고 따뜻한 응원가."
    ],
    tocTitle: "5부 — 이 책의 흐름",
    toc: [
      "프롤로그 — 내 체구보다 큰 골대 앞에서 배운 것",
      "1부 늦은 출발선, 도서관의 불빛 아래서 — 골키퍼 장갑의 기억에서 중3의 첫 총열까지",
      "2부 흔들리지 않기 위해 흔들리는 날들 — 영점, 사격복, 0.1점의 틈",
      "3부 숨을 멈추는 15초의 우주 — 심장 소리와 0.5초의 정적, 9점대의 늪",
      "4부 사선 밖의 계절 — 한국체대, 2023 자카르타 동메달, 정선군청의 새벽",
      "5부 크기가 아니라 태도가 나를 만든다 — 사격복을 벗고 인생이라는 사선 위에 서다",
      "에필로그 — 오늘도 나는 내 삶의 방아쇠를 당긴다",
      "부록 — 훈련일지 발췌록(2015~2025) · 사격 용어 미니 가이드 · 연표 · 화보 9컷"
    ],
    shots: [
      ["assets/img/preview-shooter-prologue.jpg", "프롤로그", "프롤로그 — 내 체구보다 큰 골대 앞에서 배운 것"],
      ["assets/img/preview-shooter-award.jpg", "4부 화보", "2023 ISSF 자카르타 월드컵 10m 공기소총 남자 단체전 시상식"],
      ["assets/img/preview-shooter-hug.jpg", "4부 본문", "마지막 발을 쏘고 내려온 뒤 — 동메달의 오후"]
    ],
    statusTitle: "홈페이지 공개 · 교보문고 퍼플·스마트스토어 등록 준비 중",
    status:
      "종이책(신국판 208쪽, 17,000원)은 교보문고 퍼플(POD)과 스마트스토어 등록을 준비하고 있고, EPUB 전자책과 출력용 PDF도 함께 만들어 두었습니다. 채널이 열리면 공식 블로그에서 가장 먼저 알려 드립니다."
  };

  var STATUS_DEFAULT =
    "출간 준비 중입니다. 교보문고 퍼플(POD) 종이책을 먼저 등록하고, 스마트스토어와 유페이퍼를 순차적으로 엽니다. 채널이 열리면 공식 블로그에서 가장 먼저 알려 드립니다.";
  var STATUS_1932 =
    "출간 준비 중입니다. 종이책은 교보문고 퍼플(POD)에서, EPUB 전자책은 유페이퍼에서 순차적으로 엽니다. 채널이 열리면 공식 블로그에서 가장 먼저 알려 드립니다.";
  var STATUS_AIMATH1 =
    "종이책은 교보문고 퍼플(POD)에 판매 신청을 마쳤고(검수 2~3영업일), 스마트스토어는 준비 중입니다. 이제 2권 [기본편]·3권 [심화편]까지 전 3권이 완결되었습니다. 채널이 열리면 공식 블로그에서 가장 먼저 알려 드립니다.";

  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- header ---------- */
  var header = document.getElementById("site-header");
  var navToggle = document.getElementById("nav-toggle");
  var siteNav = document.getElementById("site-nav");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-stuck", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function closeNav() {
    if (!header) return;
    header.classList.remove("is-open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && header) {
    navToggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  if (siteNav) {
    siteNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
  }

  document.addEventListener("click", function (e) {
    if (!header || !header.classList.contains("is-open")) return;
    if (header.contains(e.target)) return;
    closeNav();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });

  /* ---------- reveal ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- hero carousel ---------- */
  var hero = document.getElementById("hero-viewport");
  var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
  var dots = Array.prototype.slice.call(document.querySelectorAll(".hero-dots .dot"));
  var themeMeta = document.getElementById("theme-color");
  var tones = ["#2A2A2C", "#16706B", "#6A101C", "#5C0D18", "#1B4D3E", "#5C1019", "#152238", "#16382B", "#2A4B40", "#33343A", "#23334C", "#4A4961", "#59634E", "#7A5C4C"];
  var current = 0;
  var timer = null;
  var paused = false;
  var dialogOpen = false;

  function setSlide(i) {
    if (!slides.length) return;
    current = ((i % slides.length) + slides.length) % slides.length;
    slides.forEach(function (slide, idx) {
      var on = idx === current;
      slide.classList.toggle("is-active", on);
      slide.setAttribute("aria-hidden", on ? "false" : "true");
      var cover = slide.querySelector(".slide-cover");
      if (cover) cover.setAttribute("tabindex", on ? "0" : "-1");
    });
    dots.forEach(function (dot, idx) {
      var on = idx === current;
      dot.classList.toggle("is-active", on);
      dot.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (themeMeta && tones[current]) themeMeta.setAttribute("content", tones[current]);
  }

  function next() { setSlide(current + 1); }
  function prev() { setSlide(current - 1); }

  function stopAuto() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function startAuto() {
    stopAuto();
    if (reduceMotion || paused || dialogOpen || document.hidden) return;
    timer = window.setInterval(function () {
      if (paused || dialogOpen || document.hidden) return;
      next();
    }, 6500);
  }

  function pause() {
    paused = true;
    stopAuto();
  }

  function resume() {
    paused = false;
    startAuto();
  }

  if (slides.length) {
    setSlide(0);

    dots.forEach(function (dot, idx) {
      dot.addEventListener("click", function () {
        setSlide(idx);
        startAuto();
      });
    });

    var prevBtn = document.getElementById("hero-prev");
    var nextBtn = document.getElementById("hero-next");
    if (prevBtn) prevBtn.addEventListener("click", function () { prev(); startAuto(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { next(); startAuto(); });

    if (hero) {
      hero.addEventListener("pointerenter", pause);
      hero.addEventListener("pointerleave", resume);
      hero.addEventListener("focusin", pause);
      hero.addEventListener("focusout", function (e) {
        if (!hero.contains(e.relatedTarget)) resume();
      });

      /* 터치·마우스로 옆으로 넘기기 */
      var startX = 0;
      var startY = 0;
      var dragging = false;
      var moved = false;

      hero.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        startX = e.clientX;
        startY = e.clientY;
        dragging = true;
        moved = false;
      });

      hero.addEventListener("pointermove", function (e) {
        if (!dragging) return;
        if (Math.abs(e.clientX - startX) > 12 && Math.abs(e.clientX - startX) > Math.abs(e.clientY - startY)) {
          moved = true;
        }
      });

      hero.addEventListener("pointerup", function (e) {
        if (!dragging) return;
        dragging = false;
        var dx = e.clientX - startX;
        var dy = e.clientY - startY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0) next(); else prev();
          startAuto();
        }
      });

      hero.addEventListener("pointercancel", function () {
        dragging = false;
      });

      /* 넘기는 동작이 표지 클릭으로 이어지지 않게 */
      hero.addEventListener(
        "click",
        function (e) {
          if (moved) {
            e.preventDefault();
            e.stopPropagation();
            moved = false;
          }
        },
        true
      );

      hero.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") { prev(); startAuto(); }
        if (e.key === "ArrowRight") { next(); startAuto(); }
      });
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stopAuto();
      else startAuto();
    });

    startAuto();
  }

  /* ---------- book dialog ---------- */
  var dialog = document.getElementById("book-dialog");
  var lastFocus = null;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function renderBook(id) {
    var b = BOOKS[id];
    if (!b) return "";
    var status =
      b.status ||
      (id === "gh1932" ? STATUS_1932 : id === "aimath1" ? STATUS_AIMATH1 : STATUS_DEFAULT);
    var statusTitle = b.statusTitle || (id === "aimath1" ? "교보문고 퍼플 신청 완료" : "출간 준비 중");
    var meta = b.meta.map(function (row) {
      return "<div><dt>" + esc(row[0]) + "</dt><dd>" + esc(row[1]) + "</dd></div>";
    }).join("");
    var body = b.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    var toc = b.toc.map(function (li) { return "<li>" + esc(li) + "</li>"; }).join("");
    var shots = (b.shots || [])
      .map(function (sh) {
        return (
          '<button type="button" data-lightbox="' + sh[0] + '" aria-label="' + esc(sh[2]) + ' 크게 보기">' +
            '<img src="' + sh[0] + '" alt="' + esc(sh[2]) + '" width="1000" height="1341" loading="lazy" decoding="async">' +
            "<span>" + esc(sh[1]) + "</span>" +
          "</button>"
        );
      })
      .join("");
    var pdfNote = b.pdfNote
      ? '<div class="pdf-note">' +
          "<strong>출력용 PDF 주문 안내</strong>" +
          "<p>주문 시 배송메모에 PDF 받으실 이메일 주소를 꼭 적어 주세요</p>" +
          "<span>" + esc(b.pdfNote) + "</span>" +
        "</div>"
      : "";

    var share =
      '<div class="dl-share">' +
        '<button class="dl-share-main" type="button" data-share-book="' + esc(id) + '" aria-label="' + esc(b.shareTitle || b.title) + ' 링크 보내기">' +
          '<span aria-hidden="true">🔗</span><span>이 책 링크 보내기</span>' +
        "</button>" +
        '<div class="dl-share-links">' +
          '<button type="button" data-copy-book="' + esc(id) + '" aria-label="이 책 링크만 복사"><span aria-hidden="true">📘</span>이 책 링크</button>' +
          '<a href="' + SITE + '" target="_blank" rel="noopener"><span aria-hidden="true">🏠</span>피플 홈페이지</a>' +
          '<a href="' + BLOG + '" target="_blank" rel="noopener"><span aria-hidden="true">📝</span>피플 블로그</a>' +
        "</div>" +
        '<p class="dl-share-note">누르면 책 소개 링크와 함께 도서출판 피플 홈페이지·블로그 주소가 한 번에 복사됩니다. 카카오톡·문자에 붙여 보내세요.</p>' +
      "</div>";

    return (
      '<div class="dialog-scroll">' +
        '<button class="dialog-close" data-close aria-label="닫기">✕</button>' +
        '<div class="dialog-top">' +
          '<img src="' + b.cover + '" alt="' + esc(b.coverAlt) + '" width="900" height="1268" loading="lazy">' +
          "<div>" +
            '<p class="dialog-kicker">' + esc(b.kicker) + "</p>" +
            '<h3 id="bd-title">' + esc(b.title) + "</h3>" +
            '<p class="dialog-sub">' + esc(b.sub) + "</p>" +
            share +
            '<dl class="detail-list">' + meta + "</dl>" +
          "</div>" +
        "</div>" +
        '<div class="dialog-body">' +
          body +
          "<h4>" + esc(b.tocTitle) + "</h4>" +
          '<ul class="toc">' + toc + "</ul>" +
          (shots
            ? '<h4>책 속 미리보기</h4><div class="dialog-shots">' + shots + "</div>"
            : "") +
          pdfNote +
          '<div class="status-box">' +
            "<strong>" + esc(statusTitle) + "</strong>" +
            "<p>" + esc(status) + "</p>" +
            '<p style="margin-top:8px"><a href="' + BLOG + '" target="_blank" rel="noopener">블로그에서 출간 소식 보기 →</a></p>' +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function openBook(id) {
    if (!dialog || !BOOKS[id]) return;
    lastFocus = document.activeElement;
    dialog.innerHTML = renderBook(id);
    dialog.showModal();
    dialogOpen = true;
    stopAuto();
    setUrlBook(id);
    var closeBtn = dialog.querySelector(".dialog-close");
    if (closeBtn) closeBtn.focus();
  }

  document.addEventListener("click", function (e) {
    var open = e.target.closest("[data-book]");
    if (open) {
      e.preventDefault();
      openBook(open.getAttribute("data-book"));
      return;
    }
    var close = e.target.closest("[data-close]");
    if (close) {
      /* 지면 확대 창이 열려 있으면 그것부터 닫고, 아니면 책 상세 창을 닫습니다. */
      if (lightbox && lightbox.open) {
        lightbox.close();
      } else if (dialog && dialog.open) {
        dialog.close();
      }
    }
  });

  if (dialog) {
    dialog.addEventListener("close", function () {
      dialog.innerHTML = "";
      dialogOpen = false;
      startAuto();
      setUrlBook("");
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  /* ---------- lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-lightbox]");
    if (btn && lightbox && lightboxImg) {
      var src = btn.getAttribute("data-lightbox");
      var img = btn.querySelector("img");
      lastFocus = btn;
      lightboxImg.src = src;
      lightboxImg.alt = img ? img.alt : "책 속 지면";
      lightbox.showModal();
      stopAuto();
      var c = lightbox.querySelector(".dialog-close");
      if (c) c.focus();
      return;
    }
    if (lightbox && lightbox.open && e.target === lightbox) {
      lightbox.close();
    }
  });

  if (lightbox) {
    lightbox.addEventListener("close", function () {
      lightboxImg.removeAttribute("src");
      startAuto();
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    });
  }

  /* ---------- 1인 출판 견적 설문 ---------- */
  var quoteForm = document.getElementById("quote-form");
  if (quoteForm) {
    var qrValue = document.getElementById("qr-value");
    var qrNote = document.getElementById("qr-note");
    var mailLink = document.getElementById("quote-mail");
    var statusEl = document.getElementById("quote-status");
    var submitBtn = document.getElementById("quote-submit");
    var nameEl = document.getElementById("q-name");
    var phoneEl = document.getElementById("q-phone");
    var emailEl = document.getElementById("q-email");
    var topicEl = document.getElementById("q-topic");

    function picked(name) {
      return quoteForm.querySelector('input[name="' + name + '"]:checked');
    }

    function labelOf(el) {
      return el ? el.getAttribute("data-label") || "" : "";
    }

    function num(el, attr) {
      if (!el) return 0;
      var v = parseInt(el.getAttribute(attr), 10);
      return isNaN(v) ? 0 : v;
    }

    function estimate() {
      var s = { q2: picked("q2") };
      if (!s.q2) return null;
      s.q1 = picked("q1");
      s.q3 = picked("q3");
      s.q4 = picked("q4");
      s.q5 = picked("q5");
      var base = num(s.q2, "data-base");
      var add = num(s.q1, "data-add") + num(s.q3, "data-add") + num(s.q4, "data-add");
      var pre = base + add;
      var discount = 0;
      if (num(s.q5, "data-discount") > 0) {
        discount = Math.min(15, Math.max(10, Math.round(pre * 0.15)));
      }
      var total = pre - discount;
      var low = Math.min(120, Math.max(30, total - 10));
      var high = Math.min(120, Math.max(30, total + 10));
      return { low: low, high: high, total: total, discount: discount, s: s };
    }

    function surveyLines(s) {
      return [
        "Q1 원고 준비 상태: " + (labelOf(s.q1) || "미선택"),
        "Q2 출간 형태: " + (labelOf(s.q2) || "미선택"),
        "Q3 예상 분량: " + (labelOf(s.q3) || "미선택"),
        "Q4 편집·홍보 지원: " + (labelOf(s.q4) || "미선택"),
        "Q5 협회 소속: " + (labelOf(s.q5) || "미선택")
      ].join("\r\n");
    }

    function bodyText() {
      var e = estimate();
      var s = e ? e.s : {
        q1: picked("q1"), q2: picked("q2"), q3: picked("q3"),
        q4: picked("q4"), q5: picked("q5")
      };
      var lines = [
        "성함: " + (nameEl.value.trim() || "-"),
        "연락처: " + (phoneEl.value.trim() || "-"),
        "이메일: " + (emailEl.value.trim() || "-"),
        "책 주제: " + (topicEl.value.trim() || "-"),
        "",
        "[출판 견적 설문]",
        surveyLines(s),
        "",
        "예상 출간 비용: " + (e ? "약 " + e.low + "만 원 ~ " + e.high + "만 원대" : "미산정"),
        "",
        "도서출판 피플 1인 출판 상담을 신청합니다."
      ];
      return lines.join("\r\n");
    }

    function updateMail() {
      var name = nameEl.value.trim();
      var subject = "출간 상담 신청" + (name ? " — " + name : "");
      mailLink.href =
        "mailto:peoplebooks.office@gmail.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyText());
    }

    function setStatus(msg, kind) {
      statusEl.textContent = msg;
      statusEl.className = "quote-status" + (kind ? " is-" + kind : "");
    }

    function render() {
      var e = estimate();
      if (!e) {
        qrValue.textContent = "Q2 출간 형태를 고르면 예상 비용이 표시됩니다";
        qrValue.classList.add("is-empty");
        qrNote.textContent = "30만 원 ~ 120만 원 범위에서 원고 분량과 편집 정도에 따라 조율합니다. 최종 확정 견적이 아닌 사전 참고용 금액입니다.";
      } else {
        qrValue.classList.remove("is-empty");
        qrValue.textContent =
          "약 " + e.low + "만 원 ~ " + e.high + "만 원대";
        qrNote.textContent =
          "30만 원 ~ 120만 원 범위에서 원고 분량과 편집 정도에 따라 조율합니다. " +
          (e.discount
            ? "협회 회원 특가 -" + e.discount + "만 원이 반영되었습니다. "
            : "") +
          "최종 확정 견적이 아닌 사전 참고용 금액입니다.";
      }
      updateMail();
    }

    quoteForm.addEventListener("change", function (ev) {
      if (ev.target && ev.target.type === "radio") {
        render();
        setStatus("", "");
      }
    });

    [nameEl, phoneEl, emailEl, topicEl].forEach(function (el) {
      el.addEventListener("input", updateMail);
    });

    quoteForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var e = estimate();
      var missing = ["q1", "q2", "q3", "q4", "q5"].filter(function (n) {
        return !picked(n);
      });
      if (missing.length) {
        setStatus("설문 항목(Q1~Q5)을 모두 선택해 주세요.", "err");
        var first = quoteForm.querySelector('input[name="' + missing[0] + '"]');
        if (first) first.focus();
        return;
      }
      var name = nameEl.value.trim();
      var phone = phoneEl.value.trim();
      var email = emailEl.value.trim();
      var topic = topicEl.value.trim();
      if (!name || !phone) {
        setStatus("성함과 연락처를 입력해 주세요.", "err");
        (name ? phoneEl : nameEl).focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setStatus("이메일 주소를 확인해 주세요.", "err");
        emailEl.focus();
        return;
      }

      var s = e.s;
      var payload = {
        name: name,
        phone: phone,
        email: email,
        topic: topic || "-",
        _subject: "도서출판 피플 출간 상담 신청 — " + name,
        "원고 준비 상태": labelOf(s.q1),
        "출간 형태": labelOf(s.q2),
        "예상 분량": labelOf(s.q3),
        "편집·홍보 지원": labelOf(s.q4),
        "협회 소속": labelOf(s.q5),
        "예상 출간 비용": "약 " + e.low + "만 원 ~ " + e.high + "만 원대",
        "접수 경로": "도서출판 피플 홈페이지 견적 설문"
      };

      submitBtn.disabled = true;
      submitBtn.textContent = "보내는 중…";
      setStatus("상담 신청을 보내고 있습니다.", "");

      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = window.setTimeout(function () {
        if (ctrl) ctrl.abort();
      }, 12000);

      function done() {
        window.clearTimeout(timer);
        submitBtn.disabled = false;
        submitBtn.textContent = "상담 신청하기";
      }

      fetch("https://formsubmit.co/ajax/peoplebooks.office@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload),
        signal: ctrl ? ctrl.signal : undefined
      })
        .then(function (res) {
          return res
            .json()
            .catch(function () {
              return {};
            })
            .then(function (data) {
              return { ok: res.ok, data: data || {} };
            });
        })
        .then(function (r) {
          var ok =
            r.ok && (r.data.success === "true" || r.data.success === true);
          if (!ok) throw new Error("submit failed");
          done();
          setStatus(
            "상담 신청이 접수되었습니다. 확인 후 보내주신 이메일로 답장드립니다.",
            "ok"
          );
          quoteForm.reset();
          render();
        })
        .catch(function () {
          done();
          setStatus(
            "자동 접수가 지금은 되지 않았습니다. 아래 ‘메일로 바로 보내기’를 누르면 고르신 항목과 예상 견적이 메일에 그대로 채워집니다.",
            "err"
          );
        });
    });

    render();
  }

  /* ---------- 책 속 한 장 — 옆으로 넘기기 ---------- */
  var track = document.getElementById("gallery-track");
  var galPrev = document.getElementById("gal-prev");
  var galNext = document.getElementById("gal-next");

  function step() {
    if (!track) return 0;
    var item = track.querySelector(".gallery-item");
    if (!item) return 0;
    var gap = parseFloat(getComputedStyle(track).columnGap) || 20;
    return item.getBoundingClientRect().width + gap;
  }

  if (track && galPrev && galNext) {
    galPrev.addEventListener("click", function () {
      track.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" });
    });
    galNext.addEventListener("click", function () {
      track.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- 작가 모집 공유 링크 ---------- */
  var WRITER_URL = "https://chaminjae.or.kr/peoplebook/writer/";
  var WRITER_TITLE = "작가의 꿈, 도서출판 피플이 이루어드리겠습니다";
  var WRITER_TEXT =
    "꼬마 작가 일기장, 소중한 육아일기, 학생 수행평가 기록, 원장님·선생님 이야기까지 한 권의 책으로 만들어 드립니다.";

  var toastEl = null;
  var toastTimer = 0;

  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "pb-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
    }
    /* 책 상세 창은 브라우저 최상위 층에 그려지므로, 열려 있을 때는 그 안에 넣어야 가리지 않습니다. */
    var host = dialog && dialog.open ? dialog : document.body;
    if (toastEl.parentNode !== host) host.appendChild(toastEl);
    toastEl.textContent = msg;
    window.clearTimeout(toastTimer);
    void toastEl.offsetWidth;
    toastEl.classList.add("is-on");
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-on");
    }, 2800);
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  }

  function copyLink(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () {
          return true;
        },
        function () {
          return legacyCopy(text);
        }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  var shareCopy = document.querySelector("[data-writer-share]");
  if (shareCopy) {
    shareCopy.addEventListener("click", function () {
      // 손가락으로 쓰는 기기(휴대폰·태블릿)에서는 공유 시트도 함께 띄웁니다.
      if (navigator.share && navigator.maxTouchPoints > 0) {
        try {
          navigator
            .share({ title: WRITER_TITLE, text: WRITER_TEXT, url: WRITER_URL })
            .catch(function () {});
        } catch (err) {}
      }
      copyLink(WRITER_URL).then(function (ok) {
        if (!ok) {
          window.prompt("아래 주소를 길게 눌러 복사해 주세요.", WRITER_URL);
          return;
        }
        showToast("작가 모집 링크가 복사되었어요");
      });
    });
  }

  /* ---------- 책·시리즈 링크 보내기 ---------- */
  function bookShareTitle(id) {
    var b = BOOKS[id];
    if (!b) return "";
    return b.shareTitle || b.title;
  }

  /* 공유 링크는 책별 미리보기(OG) 페이지로 보냅니다. 그 페이지가 ?book=id 로 넘겨 줍니다. */
  function bookUrl(id) {
    return SITE + "book/" + encodeURIComponent(id) + "/";
  }

  function bookShareText(id) {
    return [
      "📘 《" + bookShareTitle(id) + "》 — 도서출판 피플",
      "▶ 책 자세히 보기: " + bookUrl(id),
      "",
      "🏠 도서출판 피플 홈페이지: " + SITE,
      "📝 도서출판 피플 블로그: " + BLOG
    ].join("\n");
  }

  var SERIES_TITLE = "《AI를 지휘하는 수학》 1·2·3 시리즈 — 도서출판 피플";
  var SERIES_URL = SITE + "series/";
  var SERIES_TEXT = [
    "📚 《AI를 지휘하는 수학》 1·2·3 시리즈 (입문 · 기본 · 심화) — 도서출판 피플",
    "▶ 시리즈 자세히 보기: " + SERIES_URL,
    "",
    "🏠 도서출판 피플 홈페이지: " + SITE,
    "📝 도서출판 피플 블로그: " + BLOG
  ].join("\n");

  function copyShareText(text, doneMsg) {
    copyLink(text).then(function (ok) {
      if (!ok) {
        window.prompt("아래 내용을 길게 눌러 복사해 주세요.", text);
        return;
      }
      showToast(doneMsg);
    });
  }

  /* 손가락으로 쓰는 기기에서는 공유 시트를 먼저 열고, 아니면 복사합니다. */
  function shareOrCopy(title, text, doneMsg) {
    if (navigator.share && navigator.maxTouchPoints > 0) {
      try {
        navigator.share({ title: title, text: text }).catch(function (err) {
          if (err && err.name === "AbortError") return;
          copyShareText(text, doneMsg);
        });
        return;
      } catch (err) {}
    }
    copyShareText(text, doneMsg);
  }

  document.addEventListener("click", function (e) {
    var shareBtn = e.target.closest("[data-share-book]");
    if (shareBtn) {
      e.preventDefault();
      var id = shareBtn.getAttribute("data-share-book");
      if (!BOOKS[id]) return;
      shareOrCopy(
        "《" + bookShareTitle(id) + "》 — 도서출판 피플",
        bookShareText(id),
        "책 링크와 홈페이지·블로그 주소를 복사했어요"
      );
      return;
    }

    var copyBtn = e.target.closest("[data-copy-book]");
    if (copyBtn) {
      e.preventDefault();
      var cid = copyBtn.getAttribute("data-copy-book");
      if (!BOOKS[cid]) return;
      copyShareText(bookUrl(cid), "이 책 링크를 복사했어요");
      return;
    }

    var seriesBtn = e.target.closest("[data-share-series]");
    if (seriesBtn) {
      e.preventDefault();
      shareOrCopy(SERIES_TITLE, SERIES_TEXT, "시리즈 링크와 홈페이지·블로그 주소를 복사했어요");
    }
  });

  /* ---------- 책 딥링크 · ?book=id ---------- */
  function urlBookId() {
    var m = /[?&]book=([^&#]+)/.exec(window.location.search || "");
    if (!m) return "";
    try {
      return decodeURIComponent(m[1]);
    } catch (err) {
      return m[1];
    }
  }

  function setUrlBook(id) {
    if (!window.history || !window.history.replaceState) return;
    try {
      var next = id
        ? window.location.pathname + "?book=" + encodeURIComponent(id)
        : window.location.pathname + (window.location.hash || "");
      window.history.replaceState(null, "", next);
    } catch (err) {}
  }

  var firstBook = urlBookId();
  if (firstBook && BOOKS[firstBook] && dialog) {
    window.setTimeout(function () {
      openBook(firstBook);
    }, 80);
  }
})();
