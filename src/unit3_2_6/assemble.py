import os
import g3
SKY="{top:0x1a1450,mid:0x6a4ab0,bot:0xffa890,disc:0,stars:1,cloud:0,hemi:[0xfff4ea,0x7a68a8,.96],sunC:0xffe4c8,sunI:.58,sun:[-4,9,6],fog:[0x7a5ab8,24,80]}"
def build():
    return g3.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='3-2-6',term='3학년 2학기',n=6,name='용궁 잔치 마당',title='자료의 정리',sub='그림으로 한눈에! 그림그래프',ro=False,
      search='초등 3학년 2학기 6단원 자료의 정리 수학 게임 앱입니다. 그림그래프 알아보기, 내용 알기, 그림그래프로 나타내기, 자료를 조사하여 나타내기를 개념 익히기와 3D 용궁 잔치 마당 게임으로 배워요.',
      tabs=[('t','10명과 1명'),('h','100명과 10명')],advBg='#3a2468',isle=['0xf0d0c0','0xff8ab0'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','뒤죽 어둑시니','뒤죽 어둑시니 격파'),doctor='그림그래프 박사',
      says=['큰 그림부터 세어 봐!','작은 그림도 잊지 마!','표를 보고 차근차근!'],
      tips=[('그림그래프 알아보기','<b>큰 그림</b>과 <b>작은 그림</b>이 얼마인지 먼저 봐요!'),('그림그래프의 내용','<b>큰 그림의 수</b>부터 견주어 봐요!'),('그림그래프로 나타내기','10씩 묶어 큰 그림, 나머지는 작은 그림!'),('조사하여 나타내기','빠뜨리지 않게 <b>표시하며</b> 세어요!')],
      games=[('fire','펑펑 불꽃 그림그래프'),('tray','아슬아슬 잔칫상 나르기','top'),('boss','쿵덕쿵덕 널뛰기 대결','top')],
      files=['fire.js','tray.js','boss.js'],endless='fire',endT='무한 불꽃놀이',endD='끝없는 잔치 밤',endMsg='무한 불꽃놀이! 갈수록 자료가 까다로워져요. 하트는 3개예요.',endKey='fireBest',endUnit='판',
      bossMsg='뒤죽 어둑시니가 잔치 자료를 마구 섞었어요! 문제를 맞히고 널을 쿵 굴러 하늘로 날려요.',two='펑펑 불꽃 그림그래프, 오늘의 도전',stage=1,say=[(r'<p>펑펑 불꽃 그림그래프, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
