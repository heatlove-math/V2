import os
import unit
SKY="{top:0x2f8ad8,mid:0xfff2b8,bot:0xffd070,disc:0xfffbe0,discD:[%s,.3,-1],stars:0,cloud:1,hemi:[0xfffaf0,0xc8b080,.9],sunC:0xfff4d8,sunI:.6,sun:[-5,11,6],fog:[0xfbeab8,26,74]%s}"
def build():
    return unit.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='4-2-6',term='4학년 2학기',n=6,name='구름 벌꿀 섬',title='다각형',sub='선분을 잇고, 빈틈없이 채워라!',ro=False,
      search='초등 4학년 2학기 6단원 다각형 수학 게임 앱입니다. 다각형과 정다각형, 대각선, 모양 만들기와 모양 채우기를 개념 탐구와 3D 벌꿀 섬 게임으로 배워요.',
      tabs=[('dg','대각선'),('rg','정다각형'),('fl','바닥 채우기')],advBg='#fbeab8',isle=['0xc8923a','0xffd070'],lobbySky=SKY%('.5',''),mapSky=SKY%('-.6',',reach:20'),
      guides=['bung','banggeul','kkul'],villain=('gom','쿵쾅이','쿵쾅이 격파'),doctor='다각형 박사',
      says=['변이 몇 개지?','빈틈없이 착착!'],
      tips=[('다각형','<b>선분으로만</b> 둘러싸였는지 봐!'),('정다각형','변의 길이와 각의 크기가 <b>모두</b> 같아야 해!'),('대각선','<b>이웃하지 않은</b> 두 꼭짓점을 이어!'),('모양 채우기','<b>큰 조각</b>부터 놓아 봐!'),('모양 만들기','조각을 <b>돌려 가며</b> 맞춰 봐!')],
      games=[('webber','대각선 비행'),('tiler','벌집 채우기'),('boss','쿵쾅이 쿠키 대결')],files=['webber.js','tiler.js','boss.js'],endless='tiler',endT='무한 벌집',endD='끝없는 벌집',endMsg='무한 벌집! 갈수록 칸이 커지고 시간이 줄어요. 하트는 3개예요.',endKey='tileBest',endUnit='칸',
      bossMsg='쿵쾅이가 던진 다각형 쿠키를 꼭짓점에서 꼭짓점으로 베어요. 알맞게 자르면 쿵쾅이에게 되받아쳐요!',two='대각선 비행, 벌집 채우기',stage=1))
