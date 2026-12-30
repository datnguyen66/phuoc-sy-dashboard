import {ResponsiveContainer as R,ComposedChart,Bar,Line,XAxis,YAxis,Tooltip,Legend,PieChart,Pie,Cell} from 'recharts';
import {useState} from 'react';import {projects,costs} from '../data/mock';
import Approvals from './Approvals';import Simulator from './Simulator';
const colors=['#6366F1','#2563EB','#F59E0B','#94A3B8'];
export default function Dashboard({tickets,list,approve,approvals,decide,pending}){
 const [sim,setSim]=useState(false);
 const build=projects.filter(p=>p.real);
 const total=projects.reduce((s,p)=>s+p.value,0);
 const avg=build.reduce((s,p)=>s+p.real,0)/build.length;
 const kpi=[['Giá trị hợp đồng đang chạy',total.toLocaleString('vi-VN')+' tỷ'],['Tiến độ trung bình 3 công trình',avg.toFixed(1).replace('.',',')+'%'],['Phiếu cân/vật tư đối chiếu hôm nay',124+tickets.filter(t=>t.ngay==='30/12').length],['Cảnh báo & yêu cầu chờ duyệt',pending]];
 const tabs=<div className="flex flex-wrap gap-2">{['Điều hành','Mô phỏng Rủi ro & Chi phí'].map((n,i)=><button key={n} className={sim===!!i?'btn':'chip'} onClick={()=>setSim(!!i)}>{n}</button>)}</div>;
 if(sim)return <div className="space-y-4">{tabs}<Simulator/></div>;
 return <div className="space-y-4">{tabs}
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">{kpi.map(([l,v],i)=><div key={l} className={'card '+(i===3?'!border-warn !bg-amber-50':'')}><p className="text-sm text-slate-500">{l}</p><p className="text-2xl font-bold mt-1">{v}</p></div>)}</div>
  <Approvals items={approvals} decide={decide}/>
  <div className="grid xl:grid-cols-3 gap-4">
   <div className="card xl:col-span-2"><h2 className="font-semibold mb-2">Tiến độ thực tế và kế hoạch (%)</h2><R height={260}><ComposedChart data={build}><XAxis dataKey="short"/><YAxis domain={[0,100]}/><Tooltip/><Legend/><Bar dataKey="real" name="Thực tế" fill="#2563EB" barSize={40}/><Line dataKey="plan" name="Kế hoạch" stroke="#F59E0B" strokeWidth={3}/></ComposedChart></R></div>
   <div className="card"><h2 className="font-semibold">Cơ cấu chi phí (%)</h2><R height={260}><PieChart><Pie data={costs} dataKey="value" innerRadius={45} outerRadius={80}>{costs.map((c,i)=><Cell key={c.name} fill={colors[i]}/>)}</Pie><Tooltip/><Legend/></PieChart></R></div>
  </div>
  <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">{projects.map(p=><div key={p.id} className="card"><p className="font-semibold text-sm">{p.name}</p><p className={'text-sm my-1 '+(p.id==='sl'?'text-amber-600':'text-emerald-700')}>{p.status}</p>{p.real?<><div className="h-2 bg-slate-100 rounded"><div className="h-2 bg-tech rounded" style={{width:p.real+'%'}}/></div><p className="text-sm mt-1">{p.real}%</p></>:<p className="text-sm">{p.trips} chuyến xe/ngày</p>}</div>)}</div>
  <div className="card overflow-x-auto"><h2 className="font-semibold mb-2">Cảnh báo AI nổi bật</h2><table className="w-full text-sm"><tbody>{list.map(a=><tr key={a.id} className="border-t"><td className="py-2 pr-3"><span className={'rounded px-2 py-0.5 '+(a.level==='Cao'?'bg-red-100 text-red-700':'bg-amber-100 text-amber-800')}>{a.level}</span></td><td className="pr-3"><b>{a.title}</b><br/><span className="text-slate-500">{a.detail}</span></td><td className="text-right"><button className="chip" onClick={()=>approve(a.id)}>Duyệt xử lý</button></td></tr>)}</tbody></table>{!list.length&&<p className="text-sm text-slate-500">Đã duyệt hết cảnh báo.</p>}</div>
 </div>}
