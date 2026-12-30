import {projects} from '../data/mock';
export const ProjectSelect=({value,onChange,all})=><select aria-label="Dự án" className="inp max-w-full" value={value} onChange={e=>onChange(e.target.value)}>{all&&<option value="">Tất cả dự án</option>}{projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select>;
