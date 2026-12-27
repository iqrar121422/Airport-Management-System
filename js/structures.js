/*
 * SkyPort — Smart Airport Flight Management System
 * structures.js — data structures
 * Queue, min-heap priority queue, stack, linked list, hash table, BST and AVL tree, each with its view.
 * Developed by Iqrar Hussain (Roll No. 07), University of Layyah
 */

/* ================= QUEUE ================= */
function renderQueue(){document.getElementById('view').innerHTML=head('🧍 Check-in Queue — FIFO','First passenger in line is served first. <b>Enqueue</b> joins at the REAR, <b>dequeue</b> leaves from the FRONT. Both O(1).')+
'<div class="chain">'+(checkinQ.length?checkinQ.map((p,i)=>'<span class="node '+(i===0?'ok':'')+'">'+(i===0?'FRONT<br>':'')+esc(p)+'</span>'+(i<checkinQ.length-1?'<span class="arrow">→</span>':'<span class="arrow">← REAR</span>')).join(''):'<span class="node">Queue is empty 🎉</span>')+'</div>'+
'<div class="row"><input id="qName" placeholder="Passenger name" style="flex:1;min-width:180px"><button onclick="enqueue()">➕ Enqueue</button>'+
'<button onclick="dequeue()">✅ Serve Front (Dequeue)</button></div>'+
'<div class="explain"><b>Real life:</b> ticket counters, printer jobs, BFS traversal. <b>Exam trap:</b> a queue built with list.pop(0) is O(n) because everything shifts — use a deque / front pointer for O(1).</div></div>'}
function enqueue(){const v=document.getElementById('qName').value.trim();if(!v){toast('⚠️ Enter a passenger name');return}
checkinQ.push(v);toast('🧍 '+v+' joined the queue at REAR');renderQueue()}
function dequeue(){if(!checkinQ.length){toast('⚠️ Queue underflow — nobody waiting');return}
toast('✅ Checked in: '+checkinQ.shift());renderQueue()}

/* ================= PRIORITY QUEUE (MIN-HEAP) ================= */
let heap=[];
function heapPush(item){heap.push(item);let i=heap.length-1;
while(i>0){const p=(i-1)>>1;if(heap[p].pri<=heap[i].pri)break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}}
function heapPop(){if(!heap.length)return null;const top=heap[0],last=heap.pop();
if(heap.length){heap[0]=last;let i=0;while(true){let l=2*i+1,r=l+1,m=i;
if(l<heap.length&&heap[l].pri<heap[m].pri)m=l;if(r<heap.length&&heap[r].pri<heap[m].pri)m=r;
if(m===i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return top}
function buildHeap(){heap=[];flights.filter(f=>f.status==='Boarding'||f.status==='Delayed'||f.status==='Scheduled')
.forEach(f=>heapPush({pri:f.pri,label:f.code+' '+f.from+' → '+f.to}))}
buildHeap();
function renderPQueue(){const labels={1:'🔴 P1 VIP / Emergency',2:'🟠 P2 Business',3:'🟡 P3 Economy',4:'⚪ P4 Standby'};
document.getElementById('view').innerHTML=head('🚨 Priority Boarding — Min-Heap','Not first-come-first-served: the <b>smallest priority number boards first</b> (P1 = VIP/emergency). A binary min-heap keeps the most urgent flight at the root — insert and extract are O(log n).')+
'<div class="chain">'+(heap.length?heap.map((h,i)=>'<span class="node '+(i===0?'hot':'')+'">['+i+'] P'+h.pri+'<br>'+esc(h.label)+'</span>').join(''):'<span class="node">Heap is empty</span>')+'</div>'+
'<p class="sub">Heap array view — index 0 is the root (next to board). Children of index i live at 2i+1 and 2i+2.</p>'+
'<div class="row"><input id="pqLabel" placeholder="Flight e.g. PK-999 Karachi → Dubai" style="flex:1;min-width:220px">'+
'<select id="pqPri">'+[1,2,3,4].map(p=>'<option value="'+p+'">'+labels[p]+'</option>').join('')+'</select>'+
'<button onclick="pqAdd()">➕ Insert</button><button onclick="pqNext()">🛫 Board Next (Extract-Min)</button>'+
'<button class="ghost" onclick="buildHeap();renderPQueue();toast(\'↺ Heap rebuilt from flights\')">↺ Rebuild from Flights</button></div>'+
'<div class="explain"><b>Exam line:</b> Priority queue = heap. Peek at the most urgent is O(1); insert and extract-min bubble up/down the tree in O(log n).</div></div>'}
function pqAdd(){const v=document.getElementById('pqLabel').value.trim();if(!v){toast('⚠️ Enter a flight label');return}
heapPush({pri:parseInt(document.getElementById('pqPri').value),label:v});toast('🚨 Inserted — heap rebalanced');renderPQueue()}
function pqNext(){const t=heapPop();if(!t){toast('⚠️ Heap is empty');return}toast('🛫 Boarding now: '+t.label+' (P'+t.pri+')');renderPQueue()}

/* ================= STACK ================= */
function renderStack(){document.getElementById('view').innerHTML=head('🛫 Departed Flights Stack — LIFO','Last flight to depart sits on TOP. <b>Push</b> adds on top, <b>pop</b> removes from top, <b>peek</b> only looks. All O(1). Pop here also works as <b>Undo</b> — the flight returns to Scheduled.')+
'<div class="chain" style="flex-direction:column;align-items:flex-start">'+
(departedStack.length?[...departedStack].reverse().map((s,i)=>'<span class="node '+(i===0?'hot':'')+'" style="min-width:320px">'+esc(s)+(i===0?' &nbsp;← TOP':'')+'</span>').join(''):'<span class="node">Stack is empty</span>')+'</div>'+
'<div class="row"><input id="stLabel" placeholder="Flight e.g. PK-777 Lahore → Karachi" style="flex:1;min-width:220px">'+
'<button onclick="stPush()">⬆ Push (Depart)</button><button onclick="stPop()">⬇ Pop (Undo)</button>'+
'<button class="ghost" onclick="toast(departedStack.length?\'👀 Top: \'+departedStack[departedStack.length-1]:\'Stack empty\')">👀 Peek</button></div>'+
'<div class="explain"><b>Real life:</b> Undo button, browser Back, bracket matching, function call stack. <b>Overflow</b> = push into full stack, <b>underflow</b> = pop from empty stack.</div></div>'}
function stPush(){const v=document.getElementById('stLabel').value.trim();if(!v){toast('⚠️ Enter a flight label');return}
departedStack.push(v);toast('🛫 Pushed on stack: '+v);renderStack()}
function stPop(){if(!departedStack.length){toast('⚠️ Stack underflow');return}
toast('↩️ Popped (undone): '+departedStack.pop());renderStack()}

/* ================= LINKED LIST ================= */
function renderLinked(){document.getElementById('view').innerHTML=head('🔗 Route Linked List','Each city node stores data + a <b>next pointer</b> to the following city. Insert/delete at a known spot is O(1); reaching it is O(n). No fixed size — the chain grows as needed.')+
'<div class="chain"><span class="node ok">HEAD</span><span class="arrow">→</span>'+
routeChain.map((c,i)=>'<span class="node">'+esc(c)+'<br><small>next → '+(routeChain[i+1]?esc(routeChain[i+1]):'NULL')+'</small></span>'+(i<routeChain.length-1?'<span class="arrow">→</span>':'<span class="arrow">→ ∅</span>')).join('')+'</div>'+
'<div class="row"><input id="llCity" placeholder="City name" style="min-width:170px">'+
'<button onclick="llAdd(true)">➕ Insert at Head</button><button onclick="llAdd(false)">➕ Insert at Tail</button>'+
'<button class="ghost" onclick="llReverse()">🔄 Reverse List</button><button class="danger" onclick="llDelete()">🗑 Delete City</button></div>'+
'<div class="explain"><b>Exam line:</b> Arrays give O(1) index access but costly middle insertion; linked lists give O(1) insertion at a known node but O(n) search. Choose by the operation you need most.</div></div>'}
function llAdd(head){const v=document.getElementById('llCity').value.trim();if(!v){toast('⚠️ Enter a city');return}
if(head)routeChain.unshift(v);else routeChain.push(v);toast('🔗 '+v+' linked in');renderLinked()}
function llDelete(){const v=document.getElementById('llCity').value.trim();const i=routeChain.indexOf(v);
if(i<0){toast('⚠️ City not in the chain');return}routeChain.splice(i,1);toast('🗑 '+v+' unlinked');renderLinked()}
function llReverse(){routeChain.reverse();toast('🔄 Route reversed');renderLinked()}

/* ================= HASH TABLE ================= */
let hashHot=-1;
function hashBuckets(){const b=Array.from({length:7},()=>[]);flights.forEach(f=>b[f.id%7].push(f));return b}
function renderHash(){const b=hashBuckets();
document.getElementById('view').innerHTML=head('🗂️ Hash Table — Instant Flight Lookup','<b>Index = Flight ID % 7.</b> The ID itself tells us which bucket to open — no searching. Collisions are handled by <b>chaining</b>: each bucket holds a small linked list. Average lookup O(1).')+
'<div class="row"><input id="hashId" type="number" placeholder="Flight ID e.g. 113" style="min-width:170px">'+
'<button onclick="hashLookup()">🔍 Lookup</button><span class="node">Load factor: '+(flights.length/7).toFixed(2)+'</span></div>'+
'<div class="tw"><table><tr><th>Bucket</th><th>Chain (colliding flights)</th></tr>'+
b.map((chain,i)=>'<tr'+(i===hashHot?' style="background:rgba(245,158,11,.18)"':'')+'><td><b>['+i+']</b></td><td>'+
(chain.length?chain.map(f=>'<span class="node" style="padding:5px 10px;margin:2px">'+f.id+' · '+esc(f.code)+'</span>').join('<span class="arrow">→</span>'):'<span style="color:#8b96cf">empty</span>')+'</td></tr>').join('')+
'</table></div><div class="explain"><b>Exam line:</b> Hashing trades order for speed — average O(1) insert/search/delete, worst O(n) if every key collides into one bucket. Python dict is a hash table.</div></div>'}
function hashLookup(){const id=parseInt(document.getElementById('hashId').value);
if(!id){toast('⚠️ Enter a Flight ID');return}hashHot=id%7;
const f=hashBuckets()[hashHot].find(x=>x.id===id);
toast(f?'✔ Found in bucket '+hashHot+': '+f.code+' '+f.from+' → '+f.to:'✘ ID '+id+' not found (bucket '+hashHot+' checked)');
renderHash()}

/* ================= BST ================= */
function bstInsert(root,f){if(!root)return{id:f.id,code:f.code,left:null,right:null};
if(f.id<root.id)root.left=bstInsert(root.left,f);else if(f.id>root.id)root.right=bstInsert(root.right,f);return root}
function buildBST(){let r=null;flights.forEach(f=>r=bstInsert(r,f));return r}
function bstDelete(root,id){if(!root)return null;
if(id<root.id)root.left=bstDelete(root.left,id);
else if(id>root.id)root.right=bstDelete(root.right,id);
else{if(!root.left)return root.right;if(!root.right)return root.left;
let s=root.right;while(s.left)s=s.left;root.id=s.id;root.code=s.code;root.right=bstDelete(root.right,s.id)}return root}
function trav(root,kind,out){if(!root)return out;
if(kind==='pre')out.push(root.id);trav(root.left,kind,out);
if(kind==='in')out.push(root.id);trav(root.right,kind,out);
if(kind==='post')out.push(root.id);return out}
let bstRoot=null,bstPath=[],bstMsg='';
function treeSVG(root,labelFn,hotIds){if(!root)return '<p class="sub">Empty tree</p>';
const pos=new Map();let counter=0,maxD=0;
(function layout(n,d){if(!n)return;layout(n.left,d+1);pos.set(n,{x:counter++,d});maxD=Math.max(maxD,d);layout(n.right,d+1)})(root,0);
const W=Math.max(640,counter*64),H=(maxD+1)*86+30,sx=W/Math.max(counter,1);
let edges='',nodes='';
pos.forEach((p,n)=>{[n.left,n.right].forEach(c=>{if(c){const q=pos.get(c);
edges+='<line x1="'+(p.x*sx+sx/2)+'" y1="'+(p.d*86+38)+'" x2="'+(q.x*sx+sx/2)+'" y2="'+(q.d*86+38)+'" stroke="#64748b" stroke-width="2"/>'}})});
pos.forEach((p,n)=>{const hot=hotIds&&hotIds.includes(n.id);
nodes+='<circle cx="'+(p.x*sx+sx/2)+'" cy="'+(p.d*86+38)+'" r="24" fill="'+(hot?'#f59e0b':'#4f46e5')+'" stroke="#fff" stroke-width="2"/>'+
'<text x="'+(p.x*sx+sx/2)+'" y="'+(p.d*86+43)+'">'+labelFn(n)+'</text>'});
return '<div style="overflow-x:auto"><svg width="'+W+'" height="'+H+'">'+edges+nodes+'</svg></div>'}
function renderBST(){if(!bstRoot)bstRoot=buildBST();
document.getElementById('view').innerHTML=head('🌳 Binary Search Tree — Flights by ID','Rule at every node: <b>left &lt; node &lt; right</b>. Searching halves the tree each step — average O(log n). Inorder traversal always prints IDs in <b>sorted order</b>.')+
treeSVG(bstRoot,n=>n.id,bstPath)+
(bstMsg?'<div class="explain">'+bstMsg+'</div>':'')+
'<div class="row"><input id="bstId" type="number" placeholder="Flight ID" style="min-width:150px">'+
'<button onclick="bstSearch()">🔍 Search</button><button onclick="bstAdd()">➕ Insert Demo Flight</button>'+
'<button class="danger" onclick="bstDel()">🗑 Delete ID</button><button class="ghost" onclick="bstRoot=buildBST();bstPath=[];bstMsg=\'\';renderBST()">↺ Rebuild from Flights</button></div>'+
'<div class="tw"><table><tr><th>Traversal</th><th>Order</th><th>Result</th></tr>'+
'<tr><td><b>Inorder</b></td><td>Left → Root → Right</td><td>'+trav(bstRoot,'in',[]).join(', ')+'</td></tr>'+
'<tr><td><b>Preorder</b></td><td>Root → Left → Right</td><td>'+trav(bstRoot,'pre',[]).join(', ')+'</td></tr>'+
'<tr><td><b>Postorder</b></td><td>Left → Right → Root</td><td>'+trav(bstRoot,'post',[]).join(', ')+'</td></tr></table></div>'+
'<div class="explain"><b>Exam trap:</b> inserting sorted IDs into a plain BST makes a straight line and search degrades to O(n). That weakness is fixed by the AVL tree next door.</div></div>'}
function bstSearch(){const id=parseInt(document.getElementById('bstId').value);if(!id){toast('⚠️ Enter an ID');return}
bstPath=[];let n=bstRoot;while(n){bstPath.push(n.id);if(id===n.id)break;n=id<n.id?n.left:n.right}
bstMsg=n?'✔ Found <b>'+id+'</b> ('+esc(n.code)+') in '+bstPath.length+' step(s): '+bstPath.join(' → ')
:'✘ <b>'+id+'</b> not in tree. Path checked: '+bstPath.join(' → ');renderBST()}
function bstAdd(){const id=parseInt(document.getElementById('bstId').value);if(!id){toast('⚠️ Enter an ID to insert');return}
bstRoot=bstInsert(bstRoot,{id,code:'DEMO'});bstPath=[id];bstMsg='➕ Inserted demo node <b>'+id+'</b> following left &lt; node &lt; right.';renderBST()}
function bstDel(){const id=parseInt(document.getElementById('bstId').value);if(!id){toast('⚠️ Enter an ID to delete');return}
bstRoot=bstDelete(bstRoot,id);bstPath=[];bstMsg='🗑 Deleted <b>'+id+'</b> (leaf: remove · one child: child moves up · two children: inorder successor replaces).';renderBST()}

/* ================= AVL ================= */
function avlH(n){return n?n.h:0}
function avlUpd(n){n.h=1+Math.max(avlH(n.left),avlH(n.right));return n}
function avlBF(n){return n?avlH(n.left)-avlH(n.right):0}
function rotR(y){const x=y.left,t=x.right;x.right=y;y.left=t;avlUpd(y);return avlUpd(x)}
function rotL(x){const y=x.right,t=y.left;y.left=x;x.right=t;avlUpd(x);return avlUpd(y)}
function avlInsert(n,id){if(!n)return{id,left:null,right:null,h:1};
if(id<n.id)n.left=avlInsert(n.left,id);else if(id>n.id)n.right=avlInsert(n.right,id);else return n;
avlUpd(n);const bf=avlBF(n);
if(bf>1&&id<n.left.id)return rotR(n);                 /* LL */
if(bf<-1&&id>n.right.id)return rotL(n);               /* RR */
if(bf>1&&id>n.left.id){n.left=rotL(n.left);return rotR(n)}   /* LR */
if(bf<-1&&id<n.right.id){n.right=rotR(n.right);return rotL(n)} /* RL */
return n}
let avlRoot=null,avlMsg='';
function renderAVL(){document.getElementById('view').innerHTML=head('⚖️ AVL Tree — Self-Balancing BST','<b>Balance Factor = Height(Left) − Height(Right)</b> must stay in {−1, 0, +1}. The moment it hits ±2, a rotation rebalances that spot — so search/insert/delete stay <b>O(log n) always</b>.')+
treeSVG(avlRoot,n=>n.id,null)+
(avlRoot?'<p class="sub">Balance factors: '+trav(avlRoot,'in',[]).map(id=>{let n=avlRoot;while(n.id!==id)n=id<n.id?n.left:n.right;return id+':'+avlBF(n)}).join(' · ')+'</p>':'<p class="sub">Tree is empty — insert values or run the sorted demo.</p>')+
(avlMsg?'<div class="explain">'+avlMsg+'</div>':'')+
'<div class="row"><input id="avlId" type="number" placeholder="Value e.g. 30" style="min-width:150px">'+
'<button onclick="avlAdd()">➕ Insert</button>'+
'<button onclick="avlDemo()">▶ Sorted Demo 10,20,30,40,50</button>'+
'<button class="ghost" onclick="avlRoot=null;avlMsg=\'\';renderAVL()">↺ Clear</button></div>'+
'<div class="tw"><table><tr><th>Case</th><th>Trouble shape</th><th>Cure</th><th>Try inserting</th></tr>'+
'<tr><td><b>LL</b></td><td>Left of left child</td><td>Single RIGHT rotation</td><td>30, 20, 10</td></tr>'+
'<tr><td><b>RR</b></td><td>Right of right child</td><td>Single LEFT rotation</td><td>10, 20, 30</td></tr>'+
'<tr><td><b>LR</b></td><td>Right of left child (zigzag)</td><td>LEFT then RIGHT rotation</td><td>30, 10, 20</td></tr>'+
'<tr><td><b>RL</b></td><td>Left of right child (zigzag)</td><td>RIGHT then LEFT rotation</td><td>10, 30, 20</td></tr></table></div></div>'}
function avlAdd(){const id=parseInt(document.getElementById('avlId').value);if(!id){toast('⚠️ Enter a value');return}
avlRoot=avlInsert(avlRoot,id);avlMsg='➕ Inserted <b>'+id+'</b>. Tree height is now '+avlH(avlRoot)+' and every balance factor is within {−1,0,+1}.';renderAVL()}
function avlDemo(){avlRoot=null;[10,20,30,40,50].forEach(v=>avlRoot=avlInsert(avlRoot,v));
avlMsg='▶ Inserted <b>sorted</b> 10,20,30,40,50 — a plain BST would be a straight line of height 5. AVL rotations kept height at <b>'+avlH(avlRoot)+'</b> with root <b>'+avlRoot.id+'</b>.';renderAVL()}
