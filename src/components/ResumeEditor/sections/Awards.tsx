import { useResume } from '../../../hooks/useResume';
import { Plus, Trash2 } from 'lucide-react';
import type { Award as AwardType } from '../../../types/resume';
import MonthYearInput from '../MonthYearInput';

const inputClass = 'w-full bg-transparent border border-white/[0.1] rounded-lg px-4 py-3 text-[14px] text-primary placeholder:text-muted/50 focus:outline-none focus:border-white/[0.25] transition-colors';
const labelClass = 'text-secondary text-[13px] mb-1.5 block';

export default function Awards() {
  const { resume, dispatch } = useResume();

  const add = () => {
    dispatch({
      type: 'ADD_AWARD',
      payload: { id: `award-${Date.now()}`, title: '', issuer: '', date: '', description: '' },
    });
  };

  const update = (id: string, data: Partial<AwardType>) => {
    dispatch({ type: 'UPDATE_AWARD', payload: { id, data } });
  };

  return (
    <div>
      <h2 className="text-muted text-[11px] tracking-[0.15em] uppercase mb-6">Awards & Achievements</h2>
      <div className="space-y-4">
        {resume.awards.map((award) => (
          <div key={award.id} className="border border-white/[0.08] rounded-xl p-5 space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className={labelClass}>Title</label><input type="text" className={inputClass} placeholder="Award title" value={award.title} onChange={(e) => update(award.id, { title: e.target.value })} /></div>
                <div><label className={labelClass}>Issuer</label><input type="text" className={inputClass} placeholder="Issuing organization" value={award.issuer} onChange={(e) => update(award.id, { issuer: e.target.value })} /></div>
              </div>
              <button onClick={() => dispatch({ type: 'DELETE_AWARD', payload: award.id })} className="p-1.5 text-muted hover:text-red-400 transition-colors ml-2 mt-5"><Trash2 size={13} /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className={labelClass}>Date</label><MonthYearInput value={award.date} onChange={(value) => update(award.id, { date: value })} ariaLabel="Award date" /></div>
              <div><label className={labelClass}>Description</label><input type="text" className={inputClass} placeholder="Brief description" value={award.description} onChange={(e) => update(award.id, { description: e.target.value })} /></div>
            </div>
          </div>
        ))}
      </div>
      <button onClick={add} className="flex items-center gap-2 w-full mt-4 py-3 px-4 rounded-xl border border-dashed border-white/[0.1] text-muted text-[13px] hover:text-primary hover:border-white/[0.2] transition-all">
        <Plus size={14} /> Add award
      </button>
    </div>
  );
}
