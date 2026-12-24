import os
import g6
SKY="{top:0x0a0a34,mid:0x4a3aa8,bot:0x7a3a8a,disc:0,stars:1.4,cloud:0,hemi:[0xffffff,0x5a5ab0,.86],sunC:0xf4f0ff,sunI:.62,sun:[-4,9,6],fog:[0x3a2f88,24,80]}"
def build():
    return g6.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='6-2-3',term='6학년 2학기',n=3,name='뒤죽박죽 미술관',title='공간과 입체',sub='요리조리 돌려 보고 미술관을 되찾아라!',ro=False,
      search='초등 6학년 2학기 3단원 공간과 입체 수학 게임 앱입니다. 본 방향 찾기, 쌓기나무의 위, 앞, 옆 모양, 수를 써서 나타내기, 층별로 나타내기를 돌려 보는 쌓기나무와 3D 우주 미술관 게임으로 배워요.',
      tabs=[('bd','쌓아 보기'),('lv','층별로 보기')],advBg='#2a1f6a',isle=['0x6a6ad0','0xffd23f'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','가짜 관장 네로','가짜 관장 격파'),doctor='쌓기나무 달인',
      says=['돌려 보면 뒤쪽도 보여!','줄마다 가장 높은 층!','층마다 나누어 세어 봐!'],
      tips=[('본 방향 찾기','<b>가까이</b> 보이는 것을 찾아!'),('위, 앞, 옆에서 본 모양','줄마다 <b>가장 높은 층</b>!'),('쌓기나무의 개수','<b>뒤에 숨은</b> 것도 세어!'),('수를 쓴 그림','수를 <b>모두 더하면</b> 개수!'),('층별로 나타내기','1층은 <b>위에서 본 모양</b>!'),('생활 속 문제','먼저 <b>개수</b>를 구해!')],
      games=[('snap','찰칵! 드론 사진사'),('holo','홀로그램 쌓기'),('boss','움직이는 벽')],low=('holo','boss'),
      files=['snap.js','holo.js','boss.js'],endless='holo',endT='무한 전시실',endD='끝없는 조각',endMsg='무한 전시실! 5개를 완성할 때마다 새로운 방이 열려요. 하트는 3개예요.',endKey='holoBest',endUnit='번',
      bossMsg='네로가 미술관 벽을 움직여 밀어내고 있어요! 쌓기나무를 돌려 벽의 구멍과 똑같은 모양으로 보이게 만들어 통과해요.',two='홀로그램 쌓기, 오늘의 도전',stage=1,say=[(r'<p>홀로그램 쌓기, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
