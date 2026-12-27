/*
 * SkyPort — Smart Airport Flight Management System
 * algorithms.js — searching, sorting & graph algorithms
 * Linear/binary search, five sorting algorithms, BFS/DFS/Dijkstra and live benchmarks.
 * Developed by Iqrar Hussain (Roll No. 07), University of Layyah
 */

/* ================= SEARCHING ================= */
let srch={arr:[],steps:[],i:0,timer:null,target:0,algo:'linear'};
function srchSetup(algo){srch.algo=algo;srch.arr=flights.map(f=>f.id).sort((a,b)=>a-b);
srch.target=srch.arr[Math.floor(Math.random()*srch.arr.length)];srch.steps=[];srch.i=0;
if(algo==='linear'){for(let i=0;i<srch.arr.length;i++){srch.steps.push({hot:i,msg:'Check index '+i+': '+srch.arr[i]+(srch.arr[i]===srch.target?' = target ✔ FOUND':' ≠ '+srch.target)});
if(srch.arr[i]===srch.target)break}}
else{let lo=0,hi=srch.arr.length-1;while(lo<=hi){const mid=(lo+hi)>>1;
srch.steps.push({hot:mid,lo,hi,msg:'mid = ('+lo+'+'+hi+')/2 = '+mid+' → '+srch.arr[mid]+(srch.arr[mid]===srch.target?' = target ✔ FOUND':srch.arr[mid]<srch.target?' < '+srch.target+', search RIGHT half':' > '+srch.target+', search LEFT half')});
if(srch.arr[mid]===srch.target)break;if(srch.arr[mid]<srch.target)lo=mid+1;else hi=mid-1}}
renderSearch()}
function renderSearch(){const s=srch.steps[Math.min(srch.i,srch.steps.length-1)]||{};
document.getElementById('view').innerHTML=head('🔍 Searching Visualizer','Finding a Flight ID. <b>Linear Search</b> checks one by one — O(n). <b>Binary Search</b> halves the sorted list each step — O(log n). Watch the comparison count difference!')+
'<div class="row"><button onclick="srchSetup(\'linear\')">Linear Search</button><button onclick="srchSetup(\'binary\')">Binary Search</button>'+
'<span class="node hot">🎯 Target ID: '+srch.target+'</span><span class="node">Comparisons: '+Math.min(srch.i+1,srch.steps.length)+' / '+srch.steps.length+'</span></div>'+
'<div class="chain">'+srch.arr.map((v,i)=>{let c='node';
if(s.lo!==undefined&&(i<s.lo||i>s.hi))c+=' dim';
if(i===s.hot)c+=v===srch.target?' ok':' hot';return '<span class="'+c+'">'+v+'</span>'}).join('')+'</div>'+
'<div class="log">'+srch.steps.slice(0,srch.i+1).map((x,i)=>'Step '+(i+1)+': '+x.msg).join('<br>')+'</div>'+
'<div class="row"><button onclick="srchStep()">▶ Next Step</button><button class="ghost" onclick="srchPlay()">⏩ Auto Play</button>'+
'<button class="ghost" onclick="srch.i=0;renderSearch()">↺ Restart</button></div>'+
'<div class="explain"><b>Exam line:</b> Binary search needs <b>sorted</b> data and discards half the list per comparison, so 16 flights need at most 5 checks; linear search may need all 16.</div></div>'}
function srchStep(){if(srch.i<srch.steps.length-1)srch.i++;renderSearch()}
function srchPlay(){clearInterval(srch.timer);srch.timer=setInterval(()=>{if(srch.i>=srch.steps.length-1){clearInterval(srch.timer);return}srchStep()},750)}

/* ================= SORTING ================= */
let sort={arr:[],steps:[],i:0,timer:null,algo:'bubble',speed:420};
function shuffleArr(n){const a=[];while(a.length<n){const v=8+Math.floor(Math.random()*88);if(!a.includes(v))a.push(v)}return a}
function recordSteps(algo,input){const a=[...input],steps=[];let cmp=0,swp=0;
const snap=(c,s,p,d)=>steps.push({a:[...a],cmp:[...(c||[])],swp:[...(s||[])],piv:p,done:[...(d||[])],c:cmp,w:swp});
const swap=(i,j)=>{[a[i],a[j]]=[a[j],a[i]];swp++};
snap();
if(algo==='bubble'){for(let i=0;i<a.length;i++)for(let j=0;j<a.length-i-1;j++){cmp++;snap([j,j+1]);
if(a[j]>a[j+1]){swap(j,j+1);snap(null,[j,j+1])}}}
else if(algo==='selection'){for(let i=0;i<a.length;i++){let m=i;for(let j=i+1;j<a.length;j++){cmp++;snap([m,j]);if(a[j]<a[m])m=j}
if(m!==i){swap(i,m);snap(null,[i,m])}}}
else if(algo==='insertion'){for(let i=1;i<a.length;i++){let j=i;while(j>0){cmp++;snap([j-1,j]);
if(a[j-1]>a[j]){swap(j-1,j);snap(null,[j-1,j]);j--}else break}}}
else if(algo==='merge'){const ms=(l,r)=>{if(r-l<2)return;const m=(l+r)>>1;ms(l,m);ms(m,r);
const L=a.slice(l,m),R=a.slice(m,r);let i=0,j=0,k=l;
while(i<L.length&&j<R.length){cmp++;snap([l+i,m+j]);a[k++]=L[i]<=R[j]?L[i++]:R[j++];swp++;snap(null,[k-1])}
while(i<L.length){a[k++]=L[i++];snap(null,[k-1])}while(j<R.length){a[k++]=R[j++];snap(null,[k-1])}};ms(0,a.length)}
else if(algo==='quick'){const qs=(l,r)=>{if(l>=r)return;const p=a[r];let i=l;
for(let j=l;j<r;j++){cmp++;snap([j],null,r);if(a[j]<p){if(i!==j){swap(i,j);snap(null,[i,j],r)}i++}}
if(i!==r){swap(i,r);snap(null,[i,r],i)}qs(l,i-1);qs(i+1,r)};qs(0,a.length-1)}
steps.push({a:[...a],cmp:[],swp:[],piv:-1,done:a.map((_,i)=>i),c:cmp,w:swp});
return steps}
function sortSetup(algo){sort.algo=algo;sort.arr=shuffleArr(16);sort.steps=recordSteps(algo,sort.arr);sort.i=0;renderSort()}
function renderSort(){const s=sort.steps[Math.min(sort.i,sort.steps.length-1)]||{a:sort.arr,cmp:[],swp:[],done:[],c:0,w:0};
const names={bubble:'Bubble Sort O(n²)',selection:'Selection Sort O(n²)',insertion:'Insertion Sort O(n²)',merge:'Merge Sort O(n log n)',quick:'Quick Sort O(n log n) avg'};
document.getElementById('view').innerHTML=head('📶 Sorting Visualizer','Sorting flight loads. <span style="color:#fde047">■ comparing</span> <span style="color:#fb7185">■ swapping</span> <span style="color:#e879f9">■ pivot</span> <span style="color:#4ade80">■ sorted</span>')+
'<div class="row">'+Object.keys(names).map(k=>'<button class="'+(k===sort.algo?'':'ghost')+'" onclick="sortSetup(\''+k+'\')">'+names[k].split(' O')[0]+'</button>').join('')+'</div>'+
'<div class="bars">'+s.a.map((v,i)=>{let c='';if(s.done.includes(i))c='done';else if(i===s.piv)c='piv';
else if(s.swp.includes(i))c='swp';else if(s.cmp.includes(i))c='cmp';
return '<div class="'+c+'" style="height:'+v+'%">'+v+'</div>'}).join('')+'</div>'+
'<div class="row"><span class="node">'+names[sort.algo]+'</span><span class="node">Step '+sort.i+' / '+(sort.steps.length-1)+'</span>'+
'<span class="node">Comparisons: '+s.c+'</span><span class="node">Swaps/Writes: '+s.w+'</span></div>'+
'<div class="row"><button onclick="sortPlay()">▶ Play</button><button class="ghost" onclick="clearInterval(sort.timer)">⏸ Pause</button>'+
'<button class="ghost" onclick="sortStep()">⏭ Step</button><button class="ghost" onclick="sortSetup(sort.algo)">🔀 Shuffle</button>'+
'<label>Speed <input type="range" min="60" max="900" value="'+(960-sort.speed)+'" onchange="sort.speed=960-this.value"></label></div>'+
'<div class="explain"><b>Exam line:</b> Bubble/Selection/Insertion compare neighbours repeatedly — O(n²). Merge and Quick divide the problem — O(n log n), which is why real systems prefer them for large data.</div></div>'}
function sortStep(){if(sort.i<sort.steps.length-1)sort.i++;renderSort()}
function sortPlay(){clearInterval(sort.timer);sort.timer=setInterval(()=>{if(sort.i>=sort.steps.length-1){clearInterval(sort.timer);return}sortStep()},sort.speed)}

/* ================= GRAPH ================= */
const CITIES={Karachi:[90,300],Lahore:[300,120],Islamabad:[430,60],Multan:[230,215],Peshawar:[330,45],Dubai:[640,300],Doha:[560,215],London:[700,70]};
const ROUTES=[['Karachi','Lahore',2],['Karachi','Multan',1],['Karachi','Dubai',2],['Lahore','Islamabad',1],
['Lahore','Multan',1],['Islamabad','Peshawar',1],['Islamabad','Dubai',3],['Dubai','Doha',1],
['Dubai','London',7],['Islamabad','London',8],['Karachi','Doha',2],['Lahore','Dubai',3]];
function adjacency(){const g={};Object.keys(CITIES).forEach(c=>g[c]=[]);
ROUTES.forEach(([a,b,w])=>{g[a].push([b,w]);g[b].push([a,w])});return g}
function bfsGraph(start){const g=adjacency(),seen=new Set([start]),q=[start],order=[];
while(q.length){const n=q.shift();order.push(n);g[n].forEach(([nb])=>{if(!seen.has(nb)){seen.add(nb);q.push(nb)}})}return order}
function dfsGraph(start){const g=adjacency(),seen=new Set(),order=[];
(function go(n){seen.add(n);order.push(n);g[n].forEach(([nb])=>{if(!seen.has(nb))go(nb)})})(start);return order}
function dijkstra(start,end){const g=adjacency(),dist={},prev={},done=new Set();
Object.keys(CITIES).forEach(c=>dist[c]=Infinity);dist[start]=0;
while(done.size<Object.keys(CITIES).length){let u=null,best=Infinity;
for(const c in dist)if(!done.has(c)&&dist[c]<best){best=dist[c];u=c}
if(u===null)break;done.add(u);if(u===end)break;
g[u].forEach(([nb,w])=>{if(dist[u]+w<dist[nb]){dist[nb]=dist[u]+w;prev[nb]=u}})}
const path=[];let cur=end;while(cur){path.unshift(cur);cur=prev[cur]}
return{path,cost:dist[end]}}
let graphMsg='',graphHot=[];
function renderGraph(){const hot=new Set(graphHot);
let edges='',nodes='';
ROUTES.forEach(([a,b,w])=>{const[x1,y1]=CITIES[a],[x2,y2]=CITIES[b];
const onPath=graphHot.some((c,i)=>i<graphHot.length-1&&((graphHot[i]===a&&graphHot[i+1]===b)||(graphHot[i]===b&&graphHot[i+1]===a)));
edges+='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(onPath?'#f59e0b':'#475569')+'" stroke-width="'+(onPath?4:2)+'"/>'+
'<text x="'+((x1+x2)/2)+'" y="'+((y1+y2)/2-5)+'" fill="#fcd34d" font-size="12">'+w+'h</text>'});
Object.entries(CITIES).forEach(([c,[x,y]])=>{
nodes+='<circle cx="'+x+'" cy="'+y+'" r="27" fill="'+(hot.has(c)?'#f59e0b':'#3730a3')+'" stroke="#fff" stroke-width="2"/>'+
'<text x="'+x+'" y="'+(y+4)+'">'+c+'</text>'});
const opts=sel=>Object.keys(CITIES).map(c=>'<option '+(c===sel?'selected':'')+'>'+c+'</option>').join('');
document.getElementById('view').innerHTML=head('🕸️ Route Graph — Cities &amp; Flight Paths','Vertices are cities, weighted edges are flight hours. <b>BFS</b> explores level by level (queue), <b>DFS</b> dives deep first (stack/recursion), <b>Dijkstra</b> finds the cheapest route. BFS/DFS cost O(V + E).')+
'<div style="overflow-x:auto"><svg width="780" height="370">'+edges+nodes+'</svg></div>'+
(graphMsg?'<div class="explain">'+graphMsg+'</div>':'')+
'<div class="row"><label>From <select id="gFrom">'+opts('Karachi')+'</select></label>'+
'<label>To <select id="gTo">'+opts('London')+'</select></label>'+
'<button onclick="runGraph(\'bfs\')">🌊 BFS</button><button onclick="runGraph(\'dfs\')">🤿 DFS</button>'+
'<button onclick="runGraph(\'dijkstra\')">🧭 Dijkstra Shortest Route</button></div>'+
'<div class="explain"><b>Exam line:</b> BFS gives fewest hops in an unweighted graph; Dijkstra gives minimum total weight — the algorithm behind Google Maps.</div></div>'}
function runGraph(kind){const from=document.getElementById('gFrom').value,to=document.getElementById('gTo').value;
if(kind==='bfs'){graphHot=bfsGraph(from);graphMsg='🌊 <b>BFS from '+from+':</b> '+graphHot.join(' → ')}
else if(kind==='dfs'){graphHot=dfsGraph(from);graphMsg='🤿 <b>DFS from '+from+':</b> '+graphHot.join(' → ')}
else{const r=dijkstra(from,to);graphHot=r.path;
graphMsg='🧭 <b>Shortest route '+from+' → '+to+':</b> '+r.path.join(' → ')+' &nbsp;·&nbsp; total <b>'+r.cost+' hours</b>'}
renderGraph()}

/* ================= PERFORMANCE ================= */
function bench(fn,reps){const t0=performance.now();for(let i=0;i<reps;i++)fn();return performance.now()-t0}
function renderPerf(){document.getElementById('view').innerHTML=head('⚡ Performance Analyzer','Live benchmarks on your own device — real timings, not theory. Run them and compare how O(n), O(log n), O(n²) and O(n log n) actually feel.')+
'<div class="row"><button onclick="runPerf()">▶ Run Benchmarks</button></div><div id="perfOut">'+
'<p class="sub">Tests: Linear vs Binary search on 50,000 IDs · Bubble vs Quick sort on 2,000 values.</p></div></div>'}
function runPerf(){const big=Array.from({length:50000},(_,i)=>i*2),target=big[big.length-1];
const lin=bench(()=>{for(let i=0;i<big.length;i++)if(big[i]===target)break},30);
const bin=bench(()=>{let lo=0,hi=big.length-1;while(lo<=hi){const m=(lo+hi)>>1;if(big[m]===target)break;big[m]<target?lo=m+1:hi=m-1}},30);
const data=shuffleArr(2000).concat(shuffleArr(2000)).slice(0,2000);
const bub=bench(()=>{const a=[...data];for(let i=0;i<a.length;i++)for(let j=0;j<a.length-i-1;j++)if(a[j]>a[j+1])[a[j],a[j+1]]=[a[j+1],a[j]]},1);
const qui=bench(()=>{const a=[...data];a.sort((x,y)=>x-y)},20)/20;
const rows=[['Linear Search O(n)',lin,'#ef4444'],['Binary Search O(log n)',bin,'#22c55e'],
['Bubble Sort O(n²)',bub,'#f97316'],['Quick Sort O(n log n)',qui,'#38bdf8']];
const mx=Math.max(...rows.map(r=>r[1]),0.01);
document.getElementById('perfOut').innerHTML=rows.map(r=>
'<div style="margin:12px 0"><b>'+r[0]+'</b> — '+r[1].toFixed(2)+' ms'+
'<div style="height:22px;border-radius:8px;background:linear-gradient(90deg,'+r[2]+','+r[2]+'99);width:'+Math.max(2,r[1]/mx*100)+'%;transition:width .6s"></div></div>').join('')+
'<div class="explain"><b>Lesson:</b> the gap grows with data size. That is why choosing the right data structure matters more than a faster computer.</div>'}
