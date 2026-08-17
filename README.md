# 골든래빗 일정 대시보드

2025년 12월 골든래빗 일정 Google Sheets 데이터를 실시간으로 불러와 보여주는 일정 대시보드입니다.

## 기능

- Google Sheets 공개 CSV 실시간 연동 (5분 캐시)
- 월간 캘린더 / 아젠다 / 목록 3가지 뷰
- 부서별 필터, 검색, 정렬
- 오늘·다음 일정 하이라이트
- 일정 상세 패널 (Sheet)
- shadcn/ui preset `beqDYBdY` 디자인 시스템

## 로컬 실행

```bash
cd golden-rabbit-dashboard
npm install
cp .env.example .env.local
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다.

## 환경변수

| 변수 | 설명 |
|------|------|
| `GOOGLE_SHEET_CSV_URL` | Google Sheets CSV export URL |

예시:

```env
GOOGLE_SHEET_CSV_URL=https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/export?format=csv&gid=0
```

Google Sheets는 **「링크가 있는 모든 사용자 → 보기」** 로 공개되어 있어야 합니다.

## Vercel 배포

1. GitHub 저장소에 푸시
2. [Vercel](https://vercel.com)에서 프로젝트 Import
3. Root Directory: `golden-rabbit-dashboard`
4. Environment Variables에 `GOOGLE_SHEET_CSV_URL` 추가
5. Deploy

## 데이터 소스

- [2025년 12월 골든래빗 일정](https://bit.ly/4iYQCcZ)

## 기술 스택

- Next.js 16 (App Router)
- shadcn/ui (preset beqDYBdY)
- Tailwind CSS
- date-fns
