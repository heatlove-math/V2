import os
import g5
SKY="{top:0x1a0f3a,mid:0x7a3a80,bot:0x2a1240,disc:0,stars:.9,cloud:.3,hemi:[0xffffff,0x6a4488,.84],sunC:0xffe4cc,sunI:.6,sun:[-4,9,6],fog:[0x4a2260,24,72]}"
def build():
    return g5.make(os.path.dirname(os.path.abspath(__file__))+'/',dict(key='5-2-3',term='5학년 2학기',n=3,name='사라진 가면 반쪽',title='합동과 대칭',sub='접고, 돌리고, 포개 봐!',ro=False,
      search='초등 5학년 2학기 3단원 합동과 대칭 수학 게임 앱입니다. 도형의 합동, 선대칭도형, 점대칭도형과 그 성질을 개념 파일과 3D 가면 무도회 게임으로 배워요.',
      tabs=[('cg','포개기'),('ln','접어 보기'),('pt','반 바퀴 돌리기')],advBg='#4a2260',isle=['0xb070c0','0xffc94a'],lobbySky=SKY,mapSky=SKY,
      guides=['tori','mau','bot'],villain=('grim','괴도 그믐','괴도 체포'),doctor='합동과 대칭 박사',
      says=['모양과 크기가 같으면 합동!','접어서 겹치면 선대칭!','반 바퀴 돌려 겹치면 점대칭!'],
      tips=[('도형의 합동','<b>크기</b>까지 같은지 꼭 확인해!'),('합동인 도형의 성질','<b>대응변과 대응각</b>을 먼저 찾아!'),('선대칭도형','머릿속으로 <b>접어</b> 봐!'),('대칭축의 수','<b>비스듬한 축</b>도 잊지 마!'),('선대칭도형의 성질','대칭축까지의 <b>거리</b>가 같아!'),('점대칭도형','책을 <b>거꾸로</b> 들고 봐!'),('점대칭도형의 성질','중심을 지나 <b>같은 거리</b>만큼!'),('두 대칭 구별하기','<b>접기</b>와 <b>돌리기</b>를 둘 다 해 봐!')],
      games=[('glass','색유리 수리공'),('dance','거울 무도회','top'),('boss','거울 문 결투','top')],
      files=['glass.js','dance.js','boss.js'],endless='dance',endT='무한 무도회',endD='끝나지 않는 춤',endMsg='무한 무도회! 6번 맞출 때마다 새로운 홀이 나타나요. 하트는 3개예요.',endKey='danceBest',endUnit='번',
      bossMsg='괴도가 도형 카드를 던져요! 선대칭인지 점대칭인지 가려내 알맞은 거울 문으로 보내요.',two='거울 무도회, 오늘의 도전',stage=1,say=[(r'<p>거울 무도회, 오늘의 도전[^<]*</p>','<p>게임과 오늘의 도전에서 문제를 풀면 유형별 실력이 여기에 나타나요!</p>')]))
