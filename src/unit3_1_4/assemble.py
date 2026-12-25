import os
import g3
SKY="{top:0x141a50,mid:0x5a4aa0,bot:0xff8a60,disc:0,stars:1,cloud:.4,hemi:[0xffffff,0x6a4a78,.9],sunC:0xffe0c8,sunI:.62,sun:[-4,9,6],fog:[0x5a4aa0,24,80]}"
def build():
    return g3.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='3-1-4',term='3학년 1학기',n=4,name='뚝딱 대장간',title='곱셈',sub='따로 곱하고, 더해서 뚝딱!',ro=False,
      search='초등 3학년 1학기 4단원 곱셈 수학 게임 앱입니다. 몇십 곱하기 몇, 올림이 없는 곱셈과 올림이 있는 두 자리 수 곱하기 한 자리 수를 개념 익히기와 3D 대장간 게임으로 배워요.',
      tabs=[('ar','나누어 곱하기'),('co','세로셈')],advBg='#2a1638',isle=['0x8a86a0','0xffa04a'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','불꽃 어둑시니','불꽃 어둑시니 격파'),doctor='곱셈 박사',
      says=['십과 일을 따로 곱해!','올린 수를 잊지 마!','0을 하나 붙이면 끝!'],
      tips=[('몇십 곱하기 몇','몇 × 몇에 <b>0을 하나</b> 붙여요!'),('올림이 없는 곱셈','십과 일을 <b>따로</b> 곱해요!'),('십의 자리에서 올림','<b>백의 자리</b>로 올려요!'),('일의 자리에서 올림','올린 수를 <b>십의 자리에 더해요</b>!'),('올림이 두 번','올린 수를 <b>잊지 마요</b>!'),('이야기 문제','몇 개씩 몇 묶음이면 <b>곱셈</b>!')],
      games=[('tower','쿵쿵! 쇳돌 탑'),('crowd','분신술 대행진'),('boss','불꽃 어둑시니 결투','top')],
      files=['tower.js','crowd.js','boss.js'],endless='crowd',endT='무한 대행진',endD='끝없는 분신술',endMsg='무한 대행진! 갈수록 올림이 많아져요. 하트는 3개예요.',endKey='crowdBest',endUnit='문',
      bossMsg='불꽃 어둑시니가 대장간의 불씨를 삼켰어요! 곱셈 카드로 공격하고 불덩이를 막아요.',two='쿵쿵! 쇳돌 탑, 오늘의 도전',stage=1,say=[(r'<p>쿵쿵! 쇳돌 탑, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
