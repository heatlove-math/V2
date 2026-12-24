import os
import g6
SKY="{top:0x0a1f5a,mid:0x2a8ac0,bot:0x1a4a7a,disc:0,stars:1,cloud:.2,hemi:[0xffffff,0x4a82b0,.86],sunC:0xf4f4ff,sunI:.62,sun:[-4,9,6],fog:[0x1c5080,24,80]}"
def build():
    return g6.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='6-2-2',term='6학년 2학기',n=2,name='떠내려간 섬나라',title='소수의 나눗셈',sub='똑같이 10배! 섬들을 되찾아라!',ro=False,
      search='초등 6학년 2학기 2단원 소수의 나눗셈 수학 게임 앱입니다. 자릿수가 같은 소수와 다른 소수의 나눗셈, 자연수 나누기 소수, 몫의 반올림, 나누어 주고 남는 양을 개념 훈련과 3D 바다 행성 게임으로 배워요.',
      tabs=[('tn','똑같이 10배'),('rd','반올림'),('gv','남는 양')],advBg='#123a6a',isle=['0x3fb8d8','0xffd23f'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','해적왕 네로','해적왕 격파'),doctor='소수 나눗셈 달인',
      says=['두 수를 똑같이 10배!','나누는 수를 자연수로 만들어!','남는 양은 처음 소수점에 맞춰!'],
      tips=[('자릿수가 같은 나눗셈','두 수를 <b>똑같이</b> 옮겨!'),('자릿수가 다른 나눗셈','<b>나누는 수</b>를 자연수로!'),('(자연수)÷(소수)','자연수에도 <b>0</b>을 붙여!'),('몫을 반올림하기','<b>바로 아래</b> 자리를 봐!'),('나누어 주고 남는 양','몫은 <b>자연수</b>까지만!'),('생활 속 문제','<b>1</b>에 얼마인지 구해!')],
      games=[('race','물결 그랑프리'),('fill','주스 공장 채우기'),('boss','문어 로봇 소용돌이')],low=('race','fill'),
      files=['race.js','fill.js','boss.js'],endless='race',endT='무한 그랑프리',endD='끝없는 물길',endMsg='무한 그랑프리! 5번 맞힐 때마다 새로운 물길로 들어가요. 하트는 3개예요.',endKey='raceBest',endUnit='번',
      bossMsg='네로의 문어 로봇이 소용돌이 한가운데 있어요! 빙글빙글 돌며 몫이 적힌 다리를 찾아 돌진해요.',two='물결 그랑프리, 오늘의 도전',stage=1,say=[(r'<p>물결 그랑프리, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
