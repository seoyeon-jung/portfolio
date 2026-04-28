export type ProjectCategory = "Backend" | "Fullstack" | "Frontend" | "Mobile";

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
  troubleshooting?: string[];
  links?: {
    github?: string;
    backendGithub?: string;
    frontendGithub?: string;
    website?: string;
    blog?: string;
    pr?: string;
  };
  isFeatured?: boolean;
  isPrivate?: boolean;
};

export const projects: Project[] = [
  {
    slug: "passion-load",
    title: "Passion Load Service",
    subtitle: "NestJS 기반 백엔드 서비스",
    category: "Backend",
    period: "2026.01 ~ 현재",
    role: "Backend Developer",
    description:
      "TypeScript와 NestJS를 기반으로 REST API를 설계하고 구현하는 백엔드 프로젝트입니다. Prisma ORM을 활용한 데이터 모델링, Swagger 기반 API 문서화, GitHub PR 기반 협업을 경험하고 있으며, NDA로 인해 서비스 상세 내용은 일부 비공개합니다.",
    techStack: ["TypeScript", "NestJS", "Prisma", "Swagger", "GitHub PR"],
    highlights: [
      "NestJS 모듈 구조를 기반으로 도메인별 REST API 설계 및 구현",
      "Prisma ORM을 활용한 스키마 설계 및 데이터 접근 로직 구현",
      "Swagger 문서화를 통해 API 명세 공유 및 협업 효율 개선",
      "GitHub PR 기반 코드 리뷰를 통해 협업 품질 관리 경험",
    ],
    contributions: [
      "Controller, Service, Module 구조를 분리하여 기능별 책임이 명확한 API 구조를 설계했습니다.",
      "Prisma Schema를 기반으로 엔티티 간 관계를 정의하고, 데이터 생성·조회·수정 흐름을 구현했습니다.",
      "Swagger 데코레이터를 활용해 요청/응답 DTO를 문서화하고, API 테스트와 협업이 가능한 환경을 구성했습니다.",
      "PR 단위로 기능을 분리하여 작업하고, 코드 리뷰를 통해 구현 의도와 수정 사항을 명확히 공유했습니다.",
    ],
    troubleshooting: [
      "NDA 프로젝트 특성상 상세 도메인보다는 API 설계 방식, ORM 활용, 문서화, 협업 프로세스를 중심으로 정리했습니다.",
      "NestJS의 의존성 주입 구조와 모듈 분리를 활용해 유지보수 가능한 백엔드 구조를 학습하고 적용했습니다.",
    ],
    isFeatured: true,
    isPrivate: true,
  },
  {
    slug: "soda",
    title: "SODA",
    subtitle: "프로젝트 관리 플랫폼",
    category: "Fullstack",
    period: "2025.03 ~ 2025.07",
    role: "Backend / Fullstack Developer",
    description:
      "웹 에이전시와 고객사 간 협업을 효율화하는 프로젝트 관리 플랫폼입니다. 프로젝트 관리, 질문 게시판, 대시보드 API를 개발했으며, QueryDSL과 인덱스 최적화를 통해 질문 목록 조회 API 성능을 약 9배 개선했습니다.",
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "QueryDSL",
      "Spring Security",
      "JWT",
      "MySQL",
      "Redis",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    highlights: [
      "질문 목록 조회 API 응답 속도 416ms → 45ms 개선",
      "QueryDSL 기반 동적 쿼리 설계",
      "DDD 기반 멀티 모듈 아키텍처 리팩토링",
      "프로젝트 CRUD 및 관리자 대시보드 API 개발",
    ],
    contributions: [
      "관리자가 여러 고객사 프로젝트를 생성, 조회, 수정, 삭제할 수 있는 프로젝트 관리 API를 설계하고 구현했습니다.",
      "프로젝트 상태, 담당자, 일정 정보를 관리할 수 있도록 관리자 대시보드 데이터 흐름을 구성했습니다.",
      "질문 목록 조회 API의 응답 지연 문제를 발견하고 StopWatch, EXPLAIN을 활용해 병목 지점을 분석했습니다.",
      "복합 인덱스 설계와 QueryDSL 동적 쿼리를 적용해 응답 속도를 416ms에서 45ms로 개선했습니다.",
      "기능 확장으로 복잡해진 코드를 DDD 기반 멀티 모듈 구조로 리팩토링하며 도메인 책임을 분리했습니다.",
    ],
    troubleshooting: [
      "StopWatch와 EXPLAIN을 활용해 DB 쿼리 병목을 분석했습니다.",
      "member_id, is_deleted, created_at 기반 복합 인덱스를 설계했습니다.",
      "projectId가 없는 경우 불필요한 조인을 제거하도록 QueryDSL 동적 쿼리를 적용했습니다.",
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
    subtitle: "개발자 학습 문제 공유 플랫폼",
    category: "Fullstack",
    period: "2024.11 ~ 2024.12",
    role: "Backend / Fullstack Developer",
    description:
      "개발자가 직접 문제집을 만들고 공유하며 학습할 수 있는 문제 공유 플랫폼입니다.",
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "QueryDSL",
      "Spring Security",
      "JWT",
      "MySQL",
      "Redis",
      "Spring Batch",
      "AWS S3",
      "React",
      "JavaScript",
      "React Query",
      "Tailwind CSS",
    ],
    highlights: [
      "문제집 CRUD 기능 개발",
      "SSE 기반 실시간 댓글 알림 구현",
      "북마크 및 좋아요 기능 구현",
      "문제 풀이 제출 및 결과 비교 기능 개발",
    ],
    contributions: [
      "사용자가 직접 문제집을 생성, 수정, 삭제할 수 있는 문제집 관리 기능을 개발했습니다.",
      "문제 풀이 후 정답, 해설, 본인 답안을 비교할 수 있는 흐름을 구현했습니다.",
      "댓글 CRUD와 SSE 기반 실시간 알림으로 사용자 간 상호작용을 강화했습니다.",
      "북마크와 좋아요 기능을 통해 학습 콘텐츠 재방문과 참여를 유도했습니다.",
    ],
    links: {
      backendGithub: "https://github.com/DoDreamTeam/Backend",
      frontendGithub: "https://github.com/DoDreamTeam/Frontend",
      blog: "https://daydream-sy.tistory.com/354",
    },
    isFeatured: true,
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
      "useNavigate 오류 해결",
      "새로고침 후 로그인 토글이 정상 반영되지 않는 문제 해결",
      "모달 UX를 페이지 구조로 변경하며 사용자 피드백 반영",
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
