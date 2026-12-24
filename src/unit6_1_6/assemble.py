import os
import g6
SKY="{top:0x071034,mid:0x8a4ac0,bot:0x141e5a,disc:0,stars:1.2,cloud:0,hemi:[0xffffff,0x4a62b0,.84],sunC:0xf4f0ff,sunI:.62,sun:[-4,9,6],fog:[0x1c3070,24,80]}"
def build():
    return g6.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='6-1-6',term='6학년 1학기',n=6,name='무너진 블록 요새',title='직육면체의 부피와 겉넓이',sub='마지막 결전, 요새를 되찾아라!',ro=False,
      search='초등 6학년 1학기 6단원 직육면체의 부피와 겉넓이 수학 게임 앱입니다. 1 cm³, 가로 × 세로 × 높이, 1 m³, 겉넓이를 돌려 볼 수 있는 입체도형과 3D 우주 모험 게임으로 배워요.',
      tabs=[('vo','부피'),('su','겉넓이')],advBg='#0f1c50',isle=['0x4f6ad0','0x5fe8ff'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','해적왕 네로','해적왕 격파'),doctor='부피 박사',
      says=['부피는 세 길이를 곱해!','보이지 않는 블록도 세야 해!','겉넓이는 여섯 면을 모두!'],
      tips=[('부피 세기','한 층의 수에 <b>층수</b>를 곱해!'),('직육면체의 부피','<b>가로 × 세로 × 높이</b>!'),('부피의 단위','1 m³는 <b>1,000,000 cm³</b>!'),('겉넓이','서로 다른 세 면을 더해 <b>2배</b>!')],
      games=[('stack','슝슝 블록 점프','top'),('pit','구덩이 요새 탐험','top'),('wrap','빙글빙글 상자 포장','top'),('boss','큐브 골렘 최종 결전')],low=(),
      files=['stack.js','pit.js','wrap.js','boss.js'],endless='stack',endT='무한 블록 점프',endD='하늘 끝까지',endMsg='무한 블록 점프! 3번 성공할 때마다 새로운 하늘로 올라가요. 하트는 3개예요.',endKey='stackBest',endUnit='번',
      bossMsg='블록 36개로 만든 큐브 골렘이에요! 답을 맞혀 빛의 검을 켜고, 화살표 방향으로 휙 그어 베어 내요.',two='슝슝 블록 점프, 오늘의 도전',stage=1,say=[(r'<p>슝슝 블록 점프, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
