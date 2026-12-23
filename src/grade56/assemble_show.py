"""5·6학년 캐릭터 예시 화면: python3 src/grade56/assemble_show.py 출력파일"""
import base64,re,sys,os
D=os.path.dirname(os.path.abspath(__file__));U=D+'/../unit1/';rd=lambda p:open(p,encoding='utf-8').read()
font='\n'.join(l for l in rd(D+'/../hub/hub.html').split('\n') if '@font-face' in l)
font=re.sub(r'url\(@LIB@(fonts/[^)]+)\)',lambda m:'url(data:font/woff2;base64,'+base64.b64encode(open(D+'/../../lib/'+m[1],'rb').read()).decode()+')',font)
h=rd(D+'/show.html').replace('@@FONT@@',font)+''.join(rd(U+f) for f in ['d_core.js','d5_gfx.js','d7_orbit.js','d6_spirit.js'])+rd(D+'/hero5.js')+rd(D+'/show.js')
h=h.replace('V={setMood,se,','V={setMood,shell,se,');assert 'setMood,shell,se' in h
open(sys.argv[1],'w',encoding='utf-8').write(h);js='\n'.join(re.findall(r'<script>([\s\S]*?)</script>',h));open('/tmp/chk56.js','w').write(js)
sys.exit(os.system('node --check /tmp/chk56.js'))
