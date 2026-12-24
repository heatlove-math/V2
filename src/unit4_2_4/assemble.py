import os
import unit
SKY="{top:0x1a78b8,mid:0xffe2bc,bot:0xe89a78,disc:0xfff0c0,discD:[%s,.28,-1],stars:0,cloud:1,hemi:[0xfff8f0,0xb89a98,.9],sunC:0xfff0dc,sunI:.6,sun:[-5,11,6],fog:[0xf6d4b8,26,74]%s}"
def build():
    return unit.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='4-2-4',term='4학년 2학기',n=4,name='구름 소방서 섬',title='사각형',sub='수직! 평행! 사각형으로 모두를 구하라!',ro=False,
      search='초등 4학년 2학기 4단원 사각형 수학 게임 앱입니다. 수직과 수선, 평행선과 평행선 사이의 거리, 사다리꼴, 평행사변형, 마름모, 여러 가지 사각형을 개념 탐구와 3D 소방대 게임으로 배워요.',
      tabs=[('ln','두 직선'),('gb','점판 사각형'),('fm','이름 부자')],advBg='#f6d4b8',isle=['0x5a9a8a','0xfff4e6'],lobbySky=SKY%('.5',''),mapSky=SKY%('-.6',',reach:20'),
      guides=['aeng','chiik','jjuru'],villain=('blaze','활활이','활활이 격파'),doctor='사각형 박사',
      says=['딱 직각으로!','나란히 나란히!'],
      tips=[('수직과 수선','만나서 이루는 각이 <b>직각</b>이면 서로 수직!'),('평행과 평행선','아무리 늘여도 <b>만나지 않으면</b> 평행!'),('평행선 사이의 거리','평행선에 <b>수직인 선분</b>의 길이가 거리야!'),('사다리꼴','평행한 변이 <b>한 쌍이라도</b> 있으면 돼!'),('평행사변형','마주 보는 변과 각이 <b>같아</b>!'),('마름모','<b>네 변의 길이</b>가 모두 같아!'),('여러 가지 사각형','정사각형은 <b>마름모</b>이면서 <b>직사각형</b>!')],
      games=[('truck','출동! 소방차','top'),('sash','변신 창문 구조대'),('boss','활활이 물대포 대결')],files=['truck.js','sash.js','boss.js'],endless='sash',endT='무한 창문 구조',endD='끝없는 고층 빌딩',endMsg='무한 창문 구조! 층이 높아질수록 어려운 사각형이 나와요. 하트는 3개예요.',endKey='sashBest',endUnit='층',
      bossMsg='물줄기를 돌려 활활이의 불꽃을 수직, 평행으로 막아요. 물탱크를 채우고 사각형 문제를 맞히면 물대포가 나가요!',two='출동! 소방차, 변신 창문 구조대',stage=1))
