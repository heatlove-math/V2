import os
import g6
SKY="{top:0x0a2a4a,mid:0x2a8a8a,bot:0x5a4a5a,disc:0,stars:1,cloud:.2,hemi:[0xffffff,0x5a8a6a,.86],sunC:0xf8f4e8,sunI:.62,sun:[-4,9,6],fog:[0x2a5a5a,24,80]}"
def build():
    return g6.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='6-2-4',term='6학년 2학기',n=4,name='들쭉날쭉 공룡별',title='비례식과 비례배분',sub='똑같은 비로! 공룡들을 되돌려라!',ro=False,
      search='초등 6학년 2학기 4단원 비례식과 비례배분 수학 게임 앱입니다. 비의 성질, 간단한 자연수의 비, 비례식의 성질과 활용, 비례배분을 개념 훈련과 3D 공룡 행성 게임으로 배워요.',
      tabs=[('sc','비의 성질'),('pr','비례식'),('dv','비례배분')],advBg='#1a4a4a',isle=['0x6fcf6a','0xffd23f'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','공룡 박사 네로','공룡 박사 격파'),doctor='비례식 달인',
      says=['두 수에 똑같이 곱해!','외항의 곱은 내항의 곱!','두 몫을 더하면 전체!'],
      tips=[('비의 성질','두 수에 <b>똑같이</b> 곱해!'),('간단한 자연수의 비','<b>최대공약수</b>로 나눠!'),('비례식 찾기','비율이 <b>같은</b> 두 비!'),('비례식의 성질','외항의 곱 = <b>내항의 곱</b>!'),('비례식 활용','<b>같은 순서</b>로 식을 세워!'),('비례배분','전체를 <b>두 수의 합</b>으로!')],
      games=[('vine','덩굴 다리 놓기'),('feed','공룡 급식소'),('boss','티라노 로봇 대결')],low=('vine','feed'),
      files=['vine.js','feed.js','boss.js'],endless='vine',endT='무한 협곡',endD='끝없는 다리',endMsg='무한 협곡! 다리를 5개 놓을 때마다 새로운 협곡이 나와요. 하트는 3개예요.',endKey='vineBest',endUnit='번',
      bossMsg='네로가 티라노 로봇을 산처럼 크게 키웠어요! 비율이 같은 두 비를 합쳐 빛 대포를 쏘아요.',two='덩굴 다리 놓기, 오늘의 도전',stage=1,say=[(r'<p>덩굴 다리 놓기, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
