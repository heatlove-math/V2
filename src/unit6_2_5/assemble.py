import os
import g6
SKY="{top:0x2a1a7a,mid:0xa04ab0,bot:0x7a3a7a,disc:0,stars:1,cloud:.3,hemi:[0xffffff,0x9a5a9a,.86],sunC:0xfff4ec,sunI:.62,sun:[-4,9,6],fog:[0x7a3a8a,24,80]}"
def build():
    return g6.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='6-2-5',term='6학년 2학기',n=5,name='빙글빙글 달콤별',title='원의 둘레와 넓이',sub='원주율의 비밀로 달콤별을 되찾아라!',ro=False,
      search='초등 6학년 2학기 5단원 원의 둘레와 넓이 수학 게임 앱입니다. 원주와 원주율, 지름 구하기, 원의 넓이 어림하기와 구하기를 개념 훈련과 3D 달콤 행성 게임으로 배워요.',
      tabs=[('cf','원주 펼치기'),('sl','잘라 붙이기'),('es','어림하기')],advBg='#4a1f6a',isle=['0xff9ac8','0xffd23f'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','도넛 도둑 네로','도넛 도둑 격파'),doctor='동그라미 달인',
      says=['원주는 지름 곱하기 원주율!','넓이는 반지름을 두 번!','지름은 한가운데를 지나!'],
      tips=[('원주율','원이 커져도 <b>늘 같아</b>!'),('원주 구하기','<b>지름</b> × 원주율!'),('지름 구하기','원주를 <b>원주율</b>로 나눠!'),('넓이 어림하기','안쪽과 바깥쪽 <b>사이</b>!'),('원의 넓이','<b>반지름</b> × 반지름 × 원주율!'),('생활 속 문제','한 바퀴는 <b>원주</b>만큼!')],
      games=[('bow','케이크 리본 배달'),('pizza','빙글빙글 피자 가게'),('boss','도넛 비행선 대결')],low=('pizza',),
      files=['bow.js','pizza.js','boss.js'],endless='pizza',endT='무한 피자 가게',endD='끝없는 주문',endMsg='무한 피자 가게! 5판을 만들 때마다 새로운 가게가 열려요. 하트는 3개예요.',endKey='pizzaBest',endUnit='판',
      bossMsg='네로의 도넛 비행선이 젤리 폭탄을 떨어뜨려요! 퍼지는 반지름을 구해 바로 바깥 고리에 서면 번개 구슬을 얻어요.',two='빙글빙글 피자 가게, 오늘의 도전',stage=1,say=[(r'<p>빙글빙글 피자 가게, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
