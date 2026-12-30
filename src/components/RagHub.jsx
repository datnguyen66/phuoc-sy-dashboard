import {useState} from 'react';import {Send,FileText} from 'lucide-react';import {faqs} from '../data/mock';
export default function RagHub(){
 const [msgs,setMsgs]=useState([]),[text,setText]=useState(''),[busy,setBusy]=useState(false);
 const ask=q=>{if(!q.trim()||busy)return;const l=q.toLowerCase();const hit=faqs.find(f=>f.q===q)||faqs.find(f=>f.k.filter(k=>l.includes(k)).length>1);setMsgs(m=>[...m,{me:true,a:q}]);setText('');setBusy(true);setTimeout(()=>{setMsgs(m=>[...m,hit||{a:'Chưa tìm thấy nội dung này trong kho hồ sơ demo. Hãy thử một câu hỏi gợi ý bên trên.'}]);setBusy(false)},700)};
 return <div className="card max-w-3xl space-y-3"><h2 className="font-semibold">Hỏi đáp hồ sơ, hợp đồng, tiêu chuẩn</h2>
  <div className="flex flex-wrap gap-2">{faqs.map(f=><button key={f.q} className="chip text-left" onClick={()=>ask(f.q)}>{f.q}</button>)}</div>
  <div className="space-y-3 min-h-64" aria-live="polite">{msgs.map((m,i)=><div key={i} className={'rounded-xl p-3 text-sm max-w-[85%] '+(m.me?'ml-auto bg-tech text-white':'bg-slate-100')}>{m.a}{m.s&&<p className="mt-2 flex gap-1 text-tech font-semibold"><FileText size={16} className="shrink-0"/>Nguồn: {m.s}</p>}</div>)}{busy&&<p className="text-sm text-slate-500">Đang tra cứu hồ sơ…</p>}</div>
  <div className="flex gap-2"><input className="inp flex-1 min-w-0" placeholder="Nhập câu hỏi" value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==='Enter'&&!e.nativeEvent.isComposing&&ask(text)}/><button className="btn" disabled={busy} onClick={()=>ask(text)}><Send size={16}/>Hỏi</button></div></div>}
