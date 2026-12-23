import os,sys
import unit
def build():
    return unit.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(n=4,name='거울 연못',title='평면도형의 이동',sub='밀고, 뒤집고, 돌리는 거울의 세계로!',ro=False,
      search='초등 4학년 1학기 4단원 평면도형의 이동 수학 게임 앱입니다. 점의 이동, 평면도형 밀기, 뒤집기, 돌리기, 규칙적인 무늬 꾸미기를 개념 탐구와 3D 게임으로 배워요.',
      tabs=[('mv','움직이기'),('pat','무늬 만들기')],advBg='#f6cfe8',isle=['0xb48ad0','0x9fe08a'],
      lobbySky="{top:0x7a5ad8,mid:0xffd4ec,bot:0xb890e0,disc:0xfff4e0,discD:[.5,.2,-1],stars:.25,cloud:.8,hemi:[0xffffff,0xb090d8,.84],sunC:0xfff0e4,sunI:.62,sun:[-4,9,6],fog:[0xf6cfe8,22,66]}",
      mapSky="{top:0x7a5ad8,mid:0xffd4ec,bot:0xb890e0,disc:0xfff4e0,discD:[-.6,.3,-1],stars:.2,cloud:.8,hemi:[0xffffff,0xb090d8,.84],sunC:0xfff0e4,sunI:.6,sun:[-6,12,5],fog:[0xf6cfe8,24,62],reach:20}",
      guides=['bichu','pallang','bingle'],villain=('half','반쪽 마왕','마왕 격파'),doctor='도형 박사',
      says=['뒤집으면 왼쪽 오른쪽이 바뀌어!','곰을 180° 돌리면 문!'],
      tips=[('점의 이동','<b>방향</b>을 보고 <b>칸</b>을 세어 봐!'),('밀기','밀면 모양은 <b>그대로</b>야!'),('뒤집기','거울을 댄 것처럼 <b>반대로</b>!'),('돌리기','위쪽이 <b>어디로 가는지</b> 봐!'),('이동 방법 찾기','튀어나온 부분을 <b>따라가</b> 봐!'),('뒤집고 돌리기','<b>차례로</b> 하나씩!'),('무늬 규칙','옆 칸과 <b>무엇이 다른지</b> 봐!')],
      games=[('frog','연잎 점프'),('wall','모양 벽 통과'),('pipe','물길 돌리기'),('quilt','마법 융단 짜기'),('boss','반쪽 마왕')],
      files=['frog.js','wall.js','pipe.js','quilt.js','boss.js'],endless='wall',endT='무한 벽 통과',endD='끝없이 통과하기',endMsg='무한 벽 통과! 밀고 뒤집고 돌려 끝없이 통과해요. 갈수록 빨라지고 하트는 3개예요.',endKey='wallBest',endUnit='번',
      bossMsg='친구와 힘을 모아요! 문제를 맞히면 거울로 어둠 덩이를 되받아쳐요. 틀리면 맞으니 조심!',two='연잎 점프, 모양 벽 통과',stage=1))
