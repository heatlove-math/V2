import os
import g6
SKY="{top:0x071034,mid:0xc05a8a,bot:0x141e5a,disc:0,stars:1.2,cloud:0,hemi:[0xffffff,0x4a62b0,.84],sunC:0xf4f0ff,sunI:.62,sun:[-4,9,6],fog:[0x1c3070,24,80]}"
def build():
    return g6.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='6-1-4',term='6학년 1학기',n=4,name='은하 식당 대소동',title='비와 비율',sub='뒤섞인 레시피를 바로잡아라!',ro=False,
      search='초등 6학년 1학기 4단원 비와 비율 수학 게임 앱입니다. 비, 기준량과 비교하는 양, 비율, 백분율, 할인율과 빠르기, 진하기를 개념 훈련과 3D 우주 모험 게임으로 배워요.',
      tabs=[('ra','비와 비율'),('pc','백분율 벽')],advBg='#0f1c50',isle=['0x4f6ad0','0x5fe8ff'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','해적왕 네로','해적왕 격파'),doctor='비율 박사',
      says=['오른쪽 수가 기준이야!','비율은 비교하는 양 ÷ 기준량!','백분율은 100칸으로 생각해!'],
      tips=[('비','「에 대한」이 붙은 수가 <b>기준</b>!'),('비율','<b>비교하는 양 ÷ 기준량</b>!'),('백분율','비율에 <b>100</b>을 곱해!'),('비율의 활용','<b>1시간, 1 km²</b>에 얼마인지!'),('백분율의 활용','<b>전체</b>나 <b>원래 가격</b>이 기준!')],
      games=[('hole','꿀꺽 블랙홀 요리사','top'),('paint','백 칸 페인트 작전','top'),('shop','은하 시장 심부름','top'),('boss','젤리 대왕 대소동')],low=(),
      files=['hole.js','paint.js','shop.js','boss.js'],endless='hole',endT='무한 블랙홀',endD='끝없는 식욕',endMsg='무한 블랙홀! 주스 4잔마다 새로운 주방으로 가요. 하트는 3개예요.',endKey='holeBest',endUnit='잔',
      bossMsg='뒤섞인 레시피에서 젤리 대왕이 태어났어요! 거대 로봇의 물대포로 녹여요. 세 번 맞히면 연타 필살기!',two='꿀꺽 블랙홀 요리사, 오늘의 도전',stage=1,say=[(r'<p>꿀꺽 블랙홀 요리사, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
