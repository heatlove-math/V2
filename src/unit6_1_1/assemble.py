import os
import g6
SKY="{top:0x050a2a,mid:0x2a50b0,bot:0x0f1c50,disc:0,stars:1.2,cloud:0,hemi:[0xffffff,0x4a62b0,.84],sunC:0xf4f0ff,sunI:.62,sun:[-4,9,6],fog:[0x1c3070,24,80]}"
def build():
    return g6.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='6-1-1',term='6학년 1학기',n=1,name='깨진 에너지 코어',title='분수의 나눗셈',sub='에너지를 똑같이 나누어라!',ro=False,
      search='초등 6학년 1학기 1단원 분수의 나눗셈 수학 게임 앱입니다. 자연수 나눗셈의 몫을 분수로 나타내기, 분수 ÷ 자연수, 대분수 ÷ 자연수를 개념 훈련과 3D 우주 메카 게임으로 배워요.',
      tabs=[('sh','똑같이 나누기'),('mu','곱셈으로')],advBg='#0f1c50',isle=['0x4f6ad0','0x5fe8ff'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','해적왕 네로','해적왕 격파'),doctor='분수 나눗셈 박사',
      says=['나누기 3은 곱하기 3분의 1!','똑같이 나누면 모두 힘이 나!','대분수는 가분수로 먼저!'],
      tips=[('자연수 ÷ 자연수','나누어지는 수가 <b>분자</b>, 나누는 수가 <b>분모</b>!'),('분수 ÷ 자연수','분자가 배수이면 <b>분자만</b> 나누어!'),('곱셈으로 바꾸기','÷ 5는 <b>× 5분의 1</b>! 분모에 곱해!'),('대분수 ÷ 자연수','먼저 <b>가분수</b>로 바꿔!'),('생활 속 문제','똑같이 나누면 <b>나눗셈</b>!')],
      games=[('planet','작은 행성 탐사','top'),('lander','달 착륙 작전','top'),('fighter','메카 우주 비행대','top'),('boss','거대 로봇 대결')],
      files=['planet.js','lander.js','fighter.js','boss.js'],endless='planet',endT='무한 행성 탐사',endD='끝없는 별나라',endMsg='무한 행성 탐사! 크리스털 3개를 찾을 때마다 새로운 별로 날아가요. 하트는 3개예요.',endKey='planetBest',endUnit='개',
      bossMsg='해적왕의 거대 로봇이 코어를 지키고 있어요! 십이지호를 타고 공격을 피하며 답으로 필살기를 써요.',two='작은 행성 탐사, 오늘의 도전',stage=1,say=[(r'<p>작은 행성 탐사, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
