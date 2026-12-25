import os
import g3
SKY="{top:0x2a2470,mid:0xb85a80,bot:0xffb078,disc:0,stars:.7,cloud:.5,hemi:[0xffffff,0x8a5a78,.9],sunC:0xffe8d0,sunI:.62,sun:[-4,9,6],fog:[0xb85a80,24,80]}"
def build():
    return g3.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='3-1-3',term='3학년 1학기',n=3,name='달떡 방앗간',title='나눗셈',sub='하나씩 돌아가며, 모두 똑같이',ro=False,
      search='초등 3학년 1학기 3단원 나눗셈 수학 게임 앱입니다. 똑같이 나누기, 몇 개씩 묶기, 곱셈과 나눗셈의 관계, 곱셈구구로 몫 구하기를 개념 익히기와 3D 떡 방앗간 게임으로 배워요.',
      tabs=[('sh','똑같이 나누기'),('gr','몇 개씩 묶기')],advBg='#3a1f48',isle=['0xc8a078','0xffa6c4'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','욕심 어둑시니','욕심 어둑시니 격파'),doctor='나눗셈 박사',
      says=['하나씩 돌아가며 담아!','몇 곱하기 몇일까?','똑같이 나누면 모두 웃어!'],
      tips=[('똑같이 나누기','<b>하나씩 돌아가며</b> 담아요!'),('몇 개씩 묶기','0이 될 때까지 <b>덜어 내요</b>!'),('곱셈과 나눗셈의 관계','곱셈식 하나로 <b>나눗셈식 두 개</b>!'),('곱셈식으로 몫 구하기','나누는 수에 <b>몇을 곱할까</b>?'),('곱셈구구로 몫 구하기','<b>나누는 수의 단</b>을 외워요!'),('이야기 문제','<b>똑같이</b> 나누면 나눗셈!')],
      games=[('deal','떡 잔치 나눠 주기'),('pound','쿵덕! 떡메치기'),('boss','영차! 욕심 어둑시니','top')],
      files=['deal.js','pound.js','boss.js'],endless='pound',endT='무한 떡메치기',endD='끝없는 쿵덕쿵',endMsg='무한 떡메치기! 박자가 조금씩 빨라져요. 하트는 3개예요.',endKey='poundBest',endUnit='판',
      bossMsg='욕심 어둑시니가 떡을 몽땅 차지했어요! 줄다리기로 진흙탕에 풍덩 빠뜨려요.',two='떡 잔치 나눠 주기, 오늘의 도전',stage=1,say=[(r'<p>떡 잔치 나눠 주기, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
