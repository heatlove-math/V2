import os
import g6
SKY="{top:0x071034,mid:0x3a50c0,bot:0x141e5a,disc:0,stars:1.2,cloud:0,hemi:[0xffffff,0x4a62b0,.84],sunC:0xf4f0ff,sunI:.62,sun:[-4,9,6],fog:[0x1c3070,24,80]}"
def build():
    return g6.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='6-1-2',term='6학년 1학기',n=2,name='납작해진 우주 도시',title='각기둥과 각뿔',sub='도형을 접어 도시를 세워라!',ro=False,
      search='초등 6학년 1학기 2단원 각기둥과 각뿔 수학 게임 앱입니다. 각기둥과 각뿔의 이름, 구성 요소의 수, 각기둥의 전개도를 개념 훈련과 3D 우주 로봇 게임으로 배워요.',
      tabs=[('so','도형 살펴보기'),('ne','전개도')],advBg='#0f1c50',isle=['0x4f6ad0','0x5fe8ff'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','해적왕 네로','해적왕 격파'),doctor='입체도형 박사',
      says=['밑면이 오각형이면 오각기둥!','각기둥은 밑면이 둘, 각뿔은 하나!','전개도는 접어 보면 알아!'],
      tips=[('각기둥과 각뿔의 이름','이름은 <b>밑면의 모양</b>이 정해!'),('구성 요소의 수','각기둥의 모서리는 <b>×3</b>, 각뿔은 <b>×2</b>!'),('구성 요소의 뜻','모서리는 <b>선분</b>, 꼭짓점은 <b>점</b>!'),('전개도','밑면은 옆면 띠의 <b>양쪽에 하나씩</b>!')],
      games=[('dunk','로봇 덩크 작전','top'),('fold','도시 접어 세우기','bottom'),('frame','별빛 골조 조립','bottom'),('boss','로봇 스모 대결')],low=('frame','fold'),
      files=['dunk.js','fold.js','frame.js','boss.js'],endless='dunk',endT='무한 덩크',endD='멈추지 않는 로봇',endMsg='무한 덩크! 4번 성공할 때마다 새로운 경기장으로 가요. 하트는 3개예요.',endKey='dunkBest',endUnit='번',
      bossMsg='네로의 해적 로봇을 경기장 밖으로 밀어내요! 답을 맞히고 초록 칸에서 힘을 모아 밀어요.',two='로봇 덩크 작전, 오늘의 도전',stage=1,say=[(r'<p>로봇 덩크 작전, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
