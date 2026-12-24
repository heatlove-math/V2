import os
import g6
SKY="{top:0x071034,mid:0x6a4ae0,bot:0x141e5a,disc:0,stars:1.2,cloud:0,hemi:[0xffffff,0x4a62b0,.84],sunC:0xf4f0ff,sunI:.62,sun:[-4,9,6],fog:[0x1c3070,24,80]}"
def build():
    return g6.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='6-1-5',term='6학년 1학기',n=5,name='수상한 은하 방송국',title='여러 가지 그래프',sub='가짜 뉴스를 막아라!',ro=False,
      search='초등 6학년 1학기 5단원 여러 가지 그래프 수학 게임 앱입니다. 그림그래프, 띠그래프, 원그래프를 만들고 해석하는 방법을 개념 훈련과 3D 우주 모험 게임으로 배워요.',
      tabs=[('gr','띠·원그래프'),('bx','그림그래프')],advBg='#0f1c50',isle=['0x4f6ad0','0x5fe8ff'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','해적왕 네로','해적왕 격파'),doctor='그래프 박사',
      says=['전체는 언제나 100%!','앞 칸이 끝난 곳부터 이어서!','제목보다 그래프를 먼저 봐!'],
      tips=[('그림그래프','<b>큰 그림</b>과 작은 그림이 얼마인지 먼저!'),('띠그래프','모두 더하면 <b>100%</b>!'),('원그래프','앞 칸이 <b>끝난 눈금</b>부터 이어서 재!'),('그래프 고르기','<b>변화</b>는 꺾은선, <b>비율</b>은 띠나 원!'),('그래프 해석','제목 말고 <b>수</b>를 확인해!')],
      games=[('cargo','별 상자 배달선','top'),('pie','빙글빙글 원 무대','top'),('news','가짜 뉴스 추격대','top'),('boss','생방송 로봇 대결')],low=(),
      files=['cargo.js','pie.js','news.js','boss.js'],endless='cargo',endT='무한 배달',endD='끝없는 별 상자',endMsg='무한 배달! 3번 성공할 때마다 새로운 항로로 가요. 하트는 3개예요.',endKey='cargoBest',endUnit='번',
      bossMsg='네로의 텔레비전 로봇이 가짜 방송을 쏟아 내요! 빨간 칸의 번개를 피하고, 정답 상자를 주먹으로 날려요.',two='별 상자 배달선, 오늘의 도전',stage=1,say=[(r'<p>별 상자 배달선, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
