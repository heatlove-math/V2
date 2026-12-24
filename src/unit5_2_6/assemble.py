import os
import g5
SKY="{top:0x12164a,mid:0x4a48a8,bot:0x7a4a9a,disc:0,stars:1,cloud:.5,hemi:[0xffffff,0x6a68b8,.86],sunC:0xffe8d0,sunI:.6,sun:[-4,9,6],fog:[0x4a4498,24,72]}"
def build():
    return g5.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='5-2-6',term='5학년 2학기',n=6,name='기우뚱 별빛 특급',title='평균과 가능성',sub='고르게 싣고, 가능성을 따져라!',ro=False,
      search='초등 5학년 2학기 6단원 평균과 가능성 수학 게임 앱입니다. 평균을 구하고 활용하기, 일이 일어날 가능성을 말과 수로 나타내고 비교하기를 개념 파일과 3D 특급 열차 게임으로 배워요.',
      tabs=[('lv','고르게 하기'),('wh','돌림판 실험'),('bg','공 주머니')],advBg='#3a3a9a',isle=['0xc8b8ff','0xff8fb0'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','괴도 그믐','괴도 체포'),doctor='평균과 가능성 박사',
      says=['모두 더해서 똑같이 나눠!','평균 × 자료의 수 = 합!','동전은 언제나 반반이야!'],
      tips=[('평균 구하기','<b>모두 더해</b> 자료의 수로 나눠!'),('평균의 활용','평균 × 자료의 수 = <b>합</b>!'),('가능성을 말로','<b>언제나</b> 그런지 먼저 생각해!'),('가능성 비교','<b>차지하는 부분</b>을 비교해!'),('가능성을 수로','불가능 0, 반반 1/2, 확실 <b>1</b>!'),('생활 속 문제','<b>고르게</b> 하면 얼마일까?')],
      games=[('skee','평균 스키볼','top'),('paint','물감 돌림판'),('boss','열차 지붕 결투')],
      files=['skee.js','paint.js','boss.js'],endless='paint',endT='무한 돌림판',endD='끝없는 별빛 역',endMsg='무한 돌림판! 6번 성공할 때마다 다음 역으로 가요. 하트는 3개예요.',endKey='paintBest',endUnit='번',
      bossMsg='괴도가 열차 지붕으로 달아났어요! 가능성이 높은 주머니를 고르고 상자를 고르게 나눠 괴도를 맞혀요.',two='물감 돌림판, 오늘의 도전',stage=1,say=[(r'<p>물감 돌림판, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
