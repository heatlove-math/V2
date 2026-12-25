"""3학년 구상안: python3 assemble3.py 출력"""
import base64,re,sys,os
# python3 assemble3.py 출력 studio → 꾸미기방, 그냥 쓰면 콘셉트 비교 화면
ST=len(sys.argv)>2
D=os.path.dirname(os.path.abspath(__file__));U=D+'/../unit1/';rd=lambda p:open(p,encoding='utf-8').read()
s56=rd(D+'/../grade56/show.html');core0=rd(U+'d_core.js')
font='\n'.join(l for l in rd(D+'/../hub/hub.html').split('\n') if '@font-face' in l)
font=re.sub(r'url\(@LIB@(fonts/[^)]+)\)',lambda m:'url(data:font/woff2;base64,'+base64.b64encode(open(D+'/../../lib/'+m[1],'rb').read()).decode()+')',font)
gf=rd(U+'d5_gfx.js')
h=rd(D+('/studio.html' if ST else '/show3.html')).replace('@@FONT@@',font)+''.join([core0,gf,rd(U+'d7_orbit.js'),rd(U+'d6_spirit.js'),*([] if ST else [rd(D+'/../grade56/hero5.js')]),*[rd(D+'/'+f+'.js') for f in ('dokitem','dokact','dok','dokset')],rd(D+('/studio.js' if ST else '/show3.js'))])
h=h.replace('V={setMood,se,','V={setMood,shell,se,')
h+='\n}</script></body></html>\n' if 1 else '\n</body></html>\n'
open(sys.argv[1],'w',encoding='utf-8').write(h);print(len(h)//1024,'KB',h.count('<script'),h.count('</script>'))
