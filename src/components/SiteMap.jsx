import {useState} from 'react';import {X} from 'lucide-react';import {sites,projects,pname} from '../data/mock';
const tone={ok:['#10B981','Bình thường'],warn:['#F59E0B','Cảnh báo tiến độ'],bad:['#EF4444','Cần xử lý gấp']};
export default function SiteMap({go}){
 const [id,setId]=useState(null),s=sites.find(x=>x.id===id),p=projects.find(x=>x.id===id);
 return <div className="card"><div className="flex flex-wrap gap-4 text-sm mb-2">{Object.values(tone).map(([c,l])=><span key={l} className="flex items-center gap-1"><i className="w-3 h-3 rounded-full" style={{background:c}}/>{l}</span>)}</div>
 <svg viewBox="0 0 600 420" className="w-full max-h-[70vh] rounded-lg bg-[#0B1E36]">
  <defs><pattern id="g" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#1E3A5F"/></pattern></defs><rect width="600" height="420" fill="url(#g)"/>
  <path d="M40 120L150 40 300 60 470 190 540 290 470 370 330 330 200 390 70 370 100 270Z" fill="#12345A" stroke="#38BDF8" strokeWidth="2"/>
  <path d="M300 60L470 190 540 290 600 320V0H290Z" fill="#06283D"/><path d="M170 60L360 210 500 345" fill="none" stroke="#94A3B8" strokeDasharray="8 5"/><path d="M110 330Q220 250 330 215T420 300" fill="none" stroke="#475569" strokeWidth="3"/>
  <g fill="#7DD3FC" fontSize="14"><text x="480" y="100">Biển Đông</text><text x="45" y="200">Lào</text><text x="200" y="240">Quảng Trị</text></g>
  {sites.map(x=><g key={x.id} role="button" tabIndex="0" aria-label={pname(x.id)} className="cursor-pointer" onClick={()=>setId(x.id)} onKeyDown={e=>e.key==='Enter'&&setId(x.id)}><circle className="pulse" cx={x.x} cy={x.y} r="10" fill={tone[x.level][0]}/><circle cx={x.x} cy={x.y} r="9" fill={tone[x.level][0]} stroke="#fff" strokeWidth="2"/><text x={x.x} y={x.y+28} textAnchor="middle" fill="#fff" fontSize="13">{projects.find(y=>y.id===x.id).short}</text></g>)}
 </svg><p className="text-xs text-slate-500 mt-2">Sơ đồ minh họa, vị trí giả lập và không theo tỷ lệ.</p>
 {s&&<aside className="slide fixed right-0 top-0 bottom-0 z-30 w-80 max-w-full bg-navy text-white p-5 shadow-2xl overflow-auto space-y-3"><button aria-label="Đóng" className="float-right" onClick={()=>setId(null)}><X/></button><h2 className="font-bold text-lg pr-8">{p.name}</h2><p style={{color:tone[s.level][0]}}>{tone[s.level][1]}</p>
  {[['Chỉ huy trưởng (giả lập)',s.boss],['Quân số hôm nay',s.crew+' người'],['Thiết bị đang hoạt động',s.gear],['Tiến độ',p.real?p.real+'%':`Liên tục, ${p.trips} chuyến/ngày`]].map(([k,v])=><p key={k} className="border-t border-slate-700 pt-2 text-sm">{k}<br/><b className="text-base">{v}</b></p>)}
  {s.cam&&<button className="btn w-full justify-center" onClick={()=>go('cam',id)}>Xem camera</button>}<button className="btn w-full justify-center !bg-slate-700" onClick={()=>go('log',id)}>Xem nhật ký</button></aside>}</div>}
