import os
import g5
SKY="{top:0x1c0636,mid:0x8a3aa0,bot:0x341058,disc:0,stars:1,cloud:.35,hemi:[0xffffff,0x6a3a98,.8],sunC:0xffe4bc,sunI:.6,sun:[-4,9,6],fog:[0x5a2a7a,24,70]}"
def build():
    return g5.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='5-1-5',term='5학년 1학기',n=5,name='비밀 물약 연구소',title='분수의 덧셈과 뺄셈',sub='물약을 딱 맞게 섞어라!',ro=False,
      search='초등 5학년 1학기 5단원 분수의 덧셈과 뺄셈 수학 게임 앱입니다. 진분수와 대분수의 덧셈과 뺄셈, 받아내림이 있는 뺄셈을 개념 파일과 3D 탐정 게임으로 배워요.',
      tabs=[('ad','더하기 병'),('sb','빼기 풀이')],advBg='#341058',isle=['0xa06ad0','0x5fd08a'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','괴도 그믐','괴도 체포'),doctor='덧셈 뺄셈 박사',
      says=['통분 먼저, 계산은 그다음!','분모는 더하지 않아!','모자라면 1을 빌려 와!'],
      tips=[('진분수의 덧셈','<b>통분</b>하고 분자끼리만 더해!'),('대분수의 덧셈','분수의 합이 1을 넘으면 <b>1을 올려</b>!'),('진분수의 뺄셈','<b>통분</b>하고 분자끼리만 빼!'),('받아내림이 있는 뺄셈','자연수 <b>1을 분수로</b> 바꿔 와! 자연수는 1 작아져!'),('대분수의 뺄셈','자연수끼리, <b>분수끼리</b> 빼!'),('생활 속 문제','섞으면 <b>덧셈</b>, 남으면 <b>뺄셈</b>!')],
      games=[('maze','연구소 미로','top'),('brew','물약 조제실'),('spell','마법봉 휙휙'),('boss','거대 괴도 결투','top')],
      files=['maze.js','brew.js','spell.js','boss.js'],endless='maze',endT='무한 미로',endD='끝없는 연구소',endMsg='무한 미로! 3곳을 지날 때마다 새로운 구역이 나타나요. 하트는 3개예요.',endKey='mazeBest',endUnit='곳',
      bossMsg='물약을 마신 괴도가 거인이 됐어요! 물약을 골라 던져 괴도의 힘을 정확히 0으로 만들어요.',two='연구소 미로, 오늘의 도전',stage=1,say=[(r'<p>연구소 미로, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
