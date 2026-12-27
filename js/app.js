/*
 * SkyPort — Smart Airport Flight Management System
 * app.js — application shell
 * Utilities, navigation, flights CRUD, complexity sheet, about page and init.
 * Developed by Iqrar Hussain (Roll No. 07), University of Layyah
 */

function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;document.getElementById('toasts').appendChild(t);setTimeout(()=>t.remove(),3200)}
function pill(s){return '<span class="pill s-'+s.toLowerCase()+'">'+s+'</span>'}

const NAV=[['dash','📊','Dashboard','#f59e0b','#fb7185','pg'],['flights','✈️','Flights','#38bdf8','#818cf8','anim-slide'],
['search','🔍','Searching','#facc15','#fb923c','anim-zoom'],['sort','📶','Sorting','#f472b6','#a855f7','anim-slide'],
['queue','🧍','Check-in Queue','#22d3ee','#38bdf8','pg'],['pqueue','🚨','Priority Boarding','#ef4444','#f97316','anim-shake'],
['stack','🛫','Departed Stack','#fb923c','#facc15','anim-drop'],['linked','🔗','Route Linked List','#a78bfa','#f472b6','anim-slide'],
['hash','🗂️','Hash Table','#2dd4bf','#38bdf8','anim-flip'],['bst','🌳','BST','#4ade80','#22d3ee','anim-drop'],
['avl','⚖️','AVL Tree','#c084fc','#60a5fa','anim-flip'],['graph','🕸️','Route Graph','#60a5fa','#e879f9','anim-zoom'],
['perf','⚡','Performance','#fbbf24','#ef4444','pg'],['complex','🧮','Complexity','#94a3b8','#38bdf8','pg'],
['about','ℹ️','About Project','#f9a8d4','#facc15','anim-zoom']];
let cur='dash';
document.getElementById('nav').innerHTML=NAV.map(n=>'<a id="nav-'+n[0]+'" onclick="show(\''+n[0]+'\')">'+n[1]+' '+n[2]+'</a>').join('');
function show(k){cur=k;const n=NAV.find(x=>x[0]===k);
document.documentElement.style.setProperty('--acc',n[3]);document.documentElement.style.setProperty('--acc2',n[4]);
NAV.forEach(x=>{const a=document.getElementById('nav-'+x[0]);if(a)a.className=x[0]===k?'on':''});
const v=document.getElementById('view');v.className='';void v.offsetWidth;v.className=n[5];
RENDER[k]();if(typeof window!=='undefined'&&window.scrollTo)window.scrollTo({top:0,behavior:'smooth'})}
function head(title,sub){return '<div class="card"><h2>'+title+'</h2><p class="sub">'+sub+'</p>'}

/* ================= FLIGHTS CRUD ================= */
let fQuery='',fStatus='All';
function renderFlights(){const list=flights.filter(f=>(fStatus==='All'||f.status===fStatus)&&
(f.code+f.from+f.to+f.airline).toLowerCase().includes(fQuery.toLowerCase()));
document.getElementById('view').innerHTML=head('✈️ Flights Management','Full CRUD on live flight data. Add a flight and it instantly appears in Dashboard, Hash Table, BST and Priority Boarding.')+
'<div class="row"><input placeholder="🔍 Search flight, city, airline..." value="'+esc(fQuery)+'" oninput="fQuery=this.value;renderFlights()" style="flex:1;min-width:200px">'+
'<select onchange="fStatus=this.value;renderFlights()">'+['All','Scheduled','Boarding','Delayed','Departed','Cancelled'].map(s=>'<option '+(s===fStatus?'selected':'')+'>'+s+'</option>').join('')+'</select>'+
'<button onclick="openFlight()">+ Add Flight</button><button class="ghost" onclick="exportCSV()">⬇ CSV</button>'+
'<button class="ghost" onclick="resetDemo()">↺ Reset Demo</button></div>'+
'<div class="tw"><table><tr><th>ID</th><th>Flight</th><th>Route</th><th>Airline</th><th>Time</th><th>Gate</th><th>Pax</th><th>Status</th><th>Actions</th></tr>'+
list.map(f=>'<tr><td>'+f.id+'</td><td><b>'+esc(f.code)+'</b></td><td>'+esc(f.from)+' → '+esc(f.to)+'</td><td>'+esc(f.airline)+'</td><td>'+f.time+'</td><td>'+f.gate+'</td><td>'+f.pax+'</td><td>'+pill(f.status)+'</td>'+
'<td><button class="ghost" onclick="openFlight('+f.id+')">✏️</button> <button class="ghost" onclick="departFlight('+f.id+')">🛫</button> <button class="danger" onclick="delFlight('+f.id+')">🗑</button></td></tr>').join('')+
'</table></div><p class="sub">'+list.length+' flight(s) shown · 🛫 marks departed and pushes it on the Departed Stack</p></div>'}
function openFlight(id){const f=id?flights.find(x=>x.id===id):{id:'',code:'',from:'Karachi',to:'Lahore',airline:'PIA',time:'12:00',gate:'A1',status:'Scheduled',pax:120,pri:3};
document.getElementById('modalBox').innerHTML='<h2 style="margin-bottom:6px">'+(id?'✏️ Edit Flight':'✈️ Add New Flight')+'</h2>'+
'<div class="f2"><div><label>Flight ID (number)</label><input id="m-id" type="number" value="'+f.id+'" '+(id?'disabled':'')+'></div>'+
'<div><label>Flight Code</label><input id="m-code" value="'+esc(f.code)+'" placeholder="PK-301"></div>'+
'<div><label>From</label><input id="m-from" value="'+esc(f.from)+'"></div><div><label>To</label><input id="m-to" value="'+esc(f.to)+'"></div>'+
'<div><label>Airline</label><input id="m-airline" value="'+esc(f.airline)+'"></div><div><label>Time</label><input id="m-time" type="time" value="'+f.time+'"></div>'+
'<div><label>Gate</label><input id="m-gate" value="'+esc(f.gate)+'"></div><div><label>Passengers</label><input id="m-pax" type="number" value="'+f.pax+'"></div>'+
'<div><label>Status</label><select id="m-status">'+['Scheduled','Boarding','Delayed','Departed','Cancelled'].map(s=>'<option '+(s===f.status?'selected':'')+'>'+s+'</option>').join('')+'</select></div>'+
'<div><label>Boarding Priority (1 = VIP first)</label><select id="m-pri">'+[1,2,3,4].map(p=>'<option '+(p===f.pri?'selected':'')+'>'+p+'</option>').join('')+'</select></div></div>'+
'<div class="row" style="margin-top:18px"><button onclick="saveFlight('+(id||0)+')">💾 Save Flight</button><button class="ghost" onclick="closeModal()">Cancel</button></div>';
document.getElementById('modal').className='open'}
function closeModal(){document.getElementById('modal').className=''}
function saveFlight(id){const g=x=>document.getElementById(x).value.trim();
const data={id:id||parseInt(g('m-id')),code:g('m-code'),from:g('m-from'),to:g('m-to'),airline:g('m-airline'),
time:g('m-time'),gate:g('m-gate'),status:g('m-status'),pax:parseInt(g('m-pax'))||0,pri:parseInt(g('m-pri'))};
if(!data.id||!data.code||!data.from||!data.to){toast('⚠️ ID, code, from and to are required');return}
if(!id&&flights.some(f=>f.id===data.id)){toast('⚠️ Flight ID '+data.id+' already exists');return}
if(id){Object.assign(flights.find(f=>f.id===id),data);toast('✅ Flight '+data.code+' updated')}
else{flights.push(data);toast('✅ Flight '+data.code+' added — check Dashboard, Hash & BST!')}
save();closeModal();renderFlights()}
function delFlight(id){const f=flights.find(x=>x.id===id);flights=flights.filter(x=>x.id!==id);save();toast('🗑 '+f.code+' deleted');renderFlights()}
function departFlight(id){const f=flights.find(x=>x.id===id);f.status='Departed';
departedStack.push(f.code+' '+f.from+' → '+f.to);save();toast('🛫 '+f.code+' departed — pushed on Stack');renderFlights()}
function resetDemo(){flights=JSON.parse(JSON.stringify(SEED));checkinQ=['Ahmed Raza','Fatima Noor','Ali Hassan','Zainab Tariq','Usman Khalid'];
departedStack=['PA-209 Multan → Karachi','PA-127 Quetta → Karachi'];save();toast('↺ Demo data restored');renderFlights()}
function exportCSV(){const rows=[['ID','Flight','From','To','Airline','Time','Gate','Passengers','Status'],
...flights.map(f=>[f.id,f.code,f.from,f.to,f.airline,f.time,f.gate,f.pax,f.status])];
const blob=new Blob([rows.map(r=>r.join(',')).join('\n')],{type:'text/csv'});
const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='skyport-flights.csv';a.click();toast('⬇ CSV downloaded')}

/* ================= COMPLEXITY ================= */
function renderComplex(){const rows=[
['Stack','push / pop / peek','O(1)','O(1)','Undo, brackets, call stack'],
['Queue','enqueue / dequeue','O(1)','O(1)','Check-in line, BFS'],
['Priority Queue (Heap)','insert / extract-min','O(log n)','O(log n)','VIP boarding, scheduling'],
['Linked List','insert at known node / search','O(1) / O(n)','O(1) / O(n)','Route chain'],
['Hash Table','insert / search / delete','O(1) avg','O(n) worst','Flight ID lookup'],
['BST','search / insert / delete','O(log n) avg','O(n) worst','Sorted IDs, inorder = sorted'],
['AVL Tree','search / insert / delete','O(log n)','O(log n)','Guaranteed balance'],
['Graph BFS / DFS','traverse all','O(V + E)','O(V + E)','Routes, networks'],
['Linear Search','find one','O(n)','O(n)','Unsorted data'],
['Binary Search','find one','O(log n)','O(log n)','Sorted data only'],
['Bubble / Selection / Insertion','sort','O(n²)','O(n²)','Teaching, tiny data'],
['Merge / Quick Sort','sort','O(n log n)','O(n log n) / O(n²)','Real-world sorting']];
document.getElementById('view').innerHTML=head('🧮 Complexity Cheat Sheet','Big-O tells how work grows as data grows. Smaller is better. State average <b>and</b> worst case in the paper — examiners love worst case.')+
'<div class="tw"><table><tr><th>Structure</th><th>Operation</th><th>Average</th><th>Worst</th><th>Used here for</th></tr>'+
rows.map(r=>'<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td><td>'+r[4]+'</td></tr>').join('')+
'</table></div><div class="explain"><b>Memory hook:</b> O(1) instant · O(log n) halving · O(n) touch everything · O(n log n) good sorting · O(n²) everything against everything.</div></div>'}

/* ================= ABOUT ================= */
function renderAbout(){document.getElementById('view').innerHTML=
'<div class="card" style="text-align:center;padding:34px 24px">'+
'<div style="font-size:64px">✈️</div><h2 style="font-size:30px">SkyPort — Smart Airport</h2>'+
'<p class="sub" style="max-width:640px;margin:10px auto">A complete Data Structures &amp; Algorithms project where every structure does a real airport job: queues manage check-in, a heap boards VIPs first, hashing finds flights instantly, trees keep IDs searchable, and a graph routes passengers between cities.</p>'+
'<span class="badge">👨‍💻 Developed by Iqrar Hussain</span></div>'+
head('🧩 Structures Used','')+
'<div class="tw"><table><tr><th>Module</th><th>Structure / Algorithm</th><th>Airport job</th></tr>'+
[['Dashboard','Canvas charts','Live flight statistics'],['Flights','Array + CRUD + localStorage','Flight records'],
['Searching','Linear & Binary Search','Find a Flight ID'],['Sorting','Bubble, Selection, Insertion, Merge, Quick','Order flight loads'],
['Check-in Queue','Queue (FIFO)','Passenger line'],['Priority Boarding','Min-Heap','VIP / emergency first'],
['Departed Stack','Stack (LIFO)','Departures + undo'],['Route Chain','Linked List','City-to-city route'],
['Hash Table','Hashing + chaining','Instant ID lookup'],['BST','Binary Search Tree','IDs in searchable order'],
['AVL','Self-balancing BST','Guaranteed O(log n)'],['Route Graph','BFS, DFS, Dijkstra','Cheapest city route'],
['Performance','Benchmarking','Proof that Big-O is real']].map(r=>'<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('')+
'</table></div><p class="sub" style="text-align:center;margin-top:14px">Modular project · No internet needed · Developed by <b>Iqrar Hussain</b></p></div>'}

/* ================= INIT ================= */
const RENDER={dash:renderDash,flights:renderFlights,search:()=>{if(!srch.steps.length)srchSetup('binary');else renderSearch()},
sort:()=>{if(!sort.steps.length)sortSetup('bubble');else renderSort()},queue:renderQueue,pqueue:renderPQueue,
stack:renderStack,linked:renderLinked,hash:renderHash,bst:renderBST,avl:renderAVL,graph:renderGraph,
perf:renderPerf,complex:renderComplex,about:renderAbout};
show('dash');
