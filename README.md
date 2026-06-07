# Jannerf.Blog

정보보호 전공 학생의 개인 **블로그 + 포트폴리오** 사이트입니다.
하나의 거대한 HTML 파일 대신, **확장성을 고려한 멀티파일 구조**로 만들었고
바닐라 JavaScript(ES Modules)의 주요 기능을 적극적으로 활용했습니다.

---

## 📁 폴더 구조

```
jannerf-site/
├── index.html          진입 페이지 (2분할 패널 → 클릭 시 해당 영역으로 이동)
├── blog.html           블로그 목록 (필터 · 검색 · 태그 · 북마크)
├── post.html           글 상세 (?id=... 쿼리로 라우팅)
├── portfolio.html      포트폴리오 (스크롤 스냅 슬라이드쇼)
├── mypage.html         프로필 · 링크
│
├── css/
│   ├── base.css        공통: 디자인 토큰 · 리셋 · 상단바 · 반응형
│   ├── index.css       페이지별 스타일
│   ├── blog.css
│   ├── post.css
│   ├── portfolio.css
│   └── mypage.css
│
└── js/
    ├── data/
    │   ├── posts.js        글 13개 (순수 데이터 객체 배열)
    │   └── profile.js      프로필 · 스킬 · 자격증 · 프로젝트 · 링크 데이터
    ├── models/
    │   ├── Post.js         글 1개를 감싸는 클래스 (getter · 메서드)
    │   └── BlogStore.js    상태 관리 + 필터/검색/집계 (옵저버 패턴)
    ├── lib/
    │   ├── dom.js          DOM 헬퍼 ($, $$, el(), mount)
    │   ├── util.js         debounce · 카운트업 애니메이션 · 날짜 포맷
    │   └── bookmarks.js    localStorage 기반 북마크 저장소
    ├── components/
    │   └── topbar.js       모든 페이지가 공유하는 상단 내비게이션
    └── pages/
        ├── index.js        각 페이지의 진입점(컨트롤러)
        ├── blog.js
        ├── post.js
        ├── portfolio.js
        └── mypage.js
```

**설계 의도** — 데이터(`data/`), 도메인 로직(`models/`), 재사용 유틸(`lib/`),
UI 컴포넌트(`components/`), 페이지 컨트롤러(`pages/`)를 분리했습니다.
예를 들어 `data/profile.js`에 프로젝트를 하나 추가하면 포트폴리오 페이지에
자동으로 카드가 생기고, `data/posts.js`에 글을 추가하면 블로그 목록·검색·태그·
통계에 모두 반영됩니다. 새 기능을 붙이기 쉬운 구조입니다.

---

## 🧩 활용한 JavaScript 주요 기능

| 기능 | 위치 |
|------|------|
| **클래스 / 객체지향** | `models/Post.js` (getter·메서드), `models/BlogStore.js`, `pages/portfolio.js`의 `Carousel` 클래스 |
| **배열 데이터 처리** | `map` `filter` `sort` `slice` `reduce` `flatMap` — `BlogStore`의 집계·정렬·필터, 태그 클라우드 |
| **Map / Set** | 태그 빈도 집계(`Map`), 북마크 저장(`Set`), 옵저버 목록(`Set`) |
| **DOM 조작** | `lib/dom.js`의 `el()`로 요소를 코드로 생성, 카드·슬라이드·링크를 동적으로 렌더링 |
| **사용자 이벤트 처리** | 클릭 · 입력 · 키보드(Enter/Space/방향키/Esc) — 패널 선택, 사이드바 필터, 검색, 슬라이드 키보드 내비게이션 |
| **모듈 시스템** | `import` / `export`로 관심사 분리 |
| **상태 + 옵저버 패턴** | `BlogStore.subscribe()` 로 상태 변경 시 화면 자동 갱신 |
| **debounce** | 검색 입력 시 매 타이핑마다 렌더링하지 않도록 (`lib/util.js`) |
| **localStorage 영속화** | 글 북마크가 페이지 이동·새로고침 후에도 유지 (`lib/bookmarks.js`) |
| **URL 라우팅** | `post.html?id=...` 를 `URLSearchParams`로 읽어 해당 글 표시, 이전/다음 글 연결 |
| **IntersectionObserver** | 포트폴리오 슬라이드가 화면에 들어올 때 요소 등장 애니메이션 |
| **requestAnimationFrame** | 마이페이지 통계 숫자 카운트업 애니메이션 |

---

## ▶️ 로컬에서 실행하기 (중요)

이 프로젝트는 **ES Modules(`<script type="module">`)** 를 사용합니다.
브라우저 보안 정책상 모듈은 `http(s)` 로 제공되어야 동작합니다.
**HTML 파일을 더블클릭(`file://`)하면 모듈이 로드되지 않아 화면이 비어 보입니다.**

압축을 푼 `jannerf-site` 폴더 안에서 아래 명령으로 **로컬 서버**를 띄워주세요.

```bash
# (권장) Python 기본 서버 — 주소를 건드리지 않아 가장 안정적입니다
cd jannerf-site
python3 -m http.server 8000
#  → http://localhost:8000/ 접속 후 사이트 이용
```

```bash
# 또는 Node.js의 serve
cd jannerf-site
npx serve
#  → http://localhost:3000 접속
```

> ⚠️ `npx serve` 는 기본적으로 **clean URL**(주소에서 `.html` 제거) 기능이 켜져 있어
> 주소 뒤에 `.html` 이 사라지거나 리다이렉트가 캐시되어 혼란스러울 수 있습니다.
> 그래서 **Python 서버를 권장**합니다. 이미 `serve` 로 열어 깨진 화면을 봤다면,
> **다른 포트(예: 8000)** 로 Python 서버를 띄우면 캐시 영향 없이 깨끗하게 열립니다.
> (글 상세는 `post.html#p1` 처럼 **해시**로 열리도록 만들어 어느 서버에서도 동작합니다.)

> VS Code를 쓴다면 **Live Server** 확장으로 `index.html`을 열어도 됩니다. (이것도 주소를 건드리지 않습니다.)


---

## ☁️ Vercel 배포

별도의 빌드 과정이 없는 **정적 사이트**라서 그대로 올리면 됩니다.
세 가지 방법 중 편한 것을 고르세요.

**1) 드래그 앤 드롭 (가장 간단)**
1. <https://vercel.com> 로그인
2. 새 프로젝트에서 `jannerf-site` 폴더를 통째로 드래그 앤 드롭
3. 프레임워크는 **Other**, 빌드 명령 없이 그대로 Deploy

**2) Vercel CLI**
```bash
npm i -g vercel
cd jannerf-site
vercel          # 안내에 따라 진행 (빌드 설정 없음 / 그대로 배포)
vercel --prod   # 프로덕션 배포
```

**3) GitHub 연동**
1. 이 폴더를 GitHub 저장소에 push
2. Vercel에서 **Import Project** → 해당 저장소 선택
3. 빌드 설정 없이 Deploy (Output Directory는 루트 그대로)

페이지 링크는 `blog.html`, `portfolio.html` 처럼 확장자를 포함해 작성되어 있어
로컬 서버와 Vercel 모두에서 동일하게 동작합니다.

---

## ✏️ 교체해야 할 자리표시자(placeholder)

`js/data/profile.js` 파일에서 아래 값들을 실제 주소로 바꿔주세요.

- **GitHub** — 현재 `https://github.com/jannerf` (임시)
- **기말고사 팀과제** — 현재 `https://github.com/jannerf/team-project` (임시)
- **웹 프로그래밍 공부 사이트 3개** — 현재 전부 `https://www.naver.com` (요청에 따른 임시값)

> 이메일은 요청하신 그대로 `jannerf43@google.com` 으로 설정되어 있습니다.

---

*Fonts: Fraunces · Gowun Batang · IBM Plex Sans KR · JetBrains Mono · Syne (Google Fonts)*
