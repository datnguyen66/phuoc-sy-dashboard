import {useState} from 'react';import {Sparkles,Loader2} from 'lucide-react';
import {quick,pname} from '../data/mock';import {ProjectSelect} from './ui';
const rules=[['Đề xuất hành động',/đề nghị|đề xuất|cần /i],['Vấn đề phát sinh',/mưa|hỏng|kẹt|chậm|thiếu|sự cố|lầy/i],['Nhân lực & Thiết bị',/nhân lực|công nhân|người|máy|cẩu|xe /i],['Vật tư sử dụng',/dùng|m3|tấn|lít|bao /i],['Hạng mục hoàn thành',/.*/]];
const parse=t=>{const r=Object.fromEntries([...rules].reverse().map(([k])=>[k,[]]));t.split(/(?<=[.!?;])\s+|\n+/).filter(s=>s.trim()).forEach(s=>r[rules.find(([,x])=>x.test(s))[0]].push(s.trim()));return r};
const Report=({r})=><table className="w-full text-sm mt-2"><tbody>{Object.entries(r).map(([k,v])=><tr key={k} className="border-t align-top"><th className="text-left py-2 pr-3 w-1/3">{k}</th><td className="py-2">{v.length?v.map((s,i)=><p key={i}>{s}</p>):<span className="text-slate-400">Chưa có thông tin</span>}</td></tr>)}</tbody></table>;
export default function FieldCopilot({logs,addLog,focus}){
 const [text,setText]=useState(''),[da,setDa]=useState(focus||'dg'),[busy,setBusy]=useState(false),[f,setF]=useState(focus||'');
 const run=()=>{setBusy(true);setTimeout(()=>{addLog({id:Date.now(),da,time:'30/12 (vừa xong)',r:parse(text)});setF('');setText('');setBusy(false)},1200)};
 const shown=logs.filter(l=>!f||l.da===f);
 return <div className="grid lg:grid-cols-2 gap-4 items-start">
  <div className="card space-y-3"><h2 className="font-semibold">Tin nhắn Zalo từ Chỉ huy trưởng</h2>
   <div className="flex flex-wrap gap-2">{quick.map(([d,t],i)=><button key={d} className="chip" onClick={()=>{setDa(d);setText(t)}}>Điền mẫu nhanh {i+1}</button>)}</div>
   <ProjectSelect value={da} onChange={setDa}/>
   <textarea className="inp w-full h-48" placeholder="Dán nội dung báo cáo vào đây" value={text} onChange={e=>setText(e.target.value)}/>
   <button className="btn" disabled={busy||!text.trim()} onClick={run}>{busy?<Loader2 size={16} className="animate-spin"/>:<Sparkles size={16}/>}{busy?'Đang tổng hợp…':'AI Tổng hợp Nhật ký'}</button></div>
  <div className="space-y-3"><div className="flex flex-wrap justify-between gap-2"><h2 className="font-semibold">Lịch sử nhật ký</h2><ProjectSelect all value={f} onChange={setF}/></div>
   {shown.map(l=><div className="card" key={l.id}><p className="font-semibold text-sm">{pname(l.da)} <span className="font-normal text-slate-500">{l.time}</span></p><Report r={l.r}/></div>)}
   {!shown.length&&<p className="text-sm text-slate-500">Dự án này chưa có nhật ký. Hãy điền mẫu và tổng hợp.</p>}</div></div>}
