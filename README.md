# Jung Seoyeon Portfolio

정서연 개인 포트폴리오 웹사이트입니다.  
백엔드 / 풀스택 개발 경험, 프로젝트 성과, 기술 스택, 학습 기록을 정리했습니다.

## 🔗 배포 링크

> 배포 후 링크 추가 예정

```txt
https://seoyeon-portfolio-two.vercel.app/
```

## 👩‍💻 소개

문제를 분석하고, 구조로 해결하는 백엔드 / 풀스택 개발자 정서연입니다.

Java / Spring 기반 백엔드 개발을 중심으로 확장 가능한 서비스 설계와 성능 개선에 관심이 있으며,
React 기반 프론트엔드 경험을 바탕으로 API 설계부터 UI 연동까지 서비스 흐름을 이해하며 개발합니다.

## 🛠 기술 스택

### Frontend

- Next.js
- TypeScript
- React
- Tailwind CSS
- next-themes

### Deployment

- Vercel

## 📁 주요 기능

- 반응형 포트폴리오 웹사이트
- 라이트 / 다크 모드 지원
- 프로젝트 목록 및 상세 페이지
- Header 프로젝트 드롭다운 메뉴
- SEO Metadata 설정
- App Router 기반 페이지 구성
- 데이터 기반 프로젝트 관리 구조

## 📌 프로젝트 구성

```txt
src
├── app
│   ├── page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   ├── icon.tsx
│   └── projects
│       ├── page.tsx
│       └── [slug]
│           └── page.tsx
├── components
│   ├── Header.tsx
│   ├── ProjectCard.tsx
│   ├── ThemeProvider.tsx
│   └── ThemeToggle.tsx
└── data
    └── projects.ts
```

## 📂 주요 섹션

### Home

- 자기소개
- 핵심 경험
- SODA 성능 개선 Case Study
- 기술 스택
- 주요 프로젝트
- Contact

### Projects

- Backend / Fullstack 프로젝트
- Frontend Archive 프로젝트
- 프로젝트 상세 페이지

## 🚀 대표 프로젝트

### Passion Load Service

NestJS 기반 백엔드 API와 프론트엔드 화면 개발을 함께 담당하는 풀스택 프로젝트입니다.

- NestJS 기반 REST API 설계 및 구현
- Prisma ORM 기반 데이터 모델링
- 프론트엔드 UI 기능 개발 및 API 연동
- Swagger 문서화 및 GitHub PR 협업

### SODA

웹 에이전시와 고객사 간 협업을 위한 프로젝트 관리 플랫폼입니다.

- 프로젝트 관리 API 개발
- QueryDSL 기반 동적 쿼리 설계
- 질문 목록 조회 API 성능 개선
- 응답 속도 416ms → 45ms 개선
- DDD 기반 멀티 모듈 아키텍처 리팩토링

### DoDream

개발자 학습 문제 공유 플랫폼입니다.

- 문제집 CRUD 기능 개발
- SSE 기반 실시간 댓글 알림 구현
- 문제 풀이 제출 및 결과 비교 기능 개발
- 북마크 및 좋아요 기능 구현

## ⚙️ 로컬 실행 방법

```bash
git clone https://github.com/seoyeon-jung/portfolio.git
cd your-repository-name
npm install
npm run dev
```

브라우저에서 확인:

```txt
http://localhost:3000
```

## 📦 빌드

```bash
npm run build
```

## 🧪 실행

```bash
npm run start
```

## 🌙 다크모드

`next-themes`를 사용하여 라이트 모드와 다크 모드를 지원합니다.

```bash
npm install next-themes
```

## 📌 프로젝트 추가 방법

새 프로젝트는 `src/data/projects.ts`에 객체를 추가하면 자동으로 목록과 상세 페이지에 반영됩니다.

```ts
{
  slug: "new-project",
  title: "New Project",
  subtitle: "프로젝트 한 줄 설명",
  category: "Fullstack",
  period: "2026.01 ~ 2026.02",
  role: "Fullstack Developer",
  description: "프로젝트 설명",
  techStack: ["React", "TypeScript", "NestJS"],
  highlights: ["주요 성과"],
  contributions: ["내가 한 일"],
}
```

상세 페이지 URL:

```txt
/projects/new-project
```

## 📬 Contact

- Email: [jungluchia1204@gmail.com](mailto:jungluchia1204@gmail.com)
- GitHub: [@seoyeon-jung](https://github.com/seoyeon-jung)
- Blog: [daydream-sy.tistory.com](https://daydream-sy.tistory.com/)
