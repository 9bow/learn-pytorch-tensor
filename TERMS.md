# 텐서 과정 용어 기준

[terms.kr](https://terms.kr)에서 tensor는 텐서, autograd는 자동 미분, gradient는 그래디언트, stride는 스트라이드로 표기합니다. gradient accumulation은 그래디언트 누적, computational graph는 계산 그래프, jacobian은 야코비안, hessian은 헤시안입니다. 아래는 2026년 12월 31일 [사전 데이터](https://github.com/PyTorchKR/terms-kr/tree/main/data)의 영문 표제어에 없는 용어입니다.

| 영문 | 한국어 | 실습에서의 의미 |
|---|---|---|
| Wheel | 휠 | [파이썬 설치용 배포 파일](https://github.com/pytorch/pytorch/releases/tag/v2.15.0)입니다. 파이썬 버전과 운영체제에 맞는 파일이 필요합니다. |
| ExportedProgram | 내보낸 프로그램 | [torch.export.export](https://docs.pytorch.org/docs/stable/export.html)가 만든 계산 그래프와 입력 제약 등을 담는 객체입니다. |
| Double rounding | 이중 반올림 | [자료형 변환](https://github.com/pytorch/pytorch/releases/tag/v2.16.0) 중 중간 정밀도에서 한 번, 최종 정밀도에서 다시 한 번 반올림하는 현상입니다. |
| Storage offset | 저장소 오프셋 | [텐서의 첫 원소 위치](https://docs.pytorch.org/docs/stable/generated/torch.Tensor.storage_offset.html)를 저장소 시작점부터 원소 단위로 센 값입니다. |
| Type promotion | 타입 승격 | [dtype이 다른 피연산자](https://docs.pytorch.org/docs/2.16/tensor_attributes.html)를 함께 계산할 때 결과 dtype을 정하는 규칙입니다. |
| Sparse tensor | 희소 텐서 | [일부 원소의 값과 위치만 저장](https://docs.pytorch.org/docs/2.16/sparse.html)하는 텐서입니다. |
| Nested tensor | 중첩 텐서 | [길이가 다른 텐서들을 하나로 묶은](https://docs.pytorch.org/docs/2.16/nested.html) 텐서입니다. |
| Meta device | meta 디바이스 | [값 없이 shape와 dtype 같은 정보만](https://docs.pytorch.org/docs/2.16/meta.html) 다루는 추상 디바이스입니다. |
| Version counter | 버전 카운터 | [텐서가 in-place로 수정된 횟수](https://docs.pytorch.org/docs/2.16/notes/autograd.html)를 세어 역전파 전에 잘못된 수정을 찾는 값입니다. |
| Gradient clipping | 그래디언트 클리핑 | [그래디언트의 노름이 한도를 넘지 않도록](https://docs.pytorch.org/docs/2.16/generated/torch.nn.utils.clip_grad_norm_.html) 줄이는 처리입니다. |
| Per-sample gradient | 샘플별 그래디언트 | 배치로 합치지 않고 [샘플마다 따로 구한](https://docs.pytorch.org/docs/2.16/func.api.html) 그래디언트입니다. |
| Graph break | 그래프 중단 | [torch.compile](https://docs.pytorch.org/docs/2.16/generated/torch.compile.html)이 변환할 수 없는 코드에서 그래프를 나누는 일입니다. |
| Guard | 가드 | [컴파일 결과를 다시 써도 되는지](https://docs.pytorch.org/docs/2.16/generated/torch.compile.html) 입력마다 확인하는 조건입니다. |
| Recompile | 재컴파일 | 가드가 맞지 않아 [같은 코드를 다시 컴파일](https://docs.pytorch.org/docs/2.16/generated/torch.compile.html)하는 일입니다. |
