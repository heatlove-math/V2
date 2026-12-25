import os
import g3
SKY="{top:0x3a7ae0,mid:0xbfe2ff,bot:0xffe0ea,disc:0,stars:0,cloud:1,hemi:[0xffffff,0xb0b8e8,.92],sunC:0xfff4dc,sunI:.62,sun:[-4,9,6],fog:[0xcfe6ff,24,80]}"
def build():
    return g3.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='3-1-5',term='3학년 1학기',n=5,name='구름 나루',title='길이와 시간',sub='길이는 딱 맞게, 배는 제시간에',ro=True,
      search='초등 3학년 1학기 5단원 길이와 시간 수학 게임 앱입니다. 1 mm와 1 km, 길이 어림하기, 초, 시간의 덧셈과 뺄셈을 개념 익히기와 3D 구름 나루 게임으로 배워요.',
      tabs=[('ln','길이 바꾸기'),('ck','시계 보기')],advBg='#1f4a8a',isle=['0x8fd87a','0xffc93a'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','시간 도둑 어둑시니','시간 도둑 격파'),doctor='길이와 시간 박사',
      says=['1 cm는 10 mm!','1 km는 1000 m!','60초가 모이면 1분!'],
      tips=[('mm와 cm','<b>10 mm</b>가 모이면 1 cm!'),('km와 m','<b>1000 m</b>가 모이면 1 km!'),('길이 어림하기','아는 물건과 <b>견주어</b> 봐요!'),('초 단위','<b>60초</b>가 모이면 1분!'),('시간의 덧셈','60이 넘으면 <b>윗단위로 1</b>!'),('시간의 뺄셈','모자라면 <b>1을 60으로</b> 바꿔요!')],
      games=[('stick','쭉쭉 방망이 다리'),('clock','초침 줄넘기 시계탑'),('boss','시간 도둑 구름배 대결','top')],
      files=['stick.js','clock.js','boss.js'],endless='stick',endT='무한 구름 다리',endD='끝없는 하늘길',endMsg='무한 구름 다리! 갈수록 어림하기도 나와요. 하트는 3개예요.',endKey='stickBest',endUnit='개',
      bossMsg='시간 도둑이 구름배를 타고 달아나요! 거리와 시간을 맞춰 대포와 폭죽을 쏘아요.',two='쭉쭉 방망이 다리, 오늘의 도전',stage=1,say=[(r'<p>쭉쭉 방망이 다리, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
