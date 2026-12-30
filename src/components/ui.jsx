import {useEffect,useState} from 'react';import {projects} from '../data/mock';
export const ProjectSelect=({value,onChange,all})=><select aria-label="Dự án" className="inp max-w-full" value={value} onChange={e=>onChange(e.target.value)}>{all&&<option value="">Tất cả dự án</option>}{projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select>;
export function Clock(){const [t,setT]=useState(new Date());useEffect(()=>{const i=setInterval(()=>setT(new Date()),1000);return ()=>clearInterval(i)},[]);return t.toLocaleTimeString('vi-VN')}
