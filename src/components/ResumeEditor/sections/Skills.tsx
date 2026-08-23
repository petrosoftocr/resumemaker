import { useState } from 'react';
import { useResume } from '../../../hooks/useResume';
import { X, Plus } from 'lucide-react';
import type { SkillCategory } from '../../../types/resume';

const categories: { id: SkillCategory; label: string }[] = [
  { id: 'technical', label: 'Technical' },
  { id: 'programming', label: 'Programming' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'tools', label: 'Tools' },
  { id: 'languages', label: 'Languages' },
  { id: 'soft-skills', label: 'Soft Skills' },
];

export default function Skills() {
  const { resume, dispatch } = useResume();
  const [newSkill, setNewSkill] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('technical');

  const addSkill = (name?: string) => {
    const skillName = name || newSkill.trim();
    if (!skillName) return;
    if (resume.skills.some((s) => s.name.toLowerCase() === skillName.toLowerCase())) return;

    dispatch({
      type: 'ADD_SKILL',
      payload: { id: `sk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, name: skillName, category: selectedCategory },
    });
    setNewSkill('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };



  const skillsByCategory = categories.map((cat) => ({
    ...cat,
    skills: resume.skills.filter((s) => s.category === cat.id),
  })).filter((cat) => cat.skills.length > 0);

  return (
    <div>
      <h2 className="text-muted text-[11px] tracking-[0.15em] uppercase mb-6">Skills</h2>

      {/* Add skill input */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          className="flex-1 bg-transparent border border-white/[0.1] rounded-lg px-4 py-2.5 text-[14px] text-primary placeholder:text-muted/50 focus:outline-none focus:border-white/[0.25] transition-colors"
          placeholder="Add a skill..."
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value as SkillCategory)}
          className="bg-transparent border border-white/[0.1] rounded-lg px-3 py-2.5 text-[13px] text-secondary focus:outline-none focus:border-white/[0.25] transition-colors"
        >
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id} className="bg-black">{cat.label}</option>
          ))}
        </select>
        <button onClick={() => addSkill()} className="px-4 py-2.5 bg-white/[0.06] rounded-lg text-[13px] text-primary hover:bg-white/[0.1] transition-colors">
          <Plus size={14} />
        </button>
      </div>

      {/* Skills by category */}
      {skillsByCategory.map((cat) => (
        <div key={cat.id} className="mb-4">
          <p className="text-muted text-[11px] uppercase tracking-wider mb-2">{cat.label}</p>
          <div className="flex flex-wrap gap-2">
            {cat.skills.map((skill) => (
              <div key={skill.id} className="flex items-center gap-1.5 bg-white/[0.06] border border-white/[0.08] rounded-lg px-3 py-1.5 text-[13px] text-primary group hover:border-white/[0.15] transition-colors">
                {skill.name}
                <button onClick={() => dispatch({ type: 'DELETE_SKILL', payload: skill.id })} className="opacity-50 group-hover:opacity-100 transition-opacity hover:text-red-400">
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Ungrouped display if no categorized skills */}
      {skillsByCategory.length === 0 && resume.skills.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {resume.skills.map((skill) => (
            <div key={skill.id} className="flex items-center gap-1.5 bg-white/[0.06] border border-white/[0.08] rounded-lg px-3 py-1.5 text-[13px] text-primary group">
              {skill.name}
              <button onClick={() => dispatch({ type: 'DELETE_SKILL', payload: skill.id })} className="opacity-50 group-hover:opacity-100 hover:text-red-400"><X size={12} /></button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
