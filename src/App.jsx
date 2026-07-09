import { useState, useEffect, useRef } from "react";

import { MapContainer, TileLayer, Marker, Polyline, Popup } from 'react-leaflet';

import {

AreaChart, Area, BarChart, Bar, LineChart, Line,

PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid,

Tooltip, Legend, ResponsiveContainer

} from "recharts";

const T = (dark) => ({

bg: dark ? "#0B1120" : "#F1F5F9",

panel: dark ? "#111827" : "#FFFFFF",

panel2: dark ? "#1A2332" : "#F8FAFC",

border: dark ? "#1F2D3D" : "#E2E8F0",

border2: dark ? "#2D3E50" : "#CBD5E1",

text: dark ? "#F1F5F9" : "#0F172A",

sub: dark ? "#94A3B8" : "#64748B",

muted: dark ? "#475569" : "#94A3B8",

inp: dark ? "#0B1120" : "#F8FAFC",

blue:"#2563EB", green:"#16A34A", red:"#DC2626",

orange:"#EA580C", yellow:"#CA8A04", purple:"#7C3AED", cyan:"#0891B2",

});

const Ic = ({ d, size=16, color="currentColor" }) => (

<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">

<path d={d}/>

</svg>

);

const I = {

sun:"M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42M12 5a7 7 0 100 14",

moon:"M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z",

bell:"M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",

x:"M18 6L6 18M6 6l12 12",

menu:"M3 12h18M3 6h18M3 18h18",

map:"M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4zM8 2v16M16 6v16",

cam:"M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2zM12 17a4 4 0 100-8 4 4 0 000 8z",

alert:"M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01",

chart:"M18 20V10M12 20V4M6 20v-6",

report:"M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",

settings:"M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",

logout:"M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",

eye:"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 100 6 3 3 0 000-6z",

eyeOff:"M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22",

user:"M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 3a4 4 0 100 8 4 4 0 000-8z",

lock:"M19 11H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2zM7 11V7a5 5 0 0110 0v4",

upload:"M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12",

download:"M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",

plus:"M12 5v14M5 12h14",

check:"M20 6L9 17l-5-5",

layers:"M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",

road:"M3 17l3-10h12l3 10M7 17v3M17 17v3",

worker:"M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",

shield:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",

pin:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 13a3 3 0 100-6 3 3 0 000 6z",

cpu:"M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18",

db:"M12 2C6.48 2 2 4.24 2 7v10c0 2.76 4.48 5 10 5s10-2.24 10-5V7c0-2.76-4.48-5-10-5zM2 12c0 2.76 4.48 5 10 5s10-2.24 10-5M2 7c0 2.76 4.48 5 10 5s10-2.24 10-5",

refresh:"M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15",

info:"M12 16v-4M12 8h.01M22 12a10 10 0 11-20 0 10 10 0 0120 0z",

msg:"M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",

chevD:"M6 9l6 6 6-6",

chevR:"M9 18l6-6-6-6",

hdd:"M22 12H2M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z",

wifi:"M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01",

save:"M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2zM17 21v-8H7v8M7 3v5h8",

trash:"M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z",

};

const playBeep = (type = "warning") => {

try {

const ctx = new (window.AudioContext || window.webkitAudioContext)();

const osc = ctx.createOscillator();

const gain = ctx.createGain();

osc.connect(gain);

gain.connect(ctx.destination);

osc.frequency.value = type === "critical" ? 880 : 660;

osc.type = "sine";

gain.gain.setValueAtTime(0.3, ctx.currentTime);

gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);

osc.start(ctx.currentTime);

osc.stop(ctx.currentTime + 0.6);

if (type === "critical") {

setTimeout(() => {

const o2 = ctx.createOscillator(), g2 = ctx.createGain();

o2.connect(g2); g2.connect(ctx.destination);

o2.frequency.value = 880; o2.type = "sine";

g2.gain.setValueAtTime(0.3, ctx.currentTime);

g2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);

o2.start(ctx.currentTime); o2.stop(ctx.currentTime + 0.6);

}, 700);

}

} catch (e) {}

};

const USERS = [

{ email:"admin@lt.com", password:"admin123", role:"admin", name:"Admin User", sites:[1,2,3,4,5,6], access:["dashboard","analytics","cameras","alerts","reports","messages","settings"] },

{ email:"sup@lt.com", password:"sup123", role:"supervisor", name:"Supervisor", sites:[1,2,3,4,5,6], access:["dashboard","analytics","alerts","reports","messages"] },

{ email:"eng1@lt.com", password:"site1eng", role:"engineer", name:"Rajan Kumar", sites:[1], access:["dashboard","cameras","alerts","reports","messages"] },

{ email:"eng2@lt.com", password:"site2eng", role:"engineer", name:"Arjun M.", sites:[2], access:["dashboard","cameras","alerts","reports","messages"] },

{ email:"eng3@lt.com", password:"site3eng", role:"engineer", name:"Suresh P.", sites:[3], access:["dashboard","cameras","alerts","reports","messages"] },

{ email:"eng4@lt.com", password:"site4eng", role:"engineer", name:"Vijay S.", sites:[4], access:["dashboard","cameras","alerts","reports","messages"] },

{ email:"eng5@lt.com", password:"site5eng", role:"engineer", name:"Priya R.", sites:[5], access:["dashboard","cameras","alerts","reports","messages"] },

{ email:"eng6@lt.com", password:"site6eng", role:"engineer", name:"Arun T.", sites:[6], access:["dashboard","cameras","alerts","reports","messages"] },

];

const NH_LAYERS = [

{ id:"subgrade", name:"Subgrade", color:"#92400E", thickness:"300mm", compaction:"98% MDD", desc:"Natural/prepared sub-soil" },

{ id:"gsb", name:"Granular Sub Base (GSB)", color:"#B45309", thickness:"200mm", compaction:"98% MDD", desc:"Well graded granular material" },

{ id:"wmm", name:"Wet Mix Macadam (WMM)", color:"#6B7280", thickness:"250mm", compaction:"98% MDD", desc:"Crushed aggregate base course" },

{ id:"prime", name:"Prime Coat", color:"#1F2937", thickness:"0.6 l/m²",compaction:"N/A", desc:"Bituminous primer on WMM" },

{ id:"dbm", name:"Dense Bituminous Macadam (DBM)", color:"#111827", thickness:"60mm", compaction:"93% TMD", desc:"Intermediate bituminous layer" },

{ id:"tack", name:"Tack Coat", color:"#374151", thickness:"0.3 l/m²",compaction:"N/A", desc:"Bond between DBM and BC" },

{ id:"bc", name:"Bituminous Concrete (BC)",color:"#030712", thickness:"40mm", compaction:"93% TMD", desc:"Final wearing course" },

];

const SITES_DATA = [

{

id:1, name:"Earthwork & Structural", full:"Site 1 – Earthwork & Structural Preparation",

icon:"⛏️", progress:72, status:"On Track", statusColor:"#16A34A",

workers:85, totalWorkers:100, machines:12, safetyScore:97, alerts:2,

budget:"₹4.2Cr", risk:"LOW", riskColor:"#16A34A",

mapX:28, mapY:35,

currentLayer:"gsb",

layerProgress:{ subgrade:100, gsb:65, wmm:0, prime:0, dbm:0, tack:0, bc:0 },

chainage:[

{km:"KM 0-2", done:100, workers:28, machines:4, layer:"WMM"},

{km:"KM 2-4", done:80, workers:30, machines:4, layer:"GSB"},

{km:"KM 4-6", done:60, workers:27, machines:4, layer:"Subgrade"},

],

cameras:[

{id:"CAM-01",loc:"Main Entrance", height:"4.5m", chainage:"KM 0.0", status:"online", fps:30, res:"1080p", ai:true, angle:"180°", lastAlert:"10 min"},

{id:"CAM-02",loc:"Excavation A", height:"6.2m", chainage:"KM 1.5", status:"online", fps:30, res:"1080p", ai:true, angle:"120°", lastAlert:"2 min"},

],

ppeData:{helmet:88, vest:92, gloves:76, boots:95},

alerts_list:[

{type:"No Helmet", sev:"critical", worker:"Worker #47", time:"10:24 AM", cam:"CAM-02", resolved:false},

{type:"PPE Vest", sev:"warning", worker:"Worker #12", time:"09:10 AM", cam:"CAM-01", resolved:true},

]

},

{

id:2, name:"Girder Casting Yard", full:"Site 2 – Girder Casting Yard",

icon:"🏗️", progress:58, status:"Caution", statusColor:"#CA8A04",

workers:62, totalWorkers:80, machines:8, safetyScore:92, alerts:4,

budget:"₹6.8Cr", risk:"MEDIUM", riskColor:"#CA8A04",

mapX:62, mapY:22,

currentLayer:"wmm",

layerProgress:{ subgrade:100, gsb:100, wmm:55, prime:0, dbm:0, tack:0, bc:0 },

chainage:[

{km:"KM 0-1", done:100, workers:20, machines:3, layer:"WMM"},

{km:"KM 1-2", done:60, workers:22, machines:2, layer:"GSB"},

{km:"KM 2-3", done:20, workers:20, machines:3, layer:"Subgrade"},

],

cameras:[

{id:"CAM-03",loc:"Casting Yard A", height:"7.0m", chainage:"KM 0.5", status:"online", fps:30, res:"4K", ai:true, angle:"360°", lastAlert:"5 min"},

{id:"CAM-04",loc:"Storage Zone", height:"5.5m", chainage:"KM 1.0", status:"offline", fps:0, res:"1080p", ai:false, angle:"90°", lastAlert:"N/A"},

],

ppeData:{helmet:90, vest:85, gloves:70, boots:88},

alerts_list:[

{type:"Unauthorized Entry", sev:"critical", worker:"Unknown", time:"11:00 AM", cam:"CAM-03", resolved:false},

{type:"No Helmet", sev:"critical", worker:"Worker #89", time:"10:30 AM", cam:"CAM-03", resolved:false},

{type:"Idle Equipment", sev:"warning", worker:"N/A", time:"09:00 AM", cam:"CAM-04", resolved:true},

{type:"Near Miss", sev:"warning", worker:"Worker #33", time:"08:20 AM", cam:"CAM-03", resolved:true},

]

},

{

id:3, name:"Piling Process", full:"Site 3 – Piling Process",

icon:"🔩", progress:44, status:"Delayed", statusColor:"#DC2626",

workers:48, totalWorkers:70, machines:6, safetyScore:85, alerts:6,

budget:"₹3.5Cr", risk:"HIGH", riskColor:"#DC2626",

mapX:45, mapY:58,

currentLayer:"subgrade",

layerProgress:{ subgrade:44, gsb:0, wmm:0, prime:0, dbm:0, tack:0, bc:0 },

chainage:[

{km:"KM 0-1", done:80, workers:16, machines:2, layer:"Subgrade"},

{km:"KM 1-2", done:40, workers:17, machines:2, layer:"Subgrade"},

{km:"KM 2-3", done:10, workers:15, machines:2, layer:"Subgrade"},

],

cameras:[

{id:"CAM-05",loc:"Piling Rig 1", height:"8.0m", chainage:"KM 0.8", status:"online", fps:30, res:"1080p", ai:true, angle:"180°", lastAlert:"1 min"},

],

ppeData:{helmet:80, vest:75, gloves:65, boots:82},

alerts_list:[

{type:"PPE Violation", sev:"critical", worker:"Worker #14", time:"12:10 PM", cam:"CAM-05", resolved:false},

{type:"Rig Vibration", sev:"warning", worker:"N/A", time:"11:45 AM", cam:"CAM-05", resolved:false},

]

},

{

id:4, name:"Express Highway", full:"Site 4 – Express Highway Construction",

icon:"🛣️", progress:81, status:"On Track", statusColor:"#16A34A",

workers:110, totalWorkers:120, machines:18, safetyScore:99, alerts:1,

budget:"₹12Cr", risk:"LOW", riskColor:"#16A34A",

mapX:75, mapY:52,

currentLayer:"dbm",

layerProgress:{ subgrade:100, gsb:100, wmm:100, prime:100, dbm:78, tack:0, bc:0 },

chainage:[

{km:"KM 0-3", done:100, workers:36, machines:6, layer:"DBM"},

{km:"KM 3-6", done:85, workers:38, machines:6, layer:"Prime Coat"},

{km:"KM 6-8", done:58, workers:36, machines:6, layer:"WMM"},

],

cameras:[

{id:"CAM-06",loc:"KM 2.0 Entry", height:"6.5m", chainage:"KM 2.0", status:"online", fps:30, res:"4K", ai:true, angle:"270°", lastAlert:"30 min"},

{id:"CAM-07",loc:"KM 5.0 Zone B", height:"5.8m", chainage:"KM 5.0", status:"online", fps:30, res:"1080p", ai:true, angle:"180°", lastAlert:"1 hr"},

{id:"CAM-08",loc:"Median Section", height:"4.0m", chainage:"KM 7.0", status:"online", fps:25, res:"720p", ai:false, angle:"120°", lastAlert:"2 hr"},

],

ppeData:{helmet:98, vest:96, gloves:90, boots:99},

alerts_list:[

{type:"Overspeeding", sev:"warning", worker:"Vehicle 04", time:"10:55 AM", cam:"CAM-06", resolved:false},

]

},

{

id:5, name:"Asphalt / DBM", full:"Site 5 – Asphalt / DBM Works",

icon:"🚧", progress:36, status:"Caution", statusColor:"#CA8A04",

workers:73, totalWorkers:90, machines:10, safetyScore:88, alerts:3,

budget:"₹8.4Cr", risk:"MEDIUM", riskColor:"#CA8A04",

mapX:20, mapY:68,

currentLayer:"prime",

layerProgress:{ subgrade:100, gsb:100, wmm:100, prime:36, dbm:0, tack:0, bc:0 },

chainage:[

{km:"KM 0-2", done:80, workers:24, machines:3, layer:"Prime Coat"},

{km:"KM 2-4", done:35, workers:25, machines:4, layer:"WMM"},

{km:"KM 4-6", done:0, workers:24, machines:3, layer:"WMM"},

],

cameras:[

{id:"CAM-09",loc:"Asphalt Plant", height:"9.0m", chainage:"KM 0.0", status:"online", fps:30, res:"4K", ai:true, angle:"360°", lastAlert:"3 min"},

{id:"CAM-10",loc:"Paving KM 2", height:"5.0m", chainage:"KM 2.0", status:"online", fps:25, res:"1080p", ai:true, angle:"180°", lastAlert:"18 min"},

],

ppeData:{helmet:85, vest:80, gloves:72, boots:90},

alerts_list:[

{type:"Temp Deviation", sev:"warning", worker:"Plant 02", time:"11:30 AM", cam:"CAM-09", resolved:false},

{type:"PPE Violation", sev:"critical", worker:"Worker #67", time:"10:00 AM", cam:"CAM-10", resolved:false},

{type:"Layer Thickness", sev:"warning", worker:"N/A", time:"09:30 AM", cam:"CAM-09", resolved:true},

]

},

{

id:6, name:"Safety Command", full:"Site 6 – Safety Management (All Sites)",

icon:"🛡️", progress:95, status:"Near Complete", statusColor:"#16A34A",

workers:22, totalWorkers:25, machines:4, safetyScore:99, alerts:0,

budget:"₹1.9Cr", risk:"LOW", riskColor:"#16A34A",

mapX:52, mapY:80,

currentLayer:"bc",

layerProgress:{ subgrade:100, gsb:100, wmm:100, prime:100, dbm:100, tack:95, bc:90 },

chainage:[{km:"All Sites", done:95, workers:22, machines:4, layer:"BC"}],

cameras:[

{id:"CAM-11",loc:"Command Center", height:"3.0m", chainage:"HQ", status:"online", fps:30, res:"4K", ai:true, angle:"180°", lastAlert:"None"},

],

ppeData:{helmet:99, vest:98, gloves:95, boots:99},

alerts_list:[]

},

];

const NOTIFS = [

{id:1, type:"EMERGENCY", color:"#DC2626", site:"Site 3", msg:"PPE violation detected – Piling Zone A. Worker #14.", time:"Just now", read:false},

{id:2, type:"ALARM", color:"#EA580C", site:"Site 5", msg:"Asphalt temp 148°C – below target 160°C.", time:"5 min", read:false},

{id:3, type:"WARNING", color:"#CA8A04", site:"Site 2", msg:"High wind alert – secure crane equipment.", time:"12 min", read:false},

{id:4, type:"EVENT", color:"#2563EB", site:"Site 4", msg:"DBM Layer KM 3-6 compaction target achieved.", time:"30 min", read:true},

{id:5, type:"WARNING", color:"#CA8A04", site:"Site 1", msg:"Worker #47 – no hard hat detected on CAM-02.", time:"1 hr", read:true},

];

const WEEKLY_W = [

{day:"Mon",S1:80,S2:60,S3:45,S4:108,S5:70,S6:21},

{day:"Tue",S1:82,S2:62,S3:46,S4:110,S5:71,S6:22},

{day:"Wed",S1:83,S2:61,S3:47,S4:109,S5:72,S6:21},

{day:"Thu",S1:85,S2:63,S3:48,S4:111,S5:73,S6:22},

{day:"Fri",S1:85,S2:62,S3:48,S4:110,S5:73,S6:22},

{day:"Sat",S1:70,S2:50,S3:38,S4:90, S5:60,S6:18},

{day:"Sun",S1:30,S2:20,S3:15,S4:40, S5:25,S6:10},

];

const PLANNED_ACTUAL = [

{ch:"KM 0",planned:100,actual:100},{ch:"KM 1",planned:95,actual:90},

{ch:"KM 2",planned:88,actual:80},{ch:"KM 3",planned:78,actual:65},

{ch:"KM 4",planned:65,actual:50},{ch:"KM 5",planned:48,actual:33},

{ch:"KM 6",planned:30,actual:15},{ch:"KM 7",planned:12,actual:4},

];

const Bar2 = ({ pct, color, h=8 }) => (

<div style={{width:"100%",height:h,background:"rgba(0,0,0,0.12)",borderRadius:h/2,overflow:"hidden"}}>

<div style={{width:`${pct}%`,height:"100%",background:color,borderRadius:h/2,transition:"width 0.8s ease"}}/>

</div>

);

const Toggle = ({ on, onChange, color="#2563EB" }) => (

<button onClick={()=>onChange(!on)} style={{width:46,height:26,borderRadius:13,background:on?color:"#94A3B8",border:"none",cursor:"pointer",position:"relative",padding:0,flexShrink:0,transition:"background 0.2s"}}>

<div style={{width:20,height:20,borderRadius:"50%",background:"#fff",position:"absolute",top:3,left:on?23:3,transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.25)"}}/>

</button>

);

function ErrorBoundary({ children }) {

return children;

}

function LoginPage({ onLogin, dark, setDark }) {

const [email,setEmail]=useState("admin@lt.com");

const [pass,setPass]=useState("admin123");

const [show,setShow]=useState(false);

const [loading,setLoading]=useState(false);

const [err,setErr]=useState("");

const [remember,setRemember]=useState(false);

const LOGO="data:image/png;base64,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";

const BUILDING="data:image/png;base64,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";

const handle=()=>{

setErr("");

const u=USERS.find(u=>u.email===email&&u.password===pass);

if(u){setLoading(true);setTimeout(()=>onLogin(u),1100);}

else setErr("Invalid credentials.");

};

return (

<div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Inter,system-ui,sans-serif",position:"relative",overflow:"hidden"}}>

{/* Full screen building background */}

<img src={BUILDING} alt="" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"center"}}/>

{/* Dark overlay */}

<div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,rgba(2,11,40,0.80) 0%,rgba(10,30,80,0.70) 50%,rgba(2,11,40,0.85) 100%)"}}/>

{/* Grid overlay */}

<div style={{position:"absolute",inset:0,opacity:0.06,backgroundImage:"linear-gradient(rgba(74,144,226,0.8) 1px,transparent 1px),linear-gradient(90deg,rgba(74,144,226,0.8) 1px,transparent 1px)",backgroundSize:"10% 10%"}}/>

{/* Dark mode toggle */}

<button onClick={()=>setDark(!dark)} style={{position:"absolute",top:20,right:20,zIndex:10,width:38,height:38,borderRadius:10,border:"none",background:"rgba(255,255,255,0.12)",backdropFilter:"blur(8px)",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>

<Ic d={dark?I.sun:I.moon} size={16} color="#fff"/>

</button>

{/* Login Card */}

<div style={{position:"relative",zIndex:5,width:"100%",maxWidth:460,margin:"0 auto",background:"rgba(255,255,255,0.97)",borderRadius:22,padding:"40px 44px 32px",boxShadow:"0 32px 80px rgba(0,0,0,0.35),0 8px 32px rgba(29,111,235,0.15)"}}>

<div style={{textAlign:"center",marginBottom:28}}>

<div style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:72,height:72,borderRadius:"50%",background:"#EFF6FF",border:"3px solid #DBEAFE",marginBottom:12,boxShadow:"0 4px 16px rgba(29,111,235,0.2)"}}>

<img src={LOGO} alt="LT" style={{width:56,height:56,borderRadius:"50%",objectFit:"contain"}}/>

</div>

<div style={{color:"#1D4ED8",fontWeight:800,fontSize:19,letterSpacing:0.2}}>Larsen &amp; Toubro</div>

<div style={{color:"#64748B",fontSize:11,marginTop:3}}>AI-Driven Road Safety &amp; Quality Monitoring Platform</div>

</div>

<div style={{marginBottom:22}}>

<h2 style={{color:"#0F172A",fontWeight:800,fontSize:22,margin:"0 0 4px"}}>Welcome back</h2>

<p style={{color:"#64748B",fontSize:12,margin:0}}>Sign in with your L&amp;T Employee credentials</p>

</div>

<div style={{marginBottom:14}}>

<label style={{color:"#374151",fontSize:11,fontWeight:700,display:"block",marginBottom:5,letterSpacing:0.4}}>EMPLOYEE ID / EMAIL</label>

<div style={{position:"relative"}}>

<div style={{position:"absolute",left:13,top:"50%",transform:"translateY(-50%)"}}><Ic d={I.user} size={15} color="#94A3B8"/></div>

<input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="emp@larsentoubro.com"

style={{width:"100%",padding:"12px 14px 12px 44px",background:"#F8FAFF",border:"1.5px solid #E2E8F0",borderRadius:10,fontSize:14,color:"#0F172A",boxSizing:"border-box",fontFamily:"inherit",outline:"none"}}

onKeyDown={e=>e.key==="Enter"&&handle()}

onFocus={e=>{e.target.style.borderColor="#1D6FEB";e.target.style.background="#fff";}}

onBlur={e=>{e.target.style.borderColor="#E2E8F0";e.target.style.background="#F8FAFF";}}/>

</div>

</div>

<div style={{marginBottom:14}}>

<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5}}>

<label style={{color:"#374151",fontSize:11,fontWeight:700,letterSpacing:0.4}}>PASSWORD</label>

<button style={{color:"#1D6FEB",fontSize:12,fontWeight:600,background:"none",border:"none",cursor:"pointer",padding:0}}>Forgot Password?</button>

</div>

<div style={{position:"relative"}}>

<div style={{position:"absolute",left:13,top:"50%",transform:"translateY(-50%)"}}><Ic d={I.lock} size={15} color="#94A3B8"/></div>

<input value={pass} onChange={e=>setPass(e.target.value)} type={show?"text":"password"} placeholder="Enter your password"

style={{width:"100%",padding:"12px 44px 12px 44px",background:"#F8FAFF",border:"1.5px solid #E2E8F0",borderRadius:10,fontSize:14,color:"#0F172A",boxSizing:"border-box",fontFamily:"inherit",outline:"none"}}

onKeyDown={e=>e.key==="Enter"&&handle()}

onFocus={e=>{e.target.style.borderColor="#1D6FEB";e.target.style.background="#fff";}}

onBlur={e=>{e.target.style.borderColor="#E2E8F0";e.target.style.background="#F8FAFF";}}/>

<button onClick={()=>setShow(!show)} style={{position:"absolute",right:13,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",padding:0}}>

<Ic d={show?I.eyeOff:I.eye} size={15} color="#94A3B8"/>

</button>

</div>

</div>

<div style={{display:"flex",alignItems:"center",gap:9,marginBottom:20}}>

<div onClick={()=>setRemember(!remember)} style={{width:17,height:17,borderRadius:4,border:"2px solid "+(remember?"#1D6FEB":"#CBD5E1"),background:remember?"#1D6FEB":"#fff",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>

{remember&&<svg width="9" height="9" viewBox="0 0 12 12"><polyline points="2,6 5,9 10,3" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>}

</div>

<label onClick={()=>setRemember(!remember)} style={{color:"#64748B",fontSize:13,cursor:"pointer",userSelect:"none"}}>Remember me on this device</label>

</div>

{err&&<div style={{background:"#FEF2F2",border:"1px solid #FECACA",borderRadius:9,padding:"10px 14px",color:"#DC2626",fontSize:12,marginBottom:14,display:"flex",alignItems:"center",gap:8}}>

<Ic d={I.alert} size={13} color="#DC2626"/> {err}

</div>}

<button onClick={handle} disabled={loading} style={{width:"100%",padding:"14px",background:loading?"#94A3B8":"linear-gradient(135deg,#1D6FEB,#1D4ED8)",border:"none",borderRadius:12,color:"#fff",fontSize:15,fontWeight:700,cursor:loading?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:10,boxShadow:loading?"none":"0 6px 24px rgba(29,111,235,0.4)",marginBottom:20}}>

{loading?<><div style={{width:18,height:18,border:"2.5px solid rgba(255,255,255,0.3)",borderTopColor:"#fff",borderRadius:"50%",animation:"spin 0.7s linear infinite"}}/> Authenticating...</>:"Sign In to Dashboard →"}

</button>

<div style={{background:"#F8FAFF",border:"1px solid #E0EAFF",borderRadius:10,padding:"12px 14px"}}>

<div style={{color:"#64748B",fontSize:10,fontWeight:700,marginBottom:7,display:"flex",alignItems:"center",gap:5,letterSpacing:0.5}}>

<Ic d={I.info} size={11} color="#94A3B8"/> DEMO CREDENTIALS

</div>

<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4px 12px"}}>

{USERS.slice(0,4).map(u=>(

<div key={u.email} onClick={()=>{setEmail(u.email);setPass(u.password);}} style={{cursor:"pointer",padding:"4px 6px",borderRadius:5}}

onMouseEnter={e=>e.currentTarget.style.background="#EFF6FF"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>

<div style={{color:"#94A3B8",fontSize:9,fontWeight:700,textTransform:"uppercase"}}>{u.name} [{u.role}]</div>

<div style={{color:"#64748B",fontSize:9,fontFamily:"monospace"}}>{u.email} / {u.password}</div>

</div>

))}

</div>

</div>

<div style={{textAlign:"center",marginTop:18,color:"#94A3B8",fontSize:11}}>

© 2026 Larsen &amp; Toubro Limited · All Rights Reserved

</div>

</div>

<style>{"@keyframes spin{to{transform:rotate(360deg)}}"}</style>

</div>

);

}

function MapDashboard({ dark, t, onSiteClick, mapDark, setMapDark, routeCoords, compact=false }) {

const [hovered, setHovered] = useState(null);

const [drillSite, setDrillSite] = useState(null);

const [expandedSite, setExpandedSite] = useState(null);

const [drillTab, setDrillTab] = useState("progress");

const [simOpen, setSimOpen] = useState(false);

const [simWorkers, setSimWorkers] = useState(0);

const [simMachines, setSimMachines] = useState(0);

const [simWeather, setSimWeather] = useState(false);

const statusGlow = { "On Track":"#16A34A", "Caution":"#CA8A04", "Delayed":"#DC2626", "Near Complete":"#2563EB" };

const PLANNED_VS_ACTUAL_DASH = [

{w:"W1",p:8,a:7},{w:"W2",p:16,a:14},{w:"W3",p:24,a:21},{w:"W4",p:32,a:27},

{w:"W5",p:40,a:33},{w:"W6",p:48,a:40},{w:"W7",p:56,a:46},{w:"W8",p:64,a:52},

{w:"W9",p:72,a:58},{w:"W10",p:80,a:64},{w:"W11",p:88,a:null},{w:"W12",p:96,a:null},

];

const lastActual = PLANNED_VS_ACTUAL_DASH.filter(d=>d.a!==null).slice(-1)[0];

const gap = lastActual ? lastActual.p - lastActual.a : 0;

const SPI = lastActual ? (lastActual.a / lastActual.p).toFixed(2) : "1.00";

const simResult = () => {

let saved = simWorkers * 0.4 + simMachines * 1.2 - (simWeather ? 8 : 0);

return Math.max(0, Math.round(saved));

};

const openDrill = (site) => { setDrillSite(site); setDrillTab("progress"); onSiteClick(site); };

// Analytics data

const CPI = 0.94;

const allSitesLayer = SITES_DATA.map(s=>({

name:"S"+s.id, subgrade:s.layerProgress.subgrade||0, gsb:s.layerProgress.gsb||0,

wmm:s.layerProgress.wmm||0, prime:s.layerProgress.prime||0, dbm:s.layerProgress.dbm||0, bc:s.layerProgress.bc||0,

}));

const productivityData = SITES_DATA.map(s=>({

name:"S"+s.id, output:Math.round(s.workers*0.18*10)/10, idle:Math.round(s.machines*0.22), ppi:Math.round(70+s.progress*0.3)

}));

return (

<div>

{/* KPI CARDS */}

<div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:10,marginBottom:14}}>

{[

{l:"Total Sites", v:"6", icon:"🗺️", c:"#2563EB", sub:"Active Projects"},

{l:"Active Workers", v:"400", icon:"👷", c:"#16A34A", sub:"+12 today"},

{l:"Live Cameras", v:"11", icon:"📹", c:"#7C3AED", sub:"2 offline"},

{l:"Total Alerts", v:SITES_DATA.reduce((s,x)=>s+x.alerts,0).toString(), icon:"⚠️", c:"#DC2626", sub:"Needs action"},

{l:"Avg Progress", v:"64%", icon:"📊", c:"#0891B2", sub:"SPI: "+SPI},

{l:"PPE Compliance", v:"90%", icon:"🛡️", c:"#16A34A", sub:"↑ 2% this week"},

].map(k=>(

<div key={k.l} style={{background:t.panel,border:"1px solid "+t.border,borderRadius:12,padding:"12px 14px"}}>

<div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>

<div style={{color:t.muted,fontSize:9,fontWeight:700,letterSpacing:0.5}}>{k.l.toUpperCase()}</div>

<div style={{width:28,height:28,borderRadius:7,background:k.c+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13}}>{k.icon}</div>

</div>

<div style={{color:k.c,fontSize:22,fontWeight:800,marginBottom:2}}>{k.v}</div>

<div style={{color:t.muted,fontSize:10}}>{k.sub}</div>

</div>

))}

</div>

{/* MAIN GRID */}

<div style={{display:"grid",gridTemplateColumns:"1.55fr 1fr",gap:14,marginBottom:14}}>

{/* MAP */}

<div style={{background:t.panel,border:"1px solid "+t.border,borderRadius:14,padding:"14px",position:"relative"}}>

<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>

<div>

<div style={{color:t.text,fontWeight:700,fontSize:14}}>🗺️ Chennai – Ennore Port Corridor</div>

<div style={{color:t.muted,fontSize:10}}>NH-16 / NH-32 Alignment · Click site for drill-down</div>

</div>

<div style={{display:"flex",alignItems:"center",gap:8}}>

<span style={{background:"#16A34A18",color:"#16A34A",fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:20,border:"1px solid #16A34A40"}}>● LIVE</span>

<Toggle on={mapDark} onChange={setMapDark} color="#2563EB"/>

</div>

</div>

<div style={{position:"relative",borderRadius:10,overflow:"hidden",border:"1px solid "+t.border}}>

<div style={{width:'100%',height:420}}>

<MapContainer center={[(routeCoords?.[0]?.[0]+routeCoords?.[1]?.[0])/2 || 13.183, (routeCoords?.[0]?.[1]+routeCoords?.[1]?.[1])/2 || 80.311]} zoom={12} style={{height:'100%',width:'100%'}} scrollWheelZoom={false}>

<TileLayer url={mapDark? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}' : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'} attribution="&copy; Esri" />

{routeCoords && <Polyline positions={routeCoords} pathOptions={{color:'#F59E0B', weight:5, opacity:0.9}} />}

{SITES_DATA.map(site=>{

const mapXYToLatLng = (x,y)=>{

const latMax = 13.25, latMin = 12.95, lngMin = 80.20, lngMax = 80.38;

const lat = latMax - (y/100)*(latMax-latMin);

const lng = lngMin + (x/100)*(lngMax-lngMin);

return [lat,lng];

};

const pos = (site.lat && site.lng) ? [site.lat, site.lng] : mapXYToLatLng(site.mapX || 50, site.mapY || 50);

return (

<Marker key={site.id} position={pos} eventHandlers={{click:()=>openDrill(site)}}>

<Popup>

<div style={{fontWeight:700}}>{site.name}</div>

<div style={{fontSize:12}}>{site.progress}% · {site.workers} workers</div>

</Popup>

</Marker>

);

})}

</MapContainer>

</div>

<div style={{position:"absolute",bottom:6,left:6,display:"flex",gap:6,flexWrap:"wrap"}}>

{[["#16A34A","On Track"],["#CA8A04","Caution"],["#DC2626","Delayed"],["#2563EB","Near Complete"]].map(([c,l])=>(

<div key={l} style={{display:"flex",alignItems:"center",gap:4,background:mapDark?"rgba(11,17,32,0.88)":"rgba(255,255,255,0.88)",borderRadius:5,padding:"2px 7px"}}>

<div style={{width:7,height:7,borderRadius:"50%",background:c}}/>

<span style={{color:mapDark?"#94A3B8":"#374151",fontSize:9,fontWeight:600}}>{l}</span>

</div>

))}

</div>

</div>

</div>

{/* RIGHT: SPI CHART + AI INSIGHTS */}

<div style={{display:"flex",flexDirection:"column",gap:12}}>

<div style={{background:t.panel,border:"1px solid "+t.border,borderRadius:14,padding:"14px",flex:"0 0 auto"}}>

<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>

<div style={{color:t.text,fontWeight:700,fontSize:13}}>📈 Planned vs Actual Progress</div>

<div style={{display:"flex",gap:8}}>

<div style={{background:"#2563EB18",border:"1px solid #2563EB40",borderRadius:8,padding:"3px 9px"}}>

<span style={{color:"#2563EB",fontSize:10,fontWeight:700}}>SPI: {SPI}</span>

</div>

<div style={{background:"#DC262618",border:"1px solid #DC262640",borderRadius:8,padding:"3px 9px"}}>

<span style={{color:"#DC2626",fontSize:10,fontWeight:700}}>Gap: {gap}%</span>

</div>

</div>

</div>

<div style={{color:t.muted,fontSize:10,marginBottom:8}}>🤖 AI Forecast: Delay of ~12 days if trend continues</div>

<ResponsiveContainer width="100%" height={130}>

<AreaChart data={PLANNED_VS_ACTUAL_DASH} margin={{top:4,right:4,left:-20,bottom:0}}>

<defs>

<linearGradient id="gP2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563EB" stopOpacity={0.2}/><stop offset="95%" stopColor="#2563EB" stopOpacity={0}/></linearGradient>

<linearGradient id="gA2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#16A34A" stopOpacity={0.2}/><stop offset="95%" stopColor="#16A34A" stopOpacity={0}/></linearGradient>

</defs>

<CartesianGrid strokeDasharray="2 3" stroke={t.border}/>

<XAxis dataKey="w" tick={{fontSize:9,fill:t.muted}}/>

<YAxis tick={{fontSize:9,fill:t.muted}} unit="%"/>

<Tooltip contentStyle={{background:t.panel,border:"1px solid "+t.border,borderRadius:8,fontSize:10}}/>

<Area type="monotone" dataKey="p" name="Planned" stroke="#2563EB" fill="url(#gP2)" strokeWidth={2} strokeDasharray="4 2" dot={false}/>

<Area type="monotone" dataKey="a" name="Actual" stroke="#16A34A" fill="url(#gA2)" strokeWidth={2.5} dot={{r:2.5,fill:"#16A34A"}} connectNulls={false}/>

</AreaChart>

</ResponsiveContainer>

</div>

<div style={{background:"linear-gradient(135deg,"+(dark?"#0D1F3C":"#EFF6FF")+" 0%,"+(dark?"#111827":"#F0FDF4")+" 100%)",border:"1px solid "+(dark?"#1E3A5F":"#DBEAFE"),borderRadius:14,padding:"14px",flex:"0 0 auto"}}>

<div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>

<div style={{width:28,height:28,borderRadius:8,background:"linear-gradient(135deg,#2563EB,#7C3AED)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,boxShadow:"0 0 12px rgba(37,99,235,0.4)"}}>🤖</div>

<div>

<div style={{color:t.text,fontWeight:700,fontSize:13}}>AI Predictive Intelligence</div>

<div style={{color:t.muted,fontSize:10}}>Confidence Score: 92%</div>

</div>

</div>

<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>

{[

{l:"Est. Completion",v:"Sep 18, 2026",c:"#2563EB",icon:"📅"},

{l:"Delay Probability",v:"67%",c:"#DC2626",icon:"⏰"},

{l:"Risk Heat Score",v:"MEDIUM",c:"#CA8A04",icon:"🌡️"},

{l:"Productivity Trend",v:"↓ -3.2%",c:"#EF4444",icon:"📉"},

].map(x=>(

<div key={x.l} style={{background:dark?"rgba(255,255,255,0.04)":"rgba(255,255,255,0.7)",borderRadius:9,padding:"9px 10px",border:"1px solid "+(dark?"rgba(255,255,255,0.06)":"rgba(37,99,235,0.12)")}}>

<div style={{display:"flex",alignItems:"center",gap:5,marginBottom:3}}>

<span style={{fontSize:12}}>{x.icon}</span>

<span style={{color:t.muted,fontSize:9,fontWeight:600}}>{x.l.toUpperCase()}</span>

</div>

<div style={{color:x.c,fontSize:13,fontWeight:800}}>{x.v}</div>

</div>

))}

</div>

<button onClick={()=>setSimOpen(true)} style={{width:"100%",marginTop:10,padding:"9px",background:"linear-gradient(135deg,#2563EB,#7C3AED)",border:"none",borderRadius:9,color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>

⚡ Run Scenario Simulation

</button>

</div>

</div>

</div>

{/* ANALYTICS ROW */}

{!compact && <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>

<div style={{background:t.panel,border:"1px solid "+t.border,borderRadius:14,padding:"16px 18px"}}>

<div style={{color:t.text,fontWeight:700,fontSize:13,marginBottom:4}}>⚡ Productivity – All Sites</div>

<div style={{color:t.muted,fontSize:10,marginBottom:10}}>Output/Worker · Idle Machines · Productivity Index</div>

<ResponsiveContainer width="100%" height={150}>

<BarChart data={productivityData} barCategoryGap="20%">

<CartesianGrid strokeDasharray="3 3" stroke={t.border}/>

<XAxis dataKey="name" tick={{fontSize:11,fill:t.muted}}/>

<YAxis tick={{fontSize:10,fill:t.muted}}/>

<Tooltip contentStyle={{background:t.panel,border:"1px solid "+t.border,borderRadius:8,fontSize:11}}/>

<Legend wrapperStyle={{fontSize:10}}/>

<Bar dataKey="output" name="Output/Worker" fill="#2563EB" radius={[3,3,0,0]}/>

<Bar dataKey="idle" name="Idle Machines" fill="#DC2626" radius={[3,3,0,0]}/>

<Bar dataKey="ppi" name="Productivity Idx" fill="#16A34A" radius={[3,3,0,0]}/>

</BarChart>

</ResponsiveContainer>

</div>

<div style={{background:t.panel,border:"1px solid "+t.border,borderRadius:14,padding:"16px 18px"}}>

<div style={{color:t.text,fontWeight:700,fontSize:13,marginBottom:4}}>📊 Layer Progress – All Sites</div>

<div style={{color:t.muted,fontSize:10,marginBottom:10}}>NH layer completion by site</div>

<ResponsiveContainer width="100%" height={150}>

<BarChart data={allSitesLayer} barCategoryGap="15%">

<CartesianGrid strokeDasharray="3 3" stroke={t.border}/>

<XAxis dataKey="name" tick={{fontSize:11,fill:t.muted}}/>

<YAxis tick={{fontSize:10,fill:t.muted}} unit="%"/>

<Tooltip contentStyle={{background:t.panel,border:"1px solid "+t.border,borderRadius:8,fontSize:11}}/>

<Legend wrapperStyle={{fontSize:10}}/>

<Bar dataKey="subgrade" name="Subgrade" fill="#92400E" radius={[2,2,0,0]}/>

<Bar dataKey="gsb" name="GSB" fill="#B45309" radius={[2,2,0,0]}/>

<Bar dataKey="wmm" name="WMM" fill="#6B7280" radius={[2,2,0,0]}/>

<Bar dataKey="dbm" name="DBM" fill="#374151" radius={[2,2,0,0]}/>

<Bar dataKey="bc" name="BC" fill="#030712" radius={[2,2,0,0]}/>

</BarChart>

</ResponsiveContainer>

</div>

</div>}

{/* BOTTOM GRID: Sites Status + Safety Leaderboard */}

{!compact && <div style={{display:"grid",gridTemplateColumns:"1.3fr 1fr",gap:14}}>

{/* All Sites — Expandable Cards */}

<div style={{background:t.panel,border:"1px solid "+t.border,borderRadius:14,padding:"14px",display:"flex",flexDirection:"column",gap:0}}>

<div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>

<div style={{color:t.text,fontWeight:700,fontSize:13}}>📍 All Sites Status</div>

<div style={{color:t.muted,fontSize:10}}>{SITES_DATA.length} sites · click to expand</div>

</div>

{SITES_DATA.map((site)=>{

const isExp = expandedSite===site.id;

const layerKeys=["subgrade","gsb","wmm","prime","dbm","tack","bc"];

const layerLabels=["Subgrade","GSB","WMM","Prime","DBM","Tack","BC"];

const layerColors=["#6366F1","#3B82F6","#0EA5E9","#10B981","#F59E0B","#F97316","#EF4444"];

return (

<div key={site.id} style={{borderRadius:10,border:"1px solid "+(isExp?site.statusColor+"60":t.border),marginBottom:6,overflow:"hidden",transition:"all 0.2s",background:isExp?(dark?"rgba(37,99,235,0.06)":"rgba(37,99,235,0.03)"):"transparent"}}>

{/* Header row */}

<div onClick={()=>setExpandedSite(isExp?null:site.id)} style={{display:"flex",alignItems:"center",gap:9,padding:"9px 11px",cursor:"pointer",userSelect:"none"}}

onMouseEnter={e=>e.currentTarget.style.background=dark?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.02)"}

onMouseLeave={e=>e.currentTarget.style.background="transparent"}>

<div style={{width:34,height:34,borderRadius:9,background:site.statusColor+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>{site.icon}</div>

<div style={{flex:1,minWidth:0}}>

<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}>

<div style={{minWidth:0}}>

<span style={{color:t.text,fontSize:12,fontWeight:800,display:"block"}}>Site {site.id}</span>

<span style={{color:t.muted,fontSize:10,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",display:"block"}}>{site.name}</span>

</div>

<div style={{display:"flex",alignItems:"center",gap:6,flexShrink:0}}>

<span style={{color:site.statusColor,fontSize:11,fontWeight:800}}>{site.progress}%</span>

<span style={{color:isExp?t.text:t.muted,fontSize:10,transition:"transform 0.2s",display:"inline-block",transform:isExp?"rotate(90deg)":"rotate(0deg)"}}>▶</span>

</div>

</div>

<Bar2 pct={site.progress} color={site.statusColor} h={4}/>

<div style={{display:"flex",justifyContent:"space-between",marginTop:3}}>

<span style={{color:site.statusColor,fontSize:9,fontWeight:600}}>● {site.status}</span>

<span style={{color:t.muted,fontSize:9}}>⚠ {site.alerts} alerts</span>

</div>

</div>

</div>

{/* Expanded detail panel */}

{isExp&&(

<div style={{padding:"0 11px 12px",borderTop:"1px solid "+t.border}}>

{/* Site full name */}

<div style={{padding:"8px 0 6px",color:t.muted,fontSize:10,fontWeight:600,borderBottom:"1px solid "+t.border+"50",marginBottom:8}}>{site.full}</div>

{/* KPI row */}

<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6,marginBottom:10}}>

{[

{l:"Workers",v:site.workers+"/"+site.totalWorkers,icon:"👷",c:"#3B82F6"},

{l:"Machines",v:site.machines,icon:"🔧",c:"#6366F1"},

{l:"Safety",v:site.safetyScore+"%",icon:"🛡️",c:site.safetyScore>=90?"#16A34A":site.safetyScore>=80?"#CA8A04":"#DC2626"},

{l:"Budget",v:site.budget,icon:"💰",c:"#10B981"},

].map(k=>(

<div key={k.l} style={{background:dark?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.03)",borderRadius:8,padding:"7px 8px",textAlign:"center"}}>

<div style={{fontSize:14,marginBottom:2}}>{k.icon}</div>

<div style={{color:k.c,fontSize:12,fontWeight:800}}>{k.v}</div>

<div style={{color:t.muted,fontSize:9}}>{k.l}</div>

</div>

))}

</div>

{/* Risk badge */}

<div style={{display:"flex",gap:8,marginBottom:10}}>

<span style={{background:site.riskColor+"18",color:site.riskColor,fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:6,border:"1px solid "+site.riskColor+"40"}}>Risk: {site.risk}</span>

<span style={{background:t.panel2,color:t.muted,fontSize:10,padding:"3px 10px",borderRadius:6,border:"1px solid "+t.border}}>Layer: {site.currentLayer.toUpperCase()}</span>

</div>

{/* Layer progress */}

<div style={{marginBottom:10}}>

<div style={{color:t.muted,fontSize:10,fontWeight:600,marginBottom:5,letterSpacing:0.5}}>NH LAYER PROGRESS</div>

{layerKeys.map((lk,li)=>{

const pct=site.layerProgress[lk]||0;

return (

<div key={lk} style={{display:"flex",alignItems:"center",gap:7,marginBottom:4}}>

<div style={{width:36,color:t.muted,fontSize:9,fontWeight:600,flexShrink:0}}>{layerLabels[li]}</div>

<div style={{flex:1,height:6,background:t.border,borderRadius:3,overflow:"hidden"}}>

<div style={{width:pct+"%",height:"100%",background:layerColors[li],borderRadius:3,transition:"width 0.5s"}}/>

</div>

<div style={{width:28,color:pct>0?layerColors[li]:t.muted,fontSize:9,fontWeight:700,textAlign:"right",flexShrink:0}}>{pct>0?pct+"%":"—"}</div>

</div>

);

})}

</div>

{/* PPE Compliance */}

<div style={{marginBottom:10}}>

<div style={{color:t.muted,fontSize:10,fontWeight:600,marginBottom:5,letterSpacing:0.5}}>PPE COMPLIANCE</div>

<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4px 10px"}}>

{Object.entries(site.ppeData).map(([k,v])=>(

<div key={k} style={{display:"flex",alignItems:"center",gap:6}}>

<div style={{flex:1,height:5,background:t.border,borderRadius:3,overflow:"hidden"}}>

<div style={{width:v+"%",height:"100%",background:v>=90?"#16A34A":v>=75?"#CA8A04":"#DC2626",borderRadius:3}}/>

</div>

<span style={{color:t.muted,fontSize:9,width:50,textAlign:"right"}}>{k} {v}%</span>

</div>

))}

</div>

</div>

{/* Chainage table */}

<div style={{marginBottom:10}}>

<div style={{color:t.muted,fontSize:10,fontWeight:600,marginBottom:5,letterSpacing:0.5}}>CHAINAGE PROGRESS</div>

<div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:0}}>

{["Segment","Done","Workers","Layer"].map(h=>(

<div key={h} style={{color:t.muted,fontSize:9,fontWeight:700,padding:"3px 4px",borderBottom:"1px solid "+t.border}}>{h}</div>

))}

{site.chainage.flatMap((c,ci)=>

[c.km,c.done+"%",c.workers,c.layer].map((val,vi)=>(

<div key={ci+"-"+vi} style={{color:vi===1?(c.done>=75?"#16A34A":c.done>=50?"#CA8A04":"#DC2626"):t.text,fontSize:9,padding:"4px 4px",borderBottom:"1px solid "+t.border+"50",fontWeight:vi===1?700:400}}>{val}</div>

))

)}

</div>

</div>

{/* Recent alerts */}

<div>

<div style={{color:t.muted,fontSize:10,fontWeight:600,marginBottom:5,letterSpacing:0.5}}>RECENT ALERTS ({site.alerts_list?.length||0})</div>

{(site.alerts_list||[]).slice(0,3).map((al,ai)=>(

<div key={ai} style={{display:"flex",alignItems:"center",gap:7,padding:"5px 7px",borderRadius:6,background:al.sev==="critical"?"rgba(239,68,68,0.07)":"rgba(234,179,8,0.06)",marginBottom:4,border:"1px solid "+(al.sev==="critical"?"rgba(239,68,68,0.2)":"rgba(234,179,8,0.2)")}}>

<span style={{fontSize:10}}>{al.sev==="critical"?"🔴":"🟡"}</span>

<div style={{flex:1,minWidth:0}}>

<div style={{color:al.sev==="critical"?"#EF4444":"#EAB308",fontSize:10,fontWeight:700}}>{al.type}</div>

<div style={{color:t.muted,fontSize:9}}>{al.worker} · {al.cam} · {al.time}</div>

</div>

<div style={{fontSize:9,color:al.resolved?"#16A34A":"#DC2626",fontWeight:600}}>{al.resolved?"✓ Fixed":"● Open"}</div>

</div>

))}

{(site.alerts_list||[]).length===0&&<div style={{color:t.muted,fontSize:10,textAlign:"center",padding:"8px"}}>✅ No active alerts</div>}

<button onClick={()=>openDrill(site)} style={{width:"100%",marginTop:6,padding:"6px",background:"linear-gradient(135deg,"+site.statusColor+","+site.statusColor+"cc)",border:"none",borderRadius:7,color:"#fff",fontSize:10,fontWeight:700,cursor:"pointer"}}>

Open Full Drill-Down →

</button>

</div>

</div>

)}

</div>

);

})}

</div>

{/* Safety Leaderboard */}

<div style={{background:t.panel,border:"1px solid "+t.border,borderRadius:14,padding:"14px"}}>

<div style={{color:t.text,fontWeight:700,fontSize:13,marginBottom:12}}>🏆 Safety Leaderboard</div>

{[...SITES_DATA].sort((a,b)=>b.safetyScore-a.safetyScore).map((site,i)=>{

const medals=["🥇","🥈","🥉"];

const trend = i<2?"↑":i===3?"↓":"→";

const trendC = i<2?"#16A34A":i===3?"#DC2626":"#CA8A04";

const w = site.safetyScore;

return (

<div key={site.id} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 0",borderBottom:"1px solid "+t.border}}>

<span style={{fontSize:i<3?16:12,width:22,textAlign:"center"}}>{i<3?medals[i]:i+1+"."}</span>

<span style={{fontSize:13}}>{site.icon}</span>

<div style={{flex:1,minWidth:0}}>

<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:1}}>

<div style={{minWidth:0}}>

<span style={{color:t.text,fontSize:11,fontWeight:700,display:"block"}}>Site {site.id}</span>

<span style={{color:t.muted,fontSize:9,display:"block",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{site.name}</span>

</div>

<div style={{display:"flex",alignItems:"center",gap:5,flexShrink:0}}>

<span style={{color:trendC,fontSize:11,fontWeight:700}}>{trend}</span>

<span style={{color:w>=95?"#16A34A":w>=85?"#CA8A04":"#DC2626",fontSize:12,fontWeight:800}}>{w}%</span>

</div>

</div>

<div style={{height:4,background:t.border,borderRadius:3,overflow:"hidden",marginTop:3}}>

<div style={{width:w+"%",height:"100%",background:w>=95?"#16A34A":w>=85?"#CA8A04":"#DC2626",borderRadius:3}}/>

</div>

{w<85&&<div style={{color:"#DC2626",fontSize:9,marginTop:2,fontWeight:600}}>⚠ Needs Immediate Attention</div>}

</div>

</div>

);

})}

{/* AI Recommendation box */}

<div style={{marginTop:14,background:dark?"rgba(255,193,7,0.08)":"#FFFBEB",border:"1px solid #CA8A0440",borderRadius:9,padding:"10px 12px"}}>

<div style={{color:"#CA8A04",fontSize:11,fontWeight:700,marginBottom:4}}>⚡ AI Recommendation</div>

<div style={{color:t.sub,fontSize:11}}>Reallocate 12 workers from Site 1 → Site 3 to reduce delay by ~5 days. Consider renting 2 additional excavators for Site 5.</div>

</div>

</div>

</div>}

{/* DRILL-DOWN PANEL */}

{drillSite&&(

<div style={{position:"fixed",top:0,right:0,bottom:0,width:460,background:t.panel,borderLeft:"1px solid "+t.border,zIndex:800,display:"flex",flexDirection:"column",boxShadow:"-8px 0 32px rgba(0,0,0,0.3)",animation:"slideIn 0.25s ease"}}>

<div style={{padding:"16px 18px",borderBottom:"1px solid "+t.border,display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>

<div>

<div style={{display:"flex",alignItems:"center",gap:8}}>

<span style={{fontSize:20}}>{drillSite.icon}</span>

<div>

<span style={{color:t.text,fontWeight:800,fontSize:15}}>Site {drillSite.id}</span>

<span style={{color:t.muted,fontSize:12,marginLeft:6}}>{drillSite.name}</span>

</div>

<span style={{background:drillSite.statusColor+"18",color:drillSite.statusColor,fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:6,border:"1px solid "+drillSite.statusColor+"40"}}>{drillSite.status}</span>

</div>

<div style={{color:t.muted,fontSize:11,marginTop:2}}>{drillSite.full}</div>

</div>

<button onClick={()=>setDrillSite(null)} style={{width:30,height:30,borderRadius:7,border:"1px solid "+t.border,background:t.panel2,cursor:"pointer",color:t.text,fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>

</div>

<div style={{display:"flex",gap:2,padding:"10px 14px 0",borderBottom:"1px solid "+t.border,flexShrink:0}}>

{[["progress","📊 Progress"],["manpower","👷 Manpower"],["equipment","🔧 Equipment"],["safety","🛡️ Safety"],["quality","🏗️ Quality"]].map(([id,lbl])=>(

<button key={id} onClick={()=>setDrillTab(id)} style={{padding:"6px 12px",borderRadius:"7px 7px 0 0",border:"none",background:drillTab===id?(dark?"#1E3A5F":"#EFF6FF"):"transparent",color:drillTab===id?"#2563EB":t.muted,fontSize:11,fontWeight:drillTab===id?700:500,cursor:"pointer",borderBottom:drillTab===id?"2px solid #2563EB":"2px solid transparent"}}>

{lbl}

</button>

))}

</div>

<div style={{flex:1,overflowY:"auto",padding:"16px 18px"}}>

{drillTab==="progress"&&(

<div>

<div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:14}}>

{[{l:"Progress",v:drillSite.progress+"%",c:drillSite.statusColor},{l:"Workers",v:drillSite.workers+"/"+drillSite.totalWorkers,c:"#2563EB"},{l:"Alerts",v:drillSite.alerts,c:drillSite.alerts>0?"#DC2626":"#16A34A"}].map(x=>(

<div key={x.l} style={{background:t.panel2,borderRadius:10,padding:"10px 12px",border:"1px solid "+t.border,textAlign:"center"}}>

<div style={{color:t.muted,fontSize:10,marginBottom:4}}>{x.l}</div>

<div style={{color:x.c,fontSize:18,fontWeight:800}}>{x.v}</div>

</div>

))}

</div>

<div style={{color:t.text,fontWeight:700,fontSize:12,marginBottom:10}}>Daily Progress Chart</div>

<ResponsiveContainer width="100%" height={160}>

<BarChart data={[{d:"Mon",v:12},{d:"Tue",v:15},{d:"Wed",v:9},{d:"Thu",v:18},{d:"Fri",v:14},{d:"Sat",v:11},{d:"Sun",v:7}]} margin={{top:2,right:4,left:-20,bottom:0}}>

<CartesianGrid strokeDasharray="2 3" stroke={t.border}/>

<XAxis dataKey="d" tick={{fontSize:10,fill:t.muted}}/>

<YAxis tick={{fontSize:9,fill:t.muted}} unit="%"/>

<Tooltip contentStyle={{background:t.panel,border:"1px solid "+t.border,borderRadius:7,fontSize:10}}/>

<Bar dataKey="v" name="Work Done %" fill={drillSite.statusColor} radius={[3,3,0,0]}/>

</BarChart>

</ResponsiveContainer>

<div style={{marginTop:14,color:t.text,fontWeight:700,fontSize:12,marginBottom:8}}>NH Layer Progress</div>

{NH_LAYERS.map(layer=>{

const pct=drillSite.layerProgress[layer.id]||0;

return (

<div key={layer.id} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>

<div style={{width:10,height:10,borderRadius:2,background:pct>0?layer.color:t.border,flexShrink:0}}/>

<span style={{color:t.sub,fontSize:11,width:90,flexShrink:0}}>{layer.name.split("(")[0].trim()}</span>

<div style={{flex:1,height:8,background:t.border,borderRadius:4,overflow:"hidden"}}>

<div style={{width:pct+"%",height:"100%",background:layer.color,borderRadius:4}}/>

</div>

<span style={{color:pct===100?"#16A34A":pct>0?"#2563EB":t.muted,fontSize:11,fontWeight:700,width:36,textAlign:"right"}}>{pct>0?pct+"%":"–"}</span>

</div>

);

})}

</div>

)}

{drillTab==="manpower"&&(

<div>

<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>

{[{l:"Present Today",v:drillSite.workers,c:"#16A34A"},{l:"Total Deployed",v:drillSite.totalWorkers,c:"#2563EB"},{l:"Utilization",v:Math.round(drillSite.workers/drillSite.totalWorkers*100)+"%",c:"#7C3AED"},{l:"Overtime",v:"14",c:"#CA8A04"}].map(x=>(

<div key={x.l} style={{background:t.panel2,borderRadius:10,padding:"10px 12px",border:"1px solid "+t.border}}>

<div style={{color:t.muted,fontSize:10,marginBottom:4}}>{x.l}</div>

<div style={{color:x.c,fontSize:18,fontWeight:800}}>{x.v}</div>

</div>

))}

</div>

<div style={{color:t.text,fontWeight:700,fontSize:12,marginBottom:10}}>Weekly Workforce Attendance</div>

<ResponsiveContainer width="100%" height={120}>

<BarChart data={[{d:"Mon",v:85},{d:"Tue",v:92},{d:"Wed",v:88},{d:"Thu",v:95},{d:"Fri",v:90},{d:"Sat",v:72},{d:"Sun",v:40}]} margin={{top:2,right:4,left:-20,bottom:0}}>

<CartesianGrid strokeDasharray="2 3" stroke={t.border}/>

<XAxis dataKey="d" tick={{fontSize:10,fill:t.muted}}/>

<YAxis tick={{fontSize:9,fill:t.muted}} unit="%"/>

<Tooltip contentStyle={{background:t.panel,border:"1px solid "+t.border,borderRadius:7,fontSize:10}}/>

<Bar dataKey="v" name="Attendance %" fill="#2563EB" radius={[3,3,0,0]}/>

</BarChart>

</ResponsiveContainer>

</div>

)}

{drillTab==="equipment"&&(

<div>

<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>

{[{l:"Total Machines",v:drillSite.machines,c:"#CA8A04"},{l:"Utilization",v:"78%",c:"#16A34A"},{l:"Idle Machines",v:Math.round(drillSite.machines*0.22),c:"#DC2626"},{l:"Maintenance Due",v:"2",c:"#7C3AED"}].map(x=>(

<div key={x.l} style={{background:t.panel2,borderRadius:10,padding:"10px 12px",border:"1px solid "+t.border}}>

<div style={{color:t.muted,fontSize:10,marginBottom:4}}>{x.l}</div>

<div style={{color:x.c,fontSize:18,fontWeight:800}}>{x.v}</div>

</div>

))}

</div>

<div style={{color:t.text,fontWeight:700,fontSize:12,marginBottom:10}}>Equipment Utilization</div>

<ResponsiveContainer width="100%" height={160}>

<BarChart data={[{e:"Excavator",u:85},{e:"JCB",u:72},{e:"Paver",u:90},{e:"Roller",u:65},{e:"Crane",u:78},{e:"Mixer",u:55}]} layout="vertical" margin={{top:2,right:30,left:30,bottom:0}}>

<CartesianGrid strokeDasharray="2 3" stroke={t.border}/>

<XAxis type="number" tick={{fontSize:9,fill:t.muted}} unit="%"/>

<YAxis type="category" dataKey="e" tick={{fontSize:10,fill:t.muted}} width={55}/>

<Tooltip contentStyle={{background:t.panel,border:"1px solid "+t.border,borderRadius:7,fontSize:10}}/>

<Bar dataKey="u" name="Utilization %" fill="#CA8A04" radius={[0,3,3,0]}/>

</BarChart>

</ResponsiveContainer>

</div>

)}

{drillTab==="safety"&&(

<div>

<div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:14}}>

{[{l:"Safety Score",v:drillSite.safetyScore+"%",c:drillSite.safetyScore>=95?"#16A34A":"#CA8A04"},{l:"Violations",v:drillSite.alerts,c:drillSite.alerts>2?"#DC2626":"#CA8A04"},{l:"PPE Avg",v:Math.round((drillSite.ppeData.helmet+drillSite.ppeData.vest+drillSite.ppeData.gloves+drillSite.ppeData.boots)/4)+"%",c:"#2563EB"}].map(x=>(

<div key={x.l} style={{background:t.panel2,borderRadius:10,padding:"10px 12px",border:"1px solid "+t.border,textAlign:"center"}}>

<div style={{color:t.muted,fontSize:10,marginBottom:4}}>{x.l}</div>

<div style={{color:x.c,fontSize:18,fontWeight:800}}>{x.v}</div>

</div>

))}

</div>

<div style={{color:t.text,fontWeight:700,fontSize:12,marginBottom:10}}>PPE Compliance</div>

{[{l:"Hard Hat",v:drillSite.ppeData.helmet},{l:"Safety Vest",v:drillSite.ppeData.vest},{l:"Gloves",v:drillSite.ppeData.gloves},{l:"Safety Boots",v:drillSite.ppeData.boots}].map(p=>(

<div key={p.l} style={{marginBottom:10}}>

<div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>

<span style={{color:t.sub,fontSize:12}}>{p.l}</span>

<span style={{color:p.v>=90?"#16A34A":p.v>=75?"#CA8A04":"#DC2626",fontSize:12,fontWeight:700}}>{p.v}%</span>

</div>

<Bar2 pct={p.v} color={p.v>=90?"#16A34A":p.v>=75?"#CA8A04":"#DC2626"} h={8}/>

</div>

))}

</div>

)}

{drillTab==="quality"&&(

<div>

<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>

{[{l:"Surface Quality",v:"87%",c:"#16A34A"},{l:"Compaction",v:"94%",c:"#2563EB"},{l:"Crack Detected",v:"2 zones",c:"#DC2626"},{l:"Layer Tolerance",v:"±3mm",c:"#CA8A04"}].map(x=>(

<div key={x.l} style={{background:t.panel2,borderRadius:10,padding:"10px 12px",border:"1px solid "+t.border}}>

<div style={{color:t.muted,fontSize:10,marginBottom:4}}>{x.l}</div>

<div style={{color:x.c,fontSize:16,fontWeight:800}}>{x.v}</div>

</div>

))}

</div>

<div style={{color:t.text,fontWeight:700,fontSize:12,marginBottom:10}}>Surface Quality Trend</div>

<ResponsiveContainer width="100%" height={140}>

<AreaChart data={[{d:"M1",q:82},{d:"M2",q:79},{d:"M3",q:85},{d:"M4",q:88},{d:"M5",q:84},{d:"M6",q:87}]} margin={{top:2,right:4,left:-20,bottom:0}}>

<CartesianGrid strokeDasharray="2 3" stroke={t.border}/>

<XAxis dataKey="d" tick={{fontSize:10,fill:t.muted}}/>

<YAxis tick={{fontSize:9,fill:t.muted}} unit="%"/>

<Tooltip contentStyle={{background:t.panel,border:"1px solid "+t.border,borderRadius:7,fontSize:10}}/>

<Area type="monotone" dataKey="q" name="Quality Score" stroke="#16A34A" fill="rgba(22,163,74,0.15)" strokeWidth={2.5} dot={{r:3,fill:"#16A34A"}}/>

</AreaChart>

</ResponsiveContainer>

</div>

)}

</div>

</div>

)}

{/* SCENARIO SIMULATION MODAL */}

{simOpen&&(

<div style={{position:"fixed",inset:0,zIndex:900,background:"rgba(0,0,0,0.6)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center"}} onClick={()=>setSimOpen(false)}>

<div style={{background:t.panel,border:"1px solid "+t.border,borderRadius:18,padding:"28px 32px",width:420,maxWidth:"95vw",boxShadow:"0 24px 64px rgba(0,0,0,0.4)"}} onClick={e=>e.stopPropagation()}>

<div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20}}>

<div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#2563EB,#7C3AED)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>⚡</div>

<div>

<div style={{color:t.text,fontWeight:800,fontSize:16}}>Scenario Simulation</div>

<div style={{color:t.muted,fontSize:11}}>Adjust parameters to forecast impact</div>

</div>

</div>

{[

{l:"Additional Workers",v:simWorkers,set:setSimWorkers,min:0,max:50,step:5,icon:"👷"},

{l:"Additional Machines",v:simMachines,set:setSimMachines,min:0,max:10,step:1,icon:"🔧"},

].map(x=>(

<div key={x.l} style={{marginBottom:16}}>

<div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>

<span style={{color:t.sub,fontSize:12}}>{x.icon} {x.l}</span>

<span style={{color:"#2563EB",fontSize:13,fontWeight:700}}>+{x.v}</span>

</div>

<input type="range" min={x.min} max={x.max} step={x.step} value={x.v}

onChange={e=>x.set(+e.target.value)}

style={{width:"100%",accentColor:"#2563EB",cursor:"pointer"}}/>

</div>

))}

<div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20,padding:"12px",background:dark?"rgba(255,255,255,0.04)":"#F8FAFF",borderRadius:10,border:"1px solid "+t.border,cursor:"pointer"}} onClick={()=>setSimWeather(!simWeather)}>

<div style={{width:18,height:18,borderRadius:4,border:"2px solid "+(simWeather?"#1D6FEB":"#CBD5E1"),background:simWeather?"#1D6FEB":"transparent",display:"flex",alignItems:"center",justifyContent:"center"}}>

{simWeather&&<svg width="10" height="10" viewBox="0 0 12 12"><polyline points="2,6 5,9 10,3" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>}

</div>

<span style={{color:t.sub,fontSize:12}}>🌧️ Simulate Weather Delay (+8 days impact)</span>

</div>

<div style={{background:"linear-gradient(135deg,"+(dark?"#0D1F3C":"#EFF6FF")+","+(dark?"#111827":"#F0FDF4")+")",borderRadius:12,padding:"16px",marginBottom:18,border:"1px solid "+(dark?"#1E3A5F":"#DBEAFE")}}>

<div style={{color:t.muted,fontSize:11,marginBottom:6}}>🤖 AI Simulation Result</div>

{simResult()>0

? <div style={{color:"#16A34A",fontSize:20,fontWeight:800}}>✅ Save {simResult()} days</div>

: <div style={{color:"#DC2626",fontSize:20,fontWeight:800}}>⚠ No improvement</div>}

<div style={{color:t.sub,fontSize:12,marginTop:4}}>

New estimated completion: <strong style={{color:"#2563EB"}}>

{simResult()>0?"Aug "+(18-simResult())+", 2026":"Sep 18, 2026"}

</strong>

</div>

</div>

<button onClick={()=>setSimOpen(false)} style={{width:"100%",padding:"11px",background:"linear-gradient(135deg,#2563EB,#1D4ED8)",border:"none",borderRadius:10,color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer"}}>

Close Simulation

</button>

</div>

</div>

)}

<style>{"@keyframes slideIn{from{transform:translateX(100%)}to{transform:translateX(0)}}"}</style>

</div>

);

}

function CamerasPage({ dark, t }) {

const [uploadedMedia, setUploadedMedia] = useState(null);

const [mediaType, setMediaType] = useState(null);

const [analyzing, setAnalyzing] = useState(false);

const [detections, setDetections] = useState(null);

const [showModal, setShowModal] = useState(false);

const canvasRef = useRef(null);

const imgRef = useRef(null);

const fileRef = useRef(null);

const YOLO_LABELS = ["Hard Hat ✓","No Helmet ✗","Safety Vest ✓","No Vest ✗","Person","Machinery","Vehicle","PPE Compliant"];

const YOLO_COLORS = ["#16A34A","#DC2626","#16A34A","#DC2626","#2563EB","#CA8A04","#7C3AED","#0891B2"];

const generateDetections = (w, h) => {

const count = 3 + Math.floor(Math.random()*4);

return Array.from({length:count},(_,i)=>{

const lIdx = Math.floor(Math.random()*YOLO_LABELS.length);

const bw = w*(0.1+Math.random()*0.15), bh = h*(0.15+Math.random()*0.2);

return { label:YOLO_LABELS[lIdx], color:YOLO_COLORS[lIdx], x:Math.random()*(w-bw), y:Math.random()*(h-bh), w:bw, h:bh, conf:(0.72+Math.random()*0.26).toFixed(2) };

});

};

const drawDetections = (dets, imgW, imgH) => {

const canvas = canvasRef.current;

if(!canvas) return;

const ctx = canvas.getContext("2d");

canvas.width = imgW; canvas.height = imgH;

if(imgRef.current) ctx.drawImage(imgRef.current, 0, 0, imgW, imgH);

dets.forEach(d=>{

ctx.strokeStyle = d.color; ctx.lineWidth = 2;

ctx.strokeRect(d.x, d.y, d.w, d.h);

ctx.fillStyle = d.color+"CC";

ctx.fillRect(d.x, d.y-20, d.label.length*7+50, 20);

ctx.fillStyle = "#fff"; ctx.font = "bold 11px Inter, sans-serif";

ctx.fillText(`${d.label} ${d.conf}`, d.x+4, d.y-6);

});

};

const handleFile = (e) => {

const file = e.target.files[0];

if(!file) return;

const url = URL.createObjectURL(file);

const type = file.type.startsWith("video")?"video":"image";

setUploadedMedia(url); setMediaType(type); setDetections(null); setShowModal(true);

};

const runAnalysis = () => {

setAnalyzing(true); setDetections(null);

setTimeout(()=>{

if(imgRef.current){

const w = imgRef.current.naturalWidth || imgRef.current.width || 640;

const h = imgRef.current.naturalHeight || imgRef.current.height || 480;

const dets = generateDetections(w, h);

setDetections(dets); setAnalyzing(false);

setTimeout(()=>drawDetections(dets, w, h), 50);

} else {

const dets = generateDetections(640, 480);

setDetections(dets); setAnalyzing(false);

}

}, 2500);

};

const violations = detections ? detections.filter(d=>d.label.includes("✗")).length : 0;

const compliant = detections ? detections.filter(d=>d.label.includes("✓")||d.label==="PPE Compliant").length : 0;

return (

<div>

<div style={{color:t.text,fontWeight:800,fontSize:20,marginBottom:4}}>Live Camera Feed</div>

<div style={{color:t.sub,fontSize:12,marginBottom:18}}>Upload image/video for YOLO v8 AI analysis · Click any camera for details</div>

<div style={{background:t.panel,border:`2px dashed ${t.border2}`,borderRadius:14,padding:"24px",marginBottom:20,textAlign:"center",cursor:"pointer"}}

onClick={()=>fileRef.current.click()}>

<input ref={fileRef} type="file" accept="image/*,video/*" style={{display:"none"}} onChange={handleFile}/>

<div style={{fontSize:36,marginBottom:8}}>🤖</div>

<div style={{color:t.text,fontWeight:700,fontSize:15,marginBottom:4}}>Upload Image or Video for YOLO v8 Analysis</div>

<div style={{color:t.sub,fontSize:12}}>Detects: Hard Hat, Safety Vest, PPE Compliance, Persons, Machinery</div>

</div>

{showModal && uploadedMedia && (

<div style={{position:"fixed",inset:0,zIndex:950,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,0.75)"}} onClick={()=>setShowModal(false)}>

<div onClick={e=>e.stopPropagation()} style={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:16,width:760,maxWidth:"95vw",maxHeight:"92vh",overflow:"hidden",display:"flex",flexDirection:"column"}}>

<div style={{padding:"16px 20px",borderBottom:`1px solid ${t.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",flexShrink:0}}>

<div style={{color:t.text,fontWeight:800,fontSize:16}}>🤖 YOLO v8 AI Analysis</div>

<div style={{display:"flex",gap:8}}>

<button onClick={runAnalysis} disabled={analyzing} style={{padding:"8px 16px",background:analyzing?"#94A3B8":"#2563EB",border:"none",borderRadius:8,color:"#fff",fontSize:12,fontWeight:700,cursor:analyzing?"not-allowed":"pointer"}}>

{analyzing?"Analyzing...":"Run Analysis"}

</button>

<button onClick={()=>setShowModal(false)} style={{width:32,height:32,borderRadius:8,border:`1px solid ${t.border}`,background:"transparent",cursor:"pointer"}}><Ic d={I.x} size={15} color={t.sub}/></button>

</div>

</div>

<div style={{flex:1,overflowY:"auto",padding:"16px 20px"}}>

<div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:14}}>

<div>

<div style={{background:"#000",borderRadius:10,overflow:"hidden",position:"relative",minHeight:280}}>

{mediaType==="image"?(

<><img ref={imgRef} src={uploadedMedia} alt="upload" style={{width:"100%",display:detections?"none":"block"}}/><canvas ref={canvasRef} style={{width:"100%",display:detections?"block":"none"}}/></>

):(

<video src={uploadedMedia} controls style={{width:"100%"}}/>

)}

{analyzing&&(

<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.6)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>

<div style={{width:48,height:48,border:"3px solid rgba(37,99,235,0.3)",borderTopColor:"#2563EB",borderRadius:"50%",animation:"spin 0.8s linear infinite",marginBottom:12}}/>

<div style={{color:"#fff",fontWeight:700}}>Running YOLO v8...</div>

</div>

)}

</div>

</div>

<div>

{detections?(

<>

<div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:14}}>

{[{l:"Detected",v:detections.length,c:"#2563EB"},{l:"Violations",v:violations,c:"#DC2626"},{l:"Compliant",v:compliant,c:"#16A34A"}].map(s=>(

<div key={s.l} style={{background:t.panel2,border:`1px solid ${t.border}`,borderRadius:9,padding:"10px",textAlign:"center"}}>

<div style={{color:t.muted,fontSize:9}}>{s.l.toUpperCase()}</div>

<div style={{color:s.c,fontSize:22,fontWeight:800}}>{s.v}</div>

</div>

))}

</div>

<div style={{maxHeight:280,overflowY:"auto"}}>

{detections.map((d,i)=>(

<div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 10px",background:t.panel2,border:`1px solid ${t.border}`,borderRadius:7,marginBottom:5}}>

<div style={{display:"flex",alignItems:"center",gap:8}}>

<div style={{width:10,height:10,borderRadius:2,background:d.color}}/>

<span style={{color:t.text,fontSize:12}}>{d.label}</span>

</div>

<span style={{background:d.color+"18",color:d.color,fontSize:11,fontWeight:700,padding:"2px 8px",borderRadius:5}}>{(parseFloat(d.conf)*100).toFixed(0)}%</span>

</div>

))}

</div>

</>

):(

<div style={{textAlign:"center",padding:"40px 20px"}}>

<div style={{fontSize:40,marginBottom:10}}>🔍</div>

<div style={{color:t.sub,fontSize:13}}>Click "Run Analysis" to start YOLO v8 detection</div>

</div>

)}

</div>

</div>

</div>

</div>

</div>

)}

{SITES_DATA.map(site=>(

<div key={site.id} style={{marginBottom:22}}>

<div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>

<span style={{fontSize:18}}>{site.icon}</span>

<span style={{color:t.text,fontWeight:700,fontSize:14}}>Site {site.id} – {site.name}</span>

<span style={{background:site.statusColor+"18",color:site.statusColor,fontSize:10,fontWeight:600,padding:"2px 9px",borderRadius:5}}>{site.status}</span>

</div>

<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:10}}>

{site.cameras.map(cam=>(

<div key={cam.id} style={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:11,overflow:"hidden",cursor:"pointer"}}>

<div style={{position:"relative",background:"#0B1120",height:120,display:"flex",alignItems:"center",justifyContent:"center"}}>

<div style={{textAlign:"center",zIndex:1}}><div style={{fontSize:26}}>📹</div></div>

<div style={{position:"absolute",top:8,left:10,display:"flex",alignItems:"center",gap:5}}>

<div style={{width:6,height:6,borderRadius:"50%",background:cam.status==="online"?"#22C55E":"#EF4444"}}/>

<span style={{color:"#fff",fontSize:9,fontWeight:700}}>{cam.status==="online"?"LIVE":"OFFLINE"}</span>

</div>

{cam.ai&&<div style={{position:"absolute",top:8,right:8,background:"rgba(124,58,237,0.9)",borderRadius:4,padding:"1px 6px",color:"#fff",fontSize:8,fontWeight:700}}>AI</div>}

<div style={{position:"absolute",bottom:6,right:8,color:"rgba(255,255,255,0.4)",fontSize:8,fontFamily:"monospace"}}>{cam.id}</div>

</div>

<div style={{padding:"9px 11px"}}>

<div style={{color:t.text,fontWeight:600,fontSize:11,marginBottom:4}}>{cam.loc}</div>

<div style={{display:"flex",gap:5,flexWrap:"wrap"}}>

<span style={{background:t.panel2,color:t.muted,fontSize:9,padding:"2px 6px",borderRadius:4}}>{cam.chainage}</span>

<span style={{background:t.panel2,color:t.muted,fontSize:9,padding:"2px 6px",borderRadius:4}}>{cam.res}</span>

</div>

</div>

</div>

))}

</div>

</div>

))}

</div>

);

}

function AnalyticsPage({ dark, t }) {

const [sel, setSel] = useState(1);

const site = SITES_DATA.find(s=>s.id===sel);

const CPI = 0.94; const SPI = 0.87;

const burnData = [{m:"Jan",b:12},{m:"Feb",b:28},{m:"Mar",b:41},{m:"Apr",b:56},{m:"May",b:68},{m:"Jun",b:79}];

const productivityData = SITES_DATA.map(s=>({

name:"S"+s.id, output:Math.round(s.workers*0.18*10)/10, idle:Math.round(s.machines*0.22), ppi:Math.round(70+s.progress*0.3)

}));

const allSitesLayer = SITES_DATA.map(s=>({

name:"S"+s.id, subgrade:s.layerProgress.subgrade||0, gsb:s.layerProgress.gsb||0,

wmm:s.layerProgress.wmm||0, prime:s.layerProgress.prime||0, dbm:s.layerProgress.dbm||0, bc:s.layerProgress.bc||0,

}));

return (

<div>

<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>

<div>

<div style={{color:t.text,fontWeight:800,fontSize:20}}>Advanced Analytics & Intelligence</div>

<div style={{color:t.sub,fontSize:12}}>Productivity · Cost Performance · NH Layers · Resources</div>

</div>

<select value={sel} onChange={e=>setSel(+e.target.value)} style={{padding:"9px 14px",background:t.panel,border:"1px solid "+t.border,borderRadius:9,color:t.text,fontSize:13,cursor:"pointer"}}>

{SITES_DATA.map(s=><option key={s.id} value={s.id}>Site {s.id} – {s.name}</option>)}

</select>

</div>

<div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:10,marginBottom:14}}>

{[

{l:"CPI",v:CPI,icon:"💰",c:CPI>=1?"#16A34A":"#DC2626",sub:CPI>=1?"On Budget":"Over Budget"},

{l:"SPI",v:SPI,icon:"📅",c:SPI>=1?"#16A34A":"#DC2626",sub:SPI>=1?"On Schedule":"Delayed"},

{l:"Budget Burn",v:"79%",icon:"🔥",c:"#CA8A04",sub:"₹18.4Cr spent"},

{l:"Productivity Idx",v:"82",icon:"⚡",c:"#7C3AED",sub:"↑ 3 pts vs last wk"},

{l:"Idle Machinery",v:"22%",icon:"⚙️",c:"#EF4444",sub:"Cost: ₹84K/day"},

{l:"Workforce Imbal",v:"3 sites",icon:"👷",c:"#CA8A04",sub:"Reallocation needed"},

].map(k=>(

<div key={k.l} style={{background:t.panel,border:"1px solid "+t.border,borderRadius:12,padding:"12px 14px"}}>

<div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>

<div style={{color:t.muted,fontSize:9,fontWeight:700,letterSpacing:0.5}}>{k.l.toUpperCase()}</div>

<span style={{fontSize:14}}>{k.icon}</span>

</div>

<div style={{color:k.c,fontSize:20,fontWeight:800,marginBottom:2}}>{typeof k.v==="number"?k.v.toFixed(2):k.v}</div>

<div style={{color:t.muted,fontSize:10}}>{k.sub}</div>

</div>

))}

</div>

<div style={{display:"grid",gridTemplateColumns:"1.3fr 1fr",gap:14,marginBottom:14}}>

<div style={{background:t.panel,border:"1px solid "+t.border,borderRadius:14,padding:"16px 18px"}}>

<div style={{color:t.text,fontWeight:700,fontSize:14,marginBottom:12}}>⚡ Productivity Analytics – All Sites</div>

<ResponsiveContainer width="100%" height={180}>

<BarChart data={productivityData} barCategoryGap="20%">

<CartesianGrid strokeDasharray="3 3" stroke={t.border}/>

<XAxis dataKey="name" tick={{fontSize:11,fill:t.muted}}/>

<YAxis tick={{fontSize:10,fill:t.muted}}/>

<Tooltip contentStyle={{background:t.panel,border:"1px solid "+t.border,borderRadius:8,fontSize:11}}/>

<Legend wrapperStyle={{fontSize:10}}/>

<Bar dataKey="output" name="Output/Worker (m³)" fill="#2563EB" radius={[3,3,0,0]}/>

<Bar dataKey="idle" name="Idle Machines" fill="#DC2626" radius={[3,3,0,0]}/>

<Bar dataKey="ppi" name="Productivity Index" fill="#16A34A" radius={[3,3,0,0]}/>

</BarChart>

</ResponsiveContainer>

</div>

<div style={{background:t.panel,border:"1px solid "+t.border,borderRadius:14,padding:"16px 18px"}}>

<div style={{color:t.text,fontWeight:700,fontSize:14,marginBottom:4}}>💰 Budget Burn Rate</div>

<div style={{color:t.muted,fontSize:11,marginBottom:12}}>CPI: {CPI} · SPI: {SPI} · Total: ₹23.2Cr</div>

<ResponsiveContainer width="100%" height={140}>

<AreaChart data={burnData} margin={{top:4,right:4,left:-20,bottom:0}}>

<defs>

<linearGradient id="gBurn" x1="0" y1="0" x2="0" y2="1">

<stop offset="5%" stopColor="#CA8A04" stopOpacity={0.3}/><stop offset="95%" stopColor="#CA8A04" stopOpacity={0}/>

</linearGradient>

</defs>

<CartesianGrid strokeDasharray="2 3" stroke={t.border}/>

<XAxis dataKey="m" tick={{fontSize:10,fill:t.muted}}/>

<YAxis tick={{fontSize:9,fill:t.muted}} unit="%"/>

<Tooltip contentStyle={{background:t.panel,border:"1px solid "+t.border,borderRadius:8,fontSize:11}}/>

<Area type="monotone" dataKey="b" name="Budget Used %" stroke="#CA8A04" fill="url(#gBurn)" strokeWidth={2.5} dot={{r:3,fill:"#CA8A04"}}/>

</AreaChart>

</ResponsiveContainer>

</div>

</div>

<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>

<div style={{background:t.panel,border:"1px solid "+t.border,borderRadius:14,padding:"16px 18px"}}>

<div style={{color:t.text,fontWeight:700,fontSize:14,marginBottom:14}}>📊 Layer Comparison – All Sites</div>

<ResponsiveContainer width="100%" height={200}>

<BarChart data={allSitesLayer} barCategoryGap="15%">

<CartesianGrid strokeDasharray="3 3" stroke={t.border}/>

<XAxis dataKey="name" tick={{fontSize:11,fill:t.muted}}/>

<YAxis tick={{fontSize:10,fill:t.muted}} unit="%"/>

<Tooltip contentStyle={{background:t.panel,border:"1px solid "+t.border,borderRadius:8,fontSize:11}}/>

<Legend wrapperStyle={{fontSize:10}}/>

<Bar dataKey="subgrade" name="Subgrade" fill="#92400E" radius={[2,2,0,0]}/>

<Bar dataKey="gsb" name="GSB" fill="#B45309" radius={[2,2,0,0]}/>

<Bar dataKey="wmm" name="WMM" fill="#6B7280" radius={[2,2,0,0]}/>

<Bar dataKey="dbm" name="DBM" fill="#374151" radius={[2,2,0,0]}/>

<Bar dataKey="bc" name="BC" fill="#030712" radius={[2,2,0,0]}/>

</BarChart>

</ResponsiveContainer>

</div>

<div style={{background:t.panel,border:"1px solid "+t.border,borderRadius:14,padding:"16px 18px"}}>

<div style={{color:t.text,fontWeight:700,fontSize:14,marginBottom:4}}>🎯 Planned vs Actual – Site {site.id}: {site.name}</div>

<ResponsiveContainer width="100%" height={200}>

<AreaChart data={PLANNED_ACTUAL} margin={{top:4,right:4,left:-20,bottom:0}}>

<defs>

<linearGradient id="gP3" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563EB" stopOpacity={0.2}/><stop offset="95%" stopColor="#2563EB" stopOpacity={0}/></linearGradient>

<linearGradient id="gA3" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#16A34A" stopOpacity={0.2}/><stop offset="95%" stopColor="#16A34A" stopOpacity={0}/></linearGradient>

</defs>

<CartesianGrid strokeDasharray="2 3" stroke={t.border}/>

<XAxis dataKey="ch" tick={{fontSize:10,fill:t.muted}}/>

<YAxis tick={{fontSize:9,fill:t.muted}} unit="%"/>

<Tooltip contentStyle={{background:t.panel,border:"1px solid "+t.border,borderRadius:8,fontSize:11}}/>

<Legend wrapperStyle={{fontSize:11}}/>

<Area type="monotone" dataKey="planned" name="Planned" stroke="#2563EB" fill="url(#gP3)" strokeWidth={2} strokeDasharray="4 2" dot={false}/>

<Area type="monotone" dataKey="actual" name="Actual" stroke="#16A34A" fill="url(#gA3)" strokeWidth={2.5} dot={{r:3,fill:"#16A34A"}}/>

</AreaChart>

</ResponsiveContainer>

</div>

</div>

</div>

);

}

function AlertsPage({ dark, t }) {

const all = SITES_DATA.flatMap(s=>s.alerts_list.map(a=>({...a,siteName:"Site "+s.id+" – "+s.name,siteIcon:s.icon})));

const [filter,setFilter]=useState("all");

const [alerts,setAlerts]=useState(all);

const [soundOn,setSoundOn]=useState(true);

const resolve = (i) => setAlerts(prev=>prev.map((a,idx)=>idx===i?{...a,resolved:true}:a));

const filtered = filter==="all"?alerts:filter==="active"?alerts.filter(a=>!a.resolved):alerts.filter(a=>a.sev===filter);

return (

<div>

<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>

<div>

<div style={{color:t.text,fontWeight:800,fontSize:20}}>Safety Alerts</div>

<div style={{color:t.sub,fontSize:12}}>Real-time alerts across all sites</div>

</div>

<div style={{display:"flex",alignItems:"center",gap:10}}>

<div style={{display:"flex",alignItems:"center",gap:8,background:t.panel,border:`1px solid ${t.border}`,borderRadius:9,padding:"8px 14px"}}>

<span style={{color:t.sub,fontSize:12}}>🔔 Alert Sound</span>

<Toggle on={soundOn} onChange={setSoundOn} color="#DC2626"/>

</div>

</div>

</div>

<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:16}}>

{[{l:"Total",v:alerts.length,c:"#2563EB"},{l:"Active",v:alerts.filter(a=>!a.resolved).length,c:"#DC2626"},{l:"Critical",v:alerts.filter(a=>a.sev==="critical").length,c:"#EA580C"},{l:"Resolved",v:alerts.filter(a=>a.resolved).length,c:"#16A34A"}].map(s=>(

<div key={s.l} style={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:11,padding:"13px 15px"}}>

<div style={{color:t.muted,fontSize:10,fontWeight:600}}>{s.l.toUpperCase()}</div>

<div style={{color:s.c,fontSize:26,fontWeight:800}}>{s.v}</div>

</div>

))}

</div>

<div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap"}}>

{[["all","All"],["active","🔴 Active"],["critical","Critical"],["warning","Warning"]].map(([k,l])=>(

<button key={k} onClick={()=>setFilter(k)} style={{padding:"7px 14px",borderRadius:8,border:`1px solid ${filter===k?"#2563EB":t.border}`,background:filter===k?"#2563EB":"transparent",color:filter===k?"#fff":t.sub,fontSize:12,fontWeight:filter===k?700:500,cursor:"pointer"}}>

{l}

</button>

))}

</div>

<div style={{display:"flex",flexDirection:"column",gap:8}}>

{filtered.map((a,i)=>(

<div key={i} style={{background:t.panel,border:`1px solid ${a.resolved?t.border:a.sev==="critical"?"rgba(220,38,38,0.2)":"rgba(202,138,4,0.2)"}`,borderLeft:`3px solid ${a.sev==="critical"?"#DC2626":a.sev==="warning"?"#CA8A04":"#2563EB"}`,borderRadius:10,padding:"13px 16px",display:"flex",alignItems:"center",gap:12}}>

<span style={{fontSize:18,flexShrink:0}}>{a.siteIcon}</span>

<div style={{flex:1}}>

<div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4,flexWrap:"wrap"}}>

<span style={{color:t.text,fontWeight:700,fontSize:13}}>{a.type}</span>

<span style={{background:a.sev==="critical"?"#FEF2F2":"#FFF7ED",color:a.sev==="critical"?"#DC2626":"#CA8A04",fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:5}}>{a.sev}</span>

<span style={{background:a.resolved?"#F0FDF4":"#FEF2F2",color:a.resolved?"#16A34A":"#DC2626",fontSize:10,fontWeight:600,padding:"2px 8px",borderRadius:5}}>{a.resolved?"✓ Resolved":"● Active"}</span>

</div>

<div style={{display:"flex",gap:14,flexWrap:"wrap"}}>

<span style={{color:t.muted,fontSize:11}}>📍 {a.siteName}</span>

<span style={{color:t.muted,fontSize:11}}>👤 {a.worker}</span>

<span style={{color:t.muted,fontSize:11}}>📷 {a.cam}</span>

<span style={{color:t.muted,fontSize:11}}>🕐 {a.time}</span>

</div>

</div>

{!a.resolved&&<button onClick={()=>resolve(i)} style={{padding:"7px 14px",background:"#16A34A18",border:"1px solid #16A34A44",borderRadius:7,color:"#16A34A",fontSize:12,fontWeight:600,cursor:"pointer",flexShrink:0}}>✓ Resolve</button>}

</div>

))}

{filtered.length===0&&(

<div style={{textAlign:"center",padding:"48px",background:t.panel,border:`1px solid ${t.border}`,borderRadius:14}}>

<div style={{fontSize:40,marginBottom:8}}>✅</div>

<div style={{color:t.sub,fontSize:14}}>No alerts in this category</div>

</div>

)}

</div>

</div>

);

}

function ReportsPage({ dark, t }) {

const reports=[

{name:"Daily Safety Compliance Report",date:"Feb 28, 2026",type:"Safety", size:"2.4 MB"},

{name:"Weekly Road Layer Progress", date:"Feb 25, 2026",type:"Layers", size:"3.8 MB"},

{name:"PPE Compliance Monthly", date:"Feb 22, 2026",type:"Safety", size:"5.1 MB"},

{name:"Equipment Utilization Report", date:"Feb 20, 2026",type:"Equipment",size:"1.8 MB"},

{name:"Chainage-wise Progress Q1", date:"Feb 15, 2026",type:"Progress", size:"4.2 MB"},

{name:"AI Detection Analytics", date:"Feb 10, 2026",type:"Analytics",size:"3.2 MB"},

];

const tc={Safety:"#DC2626",Layers:"#92400E",Equipment:"#EA580C",Progress:"#2563EB",Analytics:"#7C3AED"};

return (

<div>

<div style={{display:"flex",justifyContent:"space-between",marginBottom:20}}>

<div><div style={{color:t.text,fontWeight:800,fontSize:20}}>Reports</div><div style={{color:t.sub,fontSize:12}}>Generate and download site reports</div></div>

<button style={{padding:"9px 18px",background:"#2563EB",border:"none",borderRadius:9,color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer"}}>+ Generate New</button>

</div>

<div style={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:14,overflow:"hidden"}}>

<table style={{width:"100%",borderCollapse:"collapse"}}>

<thead><tr style={{background:dark?"rgba(255,255,255,0.02)":"rgba(0,0,0,0.02)",borderBottom:`1px solid ${t.border}`}}>

{["Report Name","Date","Type","Size","Actions"].map(h=><th key={h} style={{color:t.muted,fontSize:11,fontWeight:600,padding:"12px 18px",textAlign:"left"}}>{h}</th>)}

</tr></thead>

<tbody>{reports.map((r,i)=>(

<tr key={i} style={{borderBottom:`1px solid ${t.border}`}}>

<td style={{padding:"14px 18px",color:t.text,fontWeight:600,fontSize:13}}>{r.name}</td>

<td style={{padding:"14px 18px",color:t.sub,fontSize:12}}>{r.date}</td>

<td style={{padding:"14px 18px"}}><span style={{background:(tc[r.type]||"#94A3B8")+"18",color:tc[r.type]||"#94A3B8",fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:6}}>{r.type}</span></td>

<td style={{padding:"14px 18px",color:t.sub,fontSize:12}}>{r.size}</td>

<td style={{padding:"14px 18px"}}><button style={{display:"flex",alignItems:"center",gap:5,background:"none",border:"none",color:"#2563EB",fontSize:12,fontWeight:600,cursor:"pointer"}}><Ic d={I.download} size={13} color="#2563EB"/> Download</button></td>

</tr>

))}</tbody>

</table>

</div>

</div>

);

}

function SettingsPage({ dark, setDark, t, routeCoords, setRouteCoords }) {

const [st,setSt]=useState({

aiEngine:true, ppe:true, intrusion:true, fall:false, speed:true,

email:true, sms:true, push:false, alertSound:true,

retention:"30 Days", alertRetention:"90 Days", backup:"Daily", exportFmt:"CSV (Data)",

threshold:75, workStart:"08:00", workEnd:"18:00",

emailRecip:"safety@lt.com, supervisor@lt.com",

});

const set=(k,v)=>setSt(p=>({...p,[k]:v}));

const Section=({title,icon,children})=>(

<div style={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:14,padding:"20px 24px",marginBottom:16}}>

<div style={{display:"flex",alignItems:"center",gap:10,marginBottom:18,paddingBottom:12,borderBottom:`1px solid ${t.border}`}}>

<span style={{fontSize:18}}>{icon}</span>

<h2 style={{color:t.text,fontWeight:700,fontSize:15,margin:0}}>{title}</h2>

</div>

{children}

</div>

);

const TRow=({label,desc,k})=>(

<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:`1px solid ${t.border}`}}>

<div><div style={{color:t.text,fontSize:13,fontWeight:500}}>{label}</div>{desc&&<div style={{color:t.muted,fontSize:11,marginTop:1}}>{desc}</div>}</div>

<Toggle on={st[k]} onChange={v=>set(k,v)}/>

</div>

);

function RouteEditor({ routeCoords, setRouteCoords, t }){

const [startLat,setStartLat] = useState(routeCoords?.[0]?.[0] ?? 13.170);

const [startLng,setStartLng] = useState(routeCoords?.[0]?.[1] ?? 80.303);

const [endLat,setEndLat] = useState(routeCoords?.[1]?.[0] ?? 13.196);

const [endLng,setEndLng] = useState(routeCoords?.[1]?.[1] ?? 80.320);

useEffect(()=>{

setStartLat(routeCoords?.[0]?.[0] ?? 13.170);

setStartLng(routeCoords?.[0]?.[1] ?? 80.303);

setEndLat(routeCoords?.[1]?.[0] ?? 13.196);

setEndLng(routeCoords?.[1]?.[1] ?? 80.320);

},[routeCoords]);

const apply = ()=>{

const sLat = parseFloat(startLat), sLng = parseFloat(startLng), eLat = parseFloat(endLat), eLng = parseFloat(endLng);

if(Number.isFinite(sLat)&&Number.isFinite(sLng)&&Number.isFinite(eLat)&&Number.isFinite(eLng)){

setRouteCoords([[sLat,sLng],[eLat,eLng]]);

}else{

alert('Please enter valid numeric GPS coordinates');

}

};

const reset = ()=>{

const def = [[13.170,80.303],[13.196,80.320]]; setStartLat(def[0][0]); setStartLng(def[0][1]); setEndLat(def[1][0]); setEndLng(def[1][1]); setRouteCoords(def);

};

return (

<div>

<div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:10}}>

<div>

<label style={{color:t.sub,fontSize:11,fontWeight:700,display:'block',marginBottom:6}}>Start Latitude</label>

<input value={startLat} onChange={e=>setStartLat(e.target.value)} style={{width:'100%',padding:'8px',border:`1px solid ${t.border}`,borderRadius:8,background:t.inp,color:t.text}}/>

</div>

<div>

<label style={{color:t.sub,fontSize:11,fontWeight:700,display:'block',marginBottom:6}}>Start Longitude</label>

<input value={startLng} onChange={e=>setStartLng(e.target.value)} style={{width:'100%',padding:'8px',border:`1px solid ${t.border}`,borderRadius:8,background:t.inp,color:t.text}}/>

</div>

<div>

<label style={{color:t.sub,fontSize:11,fontWeight:700,display:'block',marginBottom:6}}>End Latitude</label>

<input value={endLat} onChange={e=>setEndLat(e.target.value)} style={{width:'100%',padding:'8px',border:`1px solid ${t.border}`,borderRadius:8,background:t.inp,color:t.text}}/>

</div>

<div>

<label style={{color:t.sub,fontSize:11,fontWeight:700,display:'block',marginBottom:6}}>End Longitude</label>

<input value={endLng} onChange={e=>setEndLng(e.target.value)} style={{width:'100%',padding:'8px',border:`1px solid ${t.border}`,borderRadius:8,background:t.inp,color:t.text}}/>

</div>

</div>

<div style={{display:'flex',gap:8}}>

<button onClick={apply} style={{padding:'8px 12px',background:'#2563EB',color:'#fff',border:'none',borderRadius:8,cursor:'pointer'}}>Save Route</button>

<button onClick={reset} style={{padding:'8px 12px',background:'#F3F4F6',color:t.text,border:`1px solid ${t.border}`,borderRadius:8,cursor:'pointer'}}>Reset to Default</button>

</div>

</div>

);

}

return (

<div>

<div style={{display:"flex",justifyContent:"space-between",marginBottom:20}}>

<div><div style={{color:t.text,fontWeight:800,fontSize:20}}>Settings</div></div>

<button style={{padding:"9px 18px",background:"#2563EB",border:"none",borderRadius:9,color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer"}}>Save Changes</button>

</div>

<Section title="General Settings" icon="⚙️">

<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0"}}>

<div><div style={{color:t.text,fontSize:13,fontWeight:500}}>Dark Mode</div></div>

<Toggle on={dark} onChange={setDark}/>

</div>

<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>

<div>

<label style={{color:t.sub,fontSize:11,fontWeight:700,display:"block",marginBottom:5}}>WORKING HOURS START</label>

<input type="time" value={st.workStart} onChange={e=>set("workStart",e.target.value)} style={{width:"100%",padding:"10px 12px",background:t.inp,border:`1px solid ${t.border}`,borderRadius:8,color:t.text,fontSize:13}}/>

</div>

<div>

<label style={{color:t.sub,fontSize:11,fontWeight:700,display:"block",marginBottom:5}}>WORKING HOURS END</label>

<input type="time" value={st.workEnd} onChange={e=>set("workEnd",e.target.value)} style={{width:"100%",padding:"10px 12px",background:t.inp,border:`1px solid ${t.border}`,borderRadius:8,color:t.text,fontSize:13}}/>

</div>

</div>

</Section>

<Section title="AI Detection Settings" icon="🤖">

<TRow label="AI Engine (YOLO v8)" desc="Enable real-time AI detection" k="aiEngine"/>

<TRow label="PPE Detection" desc="Hard hat, vest, gloves, boots" k="ppe"/>

<TRow label="Intrusion Detection" k="intrusion"/>

<TRow label="Fall Detection" k="fall"/>

<TRow label="Vehicle Speed" k="speed"/>

<div style={{marginTop:14}}>

<div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>

<span style={{color:t.text,fontSize:13}}>Confidence Threshold</span>

<span style={{color:"#2563EB",fontWeight:700}}>{st.threshold}%</span>

</div>

<input type="range" min={50} max={95} value={st.threshold} onChange={e=>set("threshold",+e.target.value)} style={{width:"100%",accentColor:"#2563EB"}}/>

</div>

</Section>

<Section title="Notification Settings" icon="🔔">

<TRow label="Email Notifications" k="email"/>

<TRow label="SMS Notifications" k="sms"/>

<TRow label="Alert Sound" k="alertSound"/>

<div style={{marginTop:12}}>

<label style={{color:t.sub,fontSize:11,fontWeight:700,display:"block",marginBottom:5}}>EMAIL RECIPIENTS</label>

<input value={st.emailRecip} onChange={e=>set("emailRecip",e.target.value)} style={{width:"100%",padding:"10px 12px",background:t.inp,border:`1px solid ${t.border}`,borderRadius:8,color:t.text,fontSize:13}}/>

</div>

</Section>

<Section title="Project Route (GPS)" icon="🛰️">

<RouteEditor routeCoords={routeCoords} setRouteCoords={setRouteCoords} t={t} />

</Section>

</div>

);

}

const ENG_CHAINAGE = [

{km:"KM 0.0–2.0", pct:100, status:"completed", workers:28, machines:4},

{km:"KM 2.0–4.5", pct:65, status:"in-progress", workers:42, machines:8},

{km:"KM 4.5–7.0", pct:40, status:"in-progress", workers:35, machines:6},

{km:"KM 7.0–10.0",pct:10, status:"in-progress", workers:18, machines:3},

{km:"KM 10.0–13.0",pct:0, status:"pending", workers:0, machines:0},

];

const ENG_WEEKLY = [

{day:"Mon",Workers:45,Machines:12},{day:"Tue",Workers:52,Machines:15},

{day:"Wed",Workers:48,Machines:13},{day:"Thu",Workers:60,Machines:18},

{day:"Fri",Workers:55,Machines:16},{day:"Sat",Workers:38,Machines:8},

{day:"Sun",Workers:20,Machines:5},

];

const ENG_ALERTS = [

{type:"No Hard Hat Detected", chainage:"KM 2.0–4.5", loc:"Excavation Zone A", time:"2 min ago", sev:"critical", cam:"CAM-02"},

{type:"Restricted Area Entry", chainage:"KM 4.5–7.0", loc:"Safety Zone", time:"15 min ago", sev:"warning", cam:"CAM-07"},

{type:"Missing Safety Vest", chainage:"KM 2.0–4.5", loc:"Material Storage", time:"28 min ago", sev:"critical", cam:"CAM-04"},

{type:"Equipment Idle Alert", chainage:"KM 7.0–10.0",loc:"Equipment Parking", time:"1 hr ago", sev:"info", cam:"CAM-06"},

{type:"PPE Violation", chainage:"KM 2.0–4.5", loc:"KM 2.0 Zone A", time:"1.5 hrs ago", sev:"critical", cam:"CAM-01"},

];

function EngineerDashboard({ dark, t, user }) {

const site = SITES_DATA.find(s=>s.id===user.sites[0]) || SITES_DATA[0];

const sevColor = s => s==="critical"?"#DC2626":s==="warning"?"#CA8A04":"#2563EB";

return (

<div>

<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:20}}>

{[

{icon:"👷",label:"Total Workers", val:"450", c:"#2563EB"},

{icon:"📹",label:"Cameras Online", val:"23/24", c:"#16A34A"},

{icon:"⚠️",label:"Active Alerts", val:`${ENG_ALERTS.length}`,c:"#DC2626"},

{icon:"📊",label:"Site Progress", val:`${site.progress}%`,c:"#EA580C"},

].map(k=>(

<div key={k.label} style={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:12,padding:"20px 22px"}}>

<div style={{fontSize:24,marginBottom:8}}>{k.icon}</div>

<div style={{color:k.c,fontSize:28,fontWeight:800}}>{k.val}</div>

<div style={{color:t.sub,fontSize:12,marginTop:4}}>{k.label}</div>

</div>

))}

</div>

<div style={{display:"grid",gridTemplateColumns:"1.2fr 1fr",gap:20,marginBottom:20}}>

<div style={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:12,padding:"22px 24px"}}>

<h2 style={{color:t.text,fontWeight:700,fontSize:17,margin:"0 0 18px"}}>Chainage-Wise Progress</h2>

{ENG_CHAINAGE.map(r=>(

<div key={r.km} style={{display:"grid",gridTemplateColumns:"110px 1fr 50px 100px",alignItems:"center",gap:12,marginBottom:16}}>

<span style={{color:t.sub,fontSize:12}}>{r.km}</span>

<div style={{height:14,background:t.border,borderRadius:7,overflow:"hidden"}}>

<div style={{width:`${r.pct}%`,height:"100%",background:r.pct===100?"#16A34A":r.pct>0?"#2563EB":"#475569",borderRadius:7}}/>

</div>

<span style={{color:t.text,fontSize:13,fontWeight:700}}>{r.pct}%</span>

<span style={{fontSize:11,fontWeight:600,padding:"3px 10px",borderRadius:20,textAlign:"center",

background:r.status==="completed"?"#16A34A18":r.status==="in-progress"?"#2563EB18":"#94A3B818",

color:r.status==="completed"?"#16A34A":r.status==="in-progress"?"#2563EB":t.muted}}>{r.status}</span>

</div>

))}

</div>

<div style={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:12,padding:"22px 24px"}}>

<h2 style={{color:t.text,fontWeight:700,fontSize:17,margin:"0 0 14px"}}>Weekly Activity</h2>

<ResponsiveContainer width="100%" height={200}>

<BarChart data={ENG_WEEKLY}>

<CartesianGrid strokeDasharray="3 3" stroke={t.border}/>

<XAxis dataKey="day" tick={{fontSize:11,fill:t.muted}}/>

<YAxis tick={{fontSize:11,fill:t.muted}}/>

<Tooltip contentStyle={{background:t.panel,border:`1px solid ${t.border}`,fontSize:12,color:t.text}}/>

<Legend wrapperStyle={{fontSize:12}}/>

<Bar dataKey="Workers" fill="#2563EB" radius={[4,4,0,0]}/>

<Bar dataKey="Machines" fill="#EA580C" radius={[4,4,0,0]}/>

</BarChart>

</ResponsiveContainer>

</div>

</div>

<div style={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:12,padding:"22px 24px"}}>

<h2 style={{color:t.text,fontWeight:700,fontSize:17,margin:"0 0 16px"}}>Recent Alerts</h2>

<table style={{width:"100%",borderCollapse:"collapse"}}>

<thead>

<tr style={{borderBottom:`1px solid ${t.border}`}}>

{["TYPE","CHAINAGE","LOCATION","TIME","SEVERITY","ACTION"].map(h=>(

<th key={h} style={{color:t.muted,fontSize:10,fontWeight:700,padding:"8px 12px",textAlign:"left"}}>{h}</th>

))}

</tr>

</thead>

<tbody>

{ENG_ALERTS.map((a,i)=>(

<tr key={i} style={{borderBottom:`1px solid ${t.border}`}}>

<td style={{padding:"12px",display:"flex",alignItems:"center",gap:8}}>

<span style={{width:8,height:8,borderRadius:"50%",background:sevColor(a.sev),display:"inline-block"}}/>

<span style={{color:t.text,fontSize:13,fontWeight:600}}>{a.type}</span>

</td>

<td style={{padding:"12px",color:t.sub,fontSize:12}}>{a.chainage}</td>

<td style={{padding:"12px",color:t.sub,fontSize:12}}>{a.loc}</td>

<td style={{padding:"12px",color:t.muted,fontSize:12}}>{a.time}</td>

<td style={{padding:"12px"}}>

<span style={{background:sevColor(a.sev)+"18",color:sevColor(a.sev),fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:20,textTransform:"uppercase"}}>{a.sev}</span>

</td>

<td style={{padding:"12px"}}>

<button style={{background:"none",border:`1px solid ${t.border}`,color:"#2563EB",fontSize:12,fontWeight:600,cursor:"pointer",padding:"4px 14px",borderRadius:7}}>View</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

);

}

const INIT_MESSAGES = {

"admin-sup": [

{from:"admin",text:"Good morning, all sites inspection ready?",time:"9:00 AM"},

{from:"sup", text:"Yes sir, Site 3 has minor delay in WMM layer.",time:"9:02 AM"},

{from:"admin",text:"What's the expected completion?",time:"9:03 AM"},

{from:"sup", text:"By Thursday, materials are being sourced.",time:"9:04 AM"},

],

"admin-eng1": [

{from:"admin",text:"Rajan, PPE compliance report needed for Site 1.",time:"10:00 AM"},

{from:"eng1", text:"I'll prepare it by EOD today.",time:"10:05 AM"},

],

"admin-eng2": [],

"sup-eng1": [

{from:"sup", text:"Check the DBM layer compaction at KM 4.5-7.0.",time:"11:00 AM"},

{from:"eng1", text:"On it, sending readings shortly.",time:"11:10 AM"},

],

"sup-eng2": [],

};

const CONTACTS = {

admin: [

{id:"sup", name:"Supervisor", role:"supervisor",email:"sup@lt.com", avatar:"👁️",color:"#7C3AED"},

{id:"eng1", name:"Rajan Kumar", role:"engineer", email:"eng1@lt.com", avatar:"👷",color:"#16A34A"},

{id:"eng2", name:"Arjun M.", role:"engineer", email:"eng2@lt.com", avatar:"👷",color:"#16A34A"},

{id:"eng3", name:"Suresh P.", role:"engineer", email:"eng3@lt.com", avatar:"👷",color:"#16A34A"},

],

supervisor: [

{id:"admin",name:"Admin User", role:"admin", email:"admin@lt.com",avatar:"🛡️",color:"#2563EB"},

{id:"eng1", name:"Rajan Kumar", role:"engineer", email:"eng1@lt.com", avatar:"👷",color:"#16A34A"},

{id:"eng2", name:"Arjun M.", role:"engineer", email:"eng2@lt.com", avatar:"👷",color:"#16A34A"},

],

engineer: [

{id:"admin",name:"Admin User", role:"admin", email:"admin@lt.com",avatar:"🛡️",color:"#2563EB"},

{id:"sup", name:"Supervisor", role:"supervisor",email:"sup@lt.com", avatar:"👁️",color:"#7C3AED"},

],

};

function getThreadKey(a, b) {

const order = ["admin","sup","eng1","eng2","eng3","eng4","eng5"];

const ai = order.indexOf(a), bi = order.indexOf(b);

return ai <= bi ? `${a}-${b}` : `${b}-${a}`;

}

function MessagingPage({ dark, t, user }) {

const myId = user.role==="admin"?"admin":user.role==="supervisor"?"sup":

user.email.replace("@lt.com","").replace("eng","eng");

const contacts = CONTACTS[user.role]||[];

const [activeId, setActiveId] = useState(contacts[0]?.id||null);

const [threads, setThreads] = useState(INIT_MESSAGES);

const [input, setInput] = useState("");

const bottomRef = useRef(null);

const threadKey = activeId ? getThreadKey(myId, activeId) : null;

const messages = threadKey ? (threads[threadKey]||[]) : [];

const activeContact = contacts.find(c=>c.id===activeId);

useEffect(()=>{ bottomRef.current?.scrollIntoView({behavior:"smooth"}); },[messages]);

const send = () => {

if(!input.trim()||!threadKey) return;

const msg = {from:myId, text:input.trim(), time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})};

setThreads(prev=>({...prev, [threadKey]:[...(prev[threadKey]||[]), msg]}));

setInput("");

};

return (

<div style={{display:"flex",height:"calc(100vh - 130px)",gap:0,borderRadius:14,overflow:"hidden",border:`1px solid ${t.border}`}}>

<div style={{width:260,background:t.panel,borderRight:`1px solid ${t.border}`,display:"flex",flexDirection:"column",flexShrink:0}}>

<div style={{padding:"16px 16px 12px",borderBottom:`1px solid ${t.border}`}}>

<div style={{color:t.text,fontWeight:800,fontSize:15}}>💬 Messages</div>

</div>

<div style={{flex:1,overflowY:"auto"}}>

{contacts.map(c=>{

const tk = getThreadKey(myId, c.id);

const msgs = threads[tk]||[];

const last = msgs[msgs.length-1];

const isActive = activeId===c.id;

return (

<div key={c.id} onClick={()=>setActiveId(c.id)}

style={{padding:"12px 16px",cursor:"pointer",background:isActive?(dark?"rgba(37,99,235,0.12)":"rgba(37,99,235,0.06)"):"transparent",borderBottom:`1px solid ${t.border}`,display:"flex",gap:10,alignItems:"center"}}>

<div style={{width:38,height:38,borderRadius:"50%",background:c.color+"20",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,flexShrink:0}}>{c.avatar}</div>

<div style={{flex:1,minWidth:0}}>

<div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>

<span style={{color:isActive?"#2563EB":t.text,fontWeight:isActive?700:600,fontSize:13}}>{c.name}</span>

{last&&<span style={{color:t.muted,fontSize:10}}>{last.time}</span>}

</div>

<div style={{color:t.muted,fontSize:11,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>

{last ? (last.from===myId?"You: ":"")+last.text : "No messages yet"}

</div>

</div>

</div>

);

})}

</div>

</div>

<div style={{flex:1,display:"flex",flexDirection:"column",background:dark?"#0D1420":"#F8FAFF"}}>

{activeContact ? <>

<div style={{padding:"14px 20px",background:t.panel,borderBottom:`1px solid ${t.border}`,display:"flex",alignItems:"center",gap:12,flexShrink:0}}>

<div style={{width:40,height:40,borderRadius:"50%",background:activeContact.color+"20",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>{activeContact.avatar}</div>

<div>

<div style={{color:t.text,fontWeight:700,fontSize:14}}>{activeContact.name}</div>

<div style={{color:"#16A34A",fontSize:11,fontWeight:600}}>● Online · {activeContact.role}</div>

</div>

</div>

<div style={{flex:1,overflowY:"auto",padding:"20px 20px 8px",display:"flex",flexDirection:"column",gap:10}}>

{messages.map((m,i)=>{

const isMe = m.from===myId;

return (

<div key={i} style={{display:"flex",justifyContent:isMe?"flex-end":"flex-start",gap:8,alignItems:"flex-end"}}>

{!isMe&&<div style={{width:28,height:28,borderRadius:"50%",background:activeContact.color+"20",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,flexShrink:0}}>{activeContact.avatar}</div>}

<div>

<div style={{maxWidth:340,padding:"10px 14px",borderRadius:isMe?"18px 18px 4px 18px":"18px 18px 18px 4px",background:isMe?"#2563EB":dark?"#1E2D40":"#fff",color:isMe?"#fff":t.text,fontSize:13,lineHeight:1.5}}>{m.text}</div>

<div style={{color:t.muted,fontSize:10,marginTop:3,textAlign:isMe?"right":"left"}}>{m.time}</div>

</div>

</div>

);

})}

<div ref={bottomRef}/>

</div>

<div style={{padding:"12px 16px",background:t.panel,borderTop:`1px solid ${t.border}`,display:"flex",gap:10,alignItems:"center",flexShrink:0}}>

<input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()}

placeholder={`Message ${activeContact.name}...`}

style={{flex:1,padding:"10px 16px",background:dark?"#0B1120":"#F1F5F9",border:`1.5px solid ${t.border}`,borderRadius:24,color:t.text,fontSize:13,fontFamily:"inherit",outline:"none"}}/>

<button onClick={send} style={{width:40,height:40,borderRadius:"50%",background:"#2563EB",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>

<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>

</button>

</div>

</> : (

<div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",opacity:0.4}}>

<div style={{fontSize:40,marginBottom:10}}>💬</div>

<div style={{color:t.muted,fontSize:14}}>Select a contact to start messaging</div>

</div>

)}

</div>

</div>

);

}

function NotifPanel({ dark, t, notifs, onClose, onMarkRead }) {

const unread = notifs.filter(n=>!n.read).length;

return (

<div style={{position:"fixed",top:68,right:14,width:370,background:t.panel,border:`1px solid ${t.border}`,borderRadius:13,boxShadow:"0 16px 48px rgba(0,0,0,0.3)",zIndex:800,overflow:"hidden"}} onClick={e=>e.stopPropagation()}>

<div style={{padding:"14px 16px",borderBottom:`1px solid ${t.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>

<div style={{display:"flex",alignItems:"center",gap:8}}>

<span style={{color:t.text,fontWeight:700,fontSize:14}}>Notifications</span>

{unread>0&&<span style={{background:"#DC2626",color:"#fff",fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:10}}>{unread} new</span>}

</div>

<div style={{display:"flex",gap:6}}>

<button onClick={onMarkRead} style={{color:"#2563EB",fontSize:11,fontWeight:600,background:"none",border:"none",cursor:"pointer"}}>Mark all read</button>

<button onClick={onClose} style={{width:26,height:26,borderRadius:6,border:`1px solid ${t.border}`,background:"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Ic d={I.x} size={13} color={t.sub}/></button>

</div>

</div>

<div style={{maxHeight:380,overflowY:"auto"}}>

{notifs.map(n=>(

<div key={n.id} style={{padding:"12px 16px",borderBottom:`1px solid ${t.border}`,background:n.read?"transparent":dark?"rgba(37,99,235,0.04)":"rgba(37,99,235,0.02)",display:"flex",gap:10}}>

<div style={{width:8,height:8,borderRadius:"50%",background:n.color,flexShrink:0,marginTop:4}}/>

<div style={{flex:1}}>

<div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>

<span style={{color:n.color,fontSize:11,fontWeight:700}}>{n.type}</span>

<span style={{color:t.muted,fontSize:10}}>{n.time}</span>

</div>

<div style={{color:t.muted,fontSize:10,marginBottom:2}}>{n.site}</div>

<div style={{color:t.sub,fontSize:12}}>{n.msg}</div>

</div>

</div>

))}

</div>

</div>

);

}

export default function App() {

const [dark,setDark]=useState(true);

const [mapDark,setMapDark]=useState(true);

const [user,setUser]=useState(null);

const [page,setPage]=useState("dashboard");

const [sidebarOpen,setSidebarOpen]=useState(true);

const [notifOpen,setNotifOpen]=useState(false);

const [notifs,setNotifs]=useState(NOTIFS);

const [selectedSite,setSelectedSite]=useState(null);

const [notifIdx,setNotifIdx]=useState(0);

const [time,setTime]=useState(new Date());

const t = T(dark);

const [routeCoords,setRouteCoords] = useState(()=>{

try{

const v = localStorage.getItem('routeCoords');

return v ? JSON.parse(v) : [[13.170,80.303],[13.196,80.320]];

}catch(e){ return [[13.170,80.303],[13.196,80.320]]; }

});

useEffect(()=>{ try{ localStorage.setItem('routeCoords', JSON.stringify(routeCoords)); }catch(e){} },[routeCoords]);

// Removed setInterval for time updates to prevent page refresh every second

// useEffect(()=>{ const i=setInterval(()=>setTime(new Date()),1000); return ()=>clearInterval(i); },[]);

// notif ticker removed

if(!user) return <LoginPage onLogin={u=>{setUser(u);setPage("dashboard");}} dark={dark} setDark={setDark}/>;

const isEng = user.role==="engineer";

const unread = notifs.filter(n=>!n.read).length;

const totalAlerts = SITES_DATA.reduce((s,x)=>s+x.alerts,0);

const engSite = isEng ? (SITES_DATA.find(s=>s.id===user.sites[0])||SITES_DATA[0]) : null;

const ADMIN_NAV = [

{id:"dashboard", label:"Dashboard", icon:I.map, badge:null},

{id:"cameras", label:"Cameras", icon:I.cam, badge:null},

{id:"alerts", label:"Alerts", icon:I.alert, badge:totalAlerts},

{id:"reports", label:"Reports", icon:I.report, badge:null},

{id:"messages", label:"Messages", icon:I.msg, badge:null},

{id:"settings", label:"Settings", icon:I.settings, badge:null},

];

const ENG_NAV = [

{id:"dashboard", label:"Dashboard", icon:I.map, badge:null},

{id:"cameras", label:"Live Cameras", icon:I.cam, badge:null},

{id:"alerts", label:"Alerts", icon:I.alert, badge:ENG_ALERTS.length},

{id:"analytics", label:"Analytics", icon:I.chart, badge:null},

{id:"reports", label:"Reports", icon:I.report, badge:null},

{id:"messages", label:"Messages", icon:I.msg, badge:null},

{id:"settings", label:"Settings", icon:I.settings, badge:null},

];

const ENG_NAV_ITEMS = ENG_NAV.filter(n=>user.access.includes(n.id));

if(isEng) {

const engPage = ENG_NAV_ITEMS.find(n=>n.id===page) ? page : (ENG_NAV_ITEMS[0]?.id||"dashboard");

return (

<div style={{minHeight:"100vh",background:dark?"#0D1117":"#F1F5F9",fontFamily:"Inter,system-ui,sans-serif",display:"flex",flexDirection:"column",overflowX:"hidden"}} onClick={()=>notifOpen&&setNotifOpen(false)}>

<div style={{background:"#1a0a0a",borderBottom:"1px solid #3d1515",padding:"10px 20px",display:"flex",alignItems:"center",gap:12,flexShrink:0,zIndex:60,position:"sticky",top:0}}>

<span style={{background:"#DC2626",color:"#fff",fontSize:11,fontWeight:800,padding:"3px 10px",borderRadius:4,letterSpacing:0.5,flexShrink:0}}>CRITICAL</span>

<span style={{color:"#DC2626",fontWeight:700,fontSize:13}}>No Hard Hat Detected</span>

<span style={{color:"#94A3B8",fontSize:13}}>– Worker #247 at Excavation Zone A · 2 min ago</span>

<span style={{color:"#64748B",fontSize:12,marginLeft:"auto"}}>{ENG_ALERTS.length} active alerts</span>

</div>

<div style={{display:"flex",flex:1,minHeight:0}}>

<aside style={{width:sidebarOpen?240:60,background:"#161B22",borderRight:"1px solid #21262D",display:"flex",flexDirection:"column",height:"calc(100vh - 44px)",position:"sticky",top:"44px",flexShrink:0,transition:"width 0.25s",overflow:"hidden",zIndex:50}}>

<div style={{padding:"16px 16px 12px",borderBottom:"1px solid #21262D",display:"flex",alignItems:"center",gap:10,flexShrink:0}}>

<button onClick={()=>setSidebarOpen(!sidebarOpen)} style={{width:32,height:32,borderRadius:7,border:"1px solid #30363D",background:"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>

<Ic d={I.menu} size={15} color="#94A3B8"/>

</button>

{sidebarOpen&&<div>

<div style={{color:"#F0F6FC",fontWeight:800,fontSize:13}}>AI Road Monitor</div>

<div style={{color:"#2563EB",fontSize:9,letterSpacing:1.5,fontWeight:700}}>L&T · SITE {user.sites[0]}</div>

</div>}

</div>

<nav style={{flex:1,padding:"8px",display:"flex",flexDirection:"column",gap:1,overflowY:"auto"}}>

{ENG_NAV_ITEMS.map(n=>{

const active = engPage===n.id;

return (

<button key={n.id} onClick={()=>setPage(n.id)} title={!sidebarOpen?n.label:""}

style={{width:"100%",padding:sidebarOpen?"10px 14px":"10px",borderRadius:8,border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:10,background:active?"#1F6FEB18":"transparent",color:active?"#2563EB":"#8B949E",transition:"all 0.15s",justifyContent:sidebarOpen?"flex-start":"center",position:"relative"}}>

<Ic d={n.icon} size={16} color={active?"#2563EB":"#8B949E"}/>

{sidebarOpen&&<span style={{fontSize:13,fontWeight:active?700:400,whiteSpace:"nowrap"}}>{n.label}</span>}

{n.badge>0&&sidebarOpen&&<span style={{background:"#DC2626",color:"#fff",fontSize:10,fontWeight:700,padding:"1px 7px",borderRadius:10,marginLeft:"auto"}}>{n.badge}</span>}

{n.badge>0&&!sidebarOpen&&<div style={{position:"absolute",top:5,right:5,width:8,height:8,borderRadius:"50%",background:"#DC2626"}}/>}

</button>

);

})}

</nav>

<div style={{padding:"10px 8px",borderTop:"1px solid #21262D",flexShrink:0}}>

<button onClick={()=>setUser(null)} style={{width:"100%",padding:"9px 14px",borderRadius:8,border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:10,background:"transparent",color:"#F85149",justifyContent:sidebarOpen?"flex-start":"center"}}>

<Ic d={I.logout} size={16} color="#F85149"/>

{sidebarOpen&&<span style={{fontSize:13,fontWeight:600}}>Logout</span>}

</button>

</div>

</aside>

<div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0,width:0}}>

<div style={{height:58,background:"#161B22",borderBottom:"1px solid #21262D",display:"flex",alignItems:"center",gap:12,padding:"0 20px",flexShrink:0,position:"sticky",top:"44px",zIndex:40}}>

<div style={{color:"#C9D1D9",fontWeight:700,fontSize:14}}>Site {user.sites[0]} – {engSite?.name}</div>

<div style={{flex:1}}/>

<div style={{color:"#8B949E",fontSize:12}}>{time.toLocaleTimeString()}</div>

<div style={{display:"flex",alignItems:"center",gap:8,borderLeft:"1px solid #21262D",paddingLeft:12}}>

<div style={{width:30,height:30,borderRadius:"50%",background:"linear-gradient(135deg,#16A34A,#15803D)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>👷</div>

{sidebarOpen&&<div>

<div style={{color:"#C9D1D9",fontSize:12,fontWeight:600}}>{user.name}</div>

<div style={{color:"#8B949E",fontSize:10}}>Engineer</div>

</div>}

</div>

</div>

<div style={{flex:1,overflowY:"auto",padding:"20px 22px",background:dark?"#0D1117":"#F1F5F9"}}>

<ErrorBoundary>

{engPage==="dashboard"&&<EngineerDashboard dark={dark} t={T(dark)} user={user}/>}

{engPage==="cameras"&&<CamerasPage dark={dark} t={T(dark)}/>}

{engPage==="alerts"&&<AlertsPage dark={dark} t={T(dark)}/>}

{engPage==="analytics"&&<AnalyticsPage dark={dark} t={T(dark)}/>}

{engPage==="reports"&&<ReportsPage dark={dark} t={T(dark)}/>}

{engPage==="messages"&&<MessagingPage dark={dark} t={T(dark)} user={user}/>}

{engPage==="settings"&&<SettingsPage dark={dark} setDark={setDark} t={T(dark)}/>}

</ErrorBoundary>

</div>

</div>

</div>

{notifOpen&&<NotifPanel dark={dark} t={T(dark)} notifs={notifs} onClose={()=>setNotifOpen(false)} onMarkRead={()=>setNotifs(n=>n.map(x=>({...x,read:true})))}/>}

<style>{`@keyframes spin{to{transform:rotate(360deg)}}*{box-sizing:border-box;margin:0;padding:0;}button:focus,input:focus{outline:none;}input,button,select{font-family:inherit;}::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:#30363D;border-radius:4px}`}</style>

</div>

);

}

function PowerBIDashboard({ dark, t, routeCoords, setRouteCoords, mapDark, setMapDark, onSiteClick }){

/* ── shared selection state ── */
const [activeSiteId, setActiveSiteId] = useState("all"); // "all" | "1".."6"
const [drillSite,   setDrillSite]   = useState(null);
const [drillOpen,   setDrillOpen]   = useState(false);

/* ── AI scenario sliders ── */
const [simWorkers,  setSimWorkers]  = useState(0);
const [simMachines, setSimMachines] = useState(0);
const [simWeather,  setSimWeather]  = useState(false);

/* ── derived helpers ── */
const CPI = 0.94;
const totalWorkers = SITES_DATA.reduce((s,x)=>s+x.workers, 0);
const totalAlerts  = SITES_DATA.reduce((s,x)=>s+x.alerts,  0);
const avgProgress  = Math.round(SITES_DATA.reduce((s,x)=>s+x.progress,    0)/SITES_DATA.length);
const avgPPE       = Math.round(SITES_DATA.reduce((s,x)=>s+x.safetyScore, 0)/SITES_DATA.length);
const SPI_VAL      = 0.87;

const burnData     = [{m:"Jan",b:12},{m:"Feb",b:28},{m:"Mar",b:41},{m:"Apr",b:56},{m:"May",b:68},{m:"Jun",b:79}];
const allSitesLayer= SITES_DATA.map(s=>({
  name:"S"+s.id,
  subgrade:s.layerProgress.subgrade||0, gsb:s.layerProgress.gsb||0,
  wmm:s.layerProgress.wmm||0,          dbm:s.layerProgress.dbm||0, bc:s.layerProgress.bc||0,
}));
const WEEKLY_TOTAL = WEEKLY_W.map(d=>({day:d.day,total:d.S1+d.S2+d.S3+d.S4+d.S5+d.S6}));
const safetyRank   = [...SITES_DATA].sort((a,b)=>b.safetyScore-a.safetyScore);
const statusColor  = s => s.status==="On Track"?"#16A34A":s.status==="Caution"?"#CA8A04":s.status==="Delayed"?"#DC2626":"#2563EB";

/* ── Planned vs Actual data keyed by site ── */
const pvaMap = Object.fromEntries(
  SITES_DATA.map(s=>[String(s.id), [
    {w:"W2",  planned:16, actual:Math.round(16*(s.progress/82))},
    {w:"W4",  planned:32, actual:Math.round(32*(s.progress/82))},
    {w:"W6",  planned:48, actual:Math.round(48*(s.progress/82))},
    {w:"W8",  planned:64, actual:Math.round(64*(s.progress/82))},
    {w:"W10", planned:80, actual:Math.round(Math.min(s.progress,78))},
    {w:"W12", planned:96, actual:null},
  ]])
);
const pvaAll = [
  {w:"W2",planned:16,actual:14},{w:"W4",planned:32,actual:27},
  {w:"W6",planned:48,actual:40},{w:"W8",planned:64,actual:52},
  {w:"W10",planned:80,actual:64},{w:"W12",planned:96,actual:null},
];
const pvaData = activeSiteId==="all" ? pvaAll : (pvaMap[activeSiteId]||pvaAll);
const activeSite = activeSiteId==="all" ? null : SITES_DATA.find(s=>String(s.id)===activeSiteId)||null;

/* ── Live AI Prediction ── */
const computeAI = (site) => {
  const s   = site || (activeSite || SITES_DATA[0]);
  const rem = Math.max(0, 100 - s.progress);
  /* weekly throughput: each worker contributes 0.18 m³, each machine 0.9 progress-pts */
  const baseWeekly   = s.workers*0.18 + s.machines*0.9;
  const boostWorkers = simWorkers  * 0.38;
  const boostMachines= simMachines * 1.15;
  const weatherHit   = simWeather  ? -8 : 0;
  const weeklyGain   = Math.max(0.5, baseWeekly + boostWorkers + boostMachines + weatherHit);
  const weeksLeft    = Math.ceil(rem / weeklyGain);
  const daysShaved   = simWorkers*3 + simMachines*5 - (simWeather?14:0);
  const baseDelay    = 67;
  const delayProb    = Math.round(Math.max(5, Math.min(99, baseDelay - simWorkers*1.1 - simMachines*3 + (simWeather?18:0))));
  const prodIdx      = Math.round(Math.min(100, 78 + simWorkers*0.5 + simMachines*1.4 + (simWeather?-7:0)));
  const risk         = delayProb>65?"HIGH":delayProb>38?"MEDIUM":"LOW";
  const riskColor    = risk==="HIGH"?"#DC2626":risk==="MEDIUM"?"#CA8A04":"#16A34A";
  const est          = new Date(2026,8,18); /* Sep 18 2026 baseline */
  est.setDate(est.getDate()-daysShaved);
  const estStr = est.toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});
  return {weeksLeft, delayProb, prodIdx, risk, riskColor, estStr, daysShaved};
};
const ai = computeAI(null);

/* ── Drill-down open/close ── */
const openDrill = (site) => { setDrillSite(site); setDrillOpen(true); onSiteClick(site); };
const closeDrill= () => { setDrillOpen(false); setDrillSite(null); };

/* ── small UI primitives ── */
const Card = ({children,style={}}) => (
  <div style={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:13,padding:"13px 15px",...style}}>{children}</div>
);
const CardTitle = ({children,style={}}) => (
  <div style={{color:t.text,fontWeight:700,fontSize:12,marginBottom:8,letterSpacing:0.3,...style}}>{children}</div>
);

/* ════════════════════════════════════════════════════════ RENDER ════ */
return (
<div style={{height:"calc(100vh - 64px)",display:"flex",flexDirection:"column",overflow:"hidden",gap:10,paddingBottom:2}}>

  {/* ── ROW 1 · KPI STRIP ── */}
  <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:8,flexShrink:0}}>
    {[
      {l:"TOTAL WORKERS",v:totalWorkers, c:"#16A34A",icon:"👷",sub:"Across all sites"},
      {l:"AVG PROGRESS", v:avgProgress+"%",c:"#2563EB",icon:"📊",sub:"SPI: "+SPI_VAL},
      {l:"PPE COMPLIANCE",v:avgPPE+"%", c:"#0891B2",icon:"🛡️",sub:"↑ 2% this week"},
      {l:"TOTAL ALERTS", v:totalAlerts,  c:"#DC2626",icon:"⚠️",sub:"Needs action"},
      {l:"CPI",          v:CPI.toFixed(2),c:"#DC2626",icon:"💰",sub:"Over Budget"},
      {l:"BUDGET BURN",  v:"79%",        c:"#CA8A04",icon:"🔥",sub:"₹18.4Cr spent"},
      {l:"LIVE CAMERAS", v:"9/11",       c:"#7C3AED",icon:"📹",sub:"2 offline"},
    ].map(k=>(
      <div key={k.l} style={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:11,padding:"10px 12px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
          <div style={{color:t.muted,fontSize:8.5,fontWeight:700,letterSpacing:0.6}}>{k.l}</div>
          <span style={{fontSize:12}}>{k.icon}</span>
        </div>
        <div style={{color:k.c,fontSize:20,fontWeight:800,marginBottom:1}}>{k.v}</div>
        <div style={{color:t.muted,fontSize:9.5}}>{k.sub}</div>
      </div>
    ))}
  </div>

  {/* ── ROW 2 · THREE-COLUMN GRID ── */}
  <div style={{flex:1,display:"grid",gridTemplateColumns:"1.6fr 1fr 1fr",gap:10,minHeight:0,overflow:"hidden"}}>

    {/* ╔══════════ COL 1 · MAP + PER-SITE STATUS TABS ══════════╗ */}
    <div style={{display:"flex",flexDirection:"column",gap:10,minHeight:0,overflow:"hidden"}}>

      {/* MAP */}
      <Card style={{flexShrink:0,padding:"12px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <div>
            <div style={{color:t.text,fontWeight:700,fontSize:12}}>🗺️ Chennai – Ennore Port Corridor</div>
            <div style={{color:t.muted,fontSize:9}}>NH-16 / NH-32 · Click a pin to select site</div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:6}}>
            <span style={{background:"#16A34A18",color:"#16A34A",fontSize:9,fontWeight:700,padding:"2px 8px",borderRadius:20,border:"1px solid #16A34A40"}}>● LIVE</span>
            <Toggle on={mapDark} onChange={setMapDark} color="#2563EB"/>
          </div>
        </div>
        <div style={{borderRadius:9,overflow:"hidden",border:`1px solid ${t.border}`,height:195}}>
          <MapContainer center={[(routeCoords?.[0]?.[0]+routeCoords?.[1]?.[0])/2||13.183,(routeCoords?.[0]?.[1]+routeCoords?.[1]?.[1])/2||80.311]} zoom={12} style={{height:"100%",width:"100%"}} scrollWheelZoom={false}>
            <TileLayer url={mapDark?"https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}":"https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"} attribution="&copy; Esri"/>
            {routeCoords&&<Polyline positions={routeCoords} pathOptions={{color:"#F59E0B",weight:4,opacity:0.9}}/>}
            {SITES_DATA.map(site=>{
              const pos=(site.lat&&site.lng)?[site.lat,site.lng]:[13.25-(site.mapY||50)/100*(13.25-12.95),80.20+(site.mapX||50)/100*(80.38-80.20)];
              return (
                <Marker key={site.id} position={pos} eventHandlers={{click:()=>{ setActiveSiteId(String(site.id)); openDrill(site); }}}>
                  <Popup><div style={{fontWeight:700}}>Site {site.id} – {site.name}</div><div style={{fontSize:11}}>{site.progress}% · {site.workers} workers</div></Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>
      </Card>

      {/* PER-SITE STATUS – tab strip + detail card */}
      <Card style={{flex:1,display:"flex",flexDirection:"column",padding:"10px 12px",minHeight:0}}>

        {/* Tab strip: All | S1 Status … S6 Status */}
        <div style={{display:"flex",gap:4,marginBottom:8,overflowX:"auto",flexShrink:0,paddingBottom:2}}>
          {/* "All" tab */}
          <button onClick={()=>setActiveSiteId("all")}
            style={{padding:"4px 10px",borderRadius:7,border:`1px solid ${activeSiteId==="all"?"#2563EB":t.border}`,
              background:activeSiteId==="all"?"#2563EB22":"transparent",
              color:activeSiteId==="all"?"#2563EB":t.muted,fontSize:9,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>
            All Sites
          </button>
          {SITES_DATA.map(s=>{
            const sc = statusColor(s);
            const isActive = activeSiteId===String(s.id);
            return (
              <button key={s.id} onClick={()=>setActiveSiteId(String(s.id))}
                style={{padding:"4px 10px",borderRadius:7,border:`1px solid ${isActive?sc:t.border}`,
                  background:isActive?sc+"22":"transparent",
                  color:isActive?sc:t.muted,fontSize:9,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>
                {s.icon} S{s.id} Status
              </button>
            );
          })}
        </div>

        {/* Cards: show all (compact) or single (expanded) */}
        <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:5}}>
          {(activeSiteId==="all" ? SITES_DATA : SITES_DATA.filter(s=>String(s.id)===activeSiteId)).map(s=>{
            const sc = statusColor(s);
            const expanded = activeSiteId===String(s.id);
            return (
              <div key={s.id} onClick={()=>openDrill(s)}
                style={{cursor:"pointer",padding:expanded?"10px 12px":"7px 10px",borderRadius:9,
                  border:`1px solid ${expanded?sc+"55":t.border}`,
                  background:expanded?(dark?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.02)"):"transparent",
                  transition:"all 0.15s"}}
                onMouseEnter={e=>e.currentTarget.style.background=dark?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.03)"}
                onMouseLeave={e=>e.currentTarget.style.background=expanded?(dark?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.02)"):"transparent"}>

                {/* Header row */}
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
                  <span style={{fontSize:expanded?18:14}}>{s.icon}</span>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <div>
                        <div style={{color:t.text,fontWeight:700,fontSize:expanded?12:11}}>Site {s.id} – {s.name}</div>
                        {expanded&&<div style={{color:sc,fontSize:9,fontWeight:600,marginTop:1}}>● {s.status}</div>}
                      </div>
                      <div style={{textAlign:"right"}}>
                        <div style={{color:sc,fontWeight:800,fontSize:expanded?16:12}}>{s.progress}%</div>
                        {!expanded&&<div style={{color:t.muted,fontSize:8}}>⚠ {s.alerts}</div>}
                      </div>
                    </div>
                  </div>
                  <span style={{color:"#94A3B8",fontSize:10}}>▶</span>
                </div>

                <Bar2 pct={s.progress} color={sc} h={expanded?6:4}/>

                {/* Compact footer */}
                {!expanded&&(
                  <div style={{display:"flex",justifyContent:"space-between",marginTop:3}}>
                    <span style={{color:sc,fontSize:8,fontWeight:700}}>● {s.status}</span>
                    <span style={{color:t.muted,fontSize:8}}>⚠ {s.alerts} alerts</span>
                  </div>
                )}

                {/* Expanded stats grid */}
                {expanded&&(
                  <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:5,marginTop:8}}>
                    {[
                      {l:"Workers",  v:`${s.workers}/${s.totalWorkers}`, c:"#16A34A"},
                      {l:"Machines", v:s.machines,                        c:"#2563EB"},
                      {l:"Safety",   v:s.safetyScore+"%",                 c:"#0891B2"},
                      {l:"Alerts",   v:s.alerts,                           c:s.alerts>3?"#DC2626":"#CA8A04"},
                    ].map(x=>(
                      <div key={x.l} style={{background:t.panel2,borderRadius:6,padding:"5px 7px",textAlign:"center",border:`1px solid ${t.border}`}}>
                        <div style={{color:t.muted,fontSize:8,marginBottom:1}}>{x.l}</div>
                        <div style={{color:x.c,fontWeight:800,fontSize:11}}>{x.v}</div>
                      </div>
                    ))}
                  </div>
                )}
                {expanded&&(
                  <div style={{marginTop:8,padding:"6px 8px",background:t.panel2,borderRadius:7,border:`1px solid ${t.border}`}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <span style={{color:t.muted,fontSize:8.5}}>Current Layer</span>
                      <span style={{color:t.text,fontWeight:700,fontSize:9,textTransform:"uppercase"}}>{s.currentLayer}</span>
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:3}}>
                      <span style={{color:t.muted,fontSize:8.5}}>Budget</span>
                      <span style={{color:"#CA8A04",fontWeight:700,fontSize:9}}>{s.budget}</span>
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:3}}>
                      <span style={{color:t.muted,fontSize:8.5}}>Risk</span>
                      <span style={{color:s.riskColor,fontWeight:700,fontSize:9}}>{s.risk}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </div>

    {/* ╔════════════ COL 2 · AI PREDICTION + PvA + BUDGET ═════════╗ */}
    <div style={{display:"flex",flexDirection:"column",gap:10,minHeight:0,overflow:"hidden"}}>

      {/* AI PREDICTIVE INTELLIGENCE – live sliders */}
      <Card style={{flexShrink:0}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7}}>
          <span style={{color:t.text,fontWeight:700,fontSize:12}}>🤖 AI Predictive Intelligence</span>
          <span style={{background:"#16A34A18",color:"#16A34A",fontSize:8,fontWeight:700,padding:"2px 8px",borderRadius:10,border:"1px solid #16A34A40"}}>LIVE</span>
        </div>

        {/* Scenario input panel */}
        <div style={{background:t.panel2,borderRadius:9,padding:"8px 10px",marginBottom:8,border:`1px solid ${t.border}`}}>
          <div style={{color:t.muted,fontSize:8,fontWeight:700,letterSpacing:0.6,marginBottom:6}}>
            SCENARIO · {activeSite ? activeSite.name : "All Sites (avg)"}
          </div>
          {/* Workers slider */}
          <div style={{marginBottom:6}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
              <span style={{color:t.sub,fontSize:9}}>👷 Additional Workers</span>
              <span style={{color:"#2563EB",fontWeight:800,fontSize:9}}>{simWorkers>0?"+"+simWorkers:"Base"}</span>
            </div>
            <input type="range" min={0} max={50} step={5} value={simWorkers}
              onChange={e=>setSimWorkers(+e.target.value)}
              style={{width:"100%",accentColor:"#2563EB",cursor:"pointer",height:3}}/>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:1}}>
              <span style={{color:t.muted,fontSize:8}}>0</span><span style={{color:t.muted,fontSize:8}}>+50</span>
            </div>
          </div>
          {/* Machines slider */}
          <div style={{marginBottom:6}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
              <span style={{color:t.sub,fontSize:9}}>🔧 Additional Machines</span>
              <span style={{color:"#7C3AED",fontWeight:800,fontSize:9}}>{simMachines>0?"+"+simMachines:"Base"}</span>
            </div>
            <input type="range" min={0} max={10} step={1} value={simMachines}
              onChange={e=>setSimMachines(+e.target.value)}
              style={{width:"100%",accentColor:"#7C3AED",cursor:"pointer",height:3}}/>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:1}}>
              <span style={{color:t.muted,fontSize:8}}>0</span><span style={{color:t.muted,fontSize:8}}>+10</span>
            </div>
          </div>
          {/* Weather toggle */}
          <div style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",padding:"5px 6px",borderRadius:7,border:`1px solid ${simWeather?"#EA580C55":t.border}`,background:simWeather?"rgba(234,88,12,0.07)":"transparent"}}
            onClick={()=>setSimWeather(v=>!v)}>
            <div style={{width:15,height:15,borderRadius:3,border:`2px solid ${simWeather?"#EA580C":"#64748B"}`,background:simWeather?"#EA580C":"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              {simWeather&&<span style={{color:"#fff",fontSize:9,lineHeight:1}}>✓</span>}
            </div>
            <span style={{color:simWeather?"#EA580C":t.sub,fontSize:9,fontWeight:simWeather?700:400}}>🌧️ Bad Weather Conditions</span>
            {simWeather&&<span style={{marginLeft:"auto",color:"#EA580C",fontSize:8,fontWeight:700}}>+14 day risk</span>}
          </div>
        </div>

        {/* Live prediction output */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5}}>
          {[
            {l:"EST. COMPLETION", v:ai.estStr,               c:"#2563EB"},
            {l:"DELAY PROBABILITY",v:ai.delayProb+"%",        c:ai.delayProb>60?"#DC2626":ai.delayProb>35?"#CA8A04":"#16A34A"},
            {l:"RISK LEVEL",       v:ai.risk,                 c:ai.riskColor},
            {l:"PRODUCTIVITY IDX", v:ai.prodIdx,              c:ai.prodIdx>85?"#16A34A":ai.prodIdx>75?"#CA8A04":"#DC2626"},
          ].map(x=>(
            <div key={x.l} style={{background:t.panel2,border:`1px solid ${t.border}`,borderRadius:7,padding:"6px 8px"}}>
              <div style={{color:t.muted,fontSize:7.5,fontWeight:700,marginBottom:2}}>{x.l}</div>
              <div style={{color:x.c,fontWeight:800,fontSize:11}}>{x.v}</div>
            </div>
          ))}
        </div>

        {/* Impact summary */}
        {(simWorkers>0||simMachines>0||simWeather)&&(
          <div style={{marginTop:7,padding:"6px 8px",background:"rgba(37,99,235,0.07)",borderRadius:7,border:"1px solid rgba(37,99,235,0.18)"}}>
            <div style={{color:"#60A5FA",fontSize:8.5,fontWeight:600,lineHeight:1.5}}>
              {simWorkers>0&&<span>👷 +{simWorkers} workers → saves ~{simWorkers*3} days&nbsp;&nbsp;</span>}
              {simMachines>0&&<span>🔧 +{simMachines} machines → saves ~{simMachines*5} days&nbsp;&nbsp;</span>}
              {simWeather&&<span>⛈ Bad weather → adds ~14 days</span>}
            </div>
          </div>
        )}
      </Card>

      {/* PLANNED vs ACTUAL – dropdown synced with tab selection */}
      <Card style={{flex:1,minHeight:0,display:"flex",flexDirection:"column"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6,flexShrink:0}}>
          <CardTitle style={{marginBottom:0}}>🎯 Planned vs Actual</CardTitle>
          {/* Dropdown mirrors the tab state */}
          <select value={activeSiteId}
            onChange={e=>setActiveSiteId(e.target.value)}
            style={{padding:"3px 8px",background:t.panel2,border:`1px solid ${t.border}`,borderRadius:6,color:t.text,fontSize:9,cursor:"pointer"}}>
            <option value="all">All Sites</option>
            {SITES_DATA.map(s=><option key={s.id} value={String(s.id)}>S{s.id} – {s.name}</option>)}
          </select>
        </div>

        {/* Gap badge */}
        {activeSite&&(
          <div style={{display:"flex",gap:6,marginBottom:6,flexShrink:0}}>
            {[
              {l:"SPI",    v:(activeSite.progress/82).toFixed(2), c:activeSite.progress>=82?"#16A34A":"#DC2626"},
              {l:"Gap",    v:Math.max(0,82-activeSite.progress)+"%",c:"#CA8A04"},
              {l:"Workers",v:activeSite.workers,                   c:"#2563EB"},
            ].map(x=>(
              <div key={x.l} style={{background:t.panel2,border:`1px solid ${t.border}`,borderRadius:6,padding:"3px 8px",flex:1,textAlign:"center"}}>
                <div style={{color:t.muted,fontSize:8}}>{x.l}</div>
                <div style={{color:x.c,fontWeight:800,fontSize:11}}>{x.v}</div>
              </div>
            ))}
          </div>
        )}

        <div style={{flex:1,minHeight:0}}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={pvaData} margin={{top:4,right:4,left:-22,bottom:0}}>
              <defs>
                <linearGradient id="gpb2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#2563EB" stopOpacity={0.25}/><stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gab2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#16A34A" stopOpacity={0.25}/><stop offset="95%" stopColor="#16A34A" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="2 4" stroke={t.border}/>
              <XAxis dataKey="w"       tick={{fontSize:9,fill:t.muted}} tickLine={false}/>
              <YAxis tick={{fontSize:8,fill:t.muted}} unit="%" tickLine={false} axisLine={false}/>
              <Tooltip contentStyle={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:7,fontSize:10}}/>
              <Legend wrapperStyle={{fontSize:10}}/>
              <Area type="monotone" dataKey="planned" name="Planned" stroke="#2563EB" fill="url(#gpb2)" strokeWidth={2} strokeDasharray="4 2" dot={false}/>
              <Area type="monotone" dataKey="actual"  name="Actual"  stroke="#16A34A" fill="url(#gab2)" strokeWidth={2} dot={{r:2.5,fill:"#16A34A"}}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* BUDGET BURN RATE */}
      <Card style={{flex:1,minHeight:0,display:"flex",flexDirection:"column"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:2,flexShrink:0}}>
          <CardTitle style={{marginBottom:0}}>💰 Budget Burn Rate</CardTitle>
          <span style={{color:t.muted,fontSize:9}}>CPI: {CPI} · ₹23.2Cr</span>
        </div>
        <div style={{flex:1,minHeight:0}}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={burnData} margin={{top:4,right:4,left:-22,bottom:0}}>
              <defs><linearGradient id="gBurnX" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#CA8A04" stopOpacity={0.3}/><stop offset="95%" stopColor="#CA8A04" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="2 4" stroke={t.border}/>
              <XAxis dataKey="m"       tick={{fontSize:9,fill:t.muted}} tickLine={false}/>
              <YAxis tick={{fontSize:8,fill:t.muted}} unit="%" tickLine={false} axisLine={false}/>
              <Tooltip contentStyle={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:7,fontSize:10}}/>
              <Area type="monotone" dataKey="b" name="Budget Used %" stroke="#CA8A04" fill="url(#gBurnX)" strokeWidth={2} dot={{r:2.5,fill:"#CA8A04"}}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>

    {/* ╔═══════════ COL 3 · PPE + WORKERS + LAYERS + LEADERBOARD ══╗ */}
    <div style={{display:"flex",flexDirection:"column",gap:10,minHeight:0,overflow:"hidden"}}>

      {/* PPE COMPLIANCE per site */}
      <Card style={{flexShrink:0}}>
        <CardTitle>🛡️ PPE Compliance – By Site</CardTitle>
        <div style={{display:"flex",flexDirection:"column",gap:4}}>
          {SITES_DATA.map(s=>(
            <div key={s.id} onClick={()=>setActiveSiteId(String(s.id))} style={{cursor:"pointer"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
                <span style={{color:activeSiteId===String(s.id)?t.text:t.sub,fontSize:9.5,fontWeight:activeSiteId===String(s.id)?700:400}}>{s.icon} S{s.id} – {s.name}</span>
                <span style={{color:s.safetyScore>=95?"#16A34A":s.safetyScore>=85?"#CA8A04":"#DC2626",fontWeight:700,fontSize:9.5}}>{s.safetyScore}%</span>
              </div>
              <Bar2 pct={s.safetyScore} color={s.safetyScore>=95?"#16A34A":s.safetyScore>=85?"#CA8A04":"#DC2626"} h={4}/>
            </div>
          ))}
        </div>
      </Card>

      {/* WEEKLY WORKERS – total across all sites */}
      <Card style={{flexShrink:0}}>
        <CardTitle>👷 Weekly Workers – All Sites</CardTitle>
        <div style={{height:90}}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={WEEKLY_TOTAL} margin={{top:4,right:4,left:-22,bottom:0}}>
              <defs><linearGradient id="gWX" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#16A34A" stopOpacity={0.3}/><stop offset="95%" stopColor="#16A34A" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="2 4" stroke={t.border}/>
              <XAxis dataKey="day" tick={{fontSize:9,fill:t.muted}} tickLine={false}/>
              <YAxis tick={{fontSize:8,fill:t.muted}} tickLine={false} axisLine={false}/>
              <Tooltip contentStyle={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:7,fontSize:10}}/>
              <Area type="monotone" dataKey="total" name="Total Workers" stroke="#16A34A" fill="url(#gWX)" strokeWidth={2} dot={{r:2,fill:"#16A34A"}}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* LAYER COMPARISON */}
      <Card style={{flex:1,minHeight:0,display:"flex",flexDirection:"column"}}>
        <CardTitle>📊 Layer Comparison – All Sites</CardTitle>
        <div style={{flex:1,minHeight:0}}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={allSitesLayer} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="2 4" stroke={t.border}/>
              <XAxis dataKey="name" tick={{fontSize:9,fill:t.muted}} tickLine={false}/>
              <YAxis tick={{fontSize:8,fill:t.muted}} unit="%" tickLine={false} axisLine={false}/>
              <Tooltip contentStyle={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:7,fontSize:10}}/>
              <Legend wrapperStyle={{fontSize:9}}/>
              <Bar dataKey="subgrade" name="Subgrade" fill="#92400E" radius={[2,2,0,0]}/>
              <Bar dataKey="gsb"      name="GSB"      fill="#B45309" radius={[2,2,0,0]}/>
              <Bar dataKey="wmm"      name="WMM"      fill="#6B7280" radius={[2,2,0,0]}/>
              <Bar dataKey="dbm"      name="DBM"      fill="#374151" radius={[2,2,0,0]}/>
              <Bar dataKey="bc"       name="BC"       fill="#1E293B" radius={[2,2,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* SAFETY LEADERBOARD */}
      <Card style={{flexShrink:0}}>
        <CardTitle>🏆 Safety Leaderboard</CardTitle>
        <div style={{display:"flex",flexDirection:"column",gap:4}}>
          {safetyRank.map((s,i)=>(
            <div key={s.id} style={{display:"flex",alignItems:"center",gap:6}}>
              <span style={{width:16,color:i===0?"#F59E0B":i===1?"#94A3B8":i===2?"#B45309":t.muted,fontSize:10,fontWeight:700,textAlign:"center"}}>
                {i===0?"🥇":i===1?"🥈":i===2?"🥉":i+1}
              </span>
              <span style={{fontSize:11}}>{s.icon}</span>
              <span style={{flex:1,color:t.sub,fontSize:9,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>S{s.id} {s.name}</span>
              <div style={{width:55}}><Bar2 pct={s.safetyScore} color={i<3?"#16A34A":"#CA8A04"} h={4}/></div>
              <span style={{color:i<3?"#16A34A":"#CA8A04",fontSize:10,fontWeight:700,width:30,textAlign:"right"}}>{s.safetyScore}%</span>
            </div>
          ))}
        </div>
      </Card>
    </div>

  </div>{/* end main grid */}

  {/* ═══════════════════ DRILL-DOWN MODAL ═══════════════════════ */}
  {drillOpen && drillSite && (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.65)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:20}} onClick={closeDrill}>
      <div style={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:18,width:"min(920px,96vw)",maxHeight:"92vh",overflow:"auto",padding:24}} onClick={e=>e.stopPropagation()}>

        {/* Modal header */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <span style={{fontSize:28}}>{drillSite.icon}</span>
            <div>
              <div style={{color:t.text,fontWeight:800,fontSize:19}}>Site {drillSite.id} – {drillSite.name}</div>
              <div style={{color:t.muted,fontSize:11,marginTop:2}}>{drillSite.full}</div>
            </div>
          </div>
          <button onClick={closeDrill} style={{background:"transparent",border:"none",color:t.muted,fontSize:26,cursor:"pointer",lineHeight:1}}>×</button>
        </div>

        {/* KPI row */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:10,marginBottom:14}}>
          {[
            {l:"PROGRESS",     v:drillSite.progress+"%",                      c:statusColor(drillSite)},
            {l:"WORKERS",      v:`${drillSite.workers}/${drillSite.totalWorkers}`,c:"#16A34A"},
            {l:"MACHINES",     v:drillSite.machines,                           c:"#2563EB"},
            {l:"SAFETY SCORE", v:drillSite.safetyScore+"%",                    c:"#0891B2"},
            {l:"BUDGET",       v:drillSite.budget,                             c:"#CA8A04"},
          ].map(k=>(
            <div key={k.l} style={{background:t.panel2,border:`1px solid ${t.border}`,borderRadius:10,padding:"10px 12px"}}>
              <div style={{color:t.muted,fontSize:8.5,fontWeight:700,marginBottom:4}}>{k.l}</div>
              <div style={{color:k.c,fontSize:18,fontWeight:800}}>{k.v}</div>
            </div>
          ))}
        </div>

        {/* Badges */}
        <div style={{display:"flex",gap:8,marginBottom:14,alignItems:"center",flexWrap:"wrap"}}>
          <span style={{background:statusColor(drillSite)+"20",color:statusColor(drillSite),fontSize:11,fontWeight:700,padding:"4px 12px",borderRadius:20,border:`1px solid ${statusColor(drillSite)}40`}}>● {drillSite.status}</span>
          <span style={{background:"rgba(220,38,38,0.1)",color:drillSite.riskColor||"#DC2626",fontSize:11,fontWeight:700,padding:"4px 12px",borderRadius:20,border:"1px solid rgba(220,38,38,0.3)"}}>Risk: {drillSite.risk}</span>
          <span style={{color:t.muted,fontSize:11}}>Layer: <strong style={{color:t.text}}>{drillSite.currentLayer?.toUpperCase()}</strong></span>
        </div>

        {/* Planned vs Actual + AI prediction side by side */}
        <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:12,marginBottom:14}}>
          <div style={{background:t.panel2,border:`1px solid ${t.border}`,borderRadius:12,padding:"14px 16px"}}>
            <div style={{color:t.text,fontWeight:700,fontSize:12,marginBottom:10}}>🎯 Planned vs Actual Progress</div>
            <ResponsiveContainer width="100%" height={145}>
              <AreaChart data={pvaMap[String(drillSite.id)]||pvaAll} margin={{top:4,right:8,left:-18,bottom:0}}>
                <defs>
                  <linearGradient id="dpl2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563EB" stopOpacity={0.2}/><stop offset="95%" stopColor="#2563EB" stopOpacity={0}/></linearGradient>
                  <linearGradient id="dac2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#16A34A" stopOpacity={0.2}/><stop offset="95%" stopColor="#16A34A" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="2 4" stroke={t.border}/>
                <XAxis dataKey="w" tick={{fontSize:10,fill:t.muted}}/>
                <YAxis tick={{fontSize:9,fill:t.muted}} unit="%"/>
                <Tooltip contentStyle={{background:t.panel,border:`1px solid ${t.border}`,borderRadius:7,fontSize:11}}/>
                <Legend wrapperStyle={{fontSize:11}}/>
                <Area type="monotone" dataKey="planned" name="Planned" stroke="#2563EB" fill="url(#dpl2)" strokeWidth={2} strokeDasharray="4 2" dot={false}/>
                <Area type="monotone" dataKey="actual"  name="Actual"  stroke="#16A34A" fill="url(#dac2)" strokeWidth={2.5} dot={{r:3,fill:"#16A34A"}}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div style={{background:t.panel2,border:`1px solid ${t.border}`,borderRadius:12,padding:"14px 16px"}}>
            <div style={{color:t.text,fontWeight:700,fontSize:12,marginBottom:8}}>🤖 AI Prediction (this site)</div>
            {(()=>{const p=computeAI(drillSite);return(
              <div style={{display:"flex",flexDirection:"column",gap:5}}>
                {[
                  {l:"Est. Completion",    v:p.estStr,         c:"#2563EB"},
                  {l:"Delay Probability",  v:p.delayProb+"%",  c:p.delayProb>60?"#DC2626":p.delayProb>35?"#CA8A04":"#16A34A"},
                  {l:"Risk Level",         v:p.risk,           c:p.riskColor},
                  {l:"Productivity Index", v:p.prodIdx,        c:p.prodIdx>85?"#16A34A":"#CA8A04"},
                  {l:"Extra Workers",      v:simWorkers>0?"+"+simWorkers+" → -"+simWorkers*3+"d":"Baseline",c:"#2563EB"},
                  {l:"Extra Machines",     v:simMachines>0?"+"+simMachines+" → -"+simMachines*5+"d":"Baseline",c:"#7C3AED"},
                  {l:"Weather Impact",     v:simWeather?"⚠ +14 days":"✓ Clear",c:simWeather?"#DC2626":"#16A34A"},
                ].map(x=>(
                  <div key={x.l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"4px 0",borderBottom:`1px solid ${t.border}`}}>
                    <span style={{color:t.muted,fontSize:10}}>{x.l}</span>
                    <span style={{color:x.c,fontWeight:700,fontSize:10}}>{x.v}</span>
                  </div>
                ))}
              </div>
            );})()}
          </div>
        </div>

        {/* Layer progress + PPE + Chainage */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <div style={{background:t.panel2,border:`1px solid ${t.border}`,borderRadius:12,padding:"14px 16px"}}>
            <div style={{color:t.text,fontWeight:700,fontSize:12,marginBottom:10}}>📐 Layer Progress</div>
            {Object.entries(drillSite.layerProgress).filter(([,v])=>typeof v==="number").map(([layer,pct])=>(
              <div key={layer} style={{marginBottom:7}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                  <span style={{color:t.sub,fontSize:10,textTransform:"capitalize"}}>{layer}</span>
                  <span style={{color:pct===100?"#16A34A":pct>0?"#CA8A04":"#475569",fontWeight:700,fontSize:10}}>{pct}%</span>
                </div>
                <Bar2 pct={pct} color={pct===100?"#16A34A":pct>0?"#CA8A04":"#334155"} h={5}/>
              </div>
            ))}
          </div>
          <div style={{background:t.panel2,border:`1px solid ${t.border}`,borderRadius:12,padding:"14px 16px"}}>
            <div style={{color:t.text,fontWeight:700,fontSize:12,marginBottom:10}}>🛡️ PPE Breakdown</div>
            {Object.entries(drillSite.ppeData).map(([type,pct])=>(
              <div key={type} style={{marginBottom:7}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                  <span style={{color:t.sub,fontSize:10}}>{type==="helmet"?"Hard Hat":type==="vest"?"Safety Vest":type==="gloves"?"Gloves":"Boots"}</span>
                  <span style={{color:pct>=90?"#16A34A":pct>=75?"#CA8A04":"#DC2626",fontWeight:700,fontSize:10}}>{pct}%</span>
                </div>
                <Bar2 pct={pct} color={pct>=90?"#16A34A":pct>=75?"#CA8A04":"#DC2626"} h={5}/>
              </div>
            ))}
            <div style={{marginTop:12}}>
              <div style={{color:t.text,fontWeight:700,fontSize:11,marginBottom:7}}>📍 Chainage Status</div>
              {drillSite.chainage.map((c,i)=>(
                <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"5px 0",borderBottom:`1px solid ${t.border}`}}>
                  <span style={{color:t.sub,fontSize:10}}>{c.km}</span>
                  <span style={{color:t.muted,fontSize:9}}>{c.layer}</span>
                  <span style={{color:c.done===100?"#16A34A":c.done>50?"#CA8A04":"#DC2626",fontWeight:700,fontSize:10}}>{c.done}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  )}

</div>
);
}

// ADMIN / SUPERVISOR LAYOUT

const NAV = ADMIN_NAV.filter(n=>user.access.includes(n.id));

const adminPage = user.access.includes(page) ? page : (NAV[0]?.id||"dashboard");

return (

<div style={{minHeight:"100vh",background:t.bg,fontFamily:"Inter,system-ui,sans-serif",display:"flex",overflowX:"hidden",transition:"background 0.3s"}} onClick={()=>notifOpen&&setNotifOpen(false)}>

<aside style={{width:sidebarOpen?220:60,background:t.panel,borderRight:`1px solid ${t.border}`,display:"flex",flexDirection:"column",height:"100vh",position:"sticky",top:0,flexShrink:0,transition:"width 0.25s ease",overflow:"hidden",zIndex:50}}>

<div style={{padding:"14px 12px",borderBottom:`1px solid ${t.border}`,display:"flex",alignItems:"center",gap:10,minHeight:64,flexShrink:0}}>

<button onClick={()=>setSidebarOpen(!sidebarOpen)} style={{width:38,height:38,borderRadius:9,border:`1px solid ${t.border}`,background:"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>

<Ic d={I.menu} size={17} color={t.sub}/>

</button>

{sidebarOpen&&<div style={{overflow:"hidden",whiteSpace:"nowrap"}}>

<div style={{color:t.text,fontWeight:800,fontSize:12}}>AI Road Monitor</div>

<div style={{color:"#2563EB",fontSize:9,letterSpacing:1.5,fontWeight:700}}>L&T SITE INTELLIGENCE</div>

</div>}

</div>

{sidebarOpen&&<div style={{margin:"10px 10px 4px",padding:"10px 12px",background:user.role==="admin"?"rgba(37,99,235,0.1)":"rgba(124,58,237,0.1)",borderRadius:10}}>

<div style={{color:user.role==="admin"?"#60A5FA":"#C084FC",fontSize:12,fontWeight:700}}>{user.role==="admin"?"🏗️ Project Manager":"👁️ Supervisor"}</div>

<div style={{color:t.muted,fontSize:10,marginTop:1}}>{user.name}</div>

</div>}

<nav style={{flex:1,padding:"8px",display:"flex",flexDirection:"column",gap:2,overflowY:"auto"}}>

{NAV.map(n=>{

const active=adminPage===n.id;

return <button key={n.id} onClick={()=>setPage(n.id)} title={!sidebarOpen?n.label:""}

style={{width:"100%",padding:sidebarOpen?"10px 12px":"10px",borderRadius:9,border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:10,background:active?(dark?"rgba(37,99,235,0.15)":"rgba(37,99,235,0.08)"):"transparent",color:active?"#2563EB":t.sub,transition:"all 0.15s",justifyContent:sidebarOpen?"flex-start":"center",position:"relative"}}>

<Ic d={n.icon} size={17} color={active?"#2563EB":t.sub}/>

{sidebarOpen&&<span style={{fontSize:13,fontWeight:active?700:500,whiteSpace:"nowrap"}}>{n.label}</span>}

{n.badge>0&&(sidebarOpen?<span style={{background:"#DC2626",color:"#fff",fontSize:10,fontWeight:700,padding:"1px 7px",borderRadius:10,marginLeft:"auto"}}>{n.badge}</span>:<div style={{position:"absolute",top:6,right:6,width:8,height:8,borderRadius:"50%",background:"#DC2626"}}/>)}

{active&&<div style={{position:"absolute",right:0,top:"50%",transform:"translateY(-50%)",width:3,height:20,background:"#2563EB",borderRadius:"3px 0 0 3px"}}/>}

</button>;

})}

</nav>

<div style={{padding:8,borderTop:`1px solid ${t.border}`,flexShrink:0}}>

<button onClick={()=>setUser(null)} style={{width:"100%",padding:"10px 12px",borderRadius:9,border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:10,background:"transparent",color:"#EF4444",justifyContent:sidebarOpen?"flex-start":"center"}}

onMouseEnter={e=>e.currentTarget.style.background="rgba(239,68,68,0.1)"}

onMouseLeave={e=>e.currentTarget.style.background="transparent"}>

<Ic d={I.logout} size={17} color="#EF4444"/>

{sidebarOpen&&<span style={{fontSize:13,fontWeight:500}}>Logout</span>}

</button>

</div>

</aside>

<div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0,width:0}}>

<div style={{height:64,background:t.panel,borderBottom:`1px solid ${t.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 18px",flexShrink:0,position:"sticky",top:0,zIndex:40}}>

<div>

<div style={{color:t.text,fontWeight:800,fontSize:14}}>AI Road Construction Monitor</div>

<div style={{color:t.sub,fontSize:10}}>{user.role==="admin"?"All 6 Sites · Project Manager View":"Supervisor View"}</div>

</div>

<div style={{flex:1,margin:"0 18px",background:t.panel2,border:`1px solid ${t.border}`,borderRadius:8,padding:"6px 12px",display:"flex",alignItems:"center",gap:7,overflow:"hidden",maxWidth:480}}>

<Ic d={I.bell} size={12} color="#CA8A04"/>

<span style={{color:(NOTIFS[notifIdx]||NOTIFS[0]).color,fontSize:10,fontWeight:700,flexShrink:0}}>{(NOTIFS[notifIdx]||NOTIFS[0]).type}:</span>

<span style={{color:t.sub,fontSize:10,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{(NOTIFS[notifIdx]||NOTIFS[0]).msg}</span>

</div>

<div style={{display:"flex",alignItems:"center",gap:8}}>

<span style={{color:t.muted,fontSize:11,fontFamily:"monospace"}}>{time.toLocaleTimeString()}</span>

<button onClick={e=>{e.stopPropagation();setNotifOpen(!notifOpen);}} style={{width:36,height:36,borderRadius:9,border:`1px solid ${t.border}`,background:"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>

<Ic d={I.bell} size={15} color={t.sub}/>

{unread>0&&<div style={{position:"absolute",top:4,right:4,width:15,height:15,borderRadius:"50%",background:"#DC2626",color:"#fff",fontSize:9,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center"}}>{unread}</div>}

</button>

<button onClick={()=>setDark(!dark)} style={{width:36,height:36,borderRadius:9,border:`1px solid ${t.border}`,background:"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>

<Ic d={dark?I.sun:I.moon} size={15} color={t.sub}/>

</button>

<div style={{width:34,height:34,borderRadius:9,background:user.role==="admin"?"linear-gradient(135deg,#2563EB,#1D4ED8)":"linear-gradient(135deg,#7C3AED,#6D28D9)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15}}>

{user.role==="admin"?"🏗️":"👁️"}

</div>

</div>

</div>

<div style={{flex:1,overflowY:adminPage==="dashboard"?"hidden":"auto",padding:"16px 18px"}}>

<ErrorBoundary>

{adminPage==="dashboard"&&<PowerBIDashboard dark={dark} t={t} routeCoords={routeCoords} setRouteCoords={setRouteCoords} mapDark={mapDark} setMapDark={setMapDark} onSiteClick={setSelectedSite} />}

{adminPage==="analytics"&&<AnalyticsPage dark={dark} t={t}/>}

{adminPage==="cameras"&&<CamerasPage dark={dark} t={t}/>}

{adminPage==="alerts"&&<AlertsPage dark={dark} t={t}/>}

{adminPage==="reports"&&<ReportsPage dark={dark} t={t}/>}

{adminPage==="messages"&&<MessagingPage dark={dark} t={t} user={user}/>}

{adminPage==="settings"&&<SettingsPage dark={dark} setDark={setDark} t={t} routeCoords={routeCoords} setRouteCoords={setRouteCoords}/>}

</ErrorBoundary>

</div>

</div>

{notifOpen&&<NotifPanel dark={dark} t={t} notifs={notifs} onClose={()=>setNotifOpen(false)} onMarkRead={()=>setNotifs(n=>n.map(x=>({...x,read:true})))}/>}

<style>{`@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.3}}*{box-sizing:border-box;margin:0;padding:0;}button:focus,input:focus{outline:none;}input,button,select{font-family:inherit;}::-webkit-scrollbar{width:5px;height:5px}::-webkit-scrollbar-thumb{background:${dark?"#334155":"#CBD5E1"};border-radius:4px}`}</style>

</div>

);

}