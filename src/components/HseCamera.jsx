import {useEffect,useRef,useState} from 'react';import {ScanLine} from 'lucide-react';import {Clock} from './ui';import {pname} from '../data/mock';
const cams=[{id:'dg',men:[[90,true],[250,false]]},{id:'sl',men:[[60,true],[190,false]]},{id:'lx',men:[[110,true],[210,true]]}];
const Man=({x,hat})=><g transform={`translate(${x} 95)`}><circle cy="10" r="10" fill="#E8B48C"/>{hat&&<path d="M-13 8a13 13 0 0126 0z" fill="#FACC15"/>}<rect x="-12" y="21" width="24" height="34" rx="5" fill={hat?'#F97316':'#64748B'}/><path d="M-6 55v25M6 55v25" stroke="#1E293B" strokeWidth="8"/></g>;
export default function HseCamera({focus,notify}){
 const [state,setState]=useState('idle'),[sent,setSent]=useState([]),timer=useRef();
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 const scan=()=>{setState('scan');timer.current=setTimeout(()=>setState('done'),1000)};
 const bad=cams.flatMap(c=>c.men.filter(m=>!m[1]).map(()=>c.id));
 return <div className="space-y-4"><button className="btn" disabled={state==='scan'} onClick={scan}><ScanLine size={16}/>{state==='scan'?'Đang quét…':'Quét AI (PPE Check)'}</button>
 <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-3">{cams.map((c,i)=><figure key={c.id} className={'relative rounded-xl overflow-hidden bg-slate-800 '+(focus===c.id?'ring-4 ring-tech':'')}>
  <svg viewBox="0 0 320 200" className="block w-full"><rect width="320" height="200" fill="#8FB8D8"/><path d="M0 140L90 115 200 135 320 110V200H0Z" fill="#A98A64"/><g fill="#EAB308"><rect x="232" y="128" width="62" height="28"/><rect x="262" y="106" width="28" height="24"/></g><path d="M236 134L205 90 178 140" fill="none" stroke="#CA8A04" strokeWidth="8"/><rect x="226" y="156" width="74" height="13" rx="6" fill="#1E293B"/>
  {c.men.map(([x,h])=><Man key={x} x={x} hat={h}/>)}
  {state==='done'&&c.men.map(([x,h])=><g key={x}><rect className={h?'':'blink'} x={x-22} y="89" width="44" height="92" fill="none" stroke={h?'#22C55E':'#EF4444'} strokeWidth="3"/><rect x={x-34} y="73" width="68" height="15" fill={h?'#15803D':'#B91C1C'}/><text x={x} y="84" fontSize="9" textAnchor="middle" fill="#fff">{h?'Đạt PPE 98%':'Thiếu mũ 94%'}</text></g>)}
  {state==='scan'&&<rect className="laser" width="320" height="3" fill="#22D3EE"/>}</svg>
  <span className="absolute top-2 left-2 text-xs text-white bg-black/60 rounded px-2">CAM 0{i+1}, góc 45°</span><span className="absolute top-2 right-2 text-xs text-white bg-black/60 rounded px-2"><Clock/></span><figcaption className="text-white text-sm p-2">{pname(c.id)}</figcaption></figure>)}</div>
 <p className="text-xs text-slate-500">Cảnh và kết quả nhận diện đều là mô phỏng. “Đạt PPE” nghĩa là có mũ và áo bảo hộ.</p>
 <div className="card overflow-x-auto"><h2 className="font-semibold mb-2">Nhật ký vi phạm</h2>{state!=='done'?<p className="text-sm text-slate-500">Bấm quét để AI ghi nhận vi phạm.</p>:bad.map(id=><div key={id} className="border-t py-2 flex flex-wrap gap-2 items-center text-sm"><p className="mr-auto"><b>Thiếu mũ bảo hộ, đứng gần vùng xe xúc</b><br/>{pname(id)}</p><button className="chip" disabled={sent.includes(id)} onClick={()=>{setSent(s=>[...s,id]);notify('Đã gửi cảnh báo Zalo tới Chỉ huy trưởng (mô phỏng)')}}>{sent.includes(id)?'Đã gửi':'Gửi cảnh báo Zalo tới Chỉ huy trưởng'}</button></div>)}</div></div>}
