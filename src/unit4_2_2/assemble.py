import os
import unit
SKY="{top:0x352a8a,mid:0xff9a8a,bot:0x7a4aa0,disc:0xffe8b0,discD:[%s,.26,-1],stars:.5,cloud:.9,hemi:[0xfff4ec,0xa878b8,.88],sunC:0xffe8d0,sunI:.6,sun:[-5,11,6],fog:[0xe898a4,24,70]%s}"
def build():
    return unit.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='4-2-2',term='4학년 2학기',n=2,name='하늘 서커스 섬',title='삼각형',sub='세모로 가득한 하늘 서커스, 막을 올려라!',ro=False,
      search='초등 4학년 2학기 2단원 삼각형 수학 게임 앱입니다. 이등변삼각형과 정삼각형의 성질, 예각삼각형과 둔각삼각형, 두 가지 기준으로 분류하기를 개념 탐구와 3D 서커스 게임으로 배워요.',
      tabs=[('mk','삼각형 만들기'),('is','이등변 비밀'),('tb','이름 두 개')],advBg='#e898a4',isle=['0xc87a5a','0xe8c8f4'],lobbySky=SKY%('.5',''),mapSky=SKY%('-.6',',reach:20'),
      guides=['kkokkal','napal','bangul'],villain=('crum','찌글이','찌글이 격파'),doctor='삼각형 박사',
      says=['이등변은 두 변이 똑같아!','가장 큰 각을 먼저 봐!'],
      tips=[('이등변삼각형 찾기','<b>두 변의 길이</b>가 같으면 이등변삼각형!'),('정삼각형 찾기','<b>세 변</b>이 모두 같아야 해!'),('이등변삼각형의 변','표시가 있는 <b>두 변</b>은 길이가 같아!'),('이등변삼각형의 각','같은 두 변과 함께하는 <b>두 각</b>도 같아!'),('정삼각형의 성질','세 각은 언제나 <b>60°</b>!'),('각의 크기로 분류','<b>가장 큰 각</b>을 봐!'),('두 가지 기준으로 분류','변으로 한 번, <b>각으로 한 번</b>!'),('구조물 속 삼각형','작은 것부터 <b>차례로</b> 세!')],
      games=[('tent','인간 대포 곡예단'),('ringer','불꽃 고리 대행진'),('net','삼각 그물 구조대'),('boss','찌글이 대결')],files=['tent.js','ringer.js','net.js','boss.js'],endless='net',endT='무한 그물',endD='끝없는 구조',endMsg='무한 그물! 갈수록 어려운 삼각형이 나오고 친구들이 빨리 떨어져요. 하트는 3개예요.',endKey='netBest',endUnit='번',
      bossMsg='찌글이가 부른 삼각형 판만 모두 눌러 갑옷을 부숴요. 틀리면 하트가 줄어요. 굴러오는 공은 점프로 넘어요!',two='인간 대포 곡예단, 삼각 그물 구조대',stage=1))
