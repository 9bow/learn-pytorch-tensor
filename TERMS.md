# 텐서 과정 용어 기준

[terms.kr](https://terms.kr)에서 tensor는 텐서, autograd는 자동 미분, gradient는 그래디언트, stride는 스트라이드로 표기합니다. 아래는 2026년 12월 26일 사전의 영문 표제어에 없는 용어입니다.

| 영문 | 한국어 | 실습에서의 의미 |
|---|---|---|
| Wheel | 휠 | [파이썬 설치용 배포 파일](https://github.com/pytorch/pytorch/releases/tag/v2.15.0)입니다. 파이썬 버전과 운영체제에 맞는 파일이 필요합니다. |
| ExportedProgram | 내보낸 프로그램 | [torch.export.export](https://docs.pytorch.org/docs/stable/export.html)가 만든 계산 그래프와 입력 제약 등을 담는 객체입니다. |
| Double rounding | 이중 반올림 | [자료형 변환](https://github.com/pytorch/pytorch/releases/tag/v2.16.0) 중 중간 정밀도에서 한 번, 최종 정밀도에서 다시 한 번 반올림하는 현상입니다. |
| Storage offset | 저장소 오프셋 | [텐서의 첫 원소 위치](https://docs.pytorch.org/docs/stable/generated/torch.Tensor.storage_offset.html)를 저장소 시작점부터 원소 단위로 센 값입니다. |
