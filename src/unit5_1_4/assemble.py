import os
import g5
SKY="{top:0x06203a,mid:0x2f8aa8,bot:0x0e3a58,disc:0,stars:1,cloud:.35,hemi:[0xffffff,0x3a6a98,.8],sunC:0xffe4bc,sunI:.6,sun:[-4,9,6],fog:[0x1f5a7a,24,70]}"
def build():
    return g5.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='5-1-4',term='5학년 1학기',n=4,name='가짜 보석 감정소',title='약분과 통분',sub='분수의 진짜 크기를 알아내라!',ro=False,
      search='초등 5학년 1학기 4단원 약분과 통분 수학 게임 앱입니다. 크기가 같은 분수, 약분과 기약분수, 통분, 분수와 소수의 크기 비교를 개념 파일과 3D 탐정 게임으로 배워요.',
      tabs=[('eq','같은 분수 막대'),('rd','약분기'),('cm','통분기')],advBg='#0e3a58',isle=['0x5a9ad0','0xff8fc0'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','괴도 그믐','괴도 체포'),doctor='약분 통분 박사',
      says=['같은 수를 곱하거나 나눠!','공약수가 1뿐이면 기약분수!','통분하면 분자만 비교하면 돼!'],
      tips=[('크기가 같은 분수','분모와 분자에 <b>같은 수</b>를 곱했는지 봐!'),('빈칸 채우기','아는 쪽이 <b>몇 배</b>인지 먼저 찾아!'),('기약분수','공약수가 <b>1뿐</b>인지 봐. 짝수끼리면 바로 탈락!'),('약분','<b>최대공약수</b>로 나누면 한 번에 끝나!'),('통분','두 분모의 <b>공배수</b>로 분모를 맞춰!'),('크기 비교','통분하거나 <b>절반</b>과 비교해 봐!'),('분수와 소수','분모를 <b>10이나 100</b>으로 바꿔 봐!')],
      games=[('hook','수정 동굴 갈고리','top'),('carve','보석 세공사'),('scale','감정 저울'),('boss','보석 낙하산 결투','top')],
      files=['hook.js','carve.js','scale.js','boss.js'],endless='hook',endT='무한 동굴',endD='끝없는 수정 동굴',endMsg='무한 동굴! 6번 건널 때마다 새로운 동굴이 나타나요. 하트는 3개예요.',endKey='hookBest',endUnit='번',
      bossMsg='하늘을 나는 비행선에서 괴도가 보석을 떨어뜨려요! 조건에 맞는 분수만 받아 빛을 쏘아요.',two='수정 동굴 갈고리, 오늘의 도전',stage=1,say=[(r'<p>수정 동굴 갈고리, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
