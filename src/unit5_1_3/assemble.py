import os
import g5
SKY="{top:0x160a36,mid:0x6a3a9e,bot:0x241250,disc:0,stars:1,cloud:.35,hemi:[0xffffff,0x5a4a98,.8],sunC:0xffe4bc,sunI:.6,sun:[-4,9,6],fog:[0x4a2a7a,24,70]}"
def build():
    return g5.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='5-1-3',term='5학년 1학기',n=3,name='수상한 복제 기계',title='규칙과 대응',sub='숨은 규칙을 찾아 기계를 멈춰라!',ro=False,
      search='초등 5학년 1학기 3단원 규칙과 대응 수학 게임 앱입니다. 두 양 사이의 대응 관계를 표와 식으로 나타내는 방법을 개념 파일과 3D 탐정 게임으로 배워요.',
      tabs=[('mc','규칙 기계'),('cp','두 규칙 견주기')],advBg='#241250',isle=['0x9a7ad0','0xff8a5a'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','괴도 그믐','괴도 체포'),doctor='대응 관계 박사',
      says=['표를 세로로 봐!','모든 칸에 맞는 규칙을 찾아!','식 하나면 뭐든 구할 수 있어!'],
      tips=[('표에서 규칙 찾기','위 수가 아래 수로 <b>어떻게</b> 변했는지 세로로 봐!'),('거꾸로 구하기','규칙을 찾고 <b>반대로</b> 계산해!'),('관계 말하기','고른 말이 <b>모든 칸</b>에 맞는지 넣어 봐!'),('식으로 나타내기','□와 △ 자리에 <b>표의 수</b>를 넣어 확인해!'),('식으로 구하기','□ 자리에 수를 <b>그대로</b> 넣어 봐!'),('생활 속 문제','하나일 때 <b>몇 개씩</b>인지, 늘 <b>얼마 차이</b>인지 찾아!')],
      games=[('runner','복제 공장 탈출','top'),('decode','규칙 해독실'),('cargo','한밤의 배달','top'),('boss','분신 괴도 찾기','top')],
      files=['runner.js','decode.js','cargo.js','boss.js'],endless='runner',endT='무한 탈출',endD='끝없는 복제 공장',endMsg='무한 탈출! 공을 6개 잡을 때마다 새로운 구역이 나타나고 점점 빨라져요. 하트는 3개예요.',endKey='runBest',endUnit='개',
      bossMsg='괴도가 여섯 명으로 늘었어요! 규칙에 안 맞는 카드를 든 진짜 괴도를 찾아 그물을 쏴요.',two='복제 공장 탈출, 오늘의 도전',stage=1,say=[(r'<p>복제 공장 탈출, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
