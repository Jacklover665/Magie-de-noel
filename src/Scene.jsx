import {useRef,useMemo} from 'react'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {OrbitControls,Stars,Sparkles} from '@react-three/drei'
import * as THREE from 'three'

export const low=/Android|iPhone|iPad/i.test(navigator.userAgent)||(navigator.hardwareConcurrency||8)<=4
const TIERS=[[2.6,2.4,1.6],[2.15,2.2,2.8],[1.7,2,3.9],[1.2,1.8,5]] // rayon, hauteur, y
const onTree=(i,n)=>{const[r,h,y]=TIERS[i%4],u=.12+.7*((i*.618)%1),a=i*2.399
  const k=r*(1-u)+.08;return[Math.cos(a)*k,y-h/2+u*h,Math.sin(a)*k]}
const Ball=({p,c,s=.13,glow=0})=><mesh position={p}><sphereGeometry args={[s,12,12]}/><meshStandardMaterial color={c} emissive={c} emissiveIntensity={glow} metalness={glow?0:.85} roughness={.2}/></mesh>
const Box=({p,a,c,e})=><mesh position={p} castShadow><boxGeometry args={a}/><meshStandardMaterial color={c} emissive={e||'#000'}/></mesh>

function Pine({deco}){
  const lights=useRef()
  useFrame(({clock})=>lights.current?.children.forEach((m,i)=>m.material.emissiveIntensity=1.6+Math.sin(clock.elapsedTime*3+i)))
  const star=useMemo(()=>{const s=new THREE.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.22:.55;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}return s},[])
  return <group>
    <mesh position={[0,.3,0]}><cylinderGeometry args={[.35,.45,.8]}/><meshStandardMaterial color="#4a2c17"/></mesh>
    {TIERS.map(([r,h,y])=><mesh key={y} position={[0,y,0]} castShadow><coneGeometry args={[r,h,32]}/><meshStandardMaterial color="#0f5132" roughness={.9}/></mesh>)}
    {deco&&<>
      {Array.from({length:64},(_,i)=><Ball key={i} p={onTree(i)} c={['#c1121f','#ffc83d','#dfe6ee'][i%3]}/>)}
      <group ref={lights}>{Array.from({length:150},(_,i)=>{const t=i/150,a=t*Math.PI*14,y=.8+t*4.9,r=2.65*(1-t)+.2
        return <Ball key={i} p={[Math.cos(a)*r,y,Math.sin(a)*r]} s={.045} glow={2} c={['#ff3b3b','#ffd23f','#3bff8a','#4aa8ff','#ff6ad5'][i%5]}/>})}</group>
      <mesh position={[0,6.3,-.06]}><extrudeGeometry args={[star,{depth:.12,bevelEnabled:false}]}/><meshStandardMaterial color="#ffd76a" emissive="#ffc232" emissiveIntensity={2}/></mesh>
      <pointLight position={[0,6.3,.5]} color="#ffd76a" intensity={15}/>
    </>}
  </group>
}
const Gift=({p,s,c})=><group position={p}><Box p={[0,s/2,0]} a={[s,s,s]} c={c}/><Box p={[0,s/2,0]} a={[s*1.03,s*1.03,s*.18]} c="#ffd76a"/><Box p={[0,s/2,0]} a={[s*.18,s*1.03,s*1.03]} c="#ffd76a"/>
  {[-1,1].map(k=><mesh key={k} position={[k*s*.15,s*1.1,0]} rotation={[0,0,k]}><torusGeometry args={[s*.15,s*.05,8,16]}/><meshStandardMaterial color="#ffd76a"/></mesh>)}</group>
const House=({a})=><group position={[Math.sin(a)*15,0,Math.cos(a)*15]} rotation={[0,a+Math.PI,0]}>
  <Box p={[0,1,0]} a={[2.6,2,2]} c="#6b3f34"/>
  <mesh position={[0,2.7,0]} rotation={[0,Math.PI/4,0]}><coneGeometry args={[2.2,1.4,4]}/><meshStandardMaterial color="#eef4ff"/></mesh>
  {[-.75,.75].map(x=><Box key={x} p={[x,1.2,1.01]} a={[.5,.6,.02]} c="#ffcf70" e="#ffb347"/>)}
  <Box p={[0,.55,1.01]} a={[.5,1.1,.02]} c="#3a1f14"/></group>
const Lamp=({p})=><group position={p}><mesh position={[0,1.2,0]}><cylinderGeometry args={[.06,.1,2.4]}/><meshStandardMaterial color="#222b36"/></mesh><Ball p={[0,2.5,0]} s={.2} c="#ffbe66" glow={3}/><pointLight position={[0,2.5,0]} color="#ffae52" intensity={9} distance={8}/></group>

function Snow({n,size}){
  const ref=useRef()
  const [pos,dot]=useMemo(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.fillStyle='#fff';x.shadowColor='#fff';x.shadowBlur=8;x.arc(16,16,8,0,7);x.fill()
    return[Float32Array.from({length:n*3},(_,i)=>i%3==1?Math.random()*14:(Math.random()-.5)*28),new THREE.CanvasTexture(c)]},[n])
  useFrame(({clock},d)=>{const a=ref.current.geometry.attributes.position,dt=Math.min(d,.05)
    for(let i=0;i<n;i++){const j=i*3;pos[j+1]-=dt*(.5+(i%7)*.15);pos[j]+=dt*Math.sin(clock.elapsedTime*.6+i)*.35;if(pos[j+1]<0)pos[j+1]=14}
    a.needsUpdate=true})
  return <points ref={ref} frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" count={n} array={pos} itemSize={3}/></bufferGeometry>
    <pointsMaterial size={size} map={dot} transparent depthWrite={false}/></points>
}
function World({children}){
  const g=useRef(),tree=useRef(),t=useRef(0),{camera,size}=useThree()
  useFrame(({pointer},d)=>{t.current+=d
    const k=1-Math.pow(1-Math.min(t.current/3,1),3);tree.current.scale.setScalar(.01+.99*k)
    g.current.position.x+=(pointer.x*.35-g.current.position.x)*.03
    const fov=size.width<size.height?68:48;if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}})
  return <group ref={g}><group ref={tree}><Pine deco/></group>{children}</group>
}
export default function Scene({snow,run}){
  return <Canvas shadows={!low} dpr={low?1:[1,2]} camera={{position:[0,4.5,13],fov:48}}>
    <color attach="background" args={['#071236']}/><fog attach="fog" args={['#071236',16,40]}/>
    <hemisphereLight args={['#8fb0ff','#1b2440',.7]}/>
    <directionalLight position={[6,10,6]} intensity={1.1} color="#cfe0ff" castShadow={!low}/>
    <pointLight position={[0,2,4]} intensity={25} color="#ffc780"/>
    <Stars radius={60} depth={30} count={low?1200:3500} factor={4} fade/>
    <World key={run}>
      <mesh rotation={[-Math.PI/2,0,0]} receiveShadow><circleGeometry args={[45,64]}/><meshStandardMaterial color="#dce8ff"/></mesh>
      {[[-1.8,1.8,.9,'#c1121f'],[-.6,2.6,.6,'#1d4ed8'],[1.2,2.3,.75,'#15803d'],[2.4,1.2,1,'#b0121e'],[.3,2.9,.45,'#7c3aed']].map(([x,z,s,c])=><Gift key={x} p={[x,0,z]} s={s} c={c}/>)}
      {[[-6,-3,.55],[6.5,-4,.65],[-9,-8,.8],[9,-7,.5],[-7,6,.4],[8,7,.45],[0,-10,.7]].map(([x,z,s])=><group key={x} position={[x,0,z]} scale={s}><Pine deco={!low}/></group>)}
      {[2.3,2.85,3.45,4,.9,-.9].map(a=><House key={a} a={a}/>)}
      {[[-4.5,0,2],[4.5,0,2],[-4,0,-5],[4,0,-5]].map((p,i)=><Lamp key={i} p={p}/>)}
    </World>
    {snow&&<><Snow n={low?600:1800} size={.09}/><Snow n={low?150:500} size={.18}/></>}
    <Sparkles count={low?50:140} scale={[9,8,9]} position={[0,4,0]} size={4} color="#ffd76a" speed={.3}/>
    <OrbitControls target={[0,3,0]} enablePan={false} enableDamping autoRotate autoRotateSpeed={.35} minDistance={9} maxDistance={18} minPolarAngle={1.1} maxPolarAngle={1.55}/>
  </Canvas>
}
