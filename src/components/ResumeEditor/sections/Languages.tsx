import { useResume } from '../../../hooks/useResume';
import { Plus, Trash2 } from 'lucide-react';
import type { Language as LangType } from '../../../types/resume';

const inputClass = 'w-full bg-transparent border border-white/[0.1] rounded-lg px-4 py-3 text-[14px] text-primary placeholder:text-muted/50 focus:outline-none focus:border-white/[0.25] transition-colors';
const labelClass = 'text-secondary text-[13px] mb-1.5 block';

const proficiencyLevels: LangType['proficiency'][] = ['native', 'fluent', 'advanced', 'intermediate', 'beginner'];

export default function Languages() {
  const { resume, dispatch } = useResume();

  const add = () => {
    dispatch({
      type: 'ADD_LANGUAGE',
      payload: { id: `lang-${Date.now()}`, name: '', proficiency: 'intermediate' },
    });
  };

  return (
    <div>
      <h2 className="text-muted text-[11px] tracking-[0.15em] uppercase mb-6">Languages</h2>
      <div className="space-y-3">
        {resume.languages.map((lang) => (
          <div key={lang.id} className="flex items-center gap-3 border border-white/[0.08] rounded-xl px-5 py-3">
            <div className="flex-1">
              <input type="text" className="w-full bg-transparent text-[14px] text-primary placeholder:text-muted/50 focus:outline-none" placeholder="Language" value={lang.name} onChange={(e) => dispatch({ type: 'UPDATE_LANGUAGE', payload: { id: lang.id, data: { name: e.target.value } } })} />
            </div>
            <select
              value={lang.proficiency}
              onChange={(e) => dispatch({ type: 'UPDATE_LANGUAGE', payload: { id: lang.id, data: { proficiency: e.target.value as LangType['proficiency'] } } })}
              className="bg-transparent border border-white/[0.1] rounded-lg px-3 py-1.5 text-[13px] text-secondary focus:outline-none"
            >
              {proficiencyLevels.map((level) => (
                <option key={level} value={level} className="bg-black capitalize">{level.charAt(0).toUpperCase() + level.slice(1)}</option>
              ))}
            </select>
            <button onClick={() => dispatch({ type: 'DELETE_LANGUAGE', payload: lang.id })} className="p-1.5 text-muted hover:text-red-400 transition-colors"><Trash2 size={13} /></button>
          </div>
        ))}
      </div>
      <button onClick={add} className="flex items-center gap-2 w-full mt-4 py-3 px-4 rounded-xl border border-dashed border-white/[0.1] text-muted text-[13px] hover:text-primary hover:border-white/[0.2] transition-all">
        <Plus size={14} /> Add language
      </button>
    </div>
  );
}
