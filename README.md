# 십이지 탐험대

초등 수학 개념 탐구와 3D 게임 · 만든 이 **SmartVibe**

접속 주소(GitHub Pages를 켠 뒤): https://heatlove-math.github.io/V2/

| 단원 | 폴더 | 게임 |
|---|---|---|
| 4학년 1학기 1단원 큰 수 | `4-1-1/` | 10000 낚시터, 만 벨 대결, 숫자 뱀, 던전 탈출, 무한의 탑, 큰 수 대왕 |
| 4학년 1학기 2단원 각도 | `4-1-2/` | 구름 활공, 각도 대포, 각 열차, 빙글빙글 시계탑, 마법진, 영차 줄다리기 |

## 고치는 방법

`4-1-1/index.html`, `4-1-2/index.html` 은 자동으로 만들어지는 파일이라 직접 고치지 않습니다.
`src/` 를 고친 뒤 아래 명령을 실행합니다(Python 3 필요, Node.js 가 있으면 문법 검사까지 함).

```
python3 src/build.py
```

- `src/unit1/` 1단원 원본이자 두 단원이 함께 쓰는 부분(캐릭터, 그래픽, 로비, 지도)
- `src/unit2/` 2단원 전용 게임과 개념 탐구, `assemble.py` 는 공통 부분에 2단원 내용을 끼워 넣는 파일
- `lib/three.min.js` 3D 라이브러리 Three.js r128 (MIT License)
- `src/hub/` 첫 화면(하늘섬). 새 단원은 `hub.js` 의 `UNITS` 에 주소를 넣으면 열림

## 기록 저장

이름, 캐릭터, 별 같은 기록은 접속한 기기의 브라우저에만 저장되고 서버로 보내지 않습니다.

글꼴: Jua (SIL Open Font License 1.1, `lib/fonts/Jua-LICENSE.txt`)
