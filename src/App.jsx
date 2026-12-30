import {useState} from 'react';import {LayoutDashboard,ClipboardList,Scale,MessagesSquare,CalendarRange} from 'lucide-react';
import Dashboard from './components/Dashboard';import FieldCopilot from './components/FieldCopilot';import Tickets from './components/Tickets';import RagHub from './components/RagHub';import Roadmap from './components/Roadmap';
import {history,logs as seed} from './data/mock';
const nav=[['Tổng quan điều hành',LayoutDashboard],['Báo cáo Công trường AI',ClipboardList],['Vật tư & Vé cân',Scale],['Hồ sơ Thầu & Hợp đồng',MessagesSquare],['Lộ trình 90 ngày',CalendarRange]];
export default function App(){
 const [tab,setTab]=useState(0),[tickets,setTickets]=useState(history),[logs,setLogs]=useState(seed),[done,setDone]=useState([]);
 const pages=[<Dashboard tickets={tickets} done={done} approve={id=>setDone(d=>[...d,id])}/>,<FieldCopilot logs={logs} addLog={l=>setLogs(x=>[l,...x])}/>,<Tickets tickets={tickets} addTicket={t=>setTickets(x=>x.some(o=>o.so===t.so)?x:[t,...x])}/>,<RagHub/>,<Roadmap/>];
 return <div className="lg:flex min-h-screen">
  <aside className="bg-navy text-white lg:w-64 shrink-0 p-3"><p className="font-bold text-xl px-2">Phước Sỹ</p><p className="text-xs text-slate-400 px-2 mb-4">Công ty TNHH Xây dựng và Thương mại</p><nav className="flex lg:flex-col gap-1 overflow-x-auto">{nav.map(([n,I],i)=><button key={n} onClick={()=>setTab(i)} className={'flex items-center gap-2 rounded-lg px-3 py-2 text-sm whitespace-nowrap '+(tab===i?'bg-tech':'hover:bg-slate-800')}><I size={18}/>{n}</button>)}</nav></aside>
  <main className="flex-1 min-w-0 p-4 lg:p-6"><header className="flex flex-wrap justify-between gap-2 mb-4"><h1 className="text-2xl font-bold">{nav[tab][0]}</h1><div className="text-right text-sm ml-auto"><span className="rounded-full bg-amber-100 text-amber-800 px-3 py-1 inline-block">Chế độ Demo - Dữ liệu giả lập</span><p className="font-semibold mt-1">Ban Giám đốc Phước Sỹ</p></div></header>
  {pages.map((p,i)=><div key={i} hidden={tab!==i}>{tab===i&&p}</div>)}</main></div>}
