"""학년별 게임 로고(제목 화면)와 단원 제목 글자: 글꼴 모양을 그림 길로 바꿔 넣으므로 글꼴을 따로 내려받지 않는다"""
import os,math
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
F=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'fonts');_c={}
def font(n):
    if n not in _c:
        t=TTFont(F+'/%s-korean-400-normal.woff2'%n);_c[n]=(t.getGlyphSet(),t.getBestCmap(),t['hmtx'])
    return _c[n]
def glyph(n,ch,size,skew=0):
    # 글자 하나: 가운데가 (0,0)인 길과 너비
    gs,cm,_=font(n);g=gs[cm[ord(ch)]];b=BoundsPen(gs);g.draw(b);x0,y0,x1,y1=b.bounds;k=size/1000;cx=(x0+x1)/2;cy=380
    p=SVGPathPen(gs,ntos=lambda v:('%.1f'%v).rstrip('0').rstrip('.'));g.draw(TransformPen(p,(k,0,k*skew,-k,-cx*k-cy*k*skew,cy*k)));return p.getCommands(),(x1-x0)*k
grad=lambda i,st,a='x1="0" y1="0" x2="0" y2="1"':f'<linearGradient id="{i}" {a}>'+''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in st)+'</linearGradient>'
star=lambda x,y,r,c='#fff',w=.2:f'<path fill="{c}" d="M'+'L'.join(f'{x+(r if i%2==0 else r*w)*math.cos(i*math.pi/4):.1f} {y+(r if i%2==0 else r*w)*math.sin(i*math.pi/4):.1f}' for i in range(8))+'Z"/>'
TH={
'3':dict(f='bagel-fat-one',t='도깨비',ink='#35103f',ex='#8a1f63',rim=[(0,'#fffdf0'),(1,'#ffe3a8')],face=[[(0,'#fff68a'),(.55,'#ffcf2e'),(1,'#ff9a1a')],[(0,'#ffe27a'),(.5,'#ff9a35'),(1,'#f2551f')],[(0,'#ffc2d6'),(.5,'#ff6d9c'),(1,'#d92a72')]],top=[(0,'#ffffff'),(1,'#ffe9c4')],pose=[(-7,8,1),(2,-10,1.08),(7,8,1)]),
'4':dict(f='bagel-fat-one',t='탐험대',ink='#1c1a52',ex='#0f6b5c',rim=[(0,'#ffffff'),(1,'#fff0b8')],face=[[(0,'#f4ff9a'),(.5,'#8fe04a'),(1,'#25a457')],[(0,'#fff8a0'),(.5,'#ffd02e'),(1,'#f59a14')],[(0,'#b8fff0'),(.5,'#3fd6d0'),(1,'#1689c4')]],top=[(0,'#ffffff'),(1,'#d6f3ff')],pose=[(-5,7,1),(0,-8,1.06),(5,7,1)]),
'5':dict(f='black-han-sans',t='탐정단',ink='#15133a',ex='#5a2a12',rim=[(0,'#ffe9a0'),(.5,'#d98f1f'),(1,'#ffdf8a')],face=[[(0,'#fffef2'),(.46,'#ffe28a'),(.52,'#f4b02c'),(1,'#ffd667')]]*3,top=[(0,'#ffffff'),(1,'#ffe6b0')],pose=[(-3,3,1),(0,-4,1.1),(3,3,1)]),
'6':dict(f='black-han-sans',t='우주함대',ink='#081038',ex='#123f9a',rim=[(0,'#8ffcff'),(1,'#1f9cff')],face=[[(0,'#ffffff'),(.44,'#cfeaff'),(.5,'#4b83d6'),(.56,'#9fd6ff'),(1,'#f6feff')]]*4,top=[(0,'#ffffff'),(1,'#a8f0ff')],pose=[(0,0,1)]*4,skew=.16)}
def orn(g,w,p):
    # 뒤 장식, 앞 장식: 글자 줄 가운데가 (0,0), 반너비 w
    I=TH[g]['ink'];o=f'stroke="{I}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"'
    if g=='3':
        club=f'<g transform="translate({w+44} -44) rotate(38)"><path {o} fill="url(#{p}wd)" d="M-15 118L-13 40C-34 24-42-30-34-74C-28-112 28-112 34-74C42-30 34 24 13 40L15 118Q0 128-15 118Z"/><rect x="-16" y="58" width="32" height="15" rx="6" fill="#ffd23f" {o.replace("8","5",1)}/>'+''.join(f'<path fill="#ffe9a8" stroke="{I}" stroke-width="4" d="M{x-9} {y+7}L{x} {y-10}L{x+9} {y+7}Z"/>' for x,y in((-14,-66),(14,-56),(-12,-26),(14,-14),(0,-90)))+'</g>'
        fl=lambda x,y,s:f'<g transform="translate({x} {y}) scale({s})"><path {o} fill="url(#{p}fl)" d="M0 42C-34 42-40 6-20-14C-16-2-8-2-8-14C-10-34 2-50 16-58C12-38 38-26 34 8C32 30 18 42 0 42Z"/><path fill="#eaffff" d="M0 34C-15 34-18 16-6 4C-4 12 4 10 4 0C14 8 18 34 0 34Z"/></g>'
        horn=lambda x,y,r:f'<g transform="translate({x} {y}) rotate({r})"><path {o} fill="#ffe27a" d="M-17 20C-15-10-6-30 6-42C14-26 19 0 17 20Q0 28-17 20Z"/><path d="M-12 4Q2 10 15 2M-7-12Q3-8 12-14" fill="none" stroke="#e08a1a" stroke-width="6" stroke-linecap="round"/></g>'
        return club+horn(-44,-124,-22)+horn(46,-126,22)+fl(-w-24,30,.95)+fl(-w+8,-88,.55),star(w-40,-70,20)+star(-w+50,50,14)
    if g=='4':
        cp=f'<g transform="translate({w-6} -92) scale(.92)"><circle r="66" fill="url(#{p}go)" {o}/><circle r="48" fill="#1f2f7a" stroke="{I}" stroke-width="5"/>'+''.join(f'<path d="M0-46V-37" stroke="#fff6c8" stroke-width="5" stroke-linecap="round" transform="rotate({a})"/>' for a in range(0,360,45))+'<g transform="rotate(28)"><path d="M0-40L12 0H-12Z" fill="#ff5470"/><path d="M0 40L12 0H-12Z" fill="#fff"/></g><circle r="7" fill="#ffd23f"/></g>'
        cr=lambda x,y,s,a:f'<g transform="translate({x} {y}) scale({s})">'+''.join(f'<g transform="translate({dx} 0) rotate({r})"><path {o} fill="url(#{p}{c})" d="M-15 30L-19-22L0-54L19-22L15 30Z"/><path d="M-19-22L0-10L19-22M0-10V28" fill="none" stroke="#ffffff90" stroke-width="4"/></g>' for dx,r,c in a)+'</g>'
        return cp+cr(-w-30,46,1.1,((-16,-24,'c1'),(16,8,'c2')))+cr(w+32,46,1.1,((16,24,'c2'),(-16,-8,'c1'))),star(-w+36,-64,18)+star(w-26,44,14)
    if g=='5':
        lens=f'<g transform="translate({w+20} 30)"><path d="M34 40L86 98" stroke="{I}" stroke-width="38" stroke-linecap="round"/><path d="M36 42L84 96" stroke="url(#{p}hd)" stroke-width="23" stroke-linecap="round"/><circle r="55" fill="#bff0ffcc" stroke="{I}" stroke-width="27"/><circle r="55" fill="none" stroke="url(#{p}rim)" stroke-width="14"/><path d="M-32-12A34 34 0 0 1-6-34" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-8 24l12 12l24-34" stroke="none" fill="none"/></g>'
        hat=f'<g transform="translate({-w+22} -108) rotate(-17)"><path {o} fill="url(#{p}ht)" d="M-44 12C-46-36-30-56-12-48Q0-42 12-48C30-56 46-36 44 12Z"/><path d="M-45 2Q0 18 45 2L45 14Q0 32-45 14Z" fill="#7a1f2f" stroke="{I}" stroke-width="5"/><path {o} fill="url(#{p}ht)" d="M-78 14Q0 44 78 14Q74 36 0 42Q-74 36-78 14Z"/></g>'
        fp=''.join(f'<g transform="translate({x} {y}) rotate({r})" fill="#ffe28a" opacity=".9"><ellipse rx="9" ry="13"/><ellipse cy="19" rx="6" ry="5"/></g>' for x,y,r in((-w-34,64,30),(-w-50,28,18)))
        return fp+lens,hat+star(w-60,-66,19)+star(-w+70,56,12)
    ring=f'<g transform="rotate(-9)"><ellipse rx="{w+66}" ry="100" fill="none" stroke="{I}" stroke-width="24"/><ellipse rx="{w+66}" ry="100" fill="none" stroke="url(#{p}or)" stroke-width="12"/></g>'
    wing=lambda s:f'<g transform="scale({s} 1)"><path {o} fill="url(#{p}wg)" d="M{w-10}-74L{w+92}-104L{w+66}-70L{w+80}-66L{w+48}-38L{w+58}-34L{w+10}-14Z"/></g>'
    pl=f'<g transform="translate({w+44} -58)"></g>'
    em=f'<g transform="translate(0 -104)"><path {o} fill="url(#{p}wg)" d="M-96 6L-40-16L-30 22L-70 24Z M96 6L40-16L30 22L70 24Z"/><path {o} fill="url(#{p}or)" d="M0-52L36-28V10Q30 34 0 48Q-30 34-36 10V-28Z"/>'+star(0,-3,27,'#fff',.36)+'</g>'
    fr=f'<g transform="rotate(-9)"><path d="M{-w-66} 0A{w+66} 100 0 0 0 {w+66} 0" fill="none" stroke="{I}" stroke-width="24"/><path d="M{-w-66} 0A{w+66} 100 0 0 0 {w+66} 0" fill="none" stroke="url(#{p}or)" stroke-width="12"/><circle cx="{-w-28}" cy="54" r="19" fill="#ffd23f" stroke="{I}" stroke-width="8"/><circle cx="{-w-33}" cy="48" r="6" fill="#fff8d0"/></g>'
    return ring+em,fr+star(-w+16,-46,24)+star(w-20,40,18)
EX={'3':[('wd',[(0,'#d98a4a'),(1,'#7a3a1c')]),('fl',[(0,'#7af0ff'),(1,'#2f6bff')])],'4':[('go',[(0,'#fff0a0'),(1,'#e8930f')]),('c1',[(0,'#ff9ff0'),(1,'#9a3fe0')]),('c2',[(0,'#a8f6ff'),(1,'#2f8fe8')])],'5':[('hd',[(0,'#c8743a'),(1,'#6a2f14')]),('ht',[(0,'#d9a05a'),(1,'#8a5426')])],'6':[('or',[(0,'#ffe27a'),(1,'#ff7a3a')]),('wg',[(0,'#ffffff'),(1,'#7fb4ee')])]}
def line(g,p,txt,size,gap,pose,faces,wide,base=0,sw=1,rim=True):
    T=TH[g];L=[glyph(T['f'],c,size,T.get('skew',0)) for c in txt];W=sum(w for _,w in L)+gap*(len(L)-1);x=-W/2;a=b=c='';df=''
    for i,(d,w) in enumerate(L):
        r,dy,s=pose[i] if i<len(pose) else (0,0,1);t=f'translate({x+w/2:.1f} {base+dy}) rotate({r}) scale({s})';x+=w+gap;q=f'{p}g{wide}{i}';df+=f'<path id="{q}" d="{d}"/><clipPath id="{q}c"><use href="#{q}"/></clipPath>'
        ext=''.join(f'<use href="#{q}" y="{y}" stroke="{T["ex"]}" stroke-width="{34*sw:.0f}"/>' for y in((5,10,15) if sw>.8 else (4,8)))
        a+=f'<g transform="{t}" stroke-linejoin="round"><use href="#{q}" y="{(19 if sw>.8 else 11)}" stroke="{T["ink"]}" stroke-width="{52*sw:.0f}"/><use href="#{q}" stroke="{T["ink"]}" stroke-width="{52*sw:.0f}"/>{ext}</g>'
        b+=f'<g transform="{t}" stroke-linejoin="round"><use href="#{q}" stroke="url(#{p}rim)" stroke-width="{34*sw:.0f}"/><use href="#{q}" stroke="{T["ink"]}" stroke-width="{(15 if g in "34" else 11)*sw:.0f}"/></g>'
        c+=f'<g class="ch" style="--i:{i}"><g transform="{t}"><use href="#{q}" fill="url(#{p}{faces[i%len(faces)]})"/><g clip-path="url(#{q}c)"><use href="#{q}" y="{5*sw:.0f}" fill="none" stroke="#fff" stroke-width="{8*sw:.0f}" opacity=".8"/><path d="M{-w} {-size} H{w} V{-size*.12:.0f} Q0 {size*.06:.0f} {-w} {-size*.12:.0f}Z" fill="#fff" opacity=".2"/></g></g></g>'
    return df,a,b+c,W/2
def svg(g,wide=False,ornaments=True,p='lg'):
    T=TH[g];p+=g+('w' if wide else 's');n=len(T['t']);S=200 if n==3 else 172
    d1,a1,b1,w1=line(g,p,T['t'],S,5 if g in '34' else 13,T['pose'],[f'f{i}' for i in range(n)],'b')
    d0,a0,b0,w0=line(g,p,'십이지',S*(.98 if wide else (.6 if n==3 else .66)),4 if g in '34' else 9,[(0,0,1)]*3,['ft'],'a',sw=.98 if wide else .66)
    bk,fr=orn(g,round(w1),p) if ornaments else ('','')
    defs=grad(p+'rim',T['rim'])+grad(p+'ft',T['top'])+''.join(grad(f'{p}f{i}',s) for i,s in enumerate(T['face']))+''.join(grad(p+k,s) for k,s in EX[g])+d0+d1
    if wide:
        gap=54 if ornaments else 40;X=w0+gap/2;L=w0*2+gap+w1*2;x1=-L/2+w0;x2=L/2-w1;m=112 if ornaments else 34;top=182 if ornaments else 118;H=(330 if ornaments else 250)
        return f'<svg class="lgw" viewBox="{-L/2-m:.0f} {-top} {L+2*m:.0f} {H}" aria-hidden="true"><defs>{defs}</defs><g transform="translate({x1:.1f} 0)">{a0}</g><g transform="translate({x2:.1f} 0)">{bk}{a1}</g><g transform="translate({x1:.1f} 0)">{b0}</g><g transform="translate({x2:.1f} 0)">{b1}<g class="fr">{fr}</g></g></svg>'
    y0={'3':-186,'4':-178,'5':-182,'6':-196}[g];m=112
    return f'<svg class="lgs" viewBox="{-w1-m:.0f} {y0-84} {2*w1+2*m:.0f} {-y0+84+146}" aria-hidden="true"><defs>{defs}</defs>{bk}<g transform="translate(0 {y0})">{a0}</g>{a1}<g transform="translate(0 {y0})">{b0}</g>{b1}<g class="fr">{fr}</g></svg>'

# ---- 단원 제목 글자 (화면 글자 그대로, 겹겹이 두른 입체 글자) ----
CH=set('0123456789 ·.,!?')
def fonts(root):
    """제목에 쓰는 글자만 담은 작은 글꼴을 lib/fonts 에 만든다"""
    from fontTools import subset
    for a,n in(('a','bagel-fat-one'),('b','black-han-sans')):
        for k in('korean','latin'):
            o=subset.Options();o.flavor='woff2';o.layout_features=['kern'];f=subset.load_font(F+f'/{n}-{k}-400-normal.woff2',o);z=subset.Subsetter(o);z.populate(text=''.join(sorted(CH)));z.subset(f)
            f['head'].modified=f['head'].created;f.recalcTimestamp=False;subset.save_font(f,f'{root}/lib/fonts/title-{a}-{k}.woff2',o)
def css():
    R="U+1100-11FF,U+3130-318F,U+AC00-D7A3";c=''
    for a in 'ab':
        for k,u in(('korean',R),('latin','U+0000-10FF')):c+="@font-face{font-family:Title%s;src:url(@LIB@fonts/title-%s-%s.woff2) format('woff2');font-display:swap;ascent-override:93%%;descent-override:20%%;line-gap-override:0%%;unicode-range:%s}"%(a.upper(),a,k,u)
    c+=""".gt{position:relative;display:inline-block;isolation:isolate;font-weight:400!important;letter-spacing:.035em!important;line-height:1.14!important;-webkit-text-stroke:0!important;text-shadow:none!important;color:var(--gf,#ffd23f);--gk:#241a63;--ge:#6b2fb0;--gr:#fff;padding:.02em .1em .1em}
.gt>i{font-style:normal;display:block;background:var(--gg);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.gt::before,.gt::after{content:attr(data-t);content:attr(data-t) / "";position:absolute;inset:0;padding:inherit;pointer-events:none}.gt::before{z-index:-2;color:var(--ge);-webkit-text-stroke:.27em var(--ge);text-shadow:0 .045em 0 var(--gd),0 .09em 0 var(--gd);paint-order:stroke fill;filter:drop-shadow(0 .025em 0 var(--gk)) drop-shadow(0 .06em .07em #0007)}.gt::after{z-index:-1;color:var(--gk);-webkit-text-stroke:.15em var(--gk);paint-order:stroke fill;text-shadow:0 .035em 0 var(--gk)}
.gt::before,.gt::after{-webkit-text-stroke-linejoin:round;stroke-linejoin:round}
.g3{font-family:TitleA,Jua,sans-serif!important;--gk:#35103f;--ge:#ff5c93;--gd:#a31f63;--gg:linear-gradient(#fffef0 18%,#ffe45c 55%,#ffb21f 92%)}
.g4{font-family:TitleA,Jua,sans-serif!important;--gk:#1c1a52;--ge:#2fc79a;--gd:#0f6f6a;--gg:linear-gradient(#ffffff 18%,#e6ffc4 50%,#8fe86a 92%)}
.g5{font-family:TitleB,Jua,sans-serif!important;--gk:#1a1338;--ge:#d98f1f;--gd:#74300f;--gg:linear-gradient(#fffef2 15%,#ffe9a0 49%,#ffc84a 53%,#ffe08a 90%)}
.g6{font-family:TitleB,Jua,sans-serif!important;--gk:#081038;--ge:#1f9cff;--gd:#123f9a;--gg:linear-gradient(#ffffff 15%,#dff3ff 48%,#8cc8ff 53%,#f0fbff 90%)}
.rb{font-family:Jua,sans-serif!important;font-weight:400!important;display:inline-block!important;position:relative;isolation:isolate;width:auto!important;border:0!important;border-radius:0!important;background:none!important;-webkit-text-stroke:0!important;color:#fff!important;text-shadow:0 1px 0 #0006!important;padding:.3em 1.5em .34em!important;white-space:nowrap}.rb::before,.rb::after{content:'';position:absolute;inset:0;z-index:-1;clip-path:polygon(0 0,100% 0,calc(100% - .62em) 50%,100% 100%,0 100%,.62em 50%)}.rb::before{background:var(--rk,#1c1447);inset:-.13em -.2em -.2em}.rb::after{background:var(--rf);box-shadow:none}
.r3{--rk:#35103f;--rf:linear-gradient(#ff7fa8,#d6336c 55%,#b81f5c)}.r4{--rk:#1c1a52;--rf:linear-gradient(#3fc6a0,#168a7a 55%,#0f6f6a)}.r5{--rk:#15133a;--rf:linear-gradient(#c8743a,#8f3f1c 55%,#74300f)}.r6{--rk:#081038;--rf:linear-gradient(#3fa0ff,#1f5fe0 55%,#174bc0)}
"""
    return c
TCSS=""".tlogo svg{display:block;margin:0 auto;overflow:visible;filter:drop-shadow(0 7px 9px #0006)}.tlogo .lgs{width:min(86vw,470px);max-height:36vh}.tlogo .lgw{display:none;height:min(25vh,190px);max-width:78vw}.tlogo .lg{opacity:0}#title.t-logo .tlogo .lg{animation:lgin .75s cubic-bezier(.2,1.5,.4,1) forwards}@keyframes lgin{0%{opacity:0;transform:scale(2.3)}45%{opacity:1;transform:scale(.9)}70%{transform:scale(1.05)}100%{opacity:1;transform:none}}.tlogo .fr{opacity:0}#title.t-logo .tlogo .fr{animation:lgfr .5s .75s forwards}@keyframes lgfr{to{opacity:1}}#title.t-done .tlogo .lg{opacity:1;animation:lgfl 3.4s ease-in-out infinite}#title.t-done .tlogo .fr{opacity:1}@keyframes lgfl{50%{transform:translateY(-5px)}}
.tunit{font-size:clamp(18px,5.1vw,27px)!important;margin-top:4px!important}.tsub2{margin-top:12px!important}
@media(orientation:landscape){.tlogo .lgs{display:none}.tlogo .lgw{display:block}.tunit{display:table!important;margin:.4vh auto 0!important;font-size:min(3.9vh,24px)!important}}@media(prefers-reduced-motion:reduce){.tlogo .lg{animation-duration:.01s!important;animation-iteration-count:1!important}}
.logo .gt{font-size:clamp(34px,10.6vw,58px)}.logo small.rb{font-size:15px;margin-bottom:6px;display:table!important;margin-left:auto;margin-right:auto}@media(orientation:landscape){.logo .gt{font-size:min(8.4vh,68px)}.logo small.rb{margin-right:0}}@media(orientation:landscape) and (max-height:480px){.logo .gt{font-size:30px}.logo small.rb{font-size:12px;margin-bottom:3px}}
"""
import re
def unit(name,h):
    g=name[0]
    m=re.search(r'<div class="tlogo"[^>]*>(<div class="ln l1".*?</div><div class="ln l2".*?</div>)<div class="tunit" id="tUnit">',h);assert m,name
    assert re.search(r'aria-label="([^"]+)"',m[0])[1].replace(' ','')=='십이지'+TH[g]['t'],m[0][:90]
    h=h.replace(m[1],'<div class="lg">'+svg(g)+svg(g,True)+'</div>',1).replace('<div class="tunit" id="tUnit">',f'<div class="tunit rb r{g}" id="tUnit">',1)
    m=re.search(r'<div class="logo"><small>([^<]+)</small><h1>([^<]+)</h1></div>',h);assert m,name;CH.update(m[1]+m[2])
    h=h.replace(m[0],f'<div class="logo"><small class="rb r{g}">{m[1]}</small><h1 class="gt g{g}" data-t="{m[2]}"><i>{m[2]}</i></h1></div>',1)
    a='</head>' if '</head>' in h else '<body>';return h.replace(a,'<style>'+css()+TCSS+'</style>'+a,1)
