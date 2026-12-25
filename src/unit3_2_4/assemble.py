import os
import g3
SKY="{top:0x0e6a8a,mid:0x48c8b8,bot:0xffe0b8,disc:0,stars:0,cloud:0,hemi:[0xfffcf4,0x5a9a98,.96],sunC:0xfff4d8,sunI:.6,sun:[-4,9,6],fog:[0x6accc0,24,80]}"
def build():
    return g3.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='3-2-4',term='3학년 2학기',n=4,name='산호 숲',title='분수',sub='전체의 얼마만큼? 1보다 큰 분수까지',ro=False,
      search='초등 3학년 2학기 4단원 분수 수학 게임 앱입니다. 전체의 분수만큼, 진분수, 가분수, 대분수, 분모가 같은 분수의 크기 비교를 개념 익히기와 3D 바닷속 산호 숲 게임으로 배워요.',
      tabs=[('gr','분수만큼'),('mx','가분수와 대분수')],advBg='#0f5a5a',isle=['0xf4d8b0','0xff8a7a'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','토막 어둑시니','토막 어둑시니 격파'),doctor='분수 척척 박사',
      says=['먼저 똑같이 묶어!','분모만큼 모이면 1!','분모가 같으면 분자를 봐!'],
      tips=[('분수로 나타내기','<b>몇 묶음 중의 몇 묶음</b>인지 봐요!'),('분수만큼은 얼마','<b>분모로 나누고</b> 분자만큼 모아요!'),('진분수와 가분수','분자가 분모보다 작으면 <b>진분수</b>!'),('대분수','분모만큼 모이면 <b>1</b>이 돼요!'),('분수의 크기 비교','<b>같은 모양</b>으로 바꾸어 봐요!')],
      games=[('school','졸졸 아기 물고기 떼'),('tower','흔들흔들 산호 탑 쌓기','top'),('boss','해파리 배구 대결','top')],
      files=['school.js','tower.js','boss.js'],endless='school',endT='무한 물고기 떼',endD='끝없는 산호 바다',endMsg='무한 물고기 떼! 갈수록 분수가 까다로워져요. 하트는 3개예요.',endKey='schoolBest',endUnit='떼',
      bossMsg='토막 어둑시니가 산호 숲을 토막토막 잘랐어요! 알맞은 분수 자리로 해파리 공을 스파이크!',two='졸졸 아기 물고기 떼, 오늘의 도전',stage=1,say=[(r'<p>졸졸 아기 물고기 떼, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
