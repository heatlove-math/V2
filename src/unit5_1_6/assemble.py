import os
import g5
SKY="{top:0x0c2a5a,mid:0x4a9ad8,bot:0x123a6a,disc:0,stars:.9,cloud:.5,hemi:[0xffffff,0x4a7ab8,.82],sunC:0xffe4bc,sunI:.62,sun:[-4,9,6],fog:[0x2a5a98,24,70]}"
def build():
    return g5.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='5-1-6',term='5학년 1학기',n=6,name='사라진 땅 지도',title='다각형의 둘레와 넓이',sub='지워진 땅을 되찾아라!',ro=False,
      search='초등 5학년 1학기 6단원 다각형의 둘레와 넓이 수학 게임 앱입니다. 정다각형과 사각형의 둘레, 직사각형, 평행사변형, 삼각형, 마름모, 사다리꼴의 넓이를 개념 파일과 3D 탐정 게임으로 배워요.',
      tabs=[('ga','울타리와 땅'),('ht','도형 변신')],advBg='#123a6a',isle=['0x5ab86a','0xffd23f'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','괴도 그믐','괴도 체포'),doctor='둘레 넓이 박사',
      says=['둘레는 테두리, 넓이는 안쪽!','비스듬한 변은 높이가 아니야!','모르는 모양은 직사각형으로 바꿔!'],
      tips=[('다각형의 둘레','<b>테두리</b>만 더해! 안쪽 높이는 빼고!'),('직사각형의 넓이','<b>가로 × 세로</b>! 단위도 꼭 확인해!'),('평행사변형의 넓이','비스듬한 변 말고 <b>높이</b>를 찾아!'),('삼각형의 넓이','마지막에 <b>÷ 2</b>를 잊지 마!'),('마름모의 넓이','두 <b>대각선</b>을 곱하고 반으로!'),('사다리꼴의 넓이','윗변과 아랫변을 <b>먼저 더해</b>!')],
      games=[('land','땅 되찾기','top'),('sling','지도 조각 새총'),('claw','지도 조각 뽑기'),('boss','먹물 괴도 결투','top')],
      files=['land.js','sling.js','claw.js','boss.js'],endless='land',endT='무한 땅 되찾기',endD='끝없는 새 땅',endMsg='무한 땅 되찾기! 온 땅을 100% 되찾으면 새로운 구역으로 가요. 하트는 3개예요.',endKey='landBest',endUnit='곳',
      bossMsg='괴도가 온 땅을 먹물로 덮었어요! 달리며 색칠하고, 넓이가 적힌 깃발로 땅을 되찾아요.',two='땅 되찾기, 오늘의 도전',stage=1,say=[(r'<p>땅 되찾기, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
