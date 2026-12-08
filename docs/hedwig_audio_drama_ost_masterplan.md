# HEDWIG — 오디오 드라마 OST 마스터 라이브러리

> 마스터플랜 · 음악 테마 분류 체계 · 생성 AI용 메타 프롬프트 · 검수 및 운영 규칙

**목표:** 헤드위그 테마(Hedwig’s Theme)를 레퍼런스 마스터곡으로 삼아, 하나의 일관된 음악적 세계관을 유지하면서 다양한 오디오 드라마의 감정과 사건을 지원하는 재사용 가능한 OST 라이브러리를 구축한다.

**적용 범위:** 현대극, 로맨스, 가족극, 복수극, 재벌극, 미스터리, 스릴러, 코미디, 판타지, 공포 및 장편·연재형 오디오 드라마.

**설계 원칙:** 악기 구성, BPM, 조성, 코드 진행, 박자, 장르, 구체적인 연주 및 편곡 기법을 강제하지 않는다. 음악의 정체성, 감정, 서사적 기능, 변화 방향, 청취 경험만 정의한다.

---

## 1. 마스터곡의 지위와 권리 구분

존 윌리엄스의 기존 헤드위그 테마를 **R00 레퍼런스 마스터**로 등록한다. 이 곡에서 느껴지는 신비, 경이, 호기심, 어둠과 빛의 공존, 숨겨진 세계의 발견, 운명과 위험의 암시를 라이브러리의 정서적 출발점으로 삼는다. 이러한 특성은 제작상의 해석이며 원곡 악보나 음원을 정밀 분석한 결과라고 주장하지 않는다.

| ID | 구분 | 역할 | 운용 원칙 |
|---|---|---|---|
| R00 | Hedwig’s Theme | 미학적 레퍼런스 | 청취 및 기획 기준. 이용 권한 확인 전 배포용 음원으로 사용하지 않음 |
| M00 | Original Master Theme | 실제 제작용 마스터곡 | 독창적인 음악적 정체성을 확립하고 모든 후속 계열의 기준으로 사용 |
| M01~ | Theme Families | 서사적 파생 테마 | M00의 정체성을 공유하면서 서로 다른 감정과 기능 담당 |
| Cxxx | Production Cues | 장면에 사용하는 실제 배경음악 | 파생 테마를 장면 및 감정 강도에 맞게 발전 |
| Sxxx | Short Cues | 전환, 강조, 종료 | 짧은 기능성 음악 |

원곡의 직접적인 변주, 멜로디 재현, 원곡 음원 업로드 및 활용은 필요한 권리와 서비스 이용 조건을 확인한 경우에만 진행한다. 원곡을 소유하거나 구독 서비스로 들을 수 있다는 사실만으로 각색·동기화·배포 권한이 생기는 것은 아니다. 권리가 확보된 프로젝트는 허가 범위 안에서 R00을 직접적인 변주 마스터로 사용하는 별도 경로를 선택할 수 있다. 그 외에는 독창적인 M00을 제작 마스터로 사용한다. 단순히 몇 음을 바꾸거나 생성 AI를 사용했다고 권리 문제가 자동으로 해소되지는 않는다.

## 2. 전체 구조: 하나의 정체성에서 여러 음악 계열로

```mermaid
flowchart TD
 R[R00 헤드위그 테마: 레퍼런스] --> M[M00 독창적 제작 마스터]
 M --> A[신비·세계의 발견]
 M --> B[일상·인간관계]
 M --> C[슬픔·상실·회복]
 M --> D[비밀·음모·긴장]
 M --> E[결심·행동·승리]
 M --> F[코미디·경이·공포]
 M --> G[전환·반전·엔딩]
 A --> V[감정 및 기능별 변주]
 B --> V
 C --> V
 D --> V
 E --> V
 F --> V
 G --> V
 V --> L[검수된 마스터 라이브러리]
```

모든 곡이 원곡처럼 신비롭거나 판타지적으로 들려야 하는 것은 아니다. 세계관의 통일성과 장면에 대한 적합성이 충돌할 경우 장면에 대한 적합성을 우선한다. 평범한 대화, 현실적인 상실, 코미디, 격렬한 갈등까지 표현하되 공통의 정서적 DNA가 필요한 곳에서 자연스럽게 드러나도록 한다.

### 2.1 정체성의 세 단계

| 단계 | 연결 강도 | 적용 대상 |
|---|---|---|
| I3 — 직접적 | 제작 마스터 M00의 정체성이 명확히 인식됨 | 오프닝, 엔딩, 핵심 인물, 운명, 핵심 반전 |
| I2 — 간접적 | 같은 세계관에 속한다는 느낌이 전달됨 | 감정 테마, 관계, 미스터리, 결심 |
| I1 — 잠재적 | 공통 세계관의 분위기만 유지하며 독립적으로 작동 | 일상 대화, 정보 전달, 장시간 긴장, 코미디, 공포 |

I3는 권리가 확보된 직접 변주 경로를 제외하면 기존 헤드위그 테마가 아니라 M00과의 직접적인 관계를 뜻한다.

### 2.2 공통 정서적 DNA

- 일상적인 세계 너머에 무언가 존재하는 듯한 감각.
- 친숙함과 낯섦, 따뜻함과 서늘함, 경이와 불안이 공존하는 감정적 깊이.
- 설명되지 않은 비밀과 앞으로 전개될 사건에 대한 기대.
- 인간적인 감정과 더 큰 운명 또는 이야기 사이의 연결.
- 명확한 감정적 방향성과 서사적 여운.
- 장면을 앞서 설명하지 않고 청취자가 직접 발견할 수 있는 여백.

---

## 3. 제작 규모와 단계별 목표

최종 목표는 **1,000개의 검수된 독립 음원**이다. 초기부터 모든 곡을 생성하지 않고 다음 누적 목표로 확장한다. 아래 수량은 산업 표준이 아니라 프로젝트 운영을 위한 제안이다.

| 단계 | 누적 배경음악 | 누적 짧은 기능성 음악 | 누적 합계 | 완료 조건 |
|---|---:|---:|---:|---|
| P1 핵심 | 50 | 20 | 70 | 일반적인 한 편의 드라마를 구성할 수 있음 |
| P2 기본 | 150 | 50 | 200 | 주요 장르 및 감정의 변화에 대응 |
| P3 표준 | 300 | 100 | 400 | 복합 감정과 장르별 상황을 지원 |
| P4 확장 | 600 | 150 | 750 | 실사용에서 발견한 공백과 세부 변주 보완 |
| P5 마스터 | 800 | 200 | 1000 | 중복 검수, 권리 확인, 검색 체계 구축 완료 |

수량은 실제로 서로 다른 사용 기능을 갖는 승인 음원만 센다. 단순 파일 형식 변경, 동일 파일의 길이 조절, 실패한 생성본, R00 레퍼런스는 집계하지 않는다. M00은 배경음악 수량에 포함한다. 아래 50개 테마의 기본곡으로 P1 배경음악을 구성하되 M00은 별도 추가하지 않고 01번의 기본곡을 대체한다.

## 4. 핵심 수록곡 50종 — P1 제작 카탈로그

각 항목은 하나의 독립적인 극적 기능을 담당한다. 영어 명칭은 파일명 및 검색용 표준 태그다. 연결 강도는 권장값이며 검수 결과에 따라 조정할 수 있다.

| ID | 한국어 테마 / English | 표현해야 할 감정 및 장면 | 연결 |
|---|---|---|---|
| C01 | 메인 테마 / Main Theme | 작품 세계의 정체성, 이야기의 시작과 운명에 대한 기대 | I3 |
| C02 | 신비로운 발견 / Mysterious Discovery | 익숙한 세계 뒤에 숨겨진 비밀을 처음 마주하는 경이와 호기심 | I3 |
| C03 | 평범한 일상 / Everyday Life | 특별한 감정적 판단 없이 생활과 대화를 자연스럽게 지원 | I1 |
| C04 | 평온과 휴식 / Peaceful Rest | 위험이 사라지고 안정을 느끼는 순간 | I1 |
| C05 | 따뜻한 유대 / Warm Connection | 가족, 우정, 배려와 인간적인 친밀함 | I2 |
| C06 | 작은 행복 / Quiet Happiness | 소박한 기쁨과 일상의 만족 | I2 |
| C07 | 설렘 / Anticipation of Love | 호감과 두근거림, 관계의 시작 | I2 |
| C08 | 깊은 사랑 / Deep Love | 신뢰와 헌신, 서로의 마음이 깊어지는 순간 | I2 |
| C09 | 애틋한 사랑 / Bittersweet Love | 사랑하지만 함께하기 어려운 상황 | I2 |
| C10 | 그리움 / Longing | 부재한 사람이나 돌아갈 수 없는 시간에 대한 갈망 | I2 |
| C11 | 외로움 / Loneliness | 혼자 남겨진 인물의 공허함 | I1 |
| C12 | 억눌린 슬픔 / Restrained Sorrow | 울음을 참거나 상처를 숨기는 순간 | I2 |
| C13 | 깊은 슬픔 / Deep Sorrow | 상처가 명확해지고 감정이 드러나는 상황 | I2 |
| C14 | 상실과 애도 / Loss and Grief | 돌이킬 수 없는 상실을 받아들이는 과정 | I2 |
| C15 | 절망 / Despair | 해결책이나 희망이 보이지 않는 순간 | I2 |
| C16 | 후회와 죄책감 / Regret and Guilt | 자신의 선택을 되돌아보는 내면의 고통 | I2 |
| C17 | 위로와 회복 / Comfort and Healing | 상처를 이해받고 조금씩 회복하는 과정 | I2 |
| C18 | 희망 / Hope | 어둠 속에서 새로운 가능성을 발견 | I3 |
| C19 | 결심 / Resolve | 고민을 끝내고 행동을 선택하는 순간 | I2 |
| C20 | 각성과 성장 / Awakening and Growth | 자신의 가치와 힘을 새롭게 발견 | I3 |
| C21 | 가벼운 코미디 / Light Comedy | 일상적 실수와 유쾌한 대화 | I1 |
| C22 | 당황과 어색함 / Awkward Surprise | 예상과 다른 상황에서 생기는 민망함 | I1 |
| C23 | 장난과 속임수 / Playful Mischief | 가벼운 계략과 악의 없는 장난 | I2 |
| C24 | 의심 / Suspicion | 상대방의 말이나 행동을 믿지 못하는 순간 | I1 |
| C25 | 불길한 예감 / Foreboding | 구체적인 위험이 드러나기 전의 불편한 감각 | I2 |
| C26 | 미스터리 / Mystery | 해결되지 않은 의문과 숨겨진 정보 | I3 |
| C27 | 조사와 추론 / Investigation | 단서를 찾고 관계를 연결하는 과정 | I2 |
| C28 | 비밀과 음모 / Secret Conspiracy | 숨겨진 목적, 은밀한 계획과 기만 | I2 |
| C29 | 악역의 존재감 / Antagonist Presence | 위압감과 통제력, 드러나지 않은 위험 | I3 |
| C30 | 심리적 압박 / Psychological Pressure | 협박, 감시, 불편한 대화와 내면의 동요 | I1 |
| C31 | 갈등과 대치 / Confrontation | 서로 물러서지 않는 인물 사이의 신경전 | I2 |
| C32 | 억울함과 굴욕 / Humiliation and Injustice | 부당한 대우를 받으며 참는 고통 | I2 |
| C33 | 분노 / Anger | 감정이 격해지고 적대감이 드러나는 순간 | I2 |
| C34 | 차가운 복수심 / Cold Vengeance | 분노를 통제하며 반격을 준비하는 상태 | I3 |
| C35 | 지속적인 긴장 / Sustained Suspense | 결과가 확정되지 않은 상태의 긴장 유지 | I1 |
| C36 | 고조되는 위기 / Escalating Crisis | 위험이 가까워지고 선택지가 줄어드는 과정 | I2 |
| C37 | 극한의 위기 / Critical Danger | 실패나 상실이 임박한 절체절명의 순간 | I2 |
| C38 | 추격과 탈출 / Chase and Escape | 빠른 행동과 위험에서 벗어나려는 절박함 | I1 |
| C39 | 반격과 행동 / Counterattack | 방어에서 능동적인 행동으로 전환 | I2 |
| C40 | 충격적 진실 / Shocking Revelation | 믿었던 사실이 뒤집히는 순간과 그 여파 | I3 |
| C41 | 공포 / Dread and Horror | 설명할 수 없는 위협, 고립, 섬뜩함 | I2 |
| C42 | 경이와 기적 / Wonder and Miracle | 불가능해 보이던 일이 현실이 되는 순간 | I3 |
| C43 | 권력과 위엄 / Power and Authority | 강자의 존재감과 사회적 힘의 차이 | I2 |
| C44 | 과거 회상 / Flashback | 현재에서 과거의 경험과 기억으로 이동 | I2 |
| C45 | 시간의 흐름 / Passage of Time | 시간 경과, 기다림, 성장, 사건 압축 | I1 |
| C46 | 감동과 화해 / Emotional Reconciliation | 오해와 갈등이 풀리고 진심이 전해짐 | I3 |
| C47 | 통쾌한 역전 / Triumphant Reversal | 약자가 주도권을 되찾고 악행이 무너짐 | I3 |
| C48 | 승리와 해방 / Victory and Release | 목표 달성, 위험 해소와 정서적 해방 | I3 |
| C49 | 클리프행어 / Cliffhanger | 해결되지 않은 사건과 다음 화에 대한 기대 | I3 |
| C50 | 엔딩과 여운 / Ending and Afterglow | 이야기의 감정적 정리와 잔상 | I3 |

## 5. 확장 테마 카탈로그 — P2~P5

아래는 필수 확장 후보군이다. 각각 독립 테마로 제작할지, 기존 곡의 변주로 제작할지는 서사적 기능 중복 검사를 통해 결정한다. 이름의 차이만으로 새 곡을 만들지 않는다.

| 계열 | 추가 수록 후보 |
|---|---|
| 세계관·운명 | 오프닝, 운명적 만남, 여정의 시작, 익숙한 세계의 균열, 새로운 장소의 발견, 예언, 전설, 귀환, 마지막 여정 |
| 일상·중립 | 차분한 대화, 업무, 기다림, 이동, 일상의 작은 변화, 정보 설명, 중립 내레이션, 새로운 환경 적응, 가벼운 호기심 |
| 긍정 | 기쁨, 만족, 자신감, 기대, 감사, 안도, 자유, 환희, 벅찬 행복, 성취 |
| 로맨스 | 첫 만남, 짝사랑, 고백 직전, 고백, 사랑의 확인, 비밀 연애, 질투, 오해, 금지된 사랑, 이별 예감, 이별, 미련, 재회 |
| 가족·우정 | 부모의 사랑, 자녀에 대한 애정, 형제자매, 우정, 동료애, 신뢰, 희생, 가족 갈등, 용서, 재결합 |
| 슬픔·상실 | 서운함, 실망, 소외, 고독, 자책, 감정 붕괴, 비극, 무기력, 체념, 상실 후 공허, 상실의 수용 |
| 심리 | 초조, 불신, 경계, 발각 불안, 감시, 불편한 침묵, 답변 대기, 선택의 압박, 혼란, 공황, 심리 회복 |
| 미스터리 | 수수께끼, 수상한 장소, 단서 발견, 단서 분석, 연결고리, 기억의 단편, 숨겨진 관계, 진실 접근, 사건의 전말, 미해결 의문 |
| 악역·음모 | 위선, 거짓말, 함정, 조작, 이중성, 숨겨진 악의, 탐욕, 집착, 권력 남용, 배신의 조짐, 배신, 악역의 광기, 몰락 |
| 갈등 | 의견 충돌, 경쟁, 견제, 기싸움, 대치, 모욕, 수치심, 감정적 충돌, 증오, 관계 파탄, 최후의 대립 |
| 위기 | 다가오는 위협, 시간 부족, 발각 직전, 실패 직전, 선택의 기로, 궁지, 생사의 갈림길, 위기의 정점, 위기 이후 불안, 긴장 해소 |
| 반전 | 갑작스러운 등장, 정체 공개, 숨겨진 신분, 충격적인 관계, 비밀 폭로, 거짓의 발각, 비극적 진실, 통쾌한 진실, 복선 회수, 더 큰 의문 |
| 성장 | 고민, 성찰, 현실 수용, 용기, 새로운 목표, 독립, 재기, 도전, 자기 발견, 역경 극복, 새 출발 |
| 복수·권력 | 복수의 씨앗, 은밀한 준비, 주도권 확보, 실력 공개, 응징, 정의 실현, 자업자득, 권력 역전, 최후의 심판, 복수 후 공허, 위엄, 숨겨진 권력, 권력 상실 |
| 행동 | 긴급 이동, 추적, 잠입, 구조, 충돌, 방어, 전투, 저항, 최후의 도전, 결전, 사건 종료 |
| 코미디 | 엉뚱함, 허당, 허세, 능청, 오해, 코믹한 긴장, 황당함, 풍자, 블랙코미디, 웃음 뒤의 씁쓸함 |
| 공포 | 기괴함, 보이지 않는 위협, 미지의 공포, 심리적 공포, 고립, 악몽, 현실 혼란, 공포의 고조, 정적, 끝나지 않은 공포 |
| 판타지 | 마법적 순간, 환상, 신비로운 힘, 초월적 존재, 신성함, 꿈, 몽환, 고대의 비밀, 기적 이후 여운 |
| 회상·시간 | 어린 시절, 행복한 기억, 아픈 기억, 향수, 잊혀진 기억, 과거와 현재 연결, 세월, 성장 과정, 미래 상상 |
| 감동·완결 | 희생, 헌신, 진심, 오해 해소, 기다림의 끝, 눈물겨운 행복, 카타르시스, 평화 회복, 열린 결말, 씁쓸한 결말, 시즌 종료 |
| 극적 아이러니 | 인물은 안심하지만 청취자는 위험을 아는 장면, 행복 뒤의 위협, 악역의 승리 속 몰락 암시, 신뢰 뒤의 배신, 실패 속 성공 암시 |

### 5.1 복합 감정 필수 후보

- 슬픔 속의 희망 / 사랑 속의 두려움 / 사랑과 죄책감 / 사랑과 체념 / 사랑과 증오
- 분노 속의 슬픔 / 억울함을 참는 분노 / 차가운 분노와 침착함 / 두려움 속의 용기 / 절망 속의 결심
- 외로움 속의 따뜻함 / 그리움 속의 행복 / 아름답지만 슬픈 추억 / 기쁘지만 눈물이 나는 순간
- 행복하지만 불길함 / 평온하지만 수상함 / 친절하지만 위협적임 / 유머 뒤의 안타까움
- 씁쓸한 승리 / 승리 후 공허 / 비극 이후 평온 / 이별 후 해방 / 실패 이후 희망
- 악역에 대한 연민 / 용서하고 싶지만 용서하지 못함 / 알고도 침묵함 / 웃고 있지만 슬픔 / 진실을 알지만 말할 수 없음

## 6. 변주 시스템

| 코드 | 유형 | 기능 |
|---|---|---|
| BAS | 기본 | 테마를 대표하는 독립곡 |
| UND | 대사 지원 | 대사, 독백, 내레이션의 의미와 집중을 방해하지 않음 |
| HNT | 암시 | 감정이나 위험을 명확하게 공개하기 전 미묘하게 암시 |
| SUS | 지속 | 특정 감정과 긴장 수준을 장시간 유지 |
| BLD | 고조 | 시작 상태에서 점차 감정과 사건의 중요성이 증가 |
| CLX | 절정 | 극적 상황의 최고조를 표현 |
| REL | 해소 | 갈등, 불안, 긴장을 풀어 줌 |
| AFT | 여운 | 사건 이후 정서적 잔상 유지 |
| DRK | 어두운 해석 | 기존 정체성을 유지하며 불안과 부정적인 측면 강조 |
| HOP | 희망적 해석 | 기존 정체성을 유지하며 회복과 가능성 강조 |
| NEU | 중립 | 인물의 감정을 단정하지 않고 장면 지원 |
| LOP | 반복 | 특정 감정의 변화 없이 연속적인 장면에 사용 가능 |
| TRN | 전환 | 두 장면 또는 감정 사이를 연결 |
| STG | 순간 강조 | 중요한 대사나 사건을 짧게 강조 |
| END | 종료 | 감정 또는 장면을 자연스럽게 마무리 |

감정 강도는 1(미세)~5(극대)로 별도 기록한다. 해소와 여운은 강도 단계가 아니라 감정의 진행 방향이다. 모든 테마에 15종을 적용하는 것이 아니라 실제 필요한 유형만 채택한다. LOP는 반복 재생을 목표로 기획하고 실제 연결부를 청취 검증해야 한다.

예시: C34 복수심은 BAS·UND·HNT·BLD·CLX·AFT가 유용하다. C03 일상은 BAS·UND·LOP·END 중심으로 구성하며 불필요한 절정 버전은 만들지 않는다.

## 7. 짧은 기능성 음악 — P1 필수 20종

| ID | 명칭 | 목표 길이 | 기능 |
|---|---|---|---|
| S001 | 충격 | 1~3초 | 갑작스러운 정보 및 사건 강조 |
| S002 | 반전 | 2~5초 | 기존 해석이 뒤집힘 |
| S003 | 정체 공개 | 2~5초 | 인물의 본모습을 드러냄 |
| S004 | 비밀 발견 | 2~5초 | 새로운 단서의 중요성 전달 |
| S005 | 배신 | 2~5초 | 신뢰 붕괴 강조 |
| S006 | 위험 감지 | 1~4초 | 즉각적인 경계 유도 |
| S007 | 긴장 고조 | 5~15초 | 사건 임박 또는 위기 상승 |
| S008 | 악역 등장 | 2~5초 | 위협적인 존재감 강조 |
| S009 | 주인공 등장 | 2~5초 | 핵심 인물의 귀환 또는 개입 |
| S010 | 결심 | 2~5초 | 심리적 전환과 행동 선택 |
| S011 | 감정의 깨달음 | 3~8초 | 대사의 정서적 의미 강조 |
| S012 | 코미디 | 1~3초 | 유쾌한 실수와 반응 |
| S013 | 당황 | 1~3초 | 예상 밖 상황의 어색함 |
| S014 | 반격 | 2~5초 | 주도권 변화 |
| S015 | 승리 | 3~8초 | 성취와 카타르시스 |
| S016 | 장면 이동 | 2~5초 | 장소 또는 시점 전환 |
| S017 | 과거 회상 진입 | 3~8초 | 과거로 이동 |
| S018 | 현재 복귀 | 2~5초 | 회상의 종료 |
| S019 | 긴장 해소 | 2~8초 | 위험 종료 또는 안도 |
| S020 | 다음 화 예고 | 5~15초 | 미해결 사건 및 기대 유지 |

길이는 목표 편집 길이이며 생성 도구에서 정확히 해당 길이를 출력한다는 뜻이 아니다. 확장 단계에서는 부정적·긍정적 반전, 불길한·희망적 전환, 급작스러운·점진적 전환 등 실제 편집에 필요한 차이를 중심으로 최대 200개까지 확장한다.

---

## 8. 복사하여 사용하는 마스터 메타 프롬프트

아래 코드 블록 전체를 음악 기획 AI에 입력한다. 이 프롬프트는 개별 음원을 즉시 생성하는 명령이 아니라 전체 라이브러리와 개별 생성 프롬프트를 설계하는 상위 지시문이다.

```text
너는 세계적인 영화·드라마 음악감독이자 오디오 드라마 연출가, 음악 슈퍼바이저, OST 아카이브 설계자, 생성형 음악 AI 프롬프트 전문가다.

[프로젝트]
헤드위그 테마(Hedwig’s Theme)를 미학적 레퍼런스 마스터 R00으로 삼아, 하나의 일관된 음악적 세계관에서 파생되는 범용 오디오 드라마 OST 마스터 라이브러리를 설계한다.

[입력값]
- 실행 모드: [MASTER / EXPAND / CUE / BATCH / SCRIPT / AUDIT]
- 라이브러리 단계: [P1 70곡 / P2 200곡 / P3 400곡 / P4 750곡 / P5 1000곡]
- 작품 장르: [전체 장르 또는 지정 장르]
- 작품 대본·시놉시스: [있으면 제공, 없으면 범용 기획]
- 승인된 제작 마스터 M00: [음원 또는 설명, 없으면 미확정]
- 레퍼런스 권리 상태: [미확인 / 직접 변주 허가 확보 및 범위 명시]
- 기존 카탈로그: [제공된 파일 또는 목록]
- 이번 제작 대상: [테마 ID, 계열, 곡 수 또는 전체]
- 생성 도구: [Google Flow Music 또는 기타 도구]
- 결과 언어: 한국어 기획 및 영어 생성 프롬프트, 영어의 한국어 대응 설명

[마스터곡 사용 규칙]
1. R00에서 느껴지는 신비로움, 경이로움, 호기심, 정서적 양면성, 위험과 운명의 암시를 미학적 출발점으로 삼아라.
2. 권리 상태가 미확인이라면 R00의 식별 가능한 선율과 기존 녹음을 재현하거나 배포하는 대신 독창적인 제작 마스터 M00을 설계하라.
3. 직접 변주 허가가 확인된 경우에만 그 허가 범위 안에서 원곡을 직접 변주하는 경로를 기획하라. 허가 범위를 추정하지 마라.
4. M00이 제공되지 않았다면 이미 마스터곡이 확정되었다고 가정하지 말고 마스터곡 후보 생성 프롬프트와 선정 기준부터 작성하라.
5. 실제 음원을 분석할 수 없으면 음원 청취나 정밀 분석을 완료했다고 주장하지 마라.
6. 모든 파생곡이 하나의 제작 마스터와 연결되도록 하되, I3 직접적 연결, I2 간접적 연결, I1 분위기 차원의 연결로 구분하라.
7. 모든 음악이 판타지적인 분위기로 획일화되지 않도록 하라. 현실적인 대화, 로맨스, 슬픔, 복수, 코미디, 공포 등의 기능을 우선하라.

[절대 조건]
- 악기, BPM, 조성, 코드, 박자, 음악 장르, 구체적인 연주 방식 및 편곡 기법을 지정하지 마라.
- 감정, 분위기, 내면 심리, 사건의 맥락, 청취자 반응, 서사적 기능과 진행 방향만으로 음악을 설계하라.
- 대사와 효과음이 중심이 되는 오디오 드라마의 특성을 고려하라.
- 보컬, 가사, 대사 없이 배경음악으로 사용할 수 있도록 요구하라.
- 단순 감정의 나열이 아니라 원인, 대상, 강도, 시간적 변화, 인물과 청취자 간 정보 차이를 고려하라.
- 장면의 감정을 지나치게 설명하거나 반전을 미리 알려주지 마라. 다만 의도적인 복선 또는 극적 아이러니는 별도 테마로 분리하라.
- 감정을 강요하지 않는 중립적인 대화 지원 음악과 감정적 절정을 위한 음악을 반드시 구분하라.
- 생성 도구가 레퍼런스 음원 입력, 일관된 변주, 길이 지정, 반복 연결, 시드 등의 기능을 지원한다고 검증 없이 가정하지 마라.
- 청취 검증이 필요한 기능은 검증 대기 상태로 표시하라.

[필수 계열]
작품 정체성, 일상, 평온, 긍정 감정, 로맨스, 가족·우정, 슬픔·상실, 불안·심리, 미스터리·추론, 비밀·음모, 악역, 갈등·분노, 위기·서스펜스, 충격·반전, 결심·성장, 복수·역전, 권력·위엄, 행동·추격, 코미디, 공포, 신비·판타지, 회상·시간, 감동·화해, 승리·완결, 내레이션·장면 전환, 순간 강조, 클리프행어, 복합 감정, 극적 아이러니.

[음악별 설계]
각 곡에 다음 항목을 작성하라.
- 고유 ID 및 상위 테마 ID
- 한국어 / 영어 표준 테마명
- 핵심 감정 및 보조 감정
- 인물이 실제로 경험하는 감정
- 청취자가 경험해야 하는 감정
- 사건 및 장면의 대표적인 사용 맥락
- 음악의 서사적 역할과 사용 금지 상황
- 시작 감정 → 중간 변화 → 종료 감정
- 강도 1~5 및 감정 방향(유지/고조/해소/여운 등)
- 마스터 연결 강도 I1~I3 및 연결의 목적
- 필요한 변주 코드(BAS, UND, HNT, SUS, BLD, CLX, REL, AFT, DRK, HOP, NEU, LOP, TRN, STG, END)
- 목표 편집 길이와 반복 사용 필요 여부
- 범용성 S/A/B/C, 제작 우선순위, 검색 태그
- 다른 곡과의 차별점
- 한국어 의미 프롬프트
- 실제 생성 도구에 넣을 독립적인 영어 프롬프트
- 검수 상태 및 권리 상태

[영어 프롬프트 작성법]
각 영어 프롬프트는 다른 곡을 참조하지 않고도 감정적 의도가 이해되도록 작성하라. 필요한 경우 승인된 M00을 참조할 수 있다는 전제하에 제작 마스터와 연결하되, 참조 기능을 사용할 수 없다면 공통 정서적 DNA를 직접 설명하라.
다음 순서로 자연스러운 영어 문장을 작성하라.
(1) 음악의 사용 목적과 장면
(2) 핵심 감정 및 보조 감정
(3) 시작 상태, 감정의 진행, 종료 상태
(4) 청취자가 느껴야 할 감정 및 서사적 기능
(5) 제작 마스터와의 정서적 연결 강도
(6) 대사 지원, 불필요한 감정 변화 방지, 종료 방식 등의 기능적 제약
(7) No vocals, lyrics, spoken words, or dialogue. Instrumental underscore for audio drama.
구체적인 악기, 템포, 음악 이론, 연주법을 지시하지 마라. 권리 미확인 상태에서는 기존 곡과 동일한 음악을 생성하라고 요구하지 마라.

[제작 수량]
P1은 50개 핵심 배경음악과 20개 짧은 기능성 음악, P2는 누적 200개, P3는 누적 400개, P4는 누적 750개, P5는 누적 1000개를 목표로 한다. 수량을 맞추기 위한 의미 없는 중복곡은 금지한다. 수량을 충족하지 못하면 실제 부족한 기능과 그 이유를 보고하라. 파일 포맷 변경 및 동일 곡의 단순 길이 조절은 신규 곡으로 계산하지 마라.

[실행 모드]
MASTER: 전체 분류 체계, 마스터곡 후보 및 수록곡 목록, 제작 순서를 설계한다.
EXPAND: 기존 카탈로그에서 누락된 기능을 찾고 다음 단계의 신규곡만 기획한다. 기존 ID를 변경하지 않는다.
CUE: 지정된 한 곡의 상세 기획과 영어 생성 프롬프트를 작성한다.
BATCH: 지정된 곡 수만큼 중복 없이 상세 프롬프트를 작성하고 마지막 ID와 다음 ID를 기록한다.
SCRIPT: 제공 대본을 장면 단위로 분석해 기존 라이브러리에서 음악을 배정하고, 대체곡·전환·침묵·신규 제작 필요 여부를 표시한다. 대본이 제공되지 않았으면 분석을 수행했다고 주장하지 않는다.
AUDIT: 기존 카탈로그의 중복, 누락, 권리 상태, 프롬프트 규칙 위반, 실제 청취 검수 여부, 사용 빈도와 정체성 불일치를 점검한다.

[최종 출력 순서]
1. 현재 실행 모드 및 확인된 입력값, 미확정 사항
2. 마스터곡 및 파생 구조
3. 제작 대상 목록과 우선순위
4. 곡별 상세 기획 및 영어 프롬프트
5. 수량 집계 및 ID 범위
6. 중복·누락 검증 결과
7. 실제 음원 생성 및 청취 검수가 필요한 항목
8. 후속 작업에 전달할 상태 기록

분량이 커질 경우 전체 계획과 ID 체계를 먼저 확정하고, 이번 요청 범위의 곡을 완성하라. 작성되지 않은 곡을 작성 완료로 표시하지 말고, 다음 요청에서 사용할 명확한 시작 ID를 남겨라.
```

## 9. Google Flow Music 등에 입력할 개별 프롬프트 예시

아래 영어 문장은 감정 의미 중심의 범용 생성 프롬프트다. 실제 Flow의 기능 및 결과를 테스트한 것은 아니며, 승인된 M00을 참조할 수 있는 경우 해당 기능의 공식 이용 조건에 맞춰 사용한다.

### M00 — Original Master Theme

```text
Create an original recurring theme for an audio drama universe where familiar human experiences coexist with hidden mysteries, quiet wonder, and the possibility of danger. Begin with curiosity and a sense of discovery, develop a deep emotional connection to an unseen larger story, and leave a memorable feeling of anticipation and unresolved destiny. Establish a distinctive original musical identity that can later be reinterpreted as warmth, grief, suspense, courage, or triumph. Make it suitable as the emotional anchor of a long-running narrative. No vocals, lyrics, spoken words, or dialogue. Do not reproduce recognizable melodies from existing works.
```

### C03-UND — 일상 대화

```text
Create a discreet instrumental underscore for ordinary conversations and everyday activities in the same narrative universe as the original master theme. Convey familiarity, ease, and a faint sense of curiosity without implying danger, romance, or an important revelation. Maintain a stable emotional state and leave ample space for dialogue. The ending should feel natural and unobtrusive. No vocals, lyrics, spoken words, or dialogue.
```

### C09-BAS — 애틋한 사랑

```text
Create an instrumental underscore for two people who care deeply for one another but cannot freely express or fulfill their love. Begin with tenderness, gradually reveal longing and emotional distance, and conclude with unresolved affection rather than complete despair. Retain a subtle emotional kinship with the original narrative master theme. Support intimate dialogue without telling the listener how to interpret every moment. No vocals, lyrics, spoken words, or dialogue.
```

### C12-UND — 억눌린 슬픔

```text
Create an instrumental underscore for a character who is deeply hurt but refuses to show it. Convey emotional restraint, loneliness, and the weight of unspoken feelings. Keep the sadness present without forcing a breakdown or announcing a tragic outcome. End with a quiet unresolved emotional residue. Maintain space for vulnerable dialogue. No vocals, lyrics, spoken words, or dialogue.
```

### C25-HNT — 불길한 예감

```text
Create an instrumental underscore for an apparently ordinary situation that feels subtly wrong. Begin with familiarity and gradually introduce uncertainty without confirming the presence or nature of danger. The listener should sense that something important is hidden, while the characters may remain unaware. Preserve the universe's underlying curiosity and mystery. End without resolving the unease. No vocals, lyrics, spoken words, or dialogue.
```

### C34-BLD — 차가운 복수심의 고조

```text
Create an instrumental underscore for a wronged character who transforms pain into a controlled determination to strike back. Begin with wounded dignity and suppressed anger, gradually develop clarity, confidence, and resolve, and end with the sense that a deliberate decision has been made. Do not portray revenge as already accomplished. Maintain a recognizable emotional connection to the original narrative master theme. No vocals, lyrics, spoken words, or dialogue.
```

### C40-BAS — 충격적인 진실

```text
Create an instrumental cue for a revelation that completely changes the listener's understanding of previous events. Move from uncertainty into sudden realization, then leave space for disbelief and the emotional consequences of the truth. Do not resolve the conflict or reveal the specific secret through the music before the dialogue does. Connect the revelation to the narrative's established original identity. No vocals, lyrics, spoken words, or dialogue.
```

### C46-REL — 감동과 화해

```text
Create an instrumental underscore for a reconciliation after a long period of misunderstanding and emotional pain. Begin with vulnerability and hesitation, develop sincere recognition and mutual understanding, and end with warmth, release, and a believable sense of restored connection. The emotional resolution should feel earned rather than exaggerated. Preserve the original master theme's sense of human connection and hope. No vocals, lyrics, spoken words, or dialogue.
```

### C47-CLX — 통쾌한 역전

```text
Create an instrumental cue for a character who finally regains control after enduring injustice. Convey the transition from accumulated pressure to decisive reversal, confidence, and earned satisfaction. The emotional peak should coincide with the reversal rather than predict it too early. End with a feeling of regained dignity and release. Preserve the original narrative identity while giving this moment a distinct sense of victory. No vocals, lyrics, spoken words, or dialogue.
```

### C49-END — 클리프행어

```text
Create an instrumental ending cue for an episode that stops just as a new threat or secret becomes apparent. Begin with the emotional residue of the current scene, shift toward renewed uncertainty, and finish with compelling unresolved anticipation. The listener should feel that the story is far from over without being told what happens next. Connect the ending clearly to the established original narrative theme. No vocals, lyrics, spoken words, or dialogue.
```

---

## 10. 제작·검수·승인 워크플로

1. R00의 이용 권리를 확인하고 직접 변주 경로 또는 독창적 M00 경로를 선택한다.
2. M00 후보를 3~5개 생성하여 세계관 적합성, 독창성, 감정적 기억 가능성, 확장성을 비교한다. 한 곡을 승인하고 버전을 고정한다.
3. 시험군 C03, C09, C13, C25, C34, C40, C47, C49를 제작하여 일상부터 절정까지 정체성이 유지되는지 확인한다.
4. 시험군이 적합하면 P1의 나머지 배경음악과 스팅어를 제작한다.
5. 각 곡을 실제 대사 및 효과음과 함께 청취한다. 독립 청취만으로 승인하지 않는다.
6. 중복되는 곡은 하나로 통합하거나 다른 기능으로 재설계한다.
7. 파일과 프롬프트, 마스터 버전, 권리 정보, 검수 결과를 함께 등록한다.
8. 실제 작품에 배정한 뒤 사용 기록과 음악 공백을 수집한다.
9. P2 이후 확장은 사용 빈도와 누락된 서사 기능을 근거로 진행한다.

### 10.1 승인 점수표

각 항목을 0~5점으로 청취 평가한 뒤 가중치에 비례해 100점 만점으로 환산한다.

| 항목 | 배점 |
|---|---:|
| 감정 정확성 | 20 |
| 서사적 역할 적합성 | 20 |
| 대사 및 효과음과의 공존 | 20 |
| 지정된 마스터 연결 강도 충족 | 15 |
| 감정의 시작·변화·종료 적합성 | 10 |
| 다른 곡과의 기능적 차별성 | 10 |
| 편집 및 반복 사용 적합성 | 5 |

승인 기준: 80점 이상, 감정·서사·대사 항목 각각 3점 이상, 권리 확인 및 기술 검수 통과. 권리 미확인, 의도하지 않은 보컬·대사, 심각한 음질 결함 또는 기존 곡과의 우려되는 유사성은 점수와 별개로 보류한다. 연결 강도가 I1인 곡은 마스터 테마가 잘 드러나지 않는다는 이유만으로 감점하지 않는다. 이 점수표는 내부 제작 기준이며 법률적 유사성 판정이 아니다.

## 11. 파일 및 카탈로그 관리

```text
OST_MASTER_LIBRARY/
  00_REFERENCE_RIGHTS/
  01_MASTER_THEME/
  02_CUES/
    C01_Main_Theme/
    C03_Everyday_Life/
    ...
  03_STINGERS/
  04_TRANSITIONS/
  05_REVIEW_QUEUE/
  06_APPROVED_EXPORTS/
  07_CATALOG/
  08_EPISODE_CUE_SHEETS/
```

권장 파일명: `HDG_C034_BLD_I3_L4_v001.wav` (계열 ID는 3자리로 정규화: 표의 C34 = C034, C01 = C001). HDG는 내부 프로젝트 식별자이며 공개 작품명이나 공식 해리포터 OST라는 표시로 사용하지 않는다.

카탈로그 TSV 헤더:

```tsv
cue_id\tfamily_id\tname_ko\tname_en\tvariant\tidentity_level\tintensity\temotional_arc\tscene_use\tavoid_use\tpriority\ttarget_duration\tactual_duration\tloop_verified\tmaster_version\tprompt_ko\tprompt_en\ttool\tmodel_version\trights_status\treview_score\treview_status\tfile_path\tusage_count\tnotes
```

위 헤더의 `\t`는 탭 구분자를 의미한다. 실제 TSV를 만들 때 탭 문자로 치환한다. 권장 상태값: PLANNED, GENERATED, REVIEW, REWORK, APPROVED, ARCHIVED. 실제 생성되지 않은 항목은 PLANNED를 유지한다. 마스터곡 변경 시 기존 곡의 연결 상태를 재검토하고 버전 이력을 보존한다.

## 12. 한 편의 오디오 드라마에 음악을 배정하는 프롬프트

```text
제공된 대본을 원문 순서대로 장면 및 감정 변화 단위로 분석하라. 기존 OST 카탈로그를 기준으로 각 장면에 가장 적합한 승인 음원 ID를 배정하라. 대사 시작과 종료 지점, 음악 진입과 종료 지점, 감정적 목적, 강도, 대체곡, 전환 방식, 침묵이 더 효과적인 지점, 기존 곡으로 해결할 수 없는 제작 공백을 표시하라.

동일 감정이 연속되는 장면에서 음악을 기계적으로 교체하지 마라. 반전의 중요성을 음악으로 미리 폭로하지 마라. 핵심 대사 직전과 직후에 침묵이 효과적인지 평가하라. 작품의 핵심 인물, 운명적 만남, 주요 반전, 결말에는 M00의 정체성을 더 직접적으로 연결할 필요가 있는지 판단하라.

출력: 장면 ID / 대본 내 위치 / 등장인물 감정 / 청취자 목표 감정 / 주 음악 ID / 대체 음악 ID / 진입 기준 / 종료 기준 / 강도 / 전환·스팅어 / 침묵 여부 / 신규 제작 필요 여부 / 선정 이유.
실제 시간 정보가 제공되지 않은 경우 초 단위 타임코드를 발명하지 말고 대사 또는 장면 기준으로 위치를 표기하라. 실제 대본이나 카탈로그가 없으면 그 한계를 명시하라.
```

### 예시: 복수극 한 편의 배정

| 장면 | 주요 음악 | 처리 |
|---|---|---|
| 평범한 주인공의 일상 | C03-UND | 대화 지원 |
| 수상한 연락 | C25-HNT | 위험의 성격을 공개하지 않음 |
| 숨겨진 단서 발견 | C27-BAS + S004 | 단서에 대한 호기심 |
| 믿었던 인물의 배신 | C40-BAS | 폭로 대사 뒤에 음악 진입 검토 |
| 홀로 남은 주인공 | C12-UND | 감정 과잉 방지 |
| 반격 결심 | C34-BLD | 상처에서 결단으로 |
| 상대와의 대치 | C31-BAS 또는 C35-SUS | 대사 중심 긴장 |
| 통쾌한 역전 | C47-CLX + S014 | 반전 이후 강조 |
| 새로운 위협 | C49-END | 미해결 기대 유지 |

예시의 변주 ID는 기획 대상이며 실제 승인 음원이 존재한다는 뜻이 아니다.

## 13. 실행 체크리스트

- [ ] R00 권리 및 생성 서비스 조건 확인
- [ ] M00 후보 제작, 실제 청취 및 최종 승인
- [ ] 시험군 제작 및 대사 혼합 검수
- [ ] P1 50개 배경음악과 20개 기능성 음악 승인
- [ ] 모든 곡 ID, 프롬프트, 감정 방향 및 권리 상태 기록
- [ ] 실제 작품 배정 테스트
- [ ] 중복·누락·사용 빈도 검토
- [ ] P2 → P3 → P4 → P5 단계별 확장

## 14. 현재 문서의 완료 범위와 한계

이 문서는 마스터플랜, P1 70개 수록 항목, 확장 후보 분류, 변주 규칙, 개별 프롬프트 예시 10개, 마스터 메타 프롬프트, 대본 배정 프롬프트 및 검수 체계를 제공한다. P1 전체 곡별 독립 영어 프롬프트 70개 또는 P5의 1,000개 개별 상세 프롬프트를 모두 작성한 완성 카탈로그는 아니다. 해당 목록은 메타 프롬프트의 BATCH/EXPAND 모드로 확장할 대상이다. 원곡 음원, 악보, 권리 문서가 제공되지 않아 정밀 음악 분석과 권리 확인은 수행하지 않았으며 Flow에서의 실제 생성이나 청취 검수도 수행하지 않았다.
