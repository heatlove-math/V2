import os
import unit
SKY="{top:0x2a86f0,mid:0xd8f4ff,bot:0x8fd8b0,disc:0xfffbe0,discD:[%s,.3,-1],stars:0,cloud:1,hemi:[0xffffff,0x9ac8a0,.9],sunC:0xfff6e4,sunI:.6,sun:[-5,11,6],fog:[0xcdeefa,26,74]%s}"
def build():
    return unit.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='4-2-3',term='4학년 2학기',n=3,name='하늘 운동회 섬',title='소수의 덧셈과 뺄셈',sub='0.01까지 정확하게, 기록왕에 도전!',ro=False,
      search='초등 4학년 2학기 3단원 소수의 덧셈과 뺄셈 수학 게임 앱입니다. 소수 두 자리 수와 세 자리 수, 크기 비교, 소수 사이의 관계, 덧셈과 뺄셈을 개념 탐구와 3D 운동회 게임으로 배워요.',
      tabs=[('gr','모눈 소수'),('tn','10배 놀이'),('cl','세로셈')],advBg='#cdeefa',isle=['0x7ac87e','0xffffff'],lobbySky=SKY%('.5',''),mapSky=SKY%('-.6',',reach:20'),
      guides=['horu','medal','baton'],villain=('refe','삑삑이','삑삑이 격파'),doctor='소수 박사',
      says=['소수점을 맞춰!','0.01까지 꼼꼼히!'],
      tips=[('소수 두 자리 수','1을 100으로 나눈 하나가 <b>0.01</b>!'),('소수 세 자리 수','1을 1000으로 나눈 하나가 <b>0.001</b>!'),('소수의 크기 비교','<b>높은 자리</b>부터 차례로 비교해!'),('소수 사이의 관계','10배는 <b>왼쪽</b>, 1/10은 <b>오른쪽</b>으로 한 자리!'),('소수의 덧셈','<b>소수점끼리</b> 줄을 맞춰!'),('소수의 뺄셈','빈 자리는 <b>0</b>으로 생각해!'),('생활 속 문제','더하는 상황인지 <b>빼는 상황</b>인지 먼저 봐!')],
      games=[('zoomt','기록탑 돋보기','top'),('jumper','딱 맞는 멀리뛰기'),('boss','삑삑이 피구 대결')],files=['zoomt.js','jumper.js','boss.js'],endless='jumper',endT='무한 멀리뛰기',endD='끝없는 도약',endMsg='무한 멀리뛰기! 갈수록 소수가 어려워지고 시간이 줄어요. 하트는 3개예요.',endKey='jumpBest',endUnit='번',
      bossMsg='조건에 맞는 소수 공만 잡아 삑삑이에게 되던져요. 엉뚱한 공을 잡거나 계산이 틀리면 하트가 줄어요!',two='기록탑 돋보기, 딱 맞는 멀리뛰기',stage=1))
