import os
import g3
SKY="{top:0x1a1a5a,mid:0x5a5ac0,bot:0xe0b0f0,disc:0,stars:1.2,cloud:.5,hemi:[0xf4f0ff,0x7a70b8,.94],sunC:0xfff0d8,sunI:.62,sun:[-4,9,6],fog:[0x5a5ac0,24,80]}"
def build():
    return g3.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='3-1-6',term='3학년 1학기',n=6,name='달 조각 언덕',title='분수와 소수',sub='똑같이 나눈 달 조각을 모아 보름달로',ro=False,
      search='초등 3학년 1학기 6단원 분수와 소수 수학 게임 앱입니다. 똑같이 나누기, 분수, 단위분수, 분수의 크기 비교, 소수와 소수의 크기 비교를 개념 익히기와 3D 달 조각 게임으로 배워요.',
      tabs=[('fr','분수 만들기'),('dc','소수 만들기')],advBg='#241f5a',isle=['0x8a7ae0','0xffe27a'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','달 먹는 어둑시니','달 먹는 어둑시니 격파'),doctor='분수와 소수 박사',
      says=['똑같이 나눠야 분수!','0.1이 10개면 1!','단위분수는 분모가 작을수록 커!'],
      tips=[('똑같이 나누기','조각의 <b>모양과 크기</b>가 모두 같아야 해요!'),('분수','아래는 <b>나눈 수</b>, 위는 <b>고른 수</b>!'),('단위분수','<b>많이 나눌수록</b> 조각은 작아져요!'),('분수의 크기 비교','분모가 같으면 <b>분자</b>를 봐요!'),('소수','<b>0.1이 몇 개</b>인지 세요!'),('소수의 크기 비교','<b>왼쪽 수부터</b> 비교해요!')],
      games=[('catch','달 조각 받기'),('kite','달빛 연날리기','top'),('boss','불꽃 홈런 대결','top')],
      files=['catch.js','kite.js','boss.js'],endless='kite',endT='무한 연날리기',endD='끝없는 밤하늘',endMsg='무한 연날리기! 갈수록 어려운 종이 나와요. 하트는 3개예요.',endKey='kiteBest',endUnit='개',
      bossMsg='달 먹는 어둑시니가 불꽃 공을 던져요! 알맞은 수를 방망이로 쳐서 되돌려줘요.',two='달 조각 받기, 오늘의 도전',stage=1,say=[(r'<p>달 조각 받기, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
