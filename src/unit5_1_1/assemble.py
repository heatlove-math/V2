import os
import g5
def build():
    return g5.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='5-1-1',term='5학년 1학기',n=1,name='멈춰 버린 금고',title='자연수의 혼합 계산',sub='계산 순서를 풀어 보물을 되찾아라!',ro=True,
      search='초등 5학년 1학기 1단원 자연수의 혼합 계산 수학 게임 앱입니다. 덧셈, 뺄셈, 곱셈, 나눗셈과 괄호가 섞인 식의 계산 순서를 개념 파일과 3D 탐정 게임으로 배워요.',
      tabs=[('st','계산 순서'),('pr','괄호 실험'),('dt','점 그림')],advBg='#1a1638',isle=['0xb08a5a','0x8fdc7c'],
      lobbySky="{top:0x0c0d33,mid:0x5a3a8e,bot:0x1a1440,disc:0,stars:1,cloud:.35,hemi:[0xffffff,0x5a4a98,.8],sunC:0xffe4bc,sunI:.6,sun:[-4,9,6],fog:[0x3a2a70,24,70]}",
      mapSky="{top:0x0c0d33,mid:0x5a3a8e,bot:0x1a1440,disc:0,stars:1,cloud:.35,hemi:[0xffffff,0x5a4a98,.8],sunC:0xffe4bc,sunI:.6,sun:[-4,9,6],fog:[0x3a2a70,24,70]}",
      guides=['tori','mau','bot'],villain=('grim','괴도 그믐','괴도 체포'),doctor='순서 박사',
      says=['괄호가 있으면 괄호부터!','곱셈과 나눗셈이 먼저야!','순서가 바뀌면 답도 바뀌어!'],
      tips=[('덧셈과 뺄셈','<b>앞에서부터 차례로</b>! ( )가 있으면 ( )부터!'),('곱셈과 나눗셈','<b>앞에서부터 차례로</b>! ( )가 있으면 ( )부터!'),('덧셈·뺄셈·곱셈','<b>곱셈</b>을 먼저 찾아봐!'),('덧셈·뺄셈·나눗셈','<b>나눗셈</b>을 먼저 찾아봐!'),('네 가지가 섞인 식','<b>( ) → ×, ÷ → +, −</b>!'),('계산 순서','<b>( ) → ×, ÷ → +, −</b>!'),('식 세우기','한꺼번에 계산할 것은 <b>( )</b>로 묶어!'),('틀린 곳 찾기','한 줄씩 <b>먼저 할 곳</b>이 맞는지 봐!')],
      games=[('wire','전선 끊기'),('laser','레이저 복도','top'),('dial','금고 다이얼'),('boss','괴도 추격')],
      files=['wire.js','laser.js','dial.js','boss.js'],endless='laser',endT='무한 잠입',endD='끝없는 복도',endMsg='무한 잠입! 방 5개마다 새로운 구역이 나타나고 점점 빨라져요. 하트는 3개예요.',endKey='laserBest',endUnit='번',
      bossMsg='지붕 위를 달려 괴도를 쫓아요! 괴도가 던진 가짜 계산서에서 틀린 곳을 찾으면 거리가 좁혀져요.',two='레이저 복도, 오늘의 도전',stage=1,say=[(r'<p>레이저 복도, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>'),(r'무한 잠입</div>','무한 잠입</div>')]))
