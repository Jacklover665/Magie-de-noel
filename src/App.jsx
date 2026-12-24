import {useState,useEffect} from 'react'
import {motion} from 'framer-motion'
import Scene from './Scene'
import {startMusic,stopMusic} from './music'

const WISH='Que la magie de Noël illumine vos cœurs, que la paix remplisse vos maisons et que le bonheur accompagne chacun de vos pas.'
const fade=d=>({initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:d,duration:1.4}})
export default function App(){
  const[snow,setSnow]=useState(true),[music,setMusic]=useState(false),[run,setRun]=useState(0),[msg,setMsg]=useState('')
  useEffect(()=>stopMusic,[])
  const toggle=()=>{music?stopMusic():startMusic();setMusic(!music)}
  const share=async()=>{const data={title:'Joyeux Noël !',text:'Joyeux Noël ! '+WISH,url:location.href}
    try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(data.text+' '+data.url);setMsg('Vœux copiés');setTimeout(()=>setMsg(''),2500)}}catch{}}
  return <main>
    <Scene snow={snow} run={run}/>
    <div className="overlay" key={run}>
      <motion.h1 {...fade(1.5)}>Joyeux Noël !</motion.h1>
      <div className="bottom">
        <motion.p {...fade(2.4)}>{WISH}</motion.p>
        <motion.p {...fade(3.2)}>En cette période merveilleuse, je vous souhaite beaucoup d’amour, de santé et de réussite.</motion.p>
        <nav>
          <button onClick={toggle}>{music?'Couper la musique':'Jouer la musique'}</button>
          <button onClick={()=>setSnow(!snow)}>{snow?'Arrêter la neige':'Faire neiger'}</button>
          <button onClick={share}>{msg||'Partager les vœux'}</button>
          <button onClick={()=>setRun(run+1)}>Revoir l’intro</button>
        </nav>
      </div>
    </div>
  </main>
}
