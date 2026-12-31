"""5학년 틀: 4학년 공통 조립(unit.make) 결과에 탐정단 화면·캐릭터를 갈아 끼운다"""
import os,re,unit
D=os.path.dirname(os.path.abspath(__file__))+'/';rd=lambda p:open(p,encoding='utf-8').read()
MAKER='''<div class="sheet" id="maker" hidden>
    <div class="shead"><label for="nameIn" class="nlab">이름</label><input id="nameIn" class="nameIn" maxlength="8" placeholder="이름을 지어 주세요" autocomplete="off"><span class="pill" style="font-size:15px;min-height:36px" data-icon="star"><span class="wStars">0</span></span></div>
    <div class="profs" id="profs"></div><div class="ctabs" id="ctabs"></div><div class="opts2" id="copts"></div>
    <div class="srow"><button class="gbtn ghost" id="mkDel" style="color:#5a5f8f;background:#ecebff;border-color:#e0e2f8;box-shadow:0 4px 0 #c9ccf5">지우기</button><button class="gbtn b" id="mkRnd">무작위</button><button class="gbtn g" id="mkDone">완료</button></div>
  </div>
  '''
def make(H,c):
    key=c['key'];n=c['n'];tag='%s · %d단원'%(c['term'],n)
    c=dict(c,pre_qs=rd(D+'q5.js'),pre_kit=rd(D+'kit5.js'),story=(rd(D+'story_a.js'),rd(D+'story_b.js')))
    h=unit.make(H,c)
    def R(a,b,k=1):
        nonlocal h
        q=h.count(a);assert q==k or(k==0 and q>0),(a[:100],q);h=h.replace(a,b)
    def cut(a,b,new):
        nonlocal h
        assert h.count(a)==1,(a[:80],h.count(a));i=h.index(a);j=h.index(b,i+len(a));h=h[:i]+new+h[j:]
    # 이름과 열쇠
    h=h.replace('4학년 1학기 · %d단원'%n,tag);R("const UNIT_KEY='4-1-%d'"%n,"const UNIT_KEY='%s'"%key);h=h.replace('DB.mapAt%d'%n,'DB.mapAt'+key.replace('-','_'))
    R('.asv{display:block;',rd(D+'style.css')+rd(D+'game5.css')+rd(H+'game.css')+'.asv{display:block;') if os.path.exists(H+'game.css') else None
    # 꾸미기 화면
    cut('<div class="sheet" id="maker" hidden>','<div class="modal" id="achModal"',MAKER)
    # 캐릭터 정보는 학년마다 따로: look5
    i=h.index('/* ================= 저장 (캐릭터·기록)');h=h[:i]+re.sub(r'\.look\b','.look5',h[i:])
    R("look:normLook({}),stars:0","look:normLook({}),look5:norm5({}),stars:0");R("DB.list.forEach(p=>{p.look5=normLook(p.look5);","DB.list.forEach(p=>{p.look5=norm5(p.look5,p.look);")
    R("name:'탐험가'+(n+1)","name:'탐정'+(n+1)")
    # 3D 엔진에 새 캐릭터
    R("V={setMood,se,","V={setMood,shell,bas,se,") if 'V={setMood,shell' not in h else None
    R("V.tex=k=>Gfx.tex(T,k);return V;}","V.tex=k=>Gfx.tex(T,k);G5(V,T);return V;}")
    R("function setMood(ch,m){const u=ch.userData;","function setMood(ch,m){const u=ch.userData;if(u.h5||u.bot)return mood5(ch,m);")
    R("function walkAnim(p,moving,t){","function walkAnim(p,moving,t){if(p.userData.h5||p.userData.bot)return walk5(p,moving,t);")
    cut("const Thumb=(()=>{","const PIMG=",'')
    h=re.sub(r"const GK=\{[^\n]*\n","const GK={rat:'mau',rabbit:'tori',monkey:'hoya',tiger:'hoya',bot:'bot',cat:'grim',bandi:'tori',mong:'mau',dol:'bot'};\n",h,1)
    h=re.sub(r"const GNAME=\{[^\n]*\n","const GNAME={tori:'토리',mau:'마우',hoya:'호야',bot:'또또',grim:'괴도 그믐'};\n",h,1);h=re.sub(r"const GTAG=\{[^\n]*\n","const GTAG={tori:'탐정단 단장',mau:'해커',hoya:'행동 대장',bot:'조수 로봇',grim:'맞수'};\n",h,1)
    # 저장보다 먼저 필요한 것들(norm5)
    i=h.index("/* ================= 저장 (캐릭터·기록)");h=h[:i]+'const TERM2=%d;\n'%(key[2]=='2')+rd(D+'../grade56/hero5.js')+rd(D+'adapt.js').split('/* 얼굴 사진 */')[0]+h[i:]
    cut("/* ================= 살아 움직이는 안내자","/* ================= 단원 설정",'const Thumb='+rd(D+'adapt.js').split('/* 얼굴 사진 */')[1].split('const Thumb=',1)[1]+'\n'+rd(D+'guide.js'))
    # 본부 · 사건판
    R("const unlocked=i=>DB.teacher||i===0||stageStars(me().id,STAGES[i-1].id)>0;","const unlocked=i=>nodeOpen(i);")
    C5='const C5=%s;\n'%__import__('json').dumps({k:c[k] for k in('endT','endD','endMsg','endKey','endUnit','bossMsg','says')}|{'endless':c['endless']},ensure_ascii=False)
    cut("/* ================= 로비 ================= */","/* ================= 배지",C5+rd(D+'hq.js'));cut("/* ================= 모험 지도 (3D)","/* ================= 게임 준비",rd(D+'board.js'))
    h=re.sub(r"mcv:\{one:'orbit'[^}]*\}","mcv:{one:'map',pan:1,yaw:.55,zoom:[.6,2.4],el:[-15,55]}",h,1);h=re.sub(r"lc:\{one:'tilt'[^}]*\}","lc:{one:'tilt',yaw:0,zoom:[.6,1.6],el:[-4,40]}",h,1)
    R("Gfx.ENV.lock=" if 'Gfx.ENV.lock=' in h else "const Orbit=(()=>{","Gfx.ENV.hq={top:0x0c0d33,mid:0x5a3a8e,bot:0x1a1440,disc:0,discD:[.42,.34,-1],stars:1,cloud:.35,hemi:[0xfff0e0,0x5a4488,.74],sunC:0xffe4bc,sunI:.62,sun:[-5,12,9],fog:[0x3a2a70,26,80],reach:15};\nconst Orbit=(()=>{")
    # 음악: 살금살금 탐정 가락
    h=re.sub(r"    lobby:\{bpm:96[^\n]*\n","    lobby:{bpm:112,ch:[[57,60,64],[53,57,60],[50,53,57],[52,56,59]],drum:{k:[0,8],s:[4,12],h:[2,6,7,10,14,15]},bass:[0,3,4,7,8,11,12,14],arp:[2,3,7,10,11,15],arpW:'triangle',arpO:12},\n",h,1)
    h=re.sub(r"    game:\{bpm:124[^\n]*\n","    game:{bpm:126,ch:[[57,60,64],[55,59,62],[53,57,60],[52,56,59]],drum:{k:[0,6,8],s:[4,12],h:[0,2,4,6,8,10,12,14]},bass:[0,2,3,6,8,10,11,14],arp:[0,3,6,10,13],arpW:'square',arpO:12,lead:1},\n",h,1)
    R("Music.play('lobby');}\naddEventListener('hashchange',route);","{window.MUSR=1;Music.play('lobby');}}\naddEventListener('hashchange',route);")
    # 말 바꾸기
    for a,b in [('<span>탐험대 이야기</span>','<span>사건 접수</span>'),('aria-label="탐험대 이야기"','aria-label="사건 접수"'),('aria-label="탐험 지도"','aria-label="사건판"'),('aria-label="지도로"','aria-label="사건판으로"'),('aria-label="로비로"','aria-label="본부로"'),('>지도로</button>','>사건판으로</button>'),('>로비로</button>','>본부로</button>'),('data-go="lobby">로비</button>','data-go="lobby">본부</button>'),("'탐험 시작!'","'수사 시작!'"),('탐험대 이야기를 들었어요','사건을 접수했어요'),("${tot?'이어서':'탐험'} 시작!","${tot?'이어서':'수사'} 시작!"),("'모험 지도로'","'사건판으로'"),('지도로 가기','사건판으로'),('함께하는 탐험','함께하는 수사'),('누가 탐험할까요?','누가 수사할까요?'),('새 탐험가','새 탐정'),(" · 황금 탐험가 의상 열림",""),('단원 탐험 <small>','단원 수사 <small>'),('<b id="meName">탐험가</b>','<b id="meName">탐정</b>'),('십이지 탐험대','십이지 탐정단')]:
        assert a in h,a;h=h.replace(a,b)
    h=re.sub(r"const RANK=\[\[0,.*?\]\];","const RANK=[[0,'수습 탐정'],[10,'새내기 탐정'],[25,'눈치 빠른 탐정'],[45,'베테랑 탐정'],[70,'명탐정'],[100,'전설의 명탐정']];",h,1)
    R('<span style="--i:4">험</span><span style="--i:5">대</span>','<span style="--i:4">정</span><span style="--i:5">단</span>')
    for g in c['say']:h=re.sub(*g,h)
    # 오프닝 도우미: 새 캐릭터의 표정
    R("ex(m,E,Mo){const u=m.userData,","ex(m,E,Mo){if(m.userData.h5)return mood5(m,E);const u=m.userData,")
    if key[2]=='2':h=h.replace('look5','look52').replace('norm5(p.look52,p.look)','norm5(p.look52||p.look5,p.look)')
    R("if(prev==='adv'&&v!=='adv')MapV.hide();","if(prev==='adv'&&v!=='adv')MapV.hide();document.body.dataset.view=v;")
    return h
