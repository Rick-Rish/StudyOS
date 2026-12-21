export const subjectsDefault=['Algebra 2','AP Human Geography','Biology','Computer Science','English','Research','PSAT','Violin','Piano','Personal'];
export const colors=['#6366f1','#0ea5e9','#10b981','#f59e0b','#ec4899','#8b5cf6','#14b8a6','#f97316','#64748b','#64748b'];
export const uid=()=>crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
export function dateKey(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
export function day(s){return new Date(`${s}T12:00:00`)}
export function addDays(d,n){const x=new Date(d);x.setDate(x.getDate()+n);return x}
export function monday(d){return addDays(d,-((d.getDay()+6)%7))}
export function fmt(s,opts={month:'short',day:'numeric'}){return s?day(s).toLocaleDateString(undefined,opts):'No date'}
export function timeFmt(s){if(!s)return '';const [h,m]=s.split(':').map(Number);return `${h%12||12}:${String(m).padStart(2,'0')} ${h>=12?'PM':'AM'}`}
export function minutes(s){const [h,m]=(s||'00:00').split(':').map(Number);return h*60+m}
export function clock(n){return `${String(Math.floor(n/60)%24).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`}
export const empty=()=>({tasks:[],sessions:[],subjects:subjectsDefault.map((name,i)=>({name,color:colors[i]})),settings:{start:'16:00',end:'21:00',breakMin:10,reminders:false},logs:[]});
export const blankTask=()=>({id:uid(),title:'',subject:'Algebra 2',due:dateKey(),dueTime:'23:59',duration:45,priority:'Medium',notes:'',link:'',done:false,steps:[],reminders:[1440,60],repeat:'None'});
export function load(){try{return {...empty(),...JSON.parse(localStorage.getItem('studyos-v1')||'{}')}}catch{return empty()}}
export function save(data){localStorage.setItem('studyos-v1',JSON.stringify(data))}
export function urgency(t){if(t.done)return 9;if(!t.due)return 4;const diff=(day(t.due)-day(dateKey()))/86400000;return diff<=0?0:diff<=1?1:diff<=3?2:diff<=7?3:4}
export function schedule(tasks,sessions,settings,date){let cursor=minutes(settings.start),end=minutes(settings.end);const occupied=sessions.filter(s=>s.date===date).map(s=>[minutes(s.start),minutes(s.start)+Number(s.duration)]).sort((a,b)=>a[0]-b[0]);const result=[];const rank={High:0,Medium:1,Low:2};const sorted=tasks.filter(t=>!t.done&&(!t.due||t.due>=date)&&!sessions.some(s=>s.date===date&&s.taskId===t.id)).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999')||(rank[a.priority]??1)-(rank[b.priority]??1));for(const t of sorted){const dur=Math.max(5,Number(t.duration)||45);for(const [a,b] of occupied){if(cursor+dur<=a)break;if(cursor<b&&cursor+dur>a)cursor=b+Number(settings.breakMin)}if(cursor+dur>end)continue;const s={id:uid(),taskId:t.id,title:t.title,subject:t.subject,date,start:clock(cursor),duration:dur};result.push(s);occupied.push([cursor,cursor+dur]);occupied.sort((a,b)=>a[0]-b[0]);cursor+=dur+Number(settings.breakMin)}return result}
