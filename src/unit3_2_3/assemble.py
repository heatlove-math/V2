import os
import g3
SKY="{top:0x3a3aa0,mid:0x8a8ae0,bot:0xffd0e8,disc:0,stars:.5,cloud:0,hemi:[0xfff8ff,0x8a7ab8,.96],sunC:0xfff4e8,sunI:.6,sun:[-4,9,6],fog:[0x9a9ae0,24,80]}"
def build():
    return g3.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='3-2-3',term='3학년 2학기',n=3,name='진주 공원',title='원',sub='중심에서 똑같은 거리, 동그란 세상',ro=False,
      search='초등 3학년 2학기 3단원 원 수학 게임 앱입니다. 원의 중심, 반지름, 지름, 원의 성질, 컴퍼스로 원 그리기를 개념 익히기와 3D 바닷속 진주 공원 게임으로 배워요.',
      tabs=[('rd','반지름과 지름'),('cp','컴퍼스 놀이')],advBg='#3a2f7a',isle=['0xe0c8e8','0xffb8d8'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','찌그럭 어둑시니','찌그럭 어둑시니 격파'),doctor='동글동글 원 박사',
      says=['중심은 딱 하나!','지름은 반지름의 두 배!','컴퍼스는 반지름만큼 벌려!'],
      tips=[('중심과 반지름','반지름은 <b>중심에서 원까지</b>예요!'),('원의 지름','지름은 <b>중심을 지나요</b>!'),('지름과 반지름','지름은 반지름의 <b>2배</b>!'),('컴퍼스로 그리기','<b>반지름만큼</b> 벌려요!'),('원으로 만든 모양','<b>중심</b>과 <b>반지름</b>이 바뀌는지 봐요!')],
      games=[('curl','또르르 진주 컬링'),('rope','줄 잡고 빙글 원 그리기','top'),('boss','고리 던지기 대결','top')],
      files=['curl.js','rope.js','boss.js'],endless='curl',endT='무한 진주 컬링',endD='끝없는 진주 얼음판',endMsg='무한 진주 컬링! 갈수록 까다로운 원이 나와요. 하트는 3개예요.',endKey='curlBest',endUnit='판',
      bossMsg='찌그럭 어둑시니가 공원의 원을 모두 찌그러뜨렸어요! 알맞은 고리를 골라 뿔에 걸어요.',two='또르르 진주 컬링, 오늘의 도전',stage=1,say=[(r'<p>또르르 진주 컬링, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
