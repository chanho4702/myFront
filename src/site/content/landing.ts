/**
 * 홈(/) 랜딩 카피. 순서는 2026-12-11 정리안을 따른다 —
 * 히어로(제품군 한 줄 + CTA) → 제품 4개 카드 → 핵심 기능 블록 → 오픈소스·셀프호스팅 → FAQ → 마지막 CTA.
 * 여기 적힌 사실은 전부 products.ts / stack.ts 와 같은 사실이어야 한다(수치 날조 금지).
 */

/**
 * chanho 가 무엇인지 한 문단으로 못 박은 정의문. **이 문자열이 정의의 유일한 원본이다.**
 * 히어로 부제 · 홈 메타 설명 · FAQ 첫 답변 · llms.txt 가 전부 이걸 그대로 쓴다 —
 * 답변 엔진(LLM 검색)이 인용할 문장은 사이트 안에서 한 가지 표현이어야 하고,
 * 사람이 읽는 화면과 크롤러가 읽는 메타가 다른 말을 하면 안 되기 때문이다.
 * 문구를 고치면 `scripts/seo/site.mjs` 의 사본도 같이 고쳐야 한다(드리프트 테스트가 잡는다).
 */
export const definition =
  'chanho 는 문서 위키 WorkPage 와 이슈 트래커 WorkTrack 을 하나의 로그인·게이트웨이 위에 올린 오픈소스 협업 플랫폼입니다. 문서 도구와 이슈 도구(예: Confluence·Jira)를 따로 쓰던 일을 한 플랫폼에서 합니다.';

export const hero = {
  /**
   * 히어로 상단 배지. 헤드라인 위 한 줄로 새 축(AI)을 알리고 제품 상세로 보낸다 —
   * 정의문(`definition`)은 답변 엔진이 인용하는 문장이라 손대지 않고, 강조는 배지로 얹는다.
   */
  badge: { label: 'NEW — AI 에이전트 WorkMate 가 팀원으로 들어옵니다', to: '/products/ai-agent' },
  /** 줄바꿈 위치를 카피가 정한다 — 화면 폭에 따라 임의로 끊기면 리듬이 깨진다. */
  headline: ['쓰고, 추적하고,', '협업하기를 한 곳에서.'],
  sub: definition,
  cta: '시작하기',
  secondary: 'GitHub 에서 보기',
};

/**
 * 히어로 바로 아래 제품 카드 줄. 카드 순서가 홈 전체의 제품 순서다 — 기능 블록도 이 순서를 따른다
 * (붙어 있는 두 섹션이 서로 다른 순서로 같은 제품을 늘어놓으면 읽는 사람이 다시 맞춰 봐야 한다).
 * 문구는 /products 인덱스의 리드 문단과 같다.
 */
export const lineup = {
  title: '네 가지 제품',
  sub: '문서, 이슈, 그 둘을 다루는 AI 에이전트, 그리고 셋이 올라가는 플랫폼. 한 계정으로 이어집니다.',
  order: ['wiki', 'alm', 'ai-agent', 'msa-platform-template'] as const,
};

export interface Feature {
  slug: 'wiki' | 'alm' | 'ai-agent' | 'msa-platform-template';
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  /** 라이브 앱 링크. 플랫폼은 화면이 없으니 상세로 보낸다. */
  liveUrl?: string;
  /**
   * 활용 예 한 줄씩. `to` 는 제품 상세의 시나리오 카드 앵커라서,
   * 홈에서 궁금해진 사람이 그 카드로 바로 내려간다(목록만 보고 끝나지 않게).
   */
  scenarios?: { label: string; to: string }[];
}

export const features: Feature[] = [
  {
    slug: 'ai-agent',
    eyebrow: 'AUTOMATE',
    title: 'AI 에이전트가 이슈를 집고, 옮기고, 보고서를 씁니다',
    body: 'Claude Code 같은 코딩 에이전트를 MCP 로 붙이면 채팅 밖에서 실제로 일합니다. 도구 27종으로 이슈를 만들고 상태를 옮기고 위키에 작업 보고서를 남기며, 모든 기록이 에이전트 페르소나 명의로 찍힙니다.',
    bullets: [
      'MCP streamable-HTTP · 게이트웨이 /api/agent/mcp 단일 진입점',
      '도구 27종 — 이슈 생성·전이·코멘트·워크로그, 위키 작성·이어쓰기',
      '페르소나 = 조직 멤버(kind=AGENT) · 도구 호출마다 감사 기록',
      '사람은 게이트에서 판단 — 승인 게이트 · 보고서 없는 완료 금지',
    ],
    scenarios: [
      { label: '설계가 끝난 이슈를 통째로 맡기고, 사람은 PR 과 작업 보고서만 승인한다', to: '/products/ai-agent#issue-handoff' },
      { label: '회의가 끝나면 회의록과 액션 아이템 이슈를 대신 남긴다', to: '/products/ai-agent#meeting-notes' },
      { label: '방치된 백로그를 훑어 중복·우선순위를 코멘트로 제안한다', to: '/products/ai-agent#backlog-triage' },
    ],
  },
  {
    slug: 'wiki',
    eyebrow: 'WRITE',
    title: '문서를 쓰고, 트리로 정리하고, 함께 다듬으세요',
    body: '스페이스 안에서 페이지를 트리로 쌓습니다. 리치 에디터로 쓰되 마크다운으로 저장하니, 문서가 도구에 갇히지 않습니다.',
    bullets: ['TipTap 리치 에디터 · 마크다운 저장', '스페이스 · 페이지 트리 · 라벨 · 백링크', '인라인 댓글 · 구독 · 리비전 이력', '첨부 · 내보내기 · 휴지통'],
    liveUrl: '/wiki/',
  },
  {
    slug: 'alm',
    eyebrow: 'TRACK',
    title: '이슈를 추적하고, 스프린트를 계획하고, 보드로 흐름을 보세요',
    body: '백로그에서 스프린트로, 칸반에서 간트로. 널리 쓰이는 이슈 트래커의 검증된 구조는 따르고, 한국어 검색과 URL 로 공유되는 필터는 다르게 만들었습니다.',
    bullets: ['백로그 · 스프린트 · 칸반 보드', '워크플로 캔버스 · 상태 · 우선순위 스킴', '간트 · 대시보드 · 워크로그', '한국어 스마트 검색 · 필터 URL 공유'],
    liveUrl: '/alm/',
  },
  {
    slug: 'msa-platform-template',
    eyebrow: 'RUN',
    title: '한 번의 로그인, 하나의 게이트웨이 위에서 전부 돌아갑니다',
    body: 'Keycloak 으로 한 번 로그인하면 위키와 이슈 트래커가 같은 세션을 씁니다. 게이트웨이가 앞단에서 토큰을 검증하고, 로그는 앱 밖에서 모읍니다.',
    bullets: ['Keycloak SSO · 구글 로그인 · 백채널 로그아웃', 'Spring Cloud Gateway · JWT 조기 차단 · rate-limit', 'Redis Streams 이벤트 · PostgreSQL · MinIO', 'stdout JSON → Loki → Grafana 관측 · GitHub Actions 배포'],
  },
];

/** 플랫폼 구성 요약. 오픈소스·셀프호스팅 섹션의 "무엇을 띄우게 되나" 한 줄 스트립. */
export const composition = [
  { value: '3', label: '프론트 앱' },
  { value: '7', label: '백엔드 서비스' },
  { value: '1', label: '로그인 (Keycloak SSO)' },
  { value: '1', label: '데이터베이스 (PostgreSQL)' },
  { value: '27', label: 'AI 에이전트 도구 (MCP)' },
];

export const openSource = {
  title: '전부 공개 저장소에 있습니다',
  sub: '프론트·백엔드·인프라 구성까지 GitHub 에 올려 두었습니다. 그대로 클론해 셀프호스팅할 수 있습니다.',
  repos: [
    { name: 'WIKI', desc: 'WorkPage — 문서·위키 프론트', url: 'https://github.com/chanho4702/WIKI' },
    { name: 'ALM', desc: 'WorkTrack — 이슈·스프린트 프론트', url: 'https://github.com/chanho4702/ALM' },
    { name: 'infra-settings', desc: 'WorkBase — 플랫폼 골격 · 컴포즈 · 배포', url: 'https://github.com/chanho4702/infra-settings' },
    { name: 'design-system', desc: '@chanho 토큰 · React 컴포넌트', url: 'https://github.com/chanho4702/design-system' },
  ],
};

export const faq = [
  {
    q: 'chanho 는 무엇인가요?',
    a: definition,
  },
  {
    q: 'WorkPage 와 WorkTrack 은 따로 써도 되나요?',
    a: '두 앱은 각각 독립된 프론트와 백엔드로 나뉘어 있고, 같은 Keycloak 계정과 게이트웨이를 공유합니다. 한 계정으로 둘 다 쓰는 것이 기본이지만, 서비스 단위로 떼어 배포할 수 있게 경계를 잡아 두었습니다.',
  },
  {
    q: 'AI 에이전트 WorkMate 는 무엇을 할 수 있나요?',
    a: 'Claude Code 나 Codex 같은 MCP 클라이언트를 게이트웨이의 /api/agent/mcp 에 붙이면, 에이전트가 도구 27종으로 WorkTrack 이슈를 만들고 상태를 옮기고 위키에 작업 보고서를 씁니다. 에이전트는 조직 멤버(kind=AGENT) 페르소나로 등록되고 전용 토큰으로 인증하므로, 남는 기록의 작성자가 사람 계정과 섞이지 않습니다. 사람이 붙이지 않아도 플랫폼이 auto 라벨 이슈를 집어 무인 워커(run)로 실행하고, 리뷰·승인 게이트·예산 상한·킬 스위치가 그 흐름을 잡습니다. 실행 위치는 플랫폼 러너와 내 PC 러너 중에서 고르고, 플랫폼 관리 화면(/app/agents)과 WorkTrack AI 사무실에서 실행·승인·비용·감사 이력을 감독합니다.',
  },
  {
    q: '데이터는 어디에 저장되나요?',
    a: '모든 서비스의 데이터는 PostgreSQL 에, 첨부 파일은 S3 호환 스토리지(MinIO)에 저장됩니다. 셀프호스팅이 기본이라 데이터가 외부로 나가지 않습니다.',
  },
  {
    q: '직접 설치할 수 있나요?',
    a: '네. infra-settings 저장소의 도커 컴포즈로 인증·게이트웨이·서비스·관측 스택을 한 번에 띄웁니다. 소스는 전부 GitHub 에 공개돼 있습니다.',
  },
];

export const finalCta = {
  title: '지금 바로 써 보세요',
  sub: 'WorkPage 를 열어 첫 문서를 만들고, WorkTrack 에서 첫 이슈를 등록하세요. 로그인은 한 번이면 됩니다.',
};
