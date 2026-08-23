import { useState } from 'react';
import { useResume } from '../../../hooks/useResume';
import { ChevronDown, ChevronUp, Plus, Trash2, Copy, GripVertical, X } from 'lucide-react';
import type { Experience as ExperienceType } from '../../../types/resume';
import MonthYearInput from '../MonthYearInput';
import { formatDate } from '../../../templates/shared';

const inputClass = 'w-full bg-transparent border border-white/[0.1] rounded-lg px-4 py-3 text-[14px] text-primary placeholder:text-muted/50 focus:outline-none focus:border-white/[0.25] transition-colors';
const labelClass = 'text-secondary text-[13px] mb-1.5 block';

function ExperienceCard({
  exp,
  onUpdate,
  onDelete,
  onDuplicate,
}: {
  exp: ExperienceType;
  onUpdate: (data: Partial<ExperienceType>) => void;
  onDelete: () => void;
  onDuplicate: () => void;
}) {
  const [expanded, setExpanded] = useState(true);

  const addBullet = () => {
    onUpdate({ bullets: [...exp.bullets, ''] });
  };

  const updateBullet = (index: number, value: string) => {
    const newBullets = [...exp.bullets];
    newBullets[index] = value;
    onUpdate({ bullets: newBullets });
  };

  const deleteBullet = (index: number) => {
    onUpdate({ bullets: exp.bullets.filter((_, i) => i !== index) });
  };

  return (
    <div className="border border-white/[0.08] rounded-xl overflow-hidden">
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3">
          <GripVertical size={14} className="text-muted/50" />
          <div>
            <div className="text-primary text-[14px] font-medium">
              {exp.position || 'New Position'}
            </div>
            <div className="text-muted text-[12px]">
              {exp.company || 'Company'} {exp.startDate && `· ${formatDate(exp.startDate)}`} {exp.current ? '- Present' : exp.endDate ? `- ${formatDate(exp.endDate)}` : ''}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={(e) => { e.stopPropagation(); onDuplicate(); }} className="p-1.5 text-muted hover:text-primary transition-colors" title="Duplicate">
            <Copy size={13} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="p-1.5 text-muted hover:text-red-400 transition-colors" title="Delete">
            <Trash2 size={13} />
          </button>
          {expanded ? <ChevronUp size={16} className="text-muted" /> : <ChevronDown size={16} className="text-muted" />}
        </div>
      </div>

      {/* Form */}
      {expanded && (
        <div className="px-5 pb-5 space-y-4 border-t border-white/[0.06] pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Position</label>
              <input type="text" className={inputClass} placeholder="Software Engineer" value={exp.position} onChange={(e) => onUpdate({ position: e.target.value })} />
            </div>
            <div>
              <label className={labelClass}>Company</label>
              <input type="text" className={inputClass} placeholder="Company name" value={exp.company} onChange={(e) => onUpdate({ company: e.target.value })} />
            </div>
          </div>

          <div>
            <label className={labelClass}>Location</label>
            <input type="text" className={inputClass} placeholder="City, State" value={exp.location} onChange={(e) => onUpdate({ location: e.target.value })} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Start Date</label>
              <MonthYearInput value={exp.startDate} onChange={(value) => onUpdate({ startDate: value })} ariaLabel="Experience start date" />
            </div>
            <div>
              <label className={labelClass}>End Date</label>
              <MonthYearInput value={exp.endDate} disabled={exp.current} onChange={(value) => onUpdate({ endDate: value })} ariaLabel="Experience end date" />
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 text-[13px] text-secondary cursor-pointer">
              <input
                type="checkbox"
                checked={exp.current}
                onChange={(e) => onUpdate({ current: e.target.checked, endDate: e.target.checked ? '' : exp.endDate })}
                className="rounded border-white/[0.2] bg-transparent"
              />
              Currently working here
            </label>
            {exp.current && <p className="mt-1.5 ml-5 text-[11px] text-muted">Uncheck this to choose an end month and year.</p>}
          </div>

          {/* Bullets */}
          <div className="border-t border-white/[0.06] pt-4">
            <p className="text-muted text-[12px] mb-3">Key Achievements</p>
            <div className="space-y-2">
              {exp.bullets.map((bullet, i) => (
                <div key={i} className="flex items-start gap-2 group">
                  <span className="text-muted mt-3 text-[12px]">•</span>
                  <textarea
                    className="flex-1 bg-transparent border border-white/[0.08] rounded-lg px-3 py-2 text-[13px] text-primary placeholder:text-muted/40 focus:outline-none focus:border-white/[0.2] transition-colors resize-none min-h-[40px]"
                    placeholder="Describe your achievement..."
                    value={bullet}
                    onChange={(e) => updateBullet(i, e.target.value)}
                    rows={1}
                    onInput={(e) => { const t = e.target as HTMLTextAreaElement; t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }}
                  />
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity mt-2">
                    <button onClick={() => deleteBullet(i)} className="p-1 text-muted hover:text-red-400" title="Delete"><X size={12} /></button>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={addBullet} className="flex items-center gap-1.5 mt-3 text-muted text-[12px] hover:text-primary transition-colors">
              <Plus size={12} /> Add bullet
            </button>
          </div>

        </div>
      )}
    </div>
  );
}

export default function Experience() {
  const { resume, dispatch } = useResume();

  const addExperience = () => {
    const newExp: ExperienceType = {
      id: `exp-${Date.now()}`,
      position: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      bullets: [''],
    };
    dispatch({ type: 'ADD_EXPERIENCE', payload: newExp });
  };

  const updateExperience = (id: string, data: Partial<ExperienceType>) => {
    dispatch({ type: 'UPDATE_EXPERIENCE', payload: { id, data } });
  };

  const deleteExperience = (id: string) => {
    dispatch({ type: 'DELETE_EXPERIENCE', payload: id });
  };

  const duplicateExperience = (exp: ExperienceType) => {
    const newExp = { ...exp, id: `exp-${Date.now()}`, bullets: [...exp.bullets] };
    dispatch({ type: 'ADD_EXPERIENCE', payload: newExp });
  };

  return (
    <div>
      <h2 className="text-muted text-[11px] tracking-[0.15em] uppercase mb-6">Work Experience</h2>

      <div className="space-y-4">
        {resume.experience.map((exp) => (
          <ExperienceCard
            key={exp.id}
            exp={exp}
            onUpdate={(data) => updateExperience(exp.id, data)}
            onDelete={() => deleteExperience(exp.id)}
            onDuplicate={() => duplicateExperience(exp)}
          />
        ))}
      </div>

      <button
        onClick={addExperience}
        className="flex items-center gap-2 w-full mt-4 py-3 px-4 rounded-xl border border-dashed border-white/[0.1] text-muted text-[13px] hover:text-primary hover:border-white/[0.2] transition-all"
      >
        <Plus size={14} /> Add experience
      </button>
    </div>
  );
}
