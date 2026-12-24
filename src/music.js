// Jingle Bells (domaine public), jouée en clochettes avec WebAudio
const N={C:523.25,D:587.33,E:659.25,F:698.46,G:783.99}
const M='E E E2 E E E2 E G C D E4 F F F F F E E E E D D E D2 G2'.split(' ')
let ctx,timer
function bell(f,t,v){[1,2.76].forEach((h,i)=>{const o=ctx.createOscillator(),g=ctx.createGain()
o.frequency.value=f*h;g.gain.setValueAtTime(v/(i*5+1),t);g.gain.exponentialRampToValueAtTime(.001,t+1.4)
o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+1.5)})}
function play(){let t=ctx.currentTime+.1
M.forEach((n,i)=>{const d=+(n[1]||1)*.34;bell(N[n[0]],t,.12);if(i%4==0)bell(N[n[0]]/4,t,.07);t+=d})
timer=setTimeout(play,(t-ctx.currentTime+1)*1000)}
export function startMusic(){ctx=new (window.AudioContext||window.webkitAudioContext)();play()}
export function stopMusic(){clearTimeout(timer);ctx?.close();ctx=null}
