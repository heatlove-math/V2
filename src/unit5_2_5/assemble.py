import os
import g5
SKY="{top:0x1a4a5a,mid:0x5ac0b0,bot:0x2a7a80,disc:0,stars:.5,cloud:.5,hemi:[0xffffff,0x6a98a8,.86],sunC:0xfff0e0,sunI:.6,sun:[-4,9,6],fog:[0x3a9a94,24,72]}"
def build():
    return g5.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='5-2-5',term='5학년 2학기',n=5,name='흩어진 상자 로봇',title='직육면체',sub='펼치고 접고, 상자 로봇을 일으켜라!',ro=True,
      search='초등 5학년 2학기 5단원 직육면체 수학 게임 앱입니다. 직육면체와 정육면체, 겨냥도, 면의 평행과 수직, 전개도를 돌려 보는 입체와 3D 장난감 공장 게임으로 배워요.',
      tabs=[('bx','돌려 보는 상자'),('gy','겨냥도'),('nt','전개도 접기')],advBg='#2a6a9a',isle=['0xffd8a0','0xff8fb0'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','괴도 그믐','괴도 체포'),doctor='직육면체 박사',
      says=['상자를 돌려 봐! 뒤에도 면이 있어!','한 칸 건너뛴 면끼리 마주 봐!','점선은 딱 3개!'],
      tips=[('면, 모서리, 꼭짓점','면 6, 모서리 12, 꼭짓점 <b>8</b>!'),('겨냥도','숨은 모서리는 <b>점선</b>!'),('평행과 수직','<b>마주 보면</b> 평행, 만나면 수직!'),('정육면체의 전개도','<b>겹치는 면</b>이 없는지 봐!'),('직육면체의 전개도','<b>합동인 면</b>이 3쌍!'),('생활 속 문제','같은 모서리가 <b>4개씩</b> 있어!')],
      games=[('roll','데굴데굴 상자 굴리기'),('fall','전개도 서바이벌','top'),('boss','깜짝상자 대왕','top')],
      files=['roll.js','fall.js','boss.js'],endless='fall',endT='무한 서바이벌',endD='끝없는 놀이방',endMsg='무한 서바이벌! 6번 살아남을 때마다 새로운 방으로 가요. 하트는 3개예요.',endKey='fallBest',endUnit='번',
      bossMsg='괴도가 커다란 깜짝상자에 숨었어요! 전개도에서 약점 면의 자리를 알아내 그쪽을 때려요.',two='전개도 서바이벌, 오늘의 도전',stage=1,say=[(r'<p>전개도 서바이벌, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
