import os
import g6
SKY="{top:0x050a30,mid:0x2a3a9a,bot:0x4a3a8a,disc:0,stars:1.6,cloud:0,hemi:[0xffffff,0x5a62a8,.86],sunC:0xf4f4ff,sunI:.62,sun:[-4,9,6],fog:[0x2a3a80,24,80]}"
def build():
    return g6.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='6-2-6',term='6학년 2학기',n=6,name='마지막 로켓 대작전',title='원기둥, 원뿔, 구',sub='도형을 모아 마지막 로켓을 쏘아라!',ro=False,
      search='초등 6학년 2학기 6단원 원기둥, 원뿔, 구 수학 게임 앱입니다. 원기둥과 전개도, 원뿔의 모선과 높이, 구의 반지름을 돌려 보는 입체도형과 3D 우주 로켓 게임으로 배워요.',
      tabs=[('vw','돌려 보기'),('rv','돌려 만들기'),('nt','펼쳐 보기')],advBg='#1a2460',isle=['0x8a8cd0','0xffd23f'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','합체 대장 네로','합체 대장 격파'),doctor='입체도형 달인',
      says=['원기둥은 밑면이 두 개!','모선은 비스듬한 선분!','구는 어디서 봐도 원!'],
      tips=[('원기둥','밑면 <b>2개</b>, 옆면은 굽은 면!'),('원기둥의 전개도','가로는 <b>밑면의 둘레</b>!'),('원뿔','꼭짓점과 <b>모선</b>을 찾아!'),('구','<b>어디서 봐도</b> 원!'),('돌려 만든 도형','<b>반쪽</b> 모양을 떠올려!'),('위와 앞에서 본 모양','<b>앞</b>에서 본 모양을 잘 봐!')],
      games=[('stack','우주 탑 쌓기'),('suit','로켓 옷 입히기'),('boss','합체 로봇 최종 결전')],low=('stack','suit'),
      files=['stack.js','suit.js','boss.js'],endless='stack',endT='무한 우주 탑',endD='끝없는 층',endMsg='무한 우주 탑! 5층을 쌓을 때마다 더 먼 우주로 올라가요. 하트는 3개예요.',endKey='stackBest',endUnit='층',
      bossMsg='네로가 원기둥, 원뿔, 구를 합쳐 거대한 로봇을 만들었어요! 굴러오는 도형 가운데 단서에 맞는 것을 잡아 되던져요.',two='우주 탑 쌓기, 오늘의 도전',stage=1,say=[(r'<p>우주 탑 쌓기, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
