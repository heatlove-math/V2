"""십이지 탐험대 빌드: python3 src/build.py
src/ 의 조각을 합쳐 4-1-1/index.html, 4-1-2/index.html 을 만든다."""
import os,re,subprocess,sys,tempfile
S=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(S);sys.path.insert(0,S+'/unit2');sys.dont_write_bytecode=True
U1='a_head.html b_screens.html c_games.html j_man.html k_fish.html k_bell.html k_tower.html n_title.html d_core.js d5_gfx.js d7_orbit.js d6_spirit.js l_guide.js l2_hero.js e_app.js j_man.js k_fish.js k_bell.js k_tower.js m_admin.js f_dungeon.js g_snake.js h_boss.js n_intro.js n_title.js i_route.js'.split()
CDN='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'
def save(name,h):
    assert h.count(CDN)==1;h=h.replace(CDN,'../lib/three.min.js')
    # 다른 단원으로 가는 길
    a='<button class="tskip" id="tSkip">';assert h.count(a)==1;h=h.replace(a,'<a class="thome" href="../">단원 고르기</a>'+a)
    a='</head>' if '</head>' in h else '<body>';h=h.replace(a,'<style>.thome{position:absolute;left:14px;top:calc(var(--sat,0px) + 12px);z-index:6;font-family:Jua;font-size:17px;color:#fff;background:#0006;border:2px solid #fff6;border-radius:999px;padding:6px 16px;text-decoration:none}</style>'+a,1)
    os.makedirs(ROOT+'/'+name,exist_ok=True);open(ROOT+'/'+name+'/index.html','w',encoding='utf-8').write(h)
    js='\n'.join(re.findall(r'<script>([\s\S]*?)</script>',h));p=os.path.join(tempfile.gettempdir(),'chk_'+name+'.js');open(p,'w',encoding='utf-8').write(js)
    try:e=subprocess.run(['node','--check',p],capture_output=True,text=True).stderr
    except FileNotFoundError:e='(node 없음: 문법 검사 건너뜀)'
    print(name,e[:900] or 'OK',len(h))
save('4-1-1',''.join(open(S+'/unit1/'+f,encoding='utf-8').read() for f in U1))
import assemble
save('4-1-2',assemble.build())

# 첫 화면(단원 하늘섬): 그림 엔진만 가져와 만든다
def hub():
    rd=lambda p:open(S+'/'+p,encoding='utf-8').read()
    h=rd('hub/hub.html')+''.join(rd('unit1/'+f) for f in ['d_core.js','d5_gfx.js','d7_orbit.js','d6_spirit.js'])+rd('hub/hub.js')+'document.fonts&&document.fonts.load?Promise.race([Promise.all([document.fonts.load("40px Jua","가1"),document.fonts.load("40px Jua","억")]),new Promise(r=>setTimeout(r,1500))]).then(Hub.start,Hub.start):Hub.start();\n}\n</script>\n</body>\n</html>\n'
    assert h.count(CDN)==1;h=h.replace(CDN,'lib/three.min.js');open(ROOT+'/index.html','w',encoding='utf-8').write(h)
    p=os.path.join(tempfile.gettempdir(),'chk_hub.js');open(p,'w',encoding='utf-8').write('\n'.join(re.findall(r'<script>([\s\S]*?)</script>',h)))
    try:e=subprocess.run(['node','--check',p],capture_output=True,text=True).stderr
    except FileNotFoundError:e=''
    print('첫 화면',e[:900] or 'OK',len(h))
hub()
