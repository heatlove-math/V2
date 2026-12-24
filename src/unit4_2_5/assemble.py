import os
import unit
SKY="{top:0x4a5ae0,mid:0xc4ecff,bot:0xc8b4f4,disc:0xfff4c0,discD:[%s,.3,-1],stars:0,cloud:1,hemi:[0xffffff,0xa8a0e0,.9],sunC:0xfffae8,sunI:.6,sun:[-5,11,6],fog:[0xcfe0fb,26,74]%s}"
def build():
    return unit.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='4-2-5',term='4학년 2학기',n=5,name='구름 기상대 섬',title='꺾은선그래프',sub='점을 잇고, 변화를 읽어라!',ro=False,
      search='초등 4학년 2학기 5단원 꺾은선그래프 수학 게임 앱입니다. 꺾은선그래프 알아보기, 표를 보고 꺾은선그래프로 나타내기, 물결선, 알맞은 그래프 고르기를 개념 탐구와 3D 기상대 게임으로 배워요.',
      tabs=[('dr','점 끌기'),('wv','물결선'),('kd','알맞은 그래프')],advBg='#cfe0fb',isle=['0x5aa898','0xf4f0ff'],lobbySky=SKY%('.5',''),mapSky=SKY%('-.6',',reach:20'),
      guides=['ondo','ubi','barami'],villain=('whim','변덕이','변덕이 격파'),doctor='그래프 박사',
      says=['한 칸은 얼마지?','점을 콕콕!'],
      tips=[('눈금 한 칸','적힌 두 수의 차를 <b>칸 수</b>로 나눠!'),('꺾은선그래프 읽기','점에서 왼쪽으로 가서 <b>눈금</b>을 읽어!'),('중간값 어림하기','두 점의 <b>한가운데</b> 선을 봐!'),('변화 살피기','선이 <b>많이 기울수록</b> 변화가 커!'),('꺾은선그래프로 나타내기','값을 <b>한 칸의 크기</b>로 나눈 칸에 찍어!'),('물결선','자료가 <b>없는 부분</b>을 줄여!'),('알맞은 그래프','변화는 <b>꺾은선</b>, 비교는 <b>막대</b>!'),('예상하기','얼마씩 변하는지 <b>규칙</b>을 봐!')],
      games=[('flyer','기온 열기구','top'),('coaster','꺾은선 롤러코스터'),('boss','변덕이 번개 대결')],files=['flyer.js','coaster.js','boss.js'],endless='coaster',endT='무한 롤러코스터',endD='끝없는 레일',endMsg='무한 롤러코스터! 갈수록 눈금이 어려워지고 시간이 줄어요. 하트는 3개예요.',endKey='coastBest',endUnit='번',
      bossMsg='하늘에 뜬 그래프에서 변덕이가 부른 점이나 선을 눌러 피뢰침을 세워요. 번개를 모아 변덕이에게 쏘아요!',two='기온 열기구, 꺾은선 롤러코스터',stage=1))
