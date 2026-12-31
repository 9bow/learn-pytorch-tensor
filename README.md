# PyTorch Tensor 완전 정복

PyTorch 텐서의 개념부터 생성, dtype, device, 인덱싱, 연산, 변환, 브로드캐스팅, Autograd, GPU 활용까지 시각적으로 학습할 수 있는 한국어 튜토리얼 사이트입니다.

## 대상

- PyTorch를 처음 배우는 AI/ML 입문자
- NumPy 배열과 텐서의 차이를 명확히 이해하고 싶은 개발자
- 텐서 shape, broadcasting, autograd, GPU 이동에서 자주 막히는 학습자

## 구성

- 8개 섹션
- 42개 학습 챕터 + 홈 문서 1개
- 8개 섹션별 퀴즈 JSON 데이터
- 인터랙티브 텐서 시각화 컴포넌트 포함
- Astro 7 + Starlight + React 기반
- 수식 렌더링을 위한 KaTeX 설정 포함

## 커리큘럼

1. 텐서의 이해: 텐서 정의, NumPy와 비교, 차원 감각, PyTorch 생태계
2. 텐서 생성: 기본 생성, 초기화 함수, 랜덤 텐서, 특수 텐서, 외부 데이터 변환
3. 텐서 속성과 데이터 타입: shape, size, dtype과 타입 승격, device, memory layout, 희소·중첩 텐서
4. 인덱싱과 슬라이싱: 기본 인덱싱, slicing, advanced indexing, gather/scatter
5. 텐서 연산: 산술, 비교, 집계, 선형대수, einsum, 연산 패턴
6. 텐서 변환과 조작: reshape, view, squeeze, transpose, concat, stack, split
7. 브로드캐스팅: 규칙, shape 정렬, 실전 패턴, 오류 진단
8. Autograd와 GPU: 자동 미분, gradient 계산, CUDA 기본, 성능 팁, torch.func, compile과 export

실습 환경은 PyTorch 2.16.0을 기준으로 합니다. 용어는 [용어 기준](TERMS.md)을 참고하세요.

## 로컬 개발

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

## 검증

변경 후에는 다음 명령으로 Starlight 콘텐츠, MDX, React 컴포넌트, KaTeX 수식 렌더링, 정적 자산 경로를 확인합니다.

```bash
pnpm build
```

## 콘텐츠 품질 기준

- 텐서 shape, dtype, device 설명은 실행 가능한 PyTorch 예제와 함께 검토합니다.
- broadcasting, view/reshape, autograd처럼 오류가 잦은 주제는 실패 사례와 진단 기준을 함께 둡니다.
- 시각화 컴포넌트는 본문 설명을 보조하는 용도로 유지하고, 텍스트만으로도 핵심 개념이 이해되도록 작성합니다.

## 주요 경로

- 문서 본문: `src/content/docs/`
- 퀴즈 데이터: `public/data/quiz/`
- 텐서 시각화 컴포넌트: `src/components/learning/`
- 스타일: `src/styles/`
- 사이트 설정: `astro.config.mjs`

## 라이선스

이 저장소의 문서와 코드는 [MIT 라이선스](LICENSE)를 따릅니다. 인용하거나 링크한 외부 자료의 권리는 각 저작권자에게 있습니다.
