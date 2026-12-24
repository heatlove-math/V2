import os
import unit
SKY="{top:0x5ab4ff,mid:0xffe4f0,bot:0xffc8dc,disc:0xfffbe0,discD:[%s,.28,-1],stars:0,cloud:1,hemi:[0xffffff,0xf0a8c8,.86],sunC:0xfff6e4,sunI:.6,sun:[-5,11,6],fog:[0xffe0ee,24,68]%s}"
def build():
    h=unit.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='4-2-1',term='4학년 2학기',n=1,name='구름 빵집 섬',title='분수의 덧셈과 뺄셈',sub='조각을 모으고 덜며 떠나는 하늘섬 원정!',ro=False,
      search='초등 4학년 2학기 1단원 분수의 덧셈과 뺄셈 수학 게임 앱입니다. 분모가 같은 진분수와 대분수의 덧셈과 뺄셈, 자연수와 분수의 뺄셈을 개념 탐구와 3D 게임으로 배워요.',
      tabs=[('ad','더하기 접시'),('sb','빼기 접시'),('on','1 자르기')],advBg='#ffe0ee',isle=['0xe8a878','0xffc8dc'],lobbySky=SKY%('.5',''),mapSky=SKY%('-.6',',reach:20'),
      guides=['mongle','ppang','syu'],villain=('gulp','꿀꺽이','꿀꺽이 격파'),doctor='분수 박사',
      says=['분모는 그대로, 분자끼리!','1을 자르면 뺄 수 있어!'],
      tips=[('진분수의 덧셈','분모는 그대로! <b>분자끼리</b> 더해!'),('대분수의 덧셈','분수끼리 더해 1을 넘으면 <b>자연수에 1</b>을 올려!'),('진분수의 뺄셈','분모는 그대로! <b>분자끼리</b> 빼!'),('대분수의 뺄셈','<b>자연수끼리, 분수끼리</b> 빼!'),('자연수와 분수의 뺄셈','자연수에서 <b>1만큼</b> 잘라 봐!'),('받아내림이 있는 뺄셈','뺄 수 없으면 <b>자연수에서 1</b>을 가져와!'),('생활 속 문제','<b>모두</b>는 더하기, <b>남은 것</b>은 빼기!')],
      games=[('party','딱 맞는 케이크','top'),('bread','구름 빵가게'),('boss','꿀꺽이 대결')],files=['cake.js','bread.js','boss.js'],endless='party',endT='무한 케이크',endD='끝없는 케이크 축제',endMsg='무한 케이크! 조각이 점점 빨리 날아오고 분모도 커져요. 하트는 3개예요.',endKey='cakeBest',endUnit='개',
      bossMsg='꿀꺽이의 힘에서 우리 공격만큼 빼요! 남은 힘을 맞히면 공격 성공, 0을 만들면 이겨요. 날아오는 파이는 피해요!',two='딱 맞는 케이크, 구름 빵가게',stage=1))
    return h.replace('esc(r.mine)','safeF(r.mine)').replace('esc(r.right)','safeF(r.right)')
