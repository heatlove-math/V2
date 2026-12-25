import os
import g3
SKY="{top:0x0f4a9a,mid:0x38a8d0,bot:0xc8f8e8,disc:0,stars:0,cloud:0,hemi:[0xf6ffff,0x5aa0b8,.96],sunC:0xfff8e0,sunI:.6,sun:[-4,9,6],fog:[0x48b0d4,24,80]}"
def build():
    return g3.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='3-2-1',term='3학년 2학기',n=1,name='고래 나루',title='곱셈',sub='큰 곱도 나누어 풀면 척척',ro=True,
      search='초등 3학년 2학기 1단원 곱셈 수학 게임 앱입니다. 세 자리 수와 한 자리 수의 곱셈, 몇십 곱하기, 두 자리 수끼리의 곱셈, 어림셈을 개념 익히기와 3D 바닷속 고래 나루 게임으로 배워요.',
      tabs=[('sp','나누어 곱하기'),('ar','넓이로 보기')],advBg='#0f5a8a',isle=['0xf4e2b8','0xff8fa8'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','먹물 어둑시니','먹물 어둑시니 격파'),doctor='큰 곱셈 박사',
      says=['일의 자리부터 차근차근!','나누어 곱하고 더해!','약 얼마쯤일까?'],
      tips=[('세 자리 수 곱하기','백, 십, 일로 <b>나누어</b> 곱해요!'),('몇십 곱하기','<b>몇끼리 곱하고</b> 0을 붙여요!'),('한 자리 × 두 자리','<b>십의 자리</b>와 <b>일의 자리</b>로 나눠요!'),('두 자리 × 두 자리','네모를 <b>넷으로</b> 나누면 쉬워요!'),('곱셈 어림하기','가까운 <b>몇백, 몇십</b>으로 바꿔요!'),('이야기 문제','<b>몇씩 몇 묶음</b>이면 곱셈!')],
      games=[('pop','뽀글뽀글 곱셈 방울'),('farm','꽃게 타고 해초 베기','top'),('boss','소라 팽이 결투','top')],
      files=['pop.js','farm.js','boss.js'],endless='pop',endT='무한 곱셈 방울',endD='끝없는 물방울 바다',endMsg='무한 곱셈 방울! 갈수록 큰 곱셈이 나와요. 하트는 3개예요.',endKey='popBest',endUnit='판',
      bossMsg='먹물 어둑시니가 고래 나루를 차지했어요! 소라 팽이를 돌려 경기장 밖으로 밀어내요.',two='뽀글뽀글 곱셈 방울, 오늘의 도전',stage=1,say=[(r'<p>뽀글뽀글 곱셈 방울, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
