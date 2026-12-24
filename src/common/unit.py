"""4단원부터 쓰는 공통 조립: 2단원까지 고쳐진 화면·틀(u2.S)을 물려받아 단원 설정(cfg)대로 갈아 끼운다."""
import re,os
import u2 as base
C=os.path.dirname(os.path.abspath(__file__))+'/'
def make(H,c):
    rd=lambda f:open(H+f,encoding='utf-8').read();rc=lambda f:open(C+f,encoding='utf-8').read();S=dict(base.S)
    def R(f,a,b,n=1):
        k=S[f].count(a);assert k==n or(n==0 and k>0),(f,a[:110],k);S[f]=S[f].replace(a,b)
    def cut(f,a,b,new):
        s=S[f];i=s.index(a);j=s.index(b,i);S[f]=s[:i]+new+s[j:]
    n=c['n']
    R('a_head.html','십이지 탐험대 · 각도</title>','십이지 탐험대 · %s</title>'%c['title'])
    S['a_head.html']=re.sub(r'<meta name="claude:search" content="[^"]*"','<meta name="claude:search" content="%s"'%c['search'],S['a_head.html'])
    R('b_screens.html','<small>4학년 1학기 · 2단원</small><h1>각도 왕국</h1>','<small>4학년 1학기 · %d단원</small><h1>%s</h1>'%(n,c['name']))
    R('b_screens.html','2단원 각도 왕국<small','%d단원 %s<small'%(n,c['name']))
    R('b_screens.html','<small>2단원</small><h1>각도</h1>','<small>%d단원</small><h1>%s</h1>'%(n,c['title']))
    cut('b_screens.html','<button data-m="prot"','</div>',''.join('<button data-m="%s" aria-pressed="%s">%s</button>'%(k,'true' if i==0 else 'false',t) for i,(k,t) in enumerate(c['tabs'])))
    if not c.get('toolSvg'):R('b_screens.html','<svg id="tSvg" class="msv" viewBox="0 0 340 245"></svg>','')
    R('b_screens.html','#adv{background:#f0c4e0}','#adv{background:%s}'%c['advBg'])
    R('b_screens.html','.asv{display:block;',open(C+'../unit3/style.css',encoding='utf-8').read().split('/*3단원만*/')[0]+rc('style.css')+rd('style.css')+'.asv{display:block;')
    R('j_man.html','1차시 · 각의 크기 비교</h2>','개념 탐구</h2>')
    R('d_core.js',base.rd(base.U+'ang.js'),rc('q_core.js')+c.get('pre_qs','')+rd('qs.js'))
    R('d_core.js',"const UNIT_KEY='4-1-2'","const UNIT_KEY='4-1-%d'"%n)
    R('d_core.js',"v==='clock'?'tower':","v==='%s'?'tower':"%c['endless'])
    g=S['d5_gfx.js'];g=re.sub(r"    lobby:\{.*?\n","    lobby:"+c['lobbySky']+",\n",g,1);g=re.sub(r"    map:\{.*?\n","    map:"+c['mapSky']+",\n",g,1);S['d5_gfx.js']=g
    R('d6_spirit.js',"const GK={rat:'ari',rabbit:'sora',monkey:'semo',bandi:'ari',mong:'sora',dol:'semo'};","const GK={rat:'%s',rabbit:'%s',monkey:'%s',bandi:'%s',mong:'%s',dol:'%s'};"%(tuple(c['guides'])*2))
    # 로비·지도 꾸밈은 단원의 World 가 맡는다
    i=S['e_app.js'].index("const fl=[P.isle(");j=S['e_app.js'].index("];",i)+2;S['e_app.js']=S['e_app.js'][:i]+"const fl=World.lobby({T,v,scene});"+S['e_app.js'][j:]
    R('e_app.js',"fx=v.fxSystem(scene);{const P=v.props,Ln=NODES.length*5.3,cg=new T.Group();scene.add(cg);","fx=v.fxSystem(scene);{const P=v.props,Ln=NODES.length*5.3,cg=new T.Group();scene.add(cg);World.map({T,v,scene},Ln,cg);")
    R('e_app.js',"for(let i=0;i<34;i++){const s=i%2?1:-1;P.cloud(cg,s*(3+Math.random()*9),-7-Math.random()*4,6-i/34*(Ln+22),1.3+Math.random()*1.5,[0xffffff,0xf2f6ff,0xffeef8][i%3]);}","")
    cut('e_app.js',"for(let i=0;i<14;i++){const s=i%2?1:-1;const g=P.isle(scene,","Bake.stat(T,cg,18);","")
    R('e_app.js',"[P.tree,P.pine,P.tree][i%3](dg,q*1.75,-.75,.5+(i%2)*.12,[0x4fc46a,0x2fa58a,0xff9fc8][i%3],-.16);","World.node({T,v,scene},dg,q,i);")
    R('e_app.js',"toon(on?0xb08058:0x8f97b5)","toon(on?%s:0x8f97b5)"%c['isle'][0]);R('e_app.js',"toon(on?0x7ad46c:0xa9b3cc)","toon(on?%s:0xa9b3cc)"%c['isle'][1])
    R('e_app.js',"UINFO={n:2,tag:'4학년 1학기 · 2단원',name:'각도 왕국',sub:'벌어진 만큼 커지는 각도의 세계로!'}","UINFO={n:%d,tag:'4학년 1학기 · %d단원',name:'%s',sub:'%s'}"%(n,n,c['name'],c['sub']))
    for f in ['e_app.js','n_title.js','m_admin.js']:S[f]=S[f].replace('DB.mapAt2','DB.mapAt%d'%n)
    app=rd('app.js');part=lambda k:app.split('/*@%s*/'%k)[1].split('/*@')[0]
    cut('e_app.js','const LINES=[','const ICON=',part('LINES'));cut('e_app.js','const STAGES=[','const SERIES=',part('STAGES'))
    R('e_app.js','나는 ${n}! 각도 왕국으로 가 보자!','나는 ${n}! %s로 가 보자!'%c['name'] if c['ro'] else '나는 ${n}! %s으로 가 보자!'%c['name'])
    R('e_app.js',"'직각은 90°, 직선은 180°!','변이 길다고 큰 각이 아니야!'",','.join("'%s'"%s for s in c['says']))
    vi=c['villain'];S['e_app.js']=S['e_app.js'].replace('삐딱이 대장',vi[1]).replace('각도 박사',c['doctor'])
    cut('e_app.js',"  const TIP=new Proxy(",'\n',"  const TIP=new Proxy({},{get:(o,k)=>({%s}[k]||'천천히 다시 읽어 봐!')});"%','.join("'%s':'%s'"%t for t in c['tips']))
    a=S['e_app.js'];i=a.index(" ['concept',");j=a.index(" ['boss',",i);S['e_app.js']=a[:i]+part('ACH').strip('\n')+'\n'+a[j:]
    S['e_app.js']=S['e_app.js'].replace('대장 격파',vi[2])
    a=S['e_app.js'];i=a.index('  function celebrate(');cel=a[i:a.index('  const knob=',i)]
    i=a.index('/* ================= 개념 도구함: 각도기');S['e_app.js']=a[:i]+rd('tool.js').replace('  /*CELEBRATE*/\n',cel)
    R('e_app.js',"    else if(type==='ang'||",part('ICONS').strip('\n')+"\n    else if(type==='ang'||")
    R('e_app.js',"v.villain('bbidak');s.scale","v.villain('%s');s.scale"%vi[0])
    R('e_app.js',"<i>${'가나다'[i]}</i>${esc(o)}</button>`).join('')}</div><div id=\"dexp\">","<i>${'가나다라'[i]}</i>${o}</button>`).join('')}</div><div id=\"dexp\">",2)
    S['e_app.js']=S['e_app.js'].replace("정답: ${esc(q.opts[q.ans])}","정답: ${optTxt(q,q.ans)}").replace("정답: <b>${esc(q.opts[q.ans])}</b>","정답: <b>${optTxt(q,q.ans)}</b>")
    G=c['games'];ids=[g[0] for g in G]
    R('i_route.js',"'glide','rail','clock','cannon','magic','boss','endless'],GAMES={glide:Glide,rail:Rail,clock:Clock,cannon:Cannon,magic:Magic,boss:Boss}",','.join("'%s'"%x for x in ids)+",'endless'],GAMES={"+','.join('%s:%s'%(x,x.capitalize()) for x in ids)+'}')
    S['i_route.js']=re.sub(r"function boot\(d\)\{Object\.values\(PR\).*?\}\)\);","function boot(d){",S['i_route.js'],1)
    R('m_admin.js',"'glide','rail','clock','cannon','magic','boss','intro'",','.join("'%s'"%x for x in ids)+",'intro'")
    R('e_app.js',"location.hash='clock';}","location.hash='%s';}"%c['endless'])
    R('e_app.js',"t:'무한 시계탑',d:'보너스 · 끝없이 오르기'","t:'%s',d:'보너스 · %s'"%(c['endT'],c['endD']))
    S['e_app.js']=re.sub(r"endless:`무한 시계탑![^`]*`","endless:`%s 최고 ${(p.stats&&p.stats.%s)||0}%s`"%(c['endMsg'],c['endKey'],c['endUnit']),S['e_app.js'])
    S['e_app.js'],k=re.subn(r"boss:'친구와 힘을 모아 줄을[^']*'","boss:'%s'"%c['bossMsg'],S['e_app.js']);assert k==1
    for f in ['e_app.js','n_title.js']:S[f]=S[f].replace('무한 시계탑',c['endT']).replace('towerBest',c['endKey'])
    S['n_title.js']=S['n_title.js'].replace('||0}층','||0}'+c['endUnit']).replace('구름 활공, 각 열차',c['two'])
    # 오프닝 무대
    if c.get('stage'):
        i=S['n_title.js'].index("    const wild=!INTRO.cave;");j=S['n_title.js'].index("    ready=true;resize();return true;}",i);S['n_title.js']=S['n_title.js'][:i]+"    Bake.stat(T,st);\n"+S['n_title.js'][j:]
        R('n_title.js',"road.position.y=.0;sc.add(road);","");R('n_title.js',"rk.position.y=-6.2;sc.add(rk);","rk.position.y=-6.2;sc.add(rk);INTRO.stage&&INTRO.stage({T,v,sc,gr,rk});")
    for f in ['e_app.js','n_title.js','b_screens.html','j_man.html']:
        for w in ['각도 왕국','삐딱','시계탑','구름 활공']:
            for m in re.finditer(w,S[f]):print('  남은 2단원 말:',n,f,S[f][max(0,m.start()-40):m.start()+40].replace('\n',' '))
    tg=base.tg;TG=''.join(tg(g[0],g[1],*g[2:]) for g in G)
    H_=''.join(S[f] for f in 'a_head.html b_screens.html c_games.html j_man.html k_fish.html k_bell.html n_title.html'.split())+TG+S['d_core.js']+S['d5_gfx.js']+open(C+'../unit3/kit.js',encoding='utf-8').read()+c.get('pre_kit','')+rd('kit.js')+S['d7_orbit.js']+S['d6_spirit.js']+S['d8_icons.js']+S['l_guide.js']+S['l2_hero.js']+S['e_app.js']+rc('man_core.js')+(c['story'][0]+rd('scene.js')+c['story'][1] if 'story' in c else '')+rd('man.js')+S['m_admin.js']+base.rd(base.U+'turn.js')+''.join(rd(f) for f in c['files'])+rd('intro.js')+S['n_title.js']+S['i_route.js']
    # 2학기: 이름·저장 열쇠를 바꾼다
    if 'key' in c and 'term' in c and c['term'].startswith('4학년'):
        H_=H_.replace('4학년 1학기 · %d단원'%n,'%s · %d단원'%(c['term'],n)).replace("const UNIT_KEY='4-1-%d'"%n,"const UNIT_KEY='%s'"%c['key']).replace('DB.mapAt%d'%n,'DB.mapAt'+c['key'].replace('-','_'))
        H_=re.sub(r"const SERIES=\[[^\]]*\]","const SERIES=['1 분수의 덧셈과 뺄셈','2 삼각형','3 소수의 덧셈과 뺄셈','4 사각형','5 꺾은선그래프','6 다각형']",H_,1);assert c['key'] in H_
        for a,b in c.get('say',[]):
            assert re.search(a,H_),a;H_=re.sub(a,b,H_)
    return H_
