import os
import g6
SKY="{top:0x071034,mid:0xb04a8a,bot:0x141e5a,disc:0,stars:1.2,cloud:0,hemi:[0xffffff,0x4a62b0,.84],sunC:0xf4f0ff,sunI:.62,sun:[-4,9,6],fog:[0x1c3070,24,80]}"
def build():
    return g6.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='6-1-3',term='6학년 1학기',n=3,name='사라진 소수점',title='소수의 나눗셈',sub='반짝이는 점을 되찾아라!',ro=False,
      search='초등 6학년 1학기 3단원 소수의 나눗셈 수학 게임 앱입니다. 소수 ÷ 자연수, 몫에 0이 있는 나눗셈, 자연수 ÷ 자연수의 몫을 소수로 나타내기와 어림하기를 개념 훈련과 3D 우주 로봇 게임으로 배워요.',
      tabs=[('vd','세로셈'),('pt','소수점 옮기기')],advBg='#0f1c50',isle=['0x4f6ad0','0x5fe8ff'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','해적왕 네로','해적왕 격파'),doctor='소수 나눗셈 박사',
      says=['소수점은 똑같이 움직여!','줄 게 없으면 0을 써!','계산하기 전에 어림!'],
      tips=[('자연수의 나눗셈으로 알기','나누어지는 수가 10분의 1이면 <b>몫도 10분의 1</b>!'),('소수 ÷ 자연수','몫의 소수점은 <b>바로 위에</b> 맞춰 찍어!'),('몫이 1보다 작은 나눗셈','일의 자리에 <b>0</b>을 먼저!'),('몫에 0이 있는 나눗셈','나눌 수 없는 자리에는 <b>0</b>!'),('자연수 ÷ 자연수','끝에 <b>0을 내려</b> 계속 나누어!'),('어림하기','가까운 <b>쉬운 수</b>로 바꿔 봐!')],
      games=[('bowl','소수점 볼링','top'),('fuel','연료 블록 나누기','bottom'),('rocket','별빛 눈금 구조대','top'),('boss','운석 방어전')],low=('fuel',),
      files=['bowl.js','fuel.js','rocket.js','boss.js'],endless='bowl',endT='무한 볼링',endD='끝없이 굴러가는 소수점',endMsg='무한 볼링! 4번 성공할 때마다 새로운 볼링장으로 가요. 하트는 3개예요.',endKey='bowlBest',endUnit='번',
      bossMsg='네로가 쏜 운석이 기지로 떨어져요! 거대 로봇을 타고 답이 맞는 광선으로 막아 내요.',two='소수점 볼링, 오늘의 도전',stage=1,say=[(r'<p>소수점 볼링, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
