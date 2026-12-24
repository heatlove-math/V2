import os
import g6
SKY="{top:0x071034,mid:0x5a3ac0,bot:0x141e5a,disc:0,stars:1.2,cloud:0,hemi:[0xffffff,0x4a62b0,.84],sunC:0xf4f0ff,sunI:.62,sun:[-4,9,6],fog:[0x1c3070,24,80]}"
def build():
    return g6.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='6-2-1',term='6학년 2학기',n=1,name='멈춰 선 혜성 광산',title='분수의 나눗셈',sub='뒤집고 곱해서, 광산을 다시 돌려라!',ro=False,
      search='초등 6학년 2학기 1단원 분수의 나눗셈 수학 게임 앱입니다. 분모가 같은 분수와 다른 분수의 나눗셈, 곱셈으로 바꾸기, 대분수의 나눗셈을 개념 훈련과 3D 혜성 광산 게임으로 배워요.',
      tabs=[('ly','덜어 내기'),('fl','곱셈으로 바꾸기')],advBg='#1a1f5a',isle=['0x8a6ad8','0xffa02e'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','해적왕 네로','해적왕 격파'),doctor='분수 나눗셈 박사',
      says=['몇 번 덜어 낼 수 있을까?','나누는 분수만 뒤집어!','대분수는 가분수로 먼저!'],
      tips=[('분모가 같은 나눗셈','<b>분자끼리</b> 나누어!'),('분모가 다른 나눗셈','<b>통분</b>하고 분자끼리!'),('(자연수)÷(분수)','분자로 나누고 <b>분모를 곱해</b>!'),('곱셈으로 나타내기','<b>나누는 분수</b>만 뒤집어!'),('(대분수)÷(분수)','먼저 <b>가분수</b>로!'),('생활 속 문제','<b>몇 번</b> 들어가는지 생각해!')],
      games=[('leap','별똥별 도약 로봇','top'),('bump','뒤집기 블록','top'),('boss','두더지 전차 결투')],low=('leap',),
      files=['leap.js','bump.js','boss.js'],endless='leap',endT='무한 도약',endD='은하 끝까지',endMsg='무한 도약! 5번 성공할 때마다 새로운 혜성으로 가요. 하트는 3개예요.',endKey='leapBest',endUnit='번',
      bossMsg='네로의 두더지 전차가 땅속에 숨었어요! 나눗셈의 몫이 적힌 구멍으로 달려가 로켓 망치로 쿵 내리쳐요.',two='별똥별 도약 로봇, 오늘의 도전',stage=1,say=[(r'<p>별똥별 도약 로봇, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
