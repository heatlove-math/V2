import os
import g3
SKY="{top:0x1a4a9a,mid:0x5ab0e0,bot:0xffe8c0,disc:0,stars:0,cloud:0,hemi:[0xfffaf0,0x6a90b0,.96],sunC:0xfff0d0,sunI:.6,sun:[-4,9,6],fog:[0x7ac0e0,24,80]}"
def build():
    return g3.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='3-2-5',term='3학년 2학기',n=5,name='용궁 부엌',title='들이와 무게',sub='얼마나 담을까? 얼마나 무거울까?',ro=False,
      search='초등 3학년 2학기 5단원 들이와 무게 수학 게임 앱입니다. 들이와 무게 비교하기, L와 mL, kg과 g과 t, 어림하기, 덧셈과 뺄셈을 개념 익히기와 3D 바닷속 용궁 부엌 게임으로 배워요.',
      tabs=[('v','들이'),('w','무게')],advBg='#1a4a7a',isle=['0xf0dcc0','0x5ab0e0'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','꿀꺽 어둑시니','꿀꺽 어둑시니 격파'),doctor='들이와 무게 박사',
      says=['1 L는 1000 mL!','1 kg은 1000 g!','같은 단위끼리 더해!'],
      tips=[('들이 비교하기','<b>같은 컵</b>으로 몇 번인지 재요!'),('들이의 단위','1 L = <b>1000 mL</b>!'),('들이의 덧셈과 뺄셈','<b>L끼리, mL끼리</b> 계산해요!'),('무게 비교하기','저울에서 <b>내려간 쪽</b>이 무거워요!'),('무게의 단위','1 kg = <b>1000 g</b>, 1 t = <b>1000 kg</b>!'),('무게의 덧셈과 뺄셈','<b>kg끼리, g끼리</b> 계산해요!')],
      games=[('juice','쪼르르 용궁 주스 가게'),('boat','통통배 짐 싣기','top'),('boss','들썩들썩 솥뚜껑 잡기','top')],
      files=['juice.js','boat.js','boss.js'],endless='juice',endT='무한 주스 가게',endD='끝없는 손님',endMsg='무한 주스 가게! 갈수록 주문이 까다로워져요. 하트는 3개예요.',endKey='juiceBest',endUnit='명',
      bossMsg='꿀꺽 어둑시니가 솥 속에 숨었어요! 알맞은 들이와 무게를 든 솥뚜껑만 뚝딱 잡아요.',two='쪼르르 용궁 주스 가게, 오늘의 도전',stage=1,say=[(r'<p>쪼르르 용궁 주스 가게, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
