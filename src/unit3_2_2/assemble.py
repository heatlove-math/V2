import os
import g3
SKY="{top:0x0f5a8a,mid:0x3ab8b0,bot:0xe0f8c8,disc:0,stars:0,cloud:0,hemi:[0xf6ffff,0x5aa8a0,.96],sunC:0xfff8e0,sunI:.6,sun:[-4,9,6],fog:[0x50bcb4,24,80]}"
def build():
    return g3.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='3-2-2',term='3학년 2학기',n=2,name='해녀 마을',title='나눗셈',sub='똑같이 나누고, 남으면 나머지',ro=False,
      search='초등 3학년 2학기 2단원 나눗셈 수학 게임 앱입니다. 몇십 나누기, 두 자리 수와 세 자리 수의 나눗셈, 나머지와 계산 확인을 개념 익히기와 3D 바닷속 해녀 마을 게임으로 배워요.',
      tabs=[('dv','나누어 보기'),('ck','계산 확인')],advBg='#0f5a62',isle=['0xe8d8a8','0x5ac8a8'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','파도 어둑시니','파도 어둑시니 격파'),doctor='나눗셈 척척 박사',
      says=['십의 자리부터 나눠!','나머지는 나누는 수보다 작아!','곱하고 더하면 확인 끝!'],
      tips=[('몇십 나누기','<b>10개 묶음</b>을 먼저 나눠요!'),('두 자리 나누기','남은 묶음은 <b>낱개 10개</b>로 풀어요!'),('나머지가 있는 나눗셈','나머지는 <b>나누는 수보다 작아야</b> 해요!'),('계산 확인하기','<b>나누는 수 × 몫 + 나머지</b>!'),('세 자리 나누기','<b>백의 자리부터</b> 차례로 나눠요!'),('이야기 문제','<b>똑같이 나누면</b> 나눗셈!')],
      games=[('dive','숨 참고 해녀 잠수'),('raft','빙글빙글 조개 나누기','top'),('boss','뚝딱! 파도 격파','top')],
      files=['dive.js','raft.js','boss.js'],endless='dive',endT='무한 해녀 잠수',endD='끝없는 바닷속',endMsg='무한 해녀 잠수! 갈수록 까다로운 조개가 나와요. 하트는 3개예요.',endKey='diveBest',endUnit='판',
      bossMsg='파도 어둑시니가 바위를 굴려요! 바늘이 알맞은 답에 올 때 뚝딱 쳐서 깨뜨려요.',two='빙글빙글 조개 나누기, 오늘의 도전',stage=1,say=[(r'<p>빙글빙글 조개 나누기, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
