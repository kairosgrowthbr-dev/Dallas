# base3d.py: o basico do 3D da novela (malhas, materiais, luz, render em luz linear e acabamento)
import bpy, numpy as np, math, os, time
from mathutils import Vector, Matrix, Euler
def limpa():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def suave(x,a=0.0,b=1.0):
    t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def grade(nu,nv,fecha=True,ini=0):
    # nu aneis x nv pontos por anel
    i=np.arange(nu-1)[:,None]; j=np.arange(nv if fecha else nv-1)[None,:]; k=(j+1)%nv
    return (np.stack([i*nv+j,i*nv+k,(i+1)*nv+k,(i+1)*nv+j],-1).reshape(-1,4)+ini)
def malha(nome,V,F,mat=None,attrs=None,liso=True,pai=None,col=None):
    me=bpy.data.meshes.new(nome); V=np.asarray(V,'f4').reshape(-1,3); F=np.asarray(F,'i4')
    me.vertices.add(len(V)); me.vertices.foreach_set('co',V.ravel())
    n=F.shape[1]; me.loops.add(F.size); me.loops.foreach_set('vertex_index',F.ravel())
    me.polygons.add(len(F)); me.polygons.foreach_set('loop_start',np.arange(0,F.size,n,dtype='i4'))
    me.polygons.foreach_set('use_smooth',np.full(len(F),liso))
    for k,a in (attrs or {}).items():
        a=np.asarray(a,'f4')
        if a.ndim==1: at=me.attributes.new(k,'FLOAT','POINT'); at.data.foreach_set('value',a)
        elif a.shape[1]==3: at=me.attributes.new(k,'FLOAT_VECTOR','POINT'); at.data.foreach_set('vector',a.ravel())
        else: at=me.attributes.new(k,'FLOAT_COLOR','POINT'); at.data.foreach_set('color',a.ravel())
    me.update(); me.validate() if n!=4 else None
    ob=bpy.data.objects.new(nome,me); bpy.context.scene.collection.objects.link(ob)
    if mat: me.materials.append(mat)
    if pai: ob.parent=pai
    return ob
def move(ob,V):
    ob.data.vertices.foreach_set('co',np.asarray(V,'f4').ravel()); ob.data.update()
def vazio(nome,pai=None,loc=(0,0,0)):
    e=bpy.data.objects.new(nome,None); bpy.context.scene.collection.objects.link(e); e.location=loc
    if pai: e.parent=pai
    return e
def junta(partes):
    V=[];F=[];n=0;A=[]
    for p in partes:
        V.append(np.asarray(p[0]).reshape(-1,3)); F.append(np.asarray(p[1])+n); n+=len(V[-1])
    return np.concatenate(V),np.concatenate(F)
def elips(c,r,nu=16,nv=24,exp=1.0):
    a=np.linspace(0,np.pi,nu)[:,None]; b=np.linspace(0,2*np.pi,nv,endpoint=False)[None,:]
    s=lambda v:np.sign(v)*np.abs(v)**exp
    P=np.stack([s(np.sin(a))*s(np.cos(b)),s(np.sin(a))*s(np.sin(b)),s(np.cos(a))*np.ones_like(b)],-1)*np.array(r)+np.array(c)
    return P.reshape(-1,3),grade(nu,nv)
def tubo(P,R,nv=16,tampa=True,achata=None,ref=(0,-1,0)):
    # tubo ao longo da linha P (n,3) com raio R (n) ; achata = (largura,espessura)
    P=np.asarray(P,float); n=len(P); T=np.gradient(P,axis=0); T/=np.linalg.norm(T,axis=1)[:,None]+1e-9
    ref=np.asarray(ref,float); A=np.cross(T,ref); bad=np.linalg.norm(A,axis=1)<1e-3; A[bad]=np.cross(T[bad],[1,0.01,0]); A/=np.linalg.norm(A,axis=1)[:,None]
    B=np.cross(A,T); w=np.linspace(0,2*np.pi,nv,endpoint=False); R=np.broadcast_to(np.asarray(R,float),(n,))
    ka,kb=achata or (1,1)
    V=P[:,None]+R[:,None,None]*(A[:,None]*np.cos(w)[None,:,None]*ka+B[:,None]*np.sin(w)[None,:,None]*kb)
    if tampa:
        V=np.concatenate([np.repeat(P[:1,None],nv,1)*0.999+V[:1]*0.001,V,np.repeat(P[-1:,None],nv,1)*0.999+V[-1:]*0.001]); n+=2
    return V.reshape(-1,3),grade(n,nv)
def caixa(c,t,r=0.02,seg=3):
    # caixa de cantos redondos, por superficie de esfera esticada
    n=4*(seg+1); a=np.linspace(0,np.pi/2,seg+1)
    lat=np.concatenate([-np.pi/2+a,a]); lon=np.concatenate([k*np.pi/2+a for k in range(4)])
    t=np.asarray(t,float)/2; q=np.maximum(t-r,0)
    X=np.cos(lat)[:,None]*np.cos(lon)[None]; Y=np.cos(lat)[:,None]*np.sin(lon)[None]; Z=np.sin(lat)[:,None]*np.ones(n)[None]
    sx=np.sign(np.concatenate([[1]*(seg+1),[-1]*(seg+1),[-1]*(seg+1),[1]*(seg+1)])); sy=np.sign(np.concatenate([[1]*(seg+1),[1]*(seg+1),[-1]*(seg+1),[-1]*(seg+1)])); sz=np.concatenate([[-1]*(seg+1),[1]*(seg+1)])
    V=np.stack([X*r+sx[None]*q[0],Y*r+sy[None]*q[1],Z*r+sz[:,None]*q[2]],-1)
    V=np.concatenate([V[:1]*[0,0,1],V,V[-1:]*[0,0,1]])
    return V.reshape(-1,3)+np.array(c),grade(len(V),n)
def srgb(h):
    if isinstance(h,str): h=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4 for c in h)+(1.0,)
class Mat:
    # jeito curto de montar material
    def __init__(s,nome):
        s.m=bpy.data.materials.new(nome); s.m.use_nodes=True; s.t=s.m.node_tree; s.t.nodes.clear()
        s.o=s.t.nodes.new('ShaderNodeOutputMaterial')
    def n(s,tipo,ent=None,**p):
        x=s.t.nodes.new('ShaderNode'+tipo)
        for k,v in p.items(): setattr(x,k,v)
        for k,v in (ent or {}).items():
            e=x.inputs[k]
            if hasattr(v,'node'): s.t.links.new(v,e)
            else: e.default_value=v
        return x
    def op(s,o,a,b=0.0,c=0.0,clamp=False):
        return s.n('Math',{0:a,1:b,2:c},operation=o,use_clamp=clamp).outputs[0]
    def attr(s,nome,qual='Fac'): return s.n('Attribute',attribute_name=nome).outputs[qual]
    def noise(s,vec,esc,det=3,rug=0.5,dist=0.0,sai='Fac'):
        e={'Scale':esc,'Detail':det,'Roughness':rug,'Distortion':dist}
        if vec is not None: e['Vector']=vec
        return s.n('TexNoise',e).outputs[sai]
    def ramp(s,f,pts,interp='LINEAR'):
        r=s.n('ValToRGB',{'Fac':f}); cr=r.color_ramp; cr.interpolation=interp
        while len(cr.elements)<len(pts): cr.elements.new(0.5)
        for e,(p,c) in zip(cr.elements,pts): e.position=p; e.color=c if len(c)==4 else tuple(c)+(1,)
        return r.outputs['Color']
    def mix(s,f,a,b,modo='MIX'):
        x=s.n('MixRGB',{'Fac':f,'Color1':a,'Color2':b},blend_type=modo); return x.outputs[0]
    def bump(s,h,forca,dist=0.01,normal=None):
        e={'Height':h,'Strength':forca,'Distance':dist}
        if normal: e['Normal']=normal
        return s.n('Bump',e).outputs[0]
    def pbr(s,cor,rug=0.5,**k):
        nomes={'normal':'Normal','metal':'Metallic','sss':'Subsurface Weight','sssr':'Subsurface Radius','ssss':'Subsurface Scale','coat':'Coat Weight','coatr':'Coat Roughness','sheen':'Sheen Weight','emi':'Emission Color','emif':'Emission Strength','ior':'IOR','trans':'Transmission Weight','alpha':'Alpha','spec':'Specular IOR Level'}
        e={'Base Color':cor,'Roughness':rug}
        for a,v in k.items(): e[nomes[a]]=v
        b=s.n('BsdfPrincipled',e); s.t.links.new(b.outputs[0],s.o.inputs[0]); s.b=b; return s.m
_mc={}
def cor(nome,c,rug=0.5,**k):
    if nome in _mc and nome in bpy.data.materials: return _mc[nome]
    m=Mat(nome).pbr(srgb(c) if isinstance(c,str) else c,rug,**k); _mc[nome]=m; return m
def luz_emite(nome,c,f):
    M=Mat(nome); e=M.n('Emission',{'Color':srgb(c) if isinstance(c,str) else c,'Strength':f}); M.t.links.new(e.outputs[0],M.o.inputs[0]); return M.m
def tecido(nome,c,rug=0.85,trama=260,dobra=0.35,esc=3.2,sheen=0.25,c2=None):
    if nome in _mc and nome in bpy.data.materials: return _mc[nome]
    M=Mat(nome); g=M.n('TexCoord').outputs['Object']; a=srgb(c)
    mp=M.n('Mapping',{'Vector':g,'Scale':(1.0,1.0,0.55)}).outputs[0]
    d=M.noise(mp,esc,4,0.55,0.8); t=M.noise(g,trama,1,0.5)
    base=M.mix(M.ramp(d,[(0.3,(0,0,0)),(0.7,(1,1,1))]),tuple(x*0.78 for x in a[:3])+(1,),tuple(min(1,x*1.18) for x in a[:3])+(1,))
    gr=M.noise(M.n('Mapping',{'Vector':g,'Scale':(1.0,1.0,0.35),'Rotation':(0,.35,.2)}).outputs[0],esc*1.9,3,0.5,1.6); b=M.bump(gr,dobra*1.1,0.05); b=M.bump(d,dobra,0.07,b); b=M.bump(t,0.25,0.004,b)
    m=M.pbr(base,rug,normal=b,sheen=sheen); _mc[nome]=m; return m
def area(loc,alvo,tam,forca,c=(1,1,1),forma='RECTANGLE',tam2=None,brilho=True):
    l=bpy.data.lights.new('luz','AREA'); l.energy=forca; l.color=c[:3]; l.shape=forma; l.size=tam; l.size_y=tam2 or tam
    o=bpy.data.objects.new('luz',l); bpy.context.scene.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(alvo)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_glossy=brilho; o.visible_camera=False
    return o
def sol(dirz,forca,c=(1,1,1),ang=0.03):
    l=bpy.data.lights.new('sol','SUN'); l.energy=forca; l.color=c[:3]; l.angle=ang
    o=bpy.data.objects.new('sol',l); bpy.context.scene.collection.objects.link(o); o.rotation_euler=Vector(dirz).to_track_quat('-Z','Y').to_euler(); return o
def mundo(cima,baixo,f=1.0):
    w=bpy.data.worlds.new('mundo'); bpy.context.scene.world=w; w.use_nodes=True; t=w.node_tree; t.nodes.clear()
    o=t.nodes.new('ShaderNodeOutputWorld'); b=t.nodes.new('ShaderNodeBackground'); g=t.nodes.new('ShaderNodeTexCoord'); s=t.nodes.new('ShaderNodeSeparateXYZ'); r=t.nodes.new('ShaderNodeValToRGB')
    m=t.nodes.new('ShaderNodeMath'); m.operation='MULTIPLY_ADD'; m.inputs[1].default_value=0.5; m.inputs[2].default_value=0.5
    t.links.new(g.outputs['Generated'],s.inputs[0]); t.links.new(s.outputs['Z'],m.inputs[0]); t.links.new(m.outputs[0],r.inputs[0]); t.links.new(r.outputs[0],b.inputs[0]); t.links.new(b.outputs[0],o.inputs[0])
    r.color_ramp.elements[0].color=tuple(baixo[:3])+(1,); r.color_ramp.elements[0].position=0.3; r.color_ramp.elements[1].color=tuple(cima[:3])+(1,); r.color_ramp.elements[1].position=0.75
    b.inputs[1].default_value=f
def camera(loc,alvo,lente=50,fstop=None,foco=None):
    s=bpy.context.scene; c=s.camera
    if not c:
        c=bpy.data.objects.new('cam',bpy.data.cameras.new('cam')); s.collection.objects.link(c); s.camera=c
    c.data.lens=lente; c.data.sensor_fit='VERTICAL'; c.data.sensor_height=36; c.data.clip_start=0.02
    c.location=loc; c.rotation_euler=(Vector(alvo)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    c.data.dof.use_dof=bool(fstop)
    if fstop: c.data.dof.aperture_fstop=fstop; c.data.dof.focus_distance=(Vector(foco if foco is not None else alvo)-Vector(loc)).length
    return c
def prepara(w=720,h=1280,amostras=8,saltos=3,fundo=False,threads=4,filtro='FAST'):
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'
    c.samples=amostras; c.use_adaptive_sampling=False; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.denoising_input_passes='RGB_ALBEDO_NORMAL'
    c.denoising_quality=filtro; c.denoising_prefilter='FAST'; c.max_bounces=saltos; c.diffuse_bounces=min(saltos,2); c.glossy_bounces=2; c.transmission_bounces=3; c.transparent_max_bounces=6
    c.sample_clamp_indirect=3.0; c.sample_clamp_direct=12.0; c.caustics_reflective=False; c.caustics_refractive=False; c.film_exposure=1.0
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100; s.render.film_transparent=not fundo
    s.render.use_persistent_data=True; s.render.threads_mode='FIXED'; s.render.threads=threads
    s.render.image_settings.file_format='OPEN_EXR'; s.render.image_settings.color_mode='RGBA'; s.render.image_settings.color_depth='16'; s.render.image_settings.exr_codec='NONE'
    s.view_settings.view_transform='Raw' if 'Raw' in [i.identifier for i in s.view_settings.bl_rna.properties['view_transform'].enum_items] else s.view_settings.view_transform
def render(tmp):
    s=bpy.context.scene; s.render.filepath=tmp; bpy.ops.render.render(write_still=True)
    im=bpy.data.images.load(tmp,check_existing=False); w,h=im.size; a=np.empty(w*h*4,'f4'); im.pixels.foreach_get(a); bpy.data.images.remove(im)
    return a.reshape(h,w,4)[::-1]
def desfoca(a,s):
    from scipy.ndimage import gaussian_filter
    return np.stack([gaussian_filter(a[...,i],s,mode='nearest') for i in range(3)],-1)
def brilho(L,limiar=1.2,forca=0.5,esc=1.0):
    # brilho em volta do que e muito claro (neon, janela, tela)
    h,w=L.shape[:2]; k=4; b=np.maximum(L-limiar,0); b=np.minimum(b,14)
    p=b[:h//k*k,:w//k*k].reshape(h//k,k,w//k,k,3).mean((1,3)); u=w/720*esc
    g=desfoca(p,1.6*u)*0.5+desfoca(p,5*u)*0.35+desfoca(p,16*u)*0.3
    from PIL import Image
    G=np.stack([np.asarray(Image.fromarray(g[...,i].astype('f4')).resize((w,h),Image.BILINEAR)) for i in range(3)],-1)
    return L+G*forca
def revela(L,exp=1.0,sat=1.08,contraste=1.0):
    # luz linear -> imagem, com curva de cinema
    x=np.maximum(L,0)*exp; a,b,c,d,e=2.51,0.03,2.43,0.59,0.14; x=x*0.72
    y=np.clip((x*(a*x+b))/(x*(c*x+d)+e),0,1); g=y@np.array([.2126,.7152,.0722]); y=np.clip(g[...,None]+(y-g[...,None])*sat,0,1)
    y=np.where(y<=0.0031308,y*12.92,1.055*np.maximum(y,1e-6)**(1/2.4)-0.055)
    if contraste!=1: y=np.clip((y-0.5)*contraste+0.5,0,1)
    return y
def salva(y,p,q=95):
    from PIL import Image
    r=np.random.default_rng(1).random(y.shape[:2])[...,None]-0.5
    Image.fromarray(np.clip(y*255+0.5+r*0.8,0,255).astype('u1')).save(p,quality=q)
