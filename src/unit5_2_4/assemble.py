import os
import g5
SKY="{top:0x1a2a6a,mid:0x6a90e8,bot:0x3a5ab0,disc:0,stars:.8,cloud:.5,hemi:[0xffffff,0x6a88c8,.86],sunC:0xfff0e0,sunI:.6,sun:[-4,9,6],fog:[0x5a80d0,24,72]}"
def build():
    return g5.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='5-2-4',term='5학년 2학기',n=4,name='눈꽃 마을 소동',title='소수의 곱셈',sub='소수점, 네 자리는 어디니?',ro=False,
      search='초등 5학년 2학기 4단원 소수의 곱셈 수학 게임 앱입니다. 소수와 자연수의 곱셈, 소수끼리의 곱셈, 곱의 소수점 위치를 개념 파일과 3D 눈꽃 마을 게임으로 배워요.',
      tabs=[('ar','0.01칸 얼음판'),('pt','소수점 자리'),('tn','10배와 0.1배')],advBg='#2a4a9a',isle=['0xd0e4ff','0xff8fb0'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','괴도 그믐','괴도 체포'),doctor='소수의 곱셈 박사',
      says=['자연수처럼 곱하고 소수점을 찍어!','소수점 아래 자리 수를 더해!','0.3 × 0.3은 0.09!'],
      tips=[('(소수)×(자연수)','<b>0.1이 몇 개</b>인지 생각해!'),('(자연수)×(소수)','곱하는 수가 0.1배면 곱도 <b>0.1배</b>!'),('(소수)×(소수)','<b>자리 수를 더한 만큼</b> 소수점을 옮겨!'),('곱의 소수점 위치','뒤에서부터 <b>칸을 세어</b> 봐!'),('곱의 크기 어림','<b>1보다</b> 큰지 작은지만 봐!'),('생활 속 문제','먼저 <b>어림</b>하고 계산해!')],
      games=[('claim','얼음 땅 차지하기'),('sled','소수점 눈썰매','top'),('boss','눈싸움 결투','top')],
      files=['claim.js','sled.js','boss.js'],endless='sled',endT='무한 눈썰매',endD='끝없는 언덕',endMsg='무한 눈썰매! 6번 통과할 때마다 새로운 언덕이 나타나요. 하트는 3개예요.',endKey='sledBest',endUnit='번',
      bossMsg='괴도가 눈 요새에 숨었어요! 거리를 계산해 눈덩이를 딱 그만큼 던져요.',two='소수점 눈썰매, 오늘의 도전',stage=1,say=[(r'<p>소수점 눈썰매, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
