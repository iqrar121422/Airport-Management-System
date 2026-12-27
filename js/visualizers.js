/*
 * SkyPort — Smart Airport Flight Management System
 * visualizers.js — dashboard charts
 * Canvas bar/donut charts and the live dashboard view.
 * Developed by Iqrar Hussain (Roll No. 07), University of Layyah
 */

/* ================= DASHBOARD ================= */
function drawBar(cv,labels,vals,colors){if(!cv||!cv.getContext)return;const x=cv.getContext('2d');if(!x)return;
const W=cv.width,H=cv.height,mx=Math.max(...vals,1);x.clearRect(0,0,W,H);
const bw=W/labels.length;vals.forEach((v,i)=>{const h=(H-46)*v/mx;x.fillStyle=colors[i%colors.length];
x.beginPath();x.roundRect(i*bw+12,H-30-h,bw-24,h,7);x.fill();x.fillStyle='#fff';x.font='bold 14px sans-serif';x.textAlign='center';
x.fillText(v,i*bw+bw/2,H-36-h);x.fillStyle='#aab4e8';x.font='12px sans-serif';x.fillText(labels[i],i*bw+bw/2,H-10)})}
function drawDonut(cv,parts,colors){if(!cv||!cv.getContext)return;const x=cv.getContext('2d');if(!x)return;
const total=parts.reduce((a,b)=>a+b,0)||1;let a=-Math.PI/2;const cx=cv.width/2,cy=cv.height/2,r=Math.min(cx,cy)-12;
parts.forEach((v,i)=>{const sw=v/total*Math.PI*2;x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,r,a,a+sw);x.closePath();x.fillStyle=colors[i];x.fill();a+=sw});
x.beginPath();x.arc(cx,cy,r*.58,0,Math.PI*2);x.fillStyle='#141b3d';x.fill();
x.fillStyle='#fff';x.font='bold 24px sans-serif';x.textAlign='center';x.fillText(total,cx,cy+2);
x.fillStyle='#aab4e8';x.font='12px sans-serif';x.fillText('flights',cx,cy+22)}
function renderDash(){const boarding=flights.filter(f=>f.status==='Boarding').length,
delayed=flights.filter(f=>f.status==='Delayed').length,departed=flights.filter(f=>f.status==='Departed').length,
pax=flights.reduce((a,f)=>a+f.pax,0);
const airlines=[...new Set(flights.map(f=>f.airline))];
const counts=airlines.map(a=>flights.filter(f=>f.airline===a).length);
const statuses=['Scheduled','Boarding','Delayed','Departed','Cancelled'];
const scounts=statuses.map(s=>flights.filter(f=>f.status===s).length);
document.getElementById('view').innerHTML=
'<div class="grid">'+
'<div class="stat" style="background:linear-gradient(135deg,#f59e0b,#ea580c)"><i>✈</i><b>'+flights.length+'</b><span>Total Flights Today</span></div>'+
'<div class="stat" style="background:linear-gradient(135deg,#16a34a,#059669)"><i>🧳</i><b>'+boarding+'</b><span>Now Boarding</span></div>'+
'<div class="stat" style="background:linear-gradient(135deg,#dc2626,#be185d)"><i>⏰</i><b>'+delayed+'</b><span>Delayed Flights</span></div>'+
'<div class="stat" style="background:linear-gradient(135deg,#4f46e5,#7c3aed)"><i>👥</i><b>'+pax.toLocaleString()+'</b><span>Total Passengers</span></div>'+
'<div class="stat" style="background:linear-gradient(135deg,#0891b2,#2563eb)"><i>🧍</i><b>'+checkinQ.length+'</b><span>Waiting at Check-in</span></div></div>'+
'<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">'+
'<div class="card"><h3>Flights by Airline</h3><canvas id="chBar" width="520" height="260" style="width:100%"></canvas></div>'+
'<div class="card"><h3>Flight Status</h3><canvas id="chDonut" width="320" height="260" style="width:100%;max-width:320px;display:block;margin:auto"></canvas>'+
'<p class="sub" style="text-align:center">'+statuses.map((s,i)=>s+': <b>'+scounts[i]+'</b>').join(' · ')+'</p></div></div>'+
head('🛫 Departing Soon','Live board — every change you make in Flights, Queue or Priority Boarding reflects here instantly.')+
'<div class="tw"><table><tr><th>Flight</th><th>Route</th><th>Time</th><th>Gate</th><th>Status</th></tr>'+
flights.filter(f=>f.status==='Boarding'||f.status==='Delayed').map(f=>'<tr><td><b>'+esc(f.code)+'</b></td><td>'+esc(f.from)+' → '+esc(f.to)+'</td><td>'+f.time+'</td><td>'+f.gate+'</td><td>'+pill(f.status)+'</td></tr>').join('')+
'</table></div></div>';
drawBar(document.getElementById('chBar'),airlines,counts,['#f59e0b','#38bdf8','#f472b6','#4ade80','#a78bfa','#fb7185']);
drawDonut(document.getElementById('chDonut'),scounts,['#2563eb','#16a34a','#d97706','#475569','#dc2626'])}
