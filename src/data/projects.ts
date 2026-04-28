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
    subtitle: "진행 중인 백엔드 서비스",
    category: "Backend",
    period: "2026.01 ~ 현재",
    role: "Backend Developer",
    description:
      "NestJS 기반 REST API를 설계하고 구현하는 백엔드 프로젝트입니다. NDA로 인해 상세 서비스 내용은 일부 비공개입니다.",
    techStack: ["TypeScript", "NestJS", "Prisma", "Swagger", "GitHub PR"],
    highlights: [
      "NestJS 기반 REST API 설계 및 구현",
      "Prisma ORM 기반 데이터 모델링",
      "Swagger 기반 API 문서화",
      "GitHub PR 기반 협업 및 코드 리뷰 참여",
    ],
    contributions: [
      "도메인 요구사항에 맞는 API 엔드포인트를 설계했습니다.",
      "Prisma를 활용해 데이터 모델링과 데이터 접근 로직을 구현했습니다.",
      "Swagger 문서화를 통해 프론트엔드 및 협업자와 API 명세를 공유했습니다.",
      "PR 기반 코드 리뷰를 통해 협업 흐름을 경험했습니다.",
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
      "웹 에이전시와 고객사 간의 협업을 위한 올인원 프로젝트 관리 플랫폼입니다.",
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
      "관리자가 고객사 프로젝트를 생성, 조회, 수정, 삭제할 수 있는 프로젝트 관리 API를 개발했습니다.",
      "프로젝트 상태와 진행 정보를 관리할 수 있는 관리자 대시보드 기능을 구현했습니다.",
      "질문 목록 조회 API의 성능 저하 원인을 분석하고 복합 인덱스와 동적 쿼리를 적용했습니다.",
      "Domain, Application, Infrastructure 계층을 분리하며 유지보수성과 확장성을 개선했습니다.",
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
