# Jung Seoyeon Portfolio

정서연 개인 포트폴리오 웹사이트입니다.  
프로젝트 케이스 스터디, 성과, 기술 스택, 학습 기록을 정리했습니다.

## 🔗 배포 링크
```txt
https://seoyeon-portfolio-two.vercel.app/
```

## 👩‍💻 소개

서비스를 끝까지 만드는 Software Developer 정서연입니다.

Java/Spring 백엔드를 중심으로, 프론트엔드와 AI 도구까지 활용해 서비스를 끝까지 만듭니다.
성능 병목과 동시성 문제는 측정과 테스트로 확인하고 개선하며, 그 과정을 기록으로 남깁니다.

## 🎨 디자인

꾸밈보다 **프로젝트 내용과 수치가 먼저 읽히는 것**을 목표로 한 무채색 미니멀 디자인입니다.

| 항목 | 내용 | 이유 |
|---|---|---|
| 색상 | 흰색 / 검정 계열 무채색 팔레트 (다크 모드 지원) | 강조를 색 대신 굵기·크기·명도 차이로 표현해 수치와 결과에 시선이 가도록 함 |
| 폰트 | Pretendard (`next/font/local` 셀프 호스팅) | 한글 가독성이 좋고, 외부 요청 없이 빌드 시 preload되어 레이아웃 흔들림(CLS)을 줄임 |
| 레이아웃 | 본문 폭 `max-w-3xl`, `01 About` ~ `06 Contact` 번호 섹션 | 한 줄 길이를 줄여 읽기 편하게 하고, 읽는 순서를 번호로 안내 |
| 프로젝트 목록 | 카드 그리드 대신 리스트형 (기간 \| 제목·설명·기술) | 여러 프로젝트를 한눈에 비교하기 쉬움 |
| 프로젝트 상세 | 아티클형 레이아웃, 문제 → 원인 → 선택지 → 결정 → 결과 케이스 스터디 | 문서처럼 위에서 아래로 읽히도록 구성 |
| 한글 줄바꿈 | `word-break: keep-all` | 단어 중간에서 줄이 바뀌지 않도록 함 |

참고한 레퍼런스: [Brittany Chiang v4](https://github.com/bchiang7/v4), [Scrimba: 10 minimal portfolio examples](https://scrimba.com/articles/minimal-web-developer-portfolio-examples/)

## 🛠 기술 스택

### Frontend

- Next.js (App Router)
- TypeScript
- React
- Tailwind CSS
- next-themes
- Pretendard (`next/font/local`)

### Deployment

- Vercel

## 📁 주요 기능

- 반응형 포트폴리오 웹사이트
- 라이트 / 다크 모드 지원
- 프로젝트 목록 (대표 프로젝트 / Archive) 및 상세 페이지
- 대표 프로젝트 케이스 스터디 (문제 → 원인 → 선택지 → 결정 → 결과)
- SEO Metadata 설정
- 정적 생성(SSG) 기반 프로젝트 상세 페이지
- 데이터 기반 프로젝트 관리 구조

## 📌 프로젝트 구성

```txt
src
├── app
│   ├── page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   ├── icon.tsx
│   ├── fonts
│   │   └── PretendardVariable.woff2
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

- Hero: 자기소개
- 01 About: 일하는 방식
- 02 Now: 현재 운영 중인 서비스 (독서잉)
- 03 Experience: 핵심 경험 + SODA 성능 개선 Case Study
- 04 Projects: 대표 프로젝트
- 05 Skills: 기술 스택
- 06 Contact

### Projects

- 대표 프로젝트: 케이스 스터디 형식
- Archive: 팀 프로젝트, NDA 프로젝트, 2022~2023년 프로젝트
- 프로젝트 상세 페이지

## 🚀 대표 프로젝트

### 독서잉

하루가 책장 한 칸이 되는 달력형 독서 기록 서비스입니다. 기획부터 배포까지 1인 개발했습니다.

- 동시 요청 100개에서도 '읽는 중 최대 10권' 유지 (실제 MySQL 테스트)
- YES24 약관에 맞춰 도서 정보는 DB 대신 메모리 캐시로만 보관
- 기록 317만 행으로 인덱스 4개 안을 측정해 결정
- 테스트 349개, 실제 독서 기록 126권으로 운영 QA

### SODA

웹 에이전시와 고객사 간 협업을 위한 프로젝트 관리 플랫폼입니다.

- 최근 질문 목록 API 416ms → 45ms (본인, PR #347)
- 프로젝트별 질문 목록 API 661ms → 129ms (본인, PR #351)
- 팀 부하 테스트 최대 TPS 2.3 → 약 200 (팀 성과)

### DoDream

개발자가 직접 문제집을 만들고 풀며 공유하는 학습 플랫폼입니다.

- KOSTA 최종 프로젝트 최우수상
- 팀장 + 프론트엔드 총괄 (프론트 커밋 343개 중 194개)
- 문제집 도메인 백엔드와 테스트 64개

## ⚙️ 로컬 실행 방법

```bash
git clone https://github.com/seoyeon-jung/portfolio.git
cd portfolio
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
  isFeatured: true, // true면 대표 프로젝트, 생략하면 Archive
}
```

대표 프로젝트에는 `problemSolving`으로 케이스 스터디를 추가할 수 있습니다.

```ts
problemSolving: [
  {
    title: "문제 해결 제목",
    problem: "문제 (가능하면 수치로)",
    cause: "원인",
    options: ["선택지 A", "선택지 B"],
    decision: "결정과 이유",
    result: "결과 (가능하면 수치로)",
  },
],
```

상세 페이지 URL:

```txt
/projects/new-project
```

## 📬 Contact

- Email: [jungluchia1204@gmail.com](mailto:jungluchia1204@gmail.com)
- GitHub: [@seoyeon-jung](https://github.com/seoyeon-jung)
- Blog: [daydream-sy.tistory.com](https://daydream-sy.tistory.com/)
