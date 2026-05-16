# PyTorch Tensor 완전 정복

PyTorch 텐서의 개념부터 생성, dtype, device, 인덱싱, 연산, 변환, 브로드캐스팅, Autograd, GPU 활용까지 시각적으로 학습할 수 있는 한국어 튜토리얼 사이트입니다.

## 대상

- PyTorch를 처음 배우는 AI/ML 입문자
- NumPy 배열과 텐서의 차이를 명확히 이해하고 싶은 개발자
- 텐서 shape, broadcasting, autograd, GPU 이동에서 자주 막히는 학습자

## 구성

- 8개 섹션
- 39개 MDX 챕터
- 8개 섹션별 퀴즈
- 인터랙티브 텐서 시각화 컴포넌트 포함
- Astro 6 + Starlight + React 기반
- 수식 렌더링을 위한 KaTeX 설정 포함

## 커리큘럼

1. 텐서의 이해: 텐서 정의, NumPy와 비교, 차원 감각, PyTorch 생태계
2. 텐서 생성: 기본 생성, 초기화 함수, 랜덤 텐서, 특수 텐서, 외부 데이터 변환
3. 텐서 속성과 데이터 타입: shape, size, dtype, device, memory layout
4. 인덱싱과 슬라이싱: 기본 인덱싱, slicing, advanced indexing, gather/scatter
5. 텐서 연산: 산술, 비교, 집계, 선형대수, 연산 패턴
6. 텐서 변환과 조작: reshape, view, squeeze, transpose, concat, stack, split
7. 브로드캐스팅: 규칙, shape 정렬, 실전 패턴, 오류 진단
8. Autograd와 GPU: 자동 미분, gradient 계산, CUDA 기본, 성능 팁

## 로컬 개발

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

## 주요 경로

- 문서 본문: `src/content/docs/`
- 퀴즈 데이터: `public/data/quiz/`
- 텐서 시각화 컴포넌트: `src/components/learning/`
- 스타일: `src/styles/`
- 사이트 설정: `astro.config.mjs`
