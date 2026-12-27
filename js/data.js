/*
 * SkyPort — Smart Airport Flight Management System
 * data.js — seed data & shared state
 * Sample flights, check-in queue, departed stack, route chain, persistence.
 * Developed by Iqrar Hussain (Roll No. 07), University of Layyah
 */

const SEED=[
{id:108,code:'PK-301',from:'Karachi',to:'Lahore',airline:'PIA',time:'06:30',gate:'A1',status:'Boarding',pax:142,pri:2},
{id:101,code:'PK-302',from:'Lahore',to:'Karachi',airline:'PIA',time:'07:15',gate:'A2',status:'Scheduled',pax:128,pri:3},
{id:114,code:'ER-205',from:'Islamabad',to:'Dubai',airline:'Emirates',time:'08:00',gate:'B1',status:'Boarding',pax:210,pri:1},
{id:104,code:'PA-411',from:'Karachi',to:'Islamabad',airline:'Airblue',time:'08:45',gate:'A3',status:'Delayed',pax:96,pri:3},
{id:111,code:'PK-780',from:'Lahore',to:'London',airline:'PIA',time:'09:20',gate:'B2',status:'Scheduled',pax:188,pri:2},
{id:103,code:'ER-612',from:'Karachi',to:'Doha',airline:'Qatar',time:'10:05',gate:'B3',status:'Scheduled',pax:174,pri:2},
{id:116,code:'PA-209',from:'Multan',to:'Karachi',airline:'Airblue',time:'10:40',gate:'A4',status:'Departed',pax:88,pri:4},
{id:106,code:'PK-505',from:'Islamabad',to:'Karachi',airline:'PIA',time:'11:30',gate:'A1',status:'Scheduled',pax:131,pri:3},
{id:109,code:'TK-711',from:'Lahore',to:'Istanbul',airline:'Turkish',time:'12:10',gate:'B1',status:'Delayed',pax:196,pri:1},
{id:102,code:'PA-318',from:'Peshawar',to:'Dubai',airline:'Airblue',time:'13:00',gate:'B4',status:'Scheduled',pax:104,pri:3},
{id:113,code:'PK-624',from:'Karachi',to:'Multan',airline:'PIA',time:'13:45',gate:'A2',status:'Boarding',pax:77,pri:4},
{id:105,code:'ER-903',from:'Islamabad',to:'London',airline:'Emirates',time:'14:30',gate:'B2',status:'Scheduled',pax:222,pri:2},
{id:115,code:'PA-127',from:'Quetta',to:'Karachi',airline:'Airblue',time:'15:15',gate:'A3',status:'Departed',pax:64,pri:4},
{id:107,code:'PK-441',from:'Lahore',to:'Islamabad',airline:'PIA',time:'16:00',gate:'A4',status:'Scheduled',pax:119,pri:3},
{id:110,code:'QR-338',from:'Karachi',to:'Doha',airline:'Qatar',time:'17:25',gate:'B3',status:'Scheduled',pax:167,pri:2},
{id:112,code:'PK-855',from:'Faisalabad',to:'Dubai',airline:'PIA',time:'18:40',gate:'B4',status:'Cancelled',pax:0,pri:4}];
let flights;
try{flights=JSON.parse(localStorage.getItem('skyport'))||null}catch(e){flights=null}
if(!flights||!flights.length)flights=JSON.parse(JSON.stringify(SEED));
let checkinQ=['Ahmed Raza','Fatima Noor','Ali Hassan','Zainab Tariq','Usman Khalid'];
let departedStack=['PA-209 Multan → Karachi','PA-127 Quetta → Karachi'];
let routeChain=['Karachi','Lahore','Islamabad','Dubai','London'];
function save(){try{localStorage.setItem('skyport',JSON.stringify(flights))}catch(e){}}
