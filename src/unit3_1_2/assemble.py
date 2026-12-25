import os
import g3
SKY="{top:0x120f3c,mid:0x3f4aa0,bot:0xb878c8,disc:0,stars:1.2,cloud:.4,hemi:[0xffffff,0x5a4a98,.88],sunC:0xfff0d8,sunI:.6,sun:[-4,9,6],fog:[0x3f4aa0,24,80]}"
def build():
    return g3.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='3-1-2',term='3학년 1학기',n=2,name='종이 등불 거리',title='평면도형',sub='곧게 잇고, 반듯하게 펴요',ro=True,
      search='초등 3학년 1학기 2단원 평면도형 수학 게임 앱입니다. 선분, 반직선, 직선, 각과 직각, 직각삼각형, 직사각형, 정사각형을 개념 익히기와 3D 등불 거리 게임으로 배워요.',
      tabs=[('ln','선 만들기'),('sh','도형 만들기')],advBg='#17184f',isle=['0x9a86b8','0xff8fc0'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','구김 어둑시니','구김 어둑시니 격파'),doctor='평면도형 박사',
      says=['직각은 삼각자로 확인!','끝이 있을까, 없을까?','네 각이 모두 직각일까?'],
      tips=[('선분, 반직선, 직선','<b>끝</b>이 몇 군데인지 봐요!'),('각','<b>꼭짓점</b>을 가운데에 읽어요!'),('직각','<b>삼각자</b>의 직각에 대어 봐요!'),('직각삼각형','<b>한 각</b>이 직각인 삼각형!'),('직사각형','<b>네 각</b>이 모두 직각!'),('정사각형','네 각이 직각이고 <b>네 변이 같아요</b>!')],
      games=[('line','등불줄 잇기'),('cut','싹둑! 종이 공방'),('boss','구김 어둑시니 대결','top')],
      files=['line.js','cut.js','boss.js'],endless='line',endT='무한 등불길',endD='끝없는 거리',endMsg='무한 등불길! 갈수록 각과 도형도 나와요. 하트는 3개예요.',endKey='lineBest',endUnit='개',
      bossMsg='구김 어둑시니가 종이 방패를 두르고 있어요! 말한 도형만 골라 방망이를 던져 떼어 내요.',two='등불줄 잇기, 오늘의 도전',stage=1,say=[(r'<p>등불줄 잇기, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
