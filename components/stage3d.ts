// Mesin panggung: tiap langkah hanya memberi daftar benda, mesin ini yang menggerakkannya dengan pegas.
import * as T from 'three';
import {colors,type Item,type Scene,type Vec} from '../engine/scenes';

type Mesh={g:T.Mesh;ms:T.MeshLambertMaterial[];v:Item['v'];x:number[];u:number[];t:number[];c:T.Color;o:number;w:number;hop?:boolean;dead:boolean};

export function createStage(host:HTMLElement,labelHost:HTMLElement){
  // Warna ditulis apa adanya (tanpa konversi ruang warna) supaya sama dengan CSS di sekelilingnya.
  T.ColorManagement.enabled=false;
  const r=new T.WebGLRenderer({antialias:true,alpha:true});
  r.outputColorSpace=T.LinearSRGBColorSpace;
  r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  host.prepend(r.domElement);

  const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,300),sun=new T.DirectionalLight('#fff',.42*Math.PI);
  scene.add(new T.AmbientLight('#fff',.66*Math.PI),sun,sun.target);
  sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.002;
  Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:80});
  const floor=new T.Mesh(new T.PlaneGeometry(200,200),new T.ShadowMaterial({opacity:.2}));
  floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  const grid=new T.GridHelper(120,80,'#cf6f8a','#cf6f8a');
  (grid.material as T.Material).transparent=true;(grid.material as T.Material).opacity=.28;grid.position.y=-.01;scene.add(grid);

  const geo=new T.BoxGeometry(1,1,1),edges=new T.EdgesGeometry(geo),line=new T.LineBasicMaterial({color:'#2a0d18'});
  const textures=new Map<string,T.CanvasTexture>();
  function label(value:string|number,ratio:number){
    const key=value+'|'+ratio;let tex=textures.get(key);if(tex)return tex;
    const c=document.createElement('canvas'),rows=String(value).split('\n'),w=c.width=Math.round(224*ratio),h=c.height=224,x=c.getContext('2d')!;
    x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#2a0d18';x.textAlign='center';x.textBaseline='middle';
    const size=Math.min(rows.length>1?88:136,w*1.45/Math.max(...rows.map(l=>l.length)));
    x.font=`700 ${size}px Lexend,system-ui,sans-serif`;
    rows.forEach((l,i)=>x.fillText(l,w/2,h/2+5+(i-(rows.length-1)/2)*size*1.12));
    tex=new T.CanvasTexture(c);tex.anisotropy=8;tex.minFilter=T.LinearFilter;tex.generateMipmaps=false;textures.set(key,tex);return tex;
  }

  const ball=new T.Mesh(new T.SphereGeometry(.24,24,16),new T.MeshLambertMaterial({color:colors.red}));ball.castShadow=true;scene.add(ball);
  const trail=[1,2,3].map(i=>{const m=new T.Mesh(ball.geometry,new T.MeshBasicMaterial({color:colors.red,transparent:true,opacity:.5-i*.12}));m.scale.setScalar(1-i*.2);scene.add(m);return m});

  const meshes=new Map<string,Mesh>();
  let tube:T.Mesh|null=null,labels:{e:HTMLElement;p:Vec}[]=[],current:Scene|null=null,view:number[]|null=null;
  let W=0,H=0,clock=0,sinceSet=0,last=0,visible=true,still=false,raf=0;

  const hopAt=(path:Vec[],hop:number,u:number):Vec=>{
    const L=path.length-1,i=Math.max(0,Math.min(L-1,Math.floor(u))),f=u-i,e=f*f*(3-2*f),p=path[i],n=path[i+1];
    return [p[0]+(n[0]-p[0])*e,p[1]+.25+(n[1]-p[1])*e+Math.sin(Math.PI*f)*hop,p[2]+(n[2]-p[2])*e];
  };
  const drop=(key:string,m:Mesh)=>{scene.remove(m.g);m.ms.forEach(a=>a.dispose());meshes.delete(key)};

  function set(next:Scene,noMotion:boolean){
    current=next;still=noMotion;sinceSet=0;
    if(tube){scene.remove(tube);tube.geometry.dispose();(tube.material as T.Material).dispose();tube=null}
    const bl=next.bl;
    if(bl&&bl.path[0].join()!==bl.path[1].join()){
      const count=(bl.path.length-1)*20,points=Array.from({length:count+1},(_,i)=>new T.Vector3(...hopAt(bl.path,bl.hop??1,i/20)));
      tube=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),count*2,.05,8),new T.MeshBasicMaterial({color:'#cf1b2b'}));scene.add(tube);
    }
    const keep=new Set<string>();
    next.it.forEach(d=>{
      keep.add(d.id);
      let m=meshes.get(d.id),born=false;
      if(m&&m.v!==d.v){drop(d.id,m);m=undefined}
      if(!m){
        born=true;
        const flat=d.s[1]<.6,plain=new T.MeshLambertMaterial({color:d.c,transparent:true}),ms=[plain];
        let material:T.Material|T.Material[]=plain;
        if(d.v!==undefined){
          const face=new T.MeshLambertMaterial({color:d.c,transparent:true,map:label(d.v,+(d.s[0]/(flat?d.s[2]:d.s[1])).toFixed(2))});
          ms.push(face);
          material=[plain,plain,plain,plain,plain,plain];material[flat?2:4]=face;
        }
        const g=new T.Mesh(geo,material);g.castShadow=g.receiveShadow=true;g.add(new T.LineSegments(edges,line));g.visible=false;scene.add(g);
        const from=d.from??[d.p[0],d.p[1]+2.6,d.p[2]];
        m={g,ms,v:d.v,x:[...from,0,0,0],u:[0,0,0,0,0,0],t:[],c:new T.Color(d.c),o:1,w:0,dead:false};meshes.set(d.id,m);
      }
      m.t=[...d.p,...d.s];m.c=new T.Color(d.c);m.o=d.o??1;m.w=!still&&born?d.d??0:0;m.hop=d.hop;m.dead=false;
      if(still){m.x=[...m.t];m.u.fill(0);m.ms.forEach(a=>{a.color.copy(m!.c)})}
    });
    meshes.forEach((m,key)=>{if(!keep.has(key)){if(still){drop(key,m);return}m.dead=true;m.w=0;m.hop=false;m.t=[...m.t.slice(0,3),0,0,0]}});
    labelHost.replaceChildren();
    labels=next.lb.map(l=>{const e=document.createElement('i');e.textContent=l.t;if(l.plain)e.className='plain';labelHost.append(e);return {e,p:l.p}});
  }

  const point=new T.Vector3();
  function frame(now:number){
    raf=requestAnimationFrame(frame);
    const dt=Math.min(.033,(now-last)/1000||0);last=now;
    if(!visible||!W||!current)return;
    if(!still){clock+=dt;sinceSet+=dt}
    const fade=still?1:1-Math.exp(-7*dt),bl=current.bl;
    meshes.forEach((m,key)=>{
      if(m.w>0){m.w-=dt;m.g.visible=false;if(m.w>0)return}
      m.g.visible=true;
      for(let i=0;i<6;i++){m.u[i]+=((m.t[i]-m.x[i])*(m.dead?140:95)-m.u[i]*(m.dead?22:13))*dt;m.x[i]+=m.u[i]*dt}
      const size=m.x.slice(3).map(a=>Math.max(.001,a));
      const lift=still||m.dead||!m.hop?0:Math.abs(Math.sin(clock*3))*.16;
      m.g.scale.set(size[0],size[1],size[2]);m.g.position.set(m.x[0],m.x[1]+size[1]/2+lift,m.x[2]);
      m.ms.forEach(a=>{a.color.lerp(m.c,fade);a.opacity=m.o});
      if(m.dead&&size[0]<.03)drop(key,m);
    });
    // Bola penunjuk melompat bolak-balik di atas benda yang sedang diperiksa.
    ball.visible=!!bl;trail.forEach(t=>{t.visible=!!bl&&!still});
    if(bl){
      const L=bl.path.length-1,at=(t:number)=>hopAt(bl.path,bl.hop??1,still?L:Math.max(0,Math.min(L,(t%(L*.9+1))/.9)));
      ball.position.set(...at(sinceSet));trail.forEach((t,i)=>t.position.set(...at(Math.max(0,sinceSet-(i+1)*.05))));
    }
    // Kamera menyesuaikan diri supaya seluruh isi panggung muat.
    const az=.11,el=.76,ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);
    const R:Vec=[ca,0,-sa],U:Vec=[-sa*se,ce,-ca*se];
    let left=1e9,right=-1e9,bottom=1e9,top=-1e9,mx=0,mz=0;
    const dot=(p:Vec,a:Vec)=>p[0]*a[0]+p[1]*a[1]+p[2]*a[2];
    const fit=(p:Vec,h:Vec)=>{
      const u=dot(p,R),w=dot(p,U),hu=Math.abs(R[0])*h[0]+Math.abs(R[2])*h[2],hw=Math.abs(U[0])*h[0]+U[1]*h[1]+Math.abs(U[2])*h[2];
      left=Math.min(left,u-hu);right=Math.max(right,u+hu);bottom=Math.min(bottom,w-hw);top=Math.max(top,w+hw);
    };
    current.it.forEach(d=>{fit([d.p[0],d.p[1]+d.s[1]/2,d.p[2]],[d.s[0]/2,d.s[1]/2,d.s[2]/2]);mx+=d.p[0];mz+=d.p[2]});
    current.lb.forEach(l=>fit(l.p,[.5,.2,.3]));
    if(bl)bl.path.forEach(p=>fit([p[0],p[1]+(bl.hop??1)/2,p[2]],[.3,(bl.hop??1)/2+.3,.3]));
    mx/=current.it.length;mz/=current.it.length;
    const want=[(left+right)/2,(bottom+top)/2,Math.min((W-60)/(right-left),(H-56)/(top-bottom),95),mx,mz];
    view=view&&!still?view.map((a,i)=>a+(want[i]-a)*(1-Math.exp(-4.5*dt))):want;
    const [a,c,zoom]=view,D:Vec=[sa*ce,se,ca*ce];
    cam.left=-W/2/zoom;cam.right=W/2/zoom;cam.top=H/2/zoom;cam.bottom=-H/2/zoom;cam.updateProjectionMatrix();
    const C=[0,1,2].map(i=>R[i]*a+U[i]*c) as Vec;
    cam.position.set(C[0]+D[0]*100,C[1]+D[1]*100,C[2]+D[2]*100);cam.lookAt(...C);cam.updateMatrixWorld();
    sun.target.position.set(view[3],0,view[4]);sun.position.set(view[3]+7,24,view[4]+13);
    r.render(scene,cam);
    labels.forEach(o=>{
      point.set(...o.p).project(cam);
      const w=o.e.offsetWidth,h=o.e.offsetHeight,x=(point.x+1)*W/2,y=(1-point.y)*H/2;
      o.e.style.transform=`translate(${Math.max(2,Math.min(W-w-2,x-w/2))}px,${Math.max(2,Math.min(H-h-2,y-h/2))}px)`;
    });
  }

  const size=()=>{W=host.clientWidth;H=host.clientHeight;r.setSize(W,H)};
  const resize=new ResizeObserver(size);resize.observe(host);size();
  const seen=new IntersectionObserver(e=>{visible=e[e.length-1].isIntersecting});seen.observe(host);
  raf=requestAnimationFrame(frame);

  return {
    set,
    dispose(){
      cancelAnimationFrame(raf);resize.disconnect();seen.disconnect();
      meshes.forEach((m,key)=>drop(key,m));textures.forEach(t=>t.dispose());geo.dispose();edges.dispose();line.dispose();
      r.dispose();r.forceContextLoss();r.domElement.remove();labelHost.replaceChildren();
    },
  };
}
