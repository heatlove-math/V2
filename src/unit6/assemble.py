import os
import unit
def build():
    return unit.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(n=6,name='규칙 숲',title='규칙 찾기',sub='다음에 올 것을 알아맞히는 숲으로!',ro=False,
      search='초등 4학년 1학기 6단원 규칙 찾기 수학 게임 앱입니다. 수의 배열, 모양의 배열, 계산식의 배열에서 규칙 찾기, 등호가 있는 식을 개념 탐구와 3D 게임으로 배워요.',
      tabs=[('tb','수 배열표'),('pt','모양 배열'),('eq','등호 저울')],advBg='#d4f4c8',isle=['0xb08a5a','0x8fdc7c'],
      lobbySky="{top:0x3f9ce8,mid:0xe4ffd8,bot:0x8fd08a,disc:0xffffe0,discD:[.5,.24,-1],stars:0,cloud:.7,hemi:[0xffffff,0x78b878,.84],sunC:0xfffbe0,sunI:.6,sun:[-4,9,6],fog:[0xd4f4c8,24,70]}",
      mapSky="{top:0x3f9ce8,mid:0xe4ffd8,bot:0x8fd08a,disc:0xffffe0,discD:[-.6,.3,-1],stars:0,cloud:.7,hemi:[0xffffff,0x78b878,.84],sunC:0xfffbe0,sunI:.58,sun:[-6,12,5],fog:[0xd4f4c8,26,64],reach:20}",
      guides=['ipsae','doto','bumi'],villain=('vine','엉클이','엉클이 격파'),doctor='규칙 박사',
      says=['규칙을 알면 다음도 알 수 있어!','=는 양쪽이 같다는 뜻이야!'],
      tips=[('수의 배열','이웃한 두 수를 <b>빼거나 나눠</b> 봐!'),('수 배열표','<b>옆</b>과 <b>아래</b>를 따로 봐!'),('모양의 배열','<b>몇 개씩</b> 늘어나는지 세어 봐!'),('계산식의 배열','위아래로 <b>어떻게 바뀌는지</b> 봐!'),('등호가 있는 식','앞의 수가 <b>얼마나 바뀌었는지</b> 봐!'),('규칙 말하기','<b>모든 칸</b>에서 맞는지 확인해!')],
      games=[('stone','숫자 징검다리','top'),('acorn','도토리 상자 쌓기'),('lock','규칙 자물쇠'),('seesaw','등호 시소'),('boss','엉클이의 덩굴 막기')],
      files=['stone.js','acorn.js','lock.js','seesaw.js','boss.js'],endless='stone',endT='무한 징검다리',endD='끝없이 건너기',endMsg='무한 징검다리! 규칙을 찾으며 끝없이 건너요. 갈수록 빨라지고 하트는 3개예요.',endKey='stoneBest',endUnit='번',
      bossMsg='친구와 힘을 모아 어머니 나무를 지켜요! 가까이 온 덩굴부터 골라 문제를 풀면 물리칠 수 있어요.',two='숫자 징검다리, 등호 시소',stage=1))
