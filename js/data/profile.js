// profile.js — single source of truth for personal info, skills, certs,
// projects and links. Pages import what they need and render it into the DOM.
// Keeping data separate from markup is what makes the site easy to extend:
// add a project here and it shows up on the portfolio automatically.

export const profile = {
  name: 'Jannerf',
  initial: 'J',
  major: '정보보호학과',
  school: '중부대학교',
  role: '정보보호학과 · 중부대학교',
  email: 'jannerf43@google.com',
  tagline: 'Jannerf, 정보보호 전공 학생 개발자',
  bio: '보안을 공부하며 배운 것들을 블로그에 기록하고, 직접 프로젝트로 만들어 봅니다. 요즘은 웹 프로그래밍도 함께 공부하며 작은 사이트들을 만들어 보고 있어요.',
  intro:
    '시스템의 빈틈을 찾고, 더 안전한 구조를 설계하는 일에 빠져 있습니다. 공부한 것을 직접 만들어 보며 증명합니다.',
}

// "About" info cards (portfolio slide 01)
export const aboutCards = [
  {
    label: 'Major',
    value: '정보보호학과',
    desc: '시스템 보안 · 네트워크 보안 · 암호학 · 디지털 포렌식',
  },
  {
    label: 'University',
    value: '중부대학교',
    desc: '정보보호 전공 재학 중 · 보안 동아리 활동',
  },
  {
    label: 'Focus',
    value: 'Offensive & Defensive',
    desc: '취약점 분석부터 침입 탐지 시스템 구축까지',
  },
  {
    label: 'Motto',
    value: '만들면서 배운다',
    desc: '읽은 것은 잊혀도, 직접 만든 것은 남는다',
  },
]

// Skills grouped by domain. `level` (0–100) drives the animated bars.
export const skillGroups = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python', note: '자동화 · 보안도구', level: 85 },
      { name: 'C', note: '시스템 · 메모리', level: 70 },
      { name: 'JavaScript', note: '웹 프론트', level: 60 },
      { name: 'Bash', note: '셸 스크립트', level: 65 },
    ],
  },
  {
    title: 'System & Infra',
    skills: [
      { name: 'Linux', note: 'Kali · Ubuntu', level: 82 },
      { name: 'Networking', note: 'TCP/IP · 라우팅', level: 72 },
      { name: 'Windows Server', note: 'AD · 정책', level: 55 },
      { name: 'Docker', note: '컨테이너 환경', level: 50 },
    ],
  },
  {
    title: 'Security',
    skills: [
      { name: 'Wireshark', note: '패킷 분석', level: 75 },
      { name: 'Nmap', note: '스캐닝', level: 70 },
      { name: 'Snort / IDS', note: '침입 탐지', level: 65 },
      { name: '암호학 (AES/RSA)', note: '대칭·비대칭', level: 68 },
    ],
  },
]

// Certifications. `status` is "취득" (earned) or "준비중" (in progress).
export const certifications = [
  {
    seal: 'IP',
    name: '정보처리기사',
    org: '한국산업인력공단 · 2026',
    status: '취득',
  },
  { seal: 'LX', name: '리눅스 마스터 2급', org: 'KAIT · 2026', status: '취득' },
  {
    seal: 'NW',
    name: '네트워크 관리사 2급',
    org: 'ICQA · 준비 중',
    status: '준비중',
  },
  { seal: 'SC', name: '정보보안기사', org: 'KISA · 목표', status: '준비중' },
]

// Projects (portfolio slide 04).
export const projects = [
  {
    code: 'PRJ_01',
    name: 'IDS/IPS 관제 시스템',
    desc: 'Snort 기반으로 네트워크 트래픽을 실시간 분석해 침입을 탐지·차단하고, 대시보드에서 경보를 시각화하는 관제 시스템을 구현했습니다.',
    tech: ['Python', 'Snort', 'Flask', 'ELK'],
  },
  {
    code: 'PRJ_02',
    name: '웹 취약점 스캐너',
    desc: '대상 웹사이트를 크롤링하며 SQL Injection, XSS 등 주요 취약점을 자동으로 탐지하고 리포트를 생성하는 스캐너를 개발했습니다.',
    tech: ['Python', 'Requests', 'BeautifulSoup', 'Regex'],
  },
  {
    code: 'PRJ_03',
    name: 'AES/RSA 파일 암호화 사이트',
    desc: '웹에서 파일을 업로드하면 AES로 본문을, RSA로 키를 암호화하는 하이브리드 방식의 파일 암·복호화 서비스를 만들었습니다.',
    tech: ['Python', 'Flask', 'PyCryptodome', 'JS'],
  },
]

/* ┌─────────────────────────────────────────────────────────────┐
   │ ✏️  마이페이지 링크는 여기서 수정하세요                          │
   │  • links      : GitHub / 기말고사 팀과제 등 (url 값을 바꾸면 됨) │
   │  • studySites : 웹 프로그래밍 공부 사이트 3개 (지금은 전부 naver) │
   │  링크를 더 추가하려면 { } 블록을 복사해서 url·title만 바꾸세요.   │
   └─────────────────────────────────────────────────────────────┘ */
export const links = [
  {
    title: 'GitHub', // 화면에 보이는 이름
    sub: 'github.com/jannerf', // 작은 설명 글씨
    url: 'https://github.com/Jannerf-43/Son_Portfoliof', // ← 실제 주소로 바꾸세요
    icon: 'github', // 아이콘: "github" 또는 "team"
  },
  {
    title: '기말고사 팀과제',
    sub: '웹 프로그래밍 기말 팀 프로젝트',
    url: 'https://owasp-safari.vercel.app/index.html', // ← 실제 주소로 바꾸세요
    icon: 'team',
  },
]

export const studySites = [
  {
    num: '01',
    title: 'AES+RSA 암호화',
    url: 'https://jbu-team-crypsever.vercel.app/',
  }, // ← 주소 바꾸세요
  {
    num: '02',
    title: '비밀번호 생성',
    url: 'https://web-secure-lab.vercel.app/',
  }, // ← 주소 바꾸세요
  { num: '03', title: '쇼핑몰', url: 'https://ably-mall2.vercel.app/' }, // ← 주소 바꾸세요
]

// Small inline SVG icon set (returned as markup strings).
export const icons = {
  github:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.1-3.1-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.2.9-.2 1.8-.4 2.7-.4.9 0 1.8.1 2.7.4 2.1-1.5 3-1.2 3-1.2.6 1.5.2 2.6.1 2.9.7.8 1.1 1.8 1.1 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z"/></svg>',
  team: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
}
