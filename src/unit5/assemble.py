import os
import unit
def build():
    return unit.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(n=5,name='막대 도시',title='막대그래프',sub='높이로 말하는 도시, 자료의 세계로!',ro=True,
      search='초등 4학년 1학기 5단원 막대그래프 수학 게임 앱입니다. 막대그래프의 눈금 읽기, 내용 알기, 막대그래프로 나타내기, 자료 조사하고 활용하기를 개념 탐구와 3D 게임으로 배워요.',
      tabs=[('make','막대 세우기'),('hz','옆으로 눕히기')],advBg='#ffe4c0',isle=['0xc89a78','0xa8dc94'],
      lobbySky="{top:0x3f8cf0,mid:0xffe8c4,bot:0xf0b890,disc:0xfff4cc,discD:[.5,.2,-1],stars:0,cloud:.9,hemi:[0xffffff,0xd8a880,.84],sunC:0xfff0d4,sunI:.62,sun:[-4,9,6],fog:[0xffe4c0,24,70]}",
      mapSky="{top:0x3f8cf0,mid:0xffe8c4,bot:0xf0b890,disc:0xfff4cc,discD:[-.6,.3,-1],stars:0,cloud:.9,hemi:[0xffffff,0xd8a880,.84],sunC:0xfff0d4,sunI:.6,sun:[-6,12,5],fog:[0xffe4c0,26,66],reach:20}",
      guides=['dodo','kokko','jaro'],villain=('thief','자료 도둑','도둑 체포'),doctor='그래프 박사',
      says=['눈금 한 칸이 얼마인지 먼저!','길이만 봐도 한눈에 알아!'],
      tips=[('눈금 한 칸','<b>5칸</b>이 얼마인지 보고 나눠!'),('막대 읽기','<b>한 칸의 크기</b> × 칸 수!'),('크기 비교','막대의 <b>길이</b>만 봐!'),('차이 구하기','몇 <b>칸</b> 차이 나는지 세어 봐!'),('조건에 맞는 것','먼저 <b>몇 칸</b>인지 바꿔 봐!'),('막대 그리기','수를 <b>한 칸의 크기</b>로 나눠!'),('전체와 부분','전체에서 <b>나머지</b>를 빼!')],
      games=[('sort','자료 척척 분류'),('roof','옥상 점프','top'),('tower','빌딩 세우기'),('boss','자료 도둑 추격전')],
      files=['sort.js','roof.js','tower.js','boss.js'],endless='roof',endT='무한 옥상 점프',endD='끝없이 뛰기',endMsg='무한 옥상 점프! 그래프를 읽고 끝없이 뛰어요. 갈수록 빨라지고 하트는 3개예요.',endKey='roofBest',endUnit='번',
      bossMsg='친구와 힘을 모아 자료 도둑을 뒤쫓아요! 상자를 피하고, 문제를 맞히면 부스터가 켜져요.',two='자료 분류, 옥상 점프',stage=1))
