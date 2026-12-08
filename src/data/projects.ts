export type ProjectCategory = "Backend" | "Fullstack" | "Frontend" | "Mobile";

/** 문제(수치) → 원인 → 선택지 → 결정 → 결과(수치) 순서의 문제 해결 기록 */
export type ProblemSolving = {
  title: string;
  problem: string;
  cause: string;
  options: string[];
  decision: string;
  result: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  period: string;
  role: string;
  team?: string;
  description: string;
  techStack: string[];
  highlights: string[];
  contributions: string[];
  /** 대표 프로젝트용 케이스 스터디 */
  problemSolving?: ProblemSolving[];
  /** "AI에 맡긴 것 / 내가 판단·검증한 것"을 나눠 적는다 */
  aiUsage?: string[];
  award?: string;
  /** 아카이브 프로젝트의 짧은 트러블슈팅 메모 */
  troubleshooting?: string[];
  links?: {
    github?: string;
    backendGithub?: string;
    frontendGithub?: string;
    website?: string;
    blog?: string;
    pr?: string;
  };
  /** true: 대표 프로젝트, 그 외: Archive */
  isFeatured?: boolean;
  isPrivate?: boolean;
};

export const projects: Project[] = [
  {
    slug: "doksoing",
    title: "독서잉",
    subtitle: "하루가 책장 한 칸이 되는 달력형 독서 기록 서비스",
    category: "Fullstack",
    period: "2026.11 ~ 운영 중",
    role: "1인 개발 (기획·백엔드·프론트엔드·배포)",
    team: "개인 + Claude Code 에이전트",
    description:
      "달력의 하루가 책장 한 칸이 되고, 그날 읽은 책이 책등으로 꽂히는 독서 기록 서비스입니다. 기획부터 배포까지 혼자 진행했고, 구현은 Claude Code 에이전트에 맡기되 규칙 파일·계획 승인·실제 MySQL 테스트로 검증했습니다.",
    techStack: [
      "Java 21",
      "Spring Boot 4",
      "Spring Data JPA",
      "Spring Security",
      "MySQL 8",
      "Caffeine",
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Testcontainers",
      "GitHub Actions",
      "GCP",
      "Docker Compose",
      "Claude Code",
    ],
    highlights: [
      "동시 요청 100개에서도 '읽는 중 최대 10권' 유지 (실제 MySQL 테스트)",
      "YES24 약관에 맞춰 도서 정보는 DB 대신 메모리 캐시로만 보관",
      "기록 317만 행으로 인덱스 4개 안을 측정해 결정",
      "테스트 349개, 실제 독서 기록 126권으로 운영 QA",
    ],
    contributions: [
      "기능 범위와 우선순위를 정하고, 이슈마다 계획 → 승인 → 에이전트 구현 → 재검증 → 브라우저 확인 → PR 순서로 진행했습니다.",
      "카카오 OAuth2 로그인, 서재 상태 전이, 회독·하루 기록, 2026 책장과 공유 이미지를 만들었습니다.",
      "/api/me/** 는 로그인 사용자 기준으로만 처리하고, 다른 사용자의 리소스는 404로 응답해 존재 여부를 숨겼습니다.",
      "GCP VM 한 대에 Caddy·Spring Boot·MySQL을 Docker Compose로 배포했습니다.",
    ],
    problemSolving: [
      {
        title: "동시 요청에서 '읽는 중 최대 10권' 지키기",
        problem:
          "락 없이 동시 요청을 보내자 READING이 19권까지 늘었고, 데드락으로 500 응답과 lost update가 발생했습니다.",
        cause:
          "개수 확인과 INSERT 사이의 경쟁, 그리고 InnoDB가 FK 검사 때 부모(users) 행에 거는 공유락이 순환 대기를 만들었습니다.",
        options: [
          "낙관적 락(@Version): 새 행을 만드는 경쟁이라 잠글 기존 행이 없음",
          "조건부 UPDATE: 실험 카드로 남겨 같은 조건에서 비교 예정",
          "users 행 비관적 락: 항상 존재하는 부모 행을 사용자별 잠금으로 사용",
        ],
        decision:
          "users 행 PESSIMISTIC_WRITE를 트랜잭션 첫 쿼리로 두고 락 순서를 users → user_book으로 통일했습니다. 개수 확인은 락이 돌려준 LockedMember에만 두고, lock()은 Propagation.MANDATORY로 트랜잭션 밖 호출을 막았습니다.",
        result:
          "실제 MySQL(Testcontainers)에서 스레드 100개를 동시에 출발시키는 테스트로 10권 유지를 확인했습니다. 커넥션 풀 10 = 제한 10이라 락이 빠져도 10이 나오는 착시는 9권 시작 시나리오로 막았습니다.",
      },
      {
        title: "외부 API 약관과 호출 제한 안에서 도서 정보 보여 주기",
        problem:
          "YES24 상품 정보(제목·저자·표지)는 DB 저장이 금지되고 API는 초당 10건으로 제한되는데, 화면마다 여러 권의 정보가 필요했습니다.",
        cause: "책 정보를 화면에 그릴 때마다 외부 API를 호출해야 하는 구조였습니다.",
        options: [
          "DB 저장 후 주기적 갱신: 약관 위반",
          "Redis 캐시: 서버가 1대라 인프라만 늘어남",
          "애플리케이션 메모리 캐시(Caffeine)",
        ],
        decision:
          "ISBN·상품번호와 사용자 기록만 저장하고, 도서 정보는 Caffeine에 1시간만 보관했습니다. 여러 권은 모아서 조회하되 초당 10건 제한기를 두고, 조회가 실패해도 독서 기록은 그대로 보여 줍니다.",
        result:
          "60권 화면 측정에서 병목이 YES24 제한임을 수치로 확인하고, 서재·올해 책장을 점진 로딩으로 바꿨습니다.",
      },
      {
        title: "월별 캘린더 인덱스를 측정으로 결정",
        problem: "캘린더 쿼리의 인덱스가 적절한지 근거 없이 '전체 스캔일 것'이라고 추측하고 있었습니다.",
        cause: "실제 데이터 규모와 옵티마이저의 선택을 확인한 적이 없었습니다.",
        options: ["인덱스 없음", "(user_id)", "(user_id, read_date) — 현재", "(read_date, user_id)"],
        decision:
          "기록 317만 행 더미 데이터로 네 안을 EXPLAIN ANALYZE하고 warm 10회 중앙값으로 비교해 현재 인덱스를 유지했습니다.",
        result:
          "헤비 사용자 월 조회 0.94ms로 가장 빨랐고, 인덱스가 없어도 다른 조인 경로 때문에 전체 스캔이 되지 않는다는 것을 확인해 추측을 바로잡았습니다.",
      },
    ],
    aiUsage: [
      "AI에 맡긴 것: 구현, 테스트 초안, 데드락 리포트 분석, 배포 스크립트",
      "내가 판단한 것: 기능 범위·우선순위, 설계 선택(락 순서, 캐시 TTL 1시간, 기록 + 완독을 한 트랜잭션으로)",
      "내가 검증한 것: 실패한 동시성 테스트의 기준을 낮추지 않고 '라운드마다 새 사용자'로 고치게 함, 운영 서버 수동 확인으로 한글 검색 500 발견",
      "AI가 틀린 것: \"users 락 없이도 순환 없음\" 가정이 틀려 100/100 데드락, TTL 테스트를 로컬 통과만 보고 완료 처리했다가 CI 실패",
      "근거: CLAUDE.md(계획 승인·[추측] 표시·테스트 약화 금지 규칙), docs/ai-workflow.md(날짜별 기록), 맥락 없이 diff만 보는 리뷰 스크립트",
    ],
    links: {
      github: "https://github.com/seoyeon-jung/bookshelf-calendar",
      website: "https://doksoing.duckdns.org",
    },
    isFeatured: true,
  },
  {
    slug: "soda",
    title: "SODA",
    subtitle: "웹 에이전시와 고객사를 위한 프로젝트 관리 플랫폼",
    category: "Fullstack",
    period: "2025.03 ~ 2025.06",
    role: "Backend Developer",
    team: "Backend 3명 (Kernel 360 최종 프로젝트)",
    description:
      "웹 에이전시와 고객사 간 협업을 위한 프로젝트 관리 플랫폼입니다. 질문 게시판·투표·프로젝트 API를 맡았고, 내가 맡은 질문 목록 조회 API 2개를 EXPLAIN 기반으로 개선했습니다.",
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "QueryDSL",
      "Spring Security",
      "MySQL",
      "Redis",
      "AWS",
    ],
    highlights: [
      "최근 질문 목록 API 416ms → 45ms (본인, PR #347)",
      "프로젝트별 질문 목록 API 661ms → 129ms (본인, PR #351)",
      "팀 부하 테스트 최대 TPS 2.3 → 약 200 (팀 성과)",
    ],
    contributions: [
      "질문 게시판 CRUD와 검색·페이지네이션을 QueryDSL로 구현했습니다.",
      "투표 생성·투표하기·항목 추가·결과 조회 기능을 만들었습니다.",
      "프로젝트 생성 이벤트를 발행하고 이벤트 리스너에서 비동기로 생성 통계를 갱신했습니다.",
      "서비스를 Facade·Validator·Provider로 나누고 패키지를 재배치하는 계층 리팩터링을 진행했습니다.",
      "최근 질문 목록 첫 페이지에 Redis 캐싱과 생성·수정·삭제 시 무효화를 적용했습니다 (PR #360).",
    ],
    problemSolving: [
      {
        title: "최근 질문 목록 조회 416ms → 45ms",
        problem: "대시보드의 최근 질문 목록 API 응답이 416ms였습니다.",
        cause:
          "EXPLAIN에서 created_at DESC 정렬이 Using filesort로 처리됐고, count 쿼리는 projectId가 없어도 stage·project를 항상 조인했습니다.",
        options: [
          "member_id 단일 인덱스",
          "(member_id, is_deleted, created_at) 복합 인덱스",
          "캐시만 추가",
        ],
        decision:
          "등호 조건 두 개 뒤에 정렬 컬럼을 둔 복합 인덱스로 정렬을 인덱스 순서로 대신하고, count 쿼리는 projectId가 있을 때만 조인하도록 분리했습니다.",
        result:
          "EXPLAIN이 Backward index scan으로 바뀌어 filesort가 사라졌고, 응답 시간은 416ms → 45ms(약 9.2배)가 됐습니다.",
      },
      {
        title: "프로젝트별 질문 목록 조회 661ms → 129ms",
        problem: "특정 프로젝트의 질문 목록 API 응답이 661ms였습니다.",
        cause:
          "하위 게시글(childArticles) 조회에서 N+1이 발생했고, 프로젝트 멤버 조회가 인덱스를 제대로 타지 못해 264ms가 걸렸습니다.",
        options: [
          "컬렉션 fetch join: 페이지네이션과 함께 쓰면 메모리에서 페이징",
          "@BatchSize로 IN 절 묶음 조회",
        ],
        decision:
          "@BatchSize로 N+1을 줄이고, (member_id, project_id, is_deleted) 복합 인덱스를 추가했습니다. count 쿼리의 member 조인은 작성자 검색일 때만 붙였습니다.",
        result:
          "프로젝트 멤버 조회 264ms → 8ms, 하위 게시글 조회 70~80ms → 25ms, API 전체 661ms → 129ms.",
      },
    ],
    links: {
      backendGithub: "https://github.com/Kernel360/KDEV4-SODA-BE",
      frontendGithub: "https://github.com/Kernel360/KDEV4-SODA-FE",
      website: "https://www.s0da.co.kr/",
      blog: "https://daydream-sy.tistory.com/404",
      pr: "https://github.com/Kernel360/KDEV4-SODA-BE/pull/347",
    },
    isFeatured: true,
  },
  {
    slug: "dodream",
    title: "DoDream",
    subtitle: "개발자 문제집 공유 플랫폼",
    category: "Fullstack",
    period: "2024.10 ~ 2024.12",
    role: "Team Leader / Frontend Lead / Backend (문제집 도메인)",
    team: "3명 (KOSTA 최종 프로젝트)",
    award: "KOSTA 최우수상",
    description:
      "개발자가 직접 문제집을 만들고 풀며 공유하는 학습 플랫폼입니다. 팀장으로 일정과 작업을 나누고, 프론트엔드 총괄과 문제집 도메인 백엔드를 맡았습니다.",
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "Spring Security",
      "MySQL",
      "Redis",
      "React",
      "JavaScript",
      "Tailwind CSS",
    ],
    highlights: [
      "KOSTA 최종 프로젝트 최우수상",
      "팀장 + 프론트엔드 총괄 (프론트 커밋 343개 중 194개)",
      "문제집 도메인 백엔드와 테스트 64개",
    ],
    contributions: [
      "팀장으로 일정과 작업을 나누고 PR 템플릿을 만들어 리뷰 흐름을 정했습니다.",
      "문제집·문제 CRUD, 풀이 제출과 평가, 북마크·좋아요(로그인 사용자별 여부 포함), 댓글 API를 만들었습니다.",
      "프론트엔드 화면 대부분과 알림 메뉴 UI를 만들었습니다.",
      "저장소(@DataJpaTest)와 서비스(Mockito) 테스트 64개를 작성했습니다.",
    ],
    problemSolving: [
      {
        title: "문제집 삭제 시 하위 데이터 정합성",
        problem: "문제집 아래 문제·답안·북마크·댓글이 달려 있으면 문제집 삭제가 실패했습니다.",
        cause: "하위 데이터가 남아 있는 상태에서 부모(문제집)부터 지우려 했습니다.",
        options: ["JPA cascade 삭제", "서비스에서 하위 데이터부터 직접 삭제"],
        decision: "연관 관계를 엔티티에 정리하고, 북마크·댓글을 먼저 지운 뒤 문제집을 지우도록 서비스 로직을 바꿨습니다.",
        result:
          "문제집 삭제가 정상 동작했고, 이 경험이 이후 독서잉의 'cascade 금지, 기록 → 회독 → 서재 순 벌크 삭제' 규칙으로 이어졌습니다.",
      },
    ],
    links: {
      backendGithub: "https://github.com/DoDreamTeam/Backend",
      frontendGithub: "https://github.com/DoDreamTeam/Frontend",
      blog: "https://daydream-sy.tistory.com/354",
    },
    isFeatured: true,
  },
  {
    slug: "boost",
    title: "Boost",
    subtitle: "체험단 합격률 분석 서비스",
    category: "Backend",
    period: "2026.02 ~ 2026.07",
    role: "Backend Developer",
    team: "JECT 4기 6팀 (다직군)",
    description:
      "체험단 캠페인 데이터를 모아 합격률을 분석하는 서비스입니다. 캠페인 데이터 크롤러와 데이터 표준화, 캠페인 API를 맡았습니다.",
    techStack: ["Python", "Claude"],
    highlights: [
      "Claude로 크롤러를 만들고 robots.txt를 직접 확인",
      "여러 사이트의 캠페인 데이터 표준화",
      "캠페인 API와 조회자 수, 기능 명세·ADR 작성",
    ],
    contributions: [
      "낯선 Python 크롤러를 Claude로 만들되, 수집 전에 각 사이트의 robots.txt를 확인했습니다.",
      "사이트마다 다른 캠페인 데이터 형식을 표준화했습니다.",
      "캠페인 API와 조회자 수 기능을 만들고, 기능 명세와 ADR로 결정을 기록했습니다.",
      "PM 이탈과 디자이너 연락 두절을 겪으면서도 최종 발표까지 참여했습니다.",
    ],
    links: {
      blog: "https://daydream-sy.tistory.com/410",
    },
  },
  {
    slug: "passion-load",
    title: "Passion Load Service",
    subtitle: "NestJS + Next.js 풀스택 서비스 (NDA)",
    category: "Fullstack",
    period: "2026.01 ~ 2026.04",
    role: "Fullstack Developer (1인)",
    description:
      "NestJS 백엔드 API와 Next.js 화면을 혼자 개발한 NDA 프로젝트입니다. 도메인 상세 대신 API 설계, ORM, 문서화 방식 위주로 정리했습니다.",
    techStack: ["TypeScript", "NestJS", "Prisma", "Next.js", "Swagger"],
    highlights: [
      "NestJS 기반 REST API 설계 및 구현",
      "Prisma ORM 기반 데이터 모델링",
      "통합 테스트와 OpenAPI 문서화",
    ],
    contributions: [
      "Controller, Service, Module 구조를 나눠 기능별 책임이 분명한 API 구조를 만들었습니다.",
      "Prisma Schema로 엔티티 관계를 정의하고 생성·조회·수정 흐름을 구현했습니다.",
      "Swagger로 요청·응답 DTO를 문서화했습니다.",
    ],
    troubleshooting: ["Prisma 7 초기화 오류를 어댑터 방식으로 해결"],
    links: {
      blog: "https://daydream-sy.tistory.com/408",
    },
    isPrivate: true,
  },
  {
    slug: "nilili",
    title: "Nilili",
    subtitle: "국내 여행 코스 공유 커뮤니티",
    category: "Frontend",
    period: "2023.02.06 ~ 2023.03.13",
    role: "Team Leader / Frontend Developer",
    team: "Designer 1명, Frontend 4명",
    description:
      "국내 여행 코스를 직접 만들어 공유하고, 다른 사람들의 코스를 참고하며 상호작용할 수 있는 커뮤니티 서비스입니다.",
    techStack: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "Tailwind CSS",
      "styled-components",
      "Firebase",
      "Amplitude",
      "Sentry",
    ],
    highlights: [
      "Firebase Authentication 기반 로그인/회원가입 구현",
      "react-hook-form 기반 인증 폼 리팩토링",
      "회원 정보 수정 기능 개발",
      "Kakao Developers 연동 SNS 공유 기능 구현",
      "Amplitude 유저 분석 및 Sentry 에러 모니터링 적용",
    ],
    contributions: [
      "팀 리더로서 팀 노션 페이지와 프로젝트 스케줄을 관리했습니다.",
      "Firebase Authentication을 활용해 로그인, 회원가입, 회원 정보 수정 기능을 구현했습니다.",
      "Tailwind CSS로 반응형 Header와 Footer를 제작했습니다.",
      "SNS 공유 기능과 Kakao 공유 기능을 연동했습니다.",
      "Amplitude와 Sentry를 적용해 사용자 피드백과 에러 모니터링을 경험했습니다.",
    ],
    troubleshooting: [
      "새로고침 후 로그인 토글이 반영되지 않는 문제 해결",
      "사용자 피드백을 반영해 모달 UX를 페이지 구조로 변경",
    ],
    links: {
      github: "https://github.com/Nilili-007/Nilili",
      website: "https://www.nilili.site/",
    },
  },
  {
    slug: "mango-market",
    title: "Mango-Market",
    subtitle: "중고 거래 모바일 앱",
    category: "Mobile",
    period: "2023.01.06 ~ 2023.01.13",
    role: "Frontend Developer",
    description:
      "중고 거래 기능을 제공하는 React Native 기반 모바일 앱 프로젝트입니다.",
    techStack: ["React Native", "React Query", "styled-components", "Firebase"],
    highlights: [
      "Firebase 기반 로그인/회원가입 구현",
      "React Query 기반 댓글 CRUD 구현",
      "useMutation을 활용한 댓글 수정/삭제 로직 구성",
      "인증 상태에 따른 화면 접근 제어",
    ],
    contributions: [
      "로그인 상태에 따라 메인 화면 접근 여부를 제어했습니다.",
      "댓글 수정 및 삭제 기능을 구현했습니다.",
      "React Query를 사용해 서버 상태 관리와 UI 동기화를 경험했습니다.",
    ],
    troubleshooting: [
      "로그아웃 시 화면 전환 로직 개선",
      "디테일 페이지 동작 오류 해결",
    ],
    links: {
      github: "https://github.com/yunjunhojj/Mango-Market",
    },
  },
  {
    slug: "animal-world",
    title: "Animal World",
    subtitle: "반려동물 자랑 커뮤니티",
    category: "Frontend",
    period: "2022.12.22 ~ 2022.12.28",
    role: "Team Leader / Frontend Developer",
    team: "Frontend 5명",
    description:
      "사용자가 자신의 반려동물을 소개하고 다른 사람들의 게시글을 볼 수 있는 커뮤니티 서비스입니다.",
    techStack: [
      "React",
      "JavaScript",
      "Redux",
      "styled-components",
      "json-server",
      "Firebase",
      "Vercel",
    ],
    highlights: [
      "게시글 CRUD 구현",
      "Redux 기반 상태 관리",
      "Axios 기반 json-server 통신",
      "react-toastify 적용",
      "Vercel 배포 오류 해결",
    ],
    contributions: [
      "팀 리더로서 팀 노션과 일정을 관리했습니다.",
      "게시글 생성, 조회, 수정, 삭제 기능을 구현했습니다.",
      "메인 페이지에서 전체 게시글을 불러오는 기능을 담당했습니다.",
      "기존 alert 대신 react-toastify를 적용해 사용자 경험을 개선했습니다.",
    ],
    troubleshooting: [
      "메인 페이지에서 디테일 페이지로 이동되지 않는 오류 해결",
      "Vercel 배포 과정에서 발생한 오류 해결",
    ],
    links: {
      github: "https://github.com/react-teamProject/Animal-World-react",
      website: "https://react-teamproject-gamma.vercel.app/",
    },
  },
];
