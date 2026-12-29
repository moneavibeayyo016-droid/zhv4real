const tracks = [
 {title:"Weightless",artist:"The Quiet Hours",mood:"Dreamy",time:"4:12",symbol:"☾",colors:["#c6b8e8","#77708f"],url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"},
 {title:"Soft Focus",artist:"June & The Sun",mood:"Chill",time:"5:03",symbol:"◌",colors:["#a9c7ce","#5d8791"],url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"},
 {title:"Somewhere Warm",artist:"Milo West",mood:"Golden",time:"3:48",symbol:"☀",colors:["#f0bd7b","#c7774d"],url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"},
 {title:"Blue on Blue",artist:"Noa Ellis",mood:"Focus",time:"4:36",symbol:"〰",colors:["#9db6d2","#637b9d"],url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"},
 {title:"Halfway Home",artist:"Sunday Service",mood:"Calm",time:"3:59",symbol:"✳",colors:["#b8c89a","#7b8b66"],url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"},
 {title:"Slow Motion",artist:"Ari Sol",mood:"Dreamy",time:"4:21",symbol:"✧",colors:["#d5a6a0","#8e6877"],url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"}
];
const audio=document.getElementById('audio'), list=document.getElementById('trackList'), search=document.getElementById('search');
let current=-1, playing=false, shuffle=false, repeat=false, liked=new Set();
const $=id=>document.getElementById(id);
function render(items=tracks){list.innerHTML='';items.forEach(t=>{const i=tracks.indexOf(t),row=document.createElement('div');row.className='track-row';row.innerHTML=`<span class="track-number">${String(i+1).padStart(2,'0')}</span><div class="track-main"><div class="cover" style="background:linear-gradient(135deg,${t.colors[0]},${t.colors[1]})">${t.symbol}</div><div><b>${t.title}</b><small>${t.artist}</small></div></div><span class="track-tag">${t.mood}</span><span class="track-time">${t.time}</span><button class="row-play" aria-label="Play ${t.title}">▶</button>`;row.querySelector('button').onclick=()=>load(i,true);row.ondblclick=()=>load(i,true);list.appendChild(row)})}
function load(i,autoplay=false){current=(i+tracks.length)%tracks.length;const t=tracks[current];audio.src=t.url;$('nowTitle').textContent=t.title;$('nowArtist').textContent=t.artist;$('playingArt').textContent=t.symbol;$('playingArt').style.background=`linear-gradient(135deg,${t.colors[0]},${t.colors[1]})`;$('likeBtn').classList.toggle('liked',liked.has(current));$('likeBtn').textContent=liked.has(current)?'♥':'♡';if(autoplay)play();else updatePlay()}
function play(){if(current<0)load(0);audio.play().then(()=>{playing=true;updatePlay()}).catch(()=>toast('This sample could not be loaded. Try another track.'))}
function pause(){audio.pause();playing=false;updatePlay()}
function updatePlay(){$('playBtn').textContent=playing?'Ⅱ':'▶'}
function next(){if(shuffle){let n=current;while(n===current&&tracks.length>1)n=Math.floor(Math.random()*tracks.length);load(n,true)}else load(current+1,true)}
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1900)}
$('playBtn').onclick=()=>playing?pause():play();$('heroPlay').onclick=()=>load(current<0?0:(current+1)%tracks.length,true);$('nextBtn').onclick=next;$('prevBtn').onclick=()=>{if(audio.currentTime>3){audio.currentTime=0}else load(current-1,true)};
$('shuffleBtn').onclick=()=>{shuffle=!shuffle;$('shuffleBtn').style.color=shuffle?'var(--lime)':'';toast(shuffle?'Shuffle on':'Shuffle off')};
$('repeatBtn').onclick=()=>{repeat=!repeat;$('repeatBtn').style.color=repeat?'var(--lime)':'';toast(repeat?'Repeat on':'Repeat off')};
$('likeBtn').onclick=()=>{if(current<0)return;liked.has(current)?liked.delete(current):liked.add(current);$('likeBtn').classList.toggle('liked',liked.has(current));$('likeBtn').textContent=liked.has(current)?'♥':'♡';toast(liked.has(current)?'Added to your liked tracks':'Removed from liked tracks')};
$('addPlaylist').onclick=()=>{const name=prompt('Name your playlist');if(name&&name.trim()){const a=document.createElement('a');a.href='#library';a.textContent='♫  '+name.trim();$('playlistList').appendChild(a);toast('Playlist created')}}; 
search.oninput=()=>{const q=search.value.toLowerCase();render(tracks.filter(t=>(t.title+' '+t.artist+' '+t.mood).toLowerCase().includes(q)))};
document.querySelectorAll('.mood-card').forEach(b=>b.onclick=()=>{const mood=b.dataset.mood,terms={dreamy:['dreamy'],warm:['golden'],focus:['focus'],calm:['calm']};const filtered=tracks.filter(t=>terms[mood].some(x=>(t.mood+' '+t.title).toLowerCase().includes(x)));render(filtered.length?filtered:tracks);toast(b.querySelector('b').textContent+' mix')});
$('showAll').onclick=()=>{search.value='';render();toast('Showing all tracks')};
audio.ontimeupdate=()=>{if(audio.duration){$('seek').value=audio.currentTime/audio.duration*100;$('currentTime').textContent=fmt(audio.currentTime);$('duration').textContent=fmt(audio.duration)}};
$('seek').oninput=()=>{if(audio.duration)audio.currentTime=$('seek').value/100*audio.duration};
$('volume').oninput=()=>audio.volume=$('volume').value;audio.volume=.75;audio.onended=()=>repeat?(audio.currentTime=0,play()):next();
function fmt(s){if(!isFinite(s))return'0:00';return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')}
render();
