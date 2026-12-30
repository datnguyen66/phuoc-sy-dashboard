import {projects} from '../data/mock';
export default function MorningReport({alerts,approvals,close}){
 const wait=approvals.filter(a=>!a.status),red=alerts.filter(a=>a.level==='Cao');
 const List=({title,items})=><section><h3 className="font-bold border-b mb-1 mt-4">{title}</h3>{items.length?<ul className="list-disc pl-5 text-sm">{items.map(a=><li key={a.id}><b>{a.title}</b>: {a.detail}</li>)}</ul>:<p className="text-sm">Không có.</p>}</section>;
 return <div className="overlay fixed inset-0 z-40 bg-black/60 overflow-auto p-4"><div role="dialog" aria-modal="true" className="print-area mx-auto max-w-2xl rounded-xl bg-white text-slate-900 p-6">
  <h2 className="text-xl font-bold">Báo cáo Điều hành Sáng {new Date().toLocaleDateString('vi-VN')}</h2><p className="text-sm">Công ty TNHH Xây dựng và Thương mại Phước Sỹ. Dữ liệu giả lập.</p>
  <div className="grid grid-cols-3 gap-2 mt-4">{[['Hợp đồng đang chạy','189 tỷ'],['Cảnh báo đỏ',red.length],['Chờ phê duyệt',wait.length]].map(([k,v])=><div key={k} className="border rounded p-2 text-sm">{k}<p className="text-xl font-bold">{v}</p></div>)}</div>
  <p className="text-sm mt-3">{projects.map(p=>`${p.short}: ${p.real?p.real+'%':p.trips+' chuyến/ngày'}`).join('; ')}.</p>
  <List title="Cảnh báo đỏ" items={red}/><List title="Việc cần duyệt" items={wait}/>
  <div className="no-print flex gap-2 mt-5"><button className="btn" onClick={()=>window.print()}>In / Lưu PDF</button><button className="chip" onClick={close}>Đóng</button></div></div></div>}
