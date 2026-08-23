import { useState } from 'react';
import { useResume } from '../../../hooks/useResume';
import { ChevronDown, ChevronUp, Plus, Trash2, X } from 'lucide-react';
import type { Project as ProjectType } from '../../../types/resume';
import MonthYearInput from '../MonthYearInput';

const inputClass = 'w-full bg-transparent border border-white/[0.1] rounded-lg px-4 py-3 text-[14px] text-primary placeholder:text-muted/50 focus:outline-none focus:border-white/[0.25] transition-colors';
const labelClass = 'text-secondary text-[13px] mb-1.5 block';

function ProjectCard({ project, onUpdate, onDelete }: {
  project: ProjectType;
  onUpdate: (data: Partial<ProjectType>) => void;
  onDelete: () => void;
}) {
  const [expanded, setExpanded] = useState(true);
  const [techInput, setTechInput] = useState('');

  const addTech = () => {
    if (!techInput.trim()) return;
    onUpdate({ technologies: [...project.technologies, techInput.trim()] });
    setTechInput('');
  };

  const removeTech = (index: number) => {
    onUpdate({ technologies: project.technologies.filter((_, i) => i !== index) });
  };

  return (
    <div className="border border-white/[0.08] rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-white/[0.02] transition-colors" onClick={() => setExpanded(!expanded)}>
        <div>
          <div className="text-primary text-[14px] font-medium">{project.name || 'New Project'}</div>
          <div className="text-muted text-[12px]">{project.technologies.slice(0, 3).join(', ')}</div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="p-1.5 text-muted hover:text-red-400 transition-colors"><Trash2 size={13} /></button>
          {expanded ? <ChevronUp size={16} className="text-muted" /> : <ChevronDown size={16} className="text-muted" />}
        </div>
      </div>
      {expanded && (
        <div className="px-5 pb-5 space-y-4 border-t border-white/[0.06] pt-4">
          <div><label className={labelClass}>Project Name</label><input type="text" className={inputClass} placeholder="Project name" value={project.name} onChange={(e) => onUpdate({ name: e.target.value })} /></div>
          <div>
            <label className={labelClass}>Description</label>
            <textarea className={`${inputClass} resize-none min-h-[100px]`} placeholder="Describe your project, its impact, and your role..." value={project.description} onChange={(e) => onUpdate({ description: e.target.value })} />
          </div>
          <div>
            <label className={labelClass}>Technologies</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {project.technologies.map((tech, i) => (
                <span key={i} className="flex items-center gap-1 bg-white/[0.06] border border-white/[0.08] rounded-lg px-2.5 py-1 text-[12px] text-primary">
                  {tech} <button onClick={() => removeTech(i)}><X size={10} /></button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" className={`${inputClass} flex-1`} placeholder="Add technology" value={techInput} onChange={(e) => setTechInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTech())} />
              <button onClick={addTech} className="px-3 bg-white/[0.06] rounded-lg text-muted hover:text-primary"><Plus size={14} /></button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className={labelClass}>Project URL</label><input type="url" className={inputClass} placeholder="https://..." value={project.url} onChange={(e) => onUpdate({ url: e.target.value })} /></div>
            <div><label className={labelClass}>GitHub URL</label><input type="url" className={inputClass} placeholder="github.com/..." value={project.github} onChange={(e) => onUpdate({ github: e.target.value })} /></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className={labelClass}>Start Date</label><MonthYearInput value={project.startDate} onChange={(value) => onUpdate({ startDate: value })} ariaLabel="Project start date" /></div>
            <div><label className={labelClass}>End Date</label><MonthYearInput value={project.endDate} onChange={(value) => onUpdate({ endDate: value })} ariaLabel="Project end date" /></div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const { resume, dispatch } = useResume();

  const addProject = () => {
    dispatch({
      type: 'ADD_PROJECT',
      payload: { id: `proj-${Date.now()}`, name: '', description: '', technologies: [], url: '', github: '', startDate: '', endDate: '' },
    });
  };

  return (
    <div>
      <h2 className="text-muted text-[11px] tracking-[0.15em] uppercase mb-6">Projects</h2>
      <div className="space-y-4">
        {resume.projects.map((project) => (
          <ProjectCard key={project.id} project={project}
            onUpdate={(data) => dispatch({ type: 'UPDATE_PROJECT', payload: { id: project.id, data } })}
            onDelete={() => dispatch({ type: 'DELETE_PROJECT', payload: project.id })}
          />
        ))}
      </div>
      <button onClick={addProject} className="flex items-center gap-2 w-full mt-4 py-3 px-4 rounded-xl border border-dashed border-white/[0.1] text-muted text-[13px] hover:text-primary hover:border-white/[0.2] transition-all">
        <Plus size={14} /> Add project
      </button>
    </div>
  );
}
