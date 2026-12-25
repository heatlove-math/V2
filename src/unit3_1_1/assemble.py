import os
import g3
SKY="{top:0x16103e,mid:0x4a3590,bot:0xd8688a,disc:0,stars:1.2,cloud:.35,hemi:[0xffffff,0x6a4a90,.86],sunC:0xfff0d8,sunI:.6,sun:[-4,9,6],fog:[0x4a3590,24,80]}"
def build():
    return g3.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='3-1-1',term='3학년 1학기',n=1,name='도깨비 밤 장터',title='덧셈과 뺄셈',sub='열 개 모이면 뚝딱! 하나로 묶어요',ro=True,
      search='초등 3학년 1학기 1단원 덧셈과 뺄셈 수학 게임 앱입니다. 세 자리 수의 덧셈과 뺄셈, 받아올림과 받아내림을 개념 익히기와 3D 도깨비 장터 게임으로 배워요.',
      tabs=[('ad','엽전 모으기'),('sb','엽전 쓰기')],advBg='#1c1547',isle=['0xb08a90','0xffc93a'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','어둑시니','어둑시니 격파'),doctor='덧셈 뺄셈 박사',
      says=['일의 자리부터 더해!','열 개가 모이면 하나로 묶어!','모자라면 윗자리를 뚝딱!'],
      tips=[('받아올림이 없는 덧셈','<b>같은 자리</b>끼리 더해!'),('받아올림이 있는 덧셈','10이 되면 <b>윗자리로 1</b>!'),('받아올림이 여러 번','올려 준 <b>1을 잊지 마</b>!'),('받아내림이 없는 뺄셈','<b>같은 자리</b>끼리 빼!'),('받아내림이 있는 뺄셈','모자라면 <b>윗자리에서 10</b>을 빌려!'),('받아내림이 두 번','빌려준 자리는 <b>1 작아져</b>!'),('이야기 문제','모두는 <b>더하기</b>, 남은 것은 <b>빼기</b>!')],
      games=[('nanta','난타 세로셈','top'),('shop','뚝딱 엽전 가게'),('boss','어둑시니 등불 결투','top')],
      files=['nanta.js','shop.js','boss.js'],endless='nanta',endT='무한 난타',endD='끝없는 북소리',endMsg='무한 난타! 3문제마다 마당이 바뀌어요. 하트는 3개예요.',endKey='nantaBest',endUnit='곡',
      bossMsg='어둑시니가 장터의 등불을 모두 껐어요! 계산한 답이 적힌 등불에 불을 붙이면 어둑시니가 작아져요.',two='난타 세로셈, 오늘의 도전',stage=1,say=[(r'<p>난타 세로셈, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
