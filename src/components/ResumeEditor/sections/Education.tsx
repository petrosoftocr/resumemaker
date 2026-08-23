import { useState } from 'react';
import { useResume } from '../../../hooks/useResume';
import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';
import type { Education as EducationType } from '../../../types/resume';
import MonthYearInput from '../MonthYearInput';

const inputClass = 'w-full bg-transparent border border-white/[0.1] rounded-lg px-4 py-3 text-[14px] text-primary placeholder:text-muted/50 focus:outline-none focus:border-white/[0.25] transition-colors';
const labelClass = 'text-secondary text-[13px] mb-1.5 block';

function EducationCard({ edu, onUpdate, onDelete }: {
  edu: EducationType;
  onUpdate: (data: Partial<EducationType>) => void;
  onDelete: () => void;
}) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="border border-white/[0.08] rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-white/[0.02] transition-colors" onClick={() => setExpanded(!expanded)}>
        <div>
          <div className="text-primary text-[14px] font-medium">{edu.degree || 'New Education'}{edu.field ? ` in ${edu.field}` : ''}</div>
          <div className="text-muted text-[12px]">{edu.institution || 'Institution'}</div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="p-1.5 text-muted hover:text-red-400 transition-colors"><Trash2 size={13} /></button>
          {expanded ? <ChevronUp size={16} className="text-muted" /> : <ChevronDown size={16} className="text-muted" />}
        </div>
      </div>
      {expanded && (
        <div className="px-5 pb-5 space-y-4 border-t border-white/[0.06] pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className={labelClass}>Degree</label><input type="text" className={inputClass} placeholder="Bachelor of Science" value={edu.degree} onChange={(e) => onUpdate({ degree: e.target.value })} /></div>
            <div><label className={labelClass}>Field of Study</label><input type="text" className={inputClass} placeholder="Computer Science" value={edu.field} onChange={(e) => onUpdate({ field: e.target.value })} /></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className={labelClass}>Institution</label><input type="text" className={inputClass} placeholder="University name" value={edu.institution} onChange={(e) => onUpdate({ institution: e.target.value })} /></div>
            <div><label className={labelClass}>Location</label><input type="text" className={inputClass} placeholder="City, State" value={edu.location} onChange={(e) => onUpdate({ location: e.target.value })} /></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div><label className={labelClass}>Start Date</label><MonthYearInput value={edu.startDate} onChange={(value) => onUpdate({ startDate: value })} ariaLabel="Education start date" /></div>
            <div><label className={labelClass}>End Date</label><MonthYearInput value={edu.endDate} onChange={(value) => onUpdate({ endDate: value })} ariaLabel="Education end date" /></div>
            <div><label className={labelClass}>GPA</label><input type="text" className={inputClass} placeholder="3.8 / 4.0" value={edu.gpa} onChange={(e) => onUpdate({ gpa: e.target.value })} /></div>
          </div>
          <div>
            <label className={labelClass}>Additional Details</label>
            <textarea className={`${inputClass} resize-none min-h-[80px]`} placeholder="Honors, relevant coursework, activities..." value={edu.description} onChange={(e) => onUpdate({ description: e.target.value })} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function Education() {
  const { resume, dispatch } = useResume();

  const addEducation = () => {
    dispatch({
      type: 'ADD_EDUCATION',
      payload: { id: `edu-${Date.now()}`, degree: '', field: '', institution: '', location: '', startDate: '', endDate: '', gpa: '', description: '' },
    });
  };

  return (
    <div>
      <h2 className="text-muted text-[11px] tracking-[0.15em] uppercase mb-6">Education</h2>
      <div className="space-y-4">
        {resume.education.map((edu) => (
          <EducationCard key={edu.id} edu={edu}
            onUpdate={(data) => dispatch({ type: 'UPDATE_EDUCATION', payload: { id: edu.id, data } })}
            onDelete={() => dispatch({ type: 'DELETE_EDUCATION', payload: edu.id })}
          />
        ))}
      </div>
      <button onClick={addEducation} className="flex items-center gap-2 w-full mt-4 py-3 px-4 rounded-xl border border-dashed border-white/[0.1] text-muted text-[13px] hover:text-primary hover:border-white/[0.2] transition-all">
        <Plus size={14} /> Add education
      </button>
    </div>
  );
}
