import { useResume } from '../../../hooks/useResume';
import { Plus, Trash2 } from 'lucide-react';
import type { Certification as CertType } from '../../../types/resume';
import MonthYearInput from '../MonthYearInput';

const inputClass = 'w-full bg-transparent border border-white/[0.1] rounded-lg px-4 py-3 text-[14px] text-primary placeholder:text-muted/50 focus:outline-none focus:border-white/[0.25] transition-colors';
const labelClass = 'text-secondary text-[13px] mb-1.5 block';

export default function Certifications() {
  const { resume, dispatch } = useResume();

  const add = () => {
    dispatch({
      type: 'ADD_CERTIFICATION',
      payload: { id: `cert-${Date.now()}`, name: '', issuer: '', date: '', url: '', description: '' },
    });
  };

  const update = (id: string, data: Partial<CertType>) => {
    dispatch({ type: 'UPDATE_CERTIFICATION', payload: { id, data } });
  };

  return (
    <div>
      <h2 className="text-muted text-[11px] tracking-[0.15em] uppercase mb-6">Certifications</h2>
      <div className="space-y-4">
        {resume.certifications.map((cert) => (
          <div key={cert.id} className="border border-white/[0.08] rounded-xl p-5 space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className={labelClass}>Certification Name</label><input type="text" className={inputClass} placeholder="AWS Solutions Architect" value={cert.name} onChange={(e) => update(cert.id, { name: e.target.value })} /></div>
                <div><label className={labelClass}>Issuing Organization</label><input type="text" className={inputClass} placeholder="Amazon Web Services" value={cert.issuer} onChange={(e) => update(cert.id, { issuer: e.target.value })} /></div>
              </div>
              <button onClick={() => dispatch({ type: 'DELETE_CERTIFICATION', payload: cert.id })} className="p-1.5 text-muted hover:text-red-400 transition-colors ml-2 mt-5"><Trash2 size={13} /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className={labelClass}>Date</label><MonthYearInput value={cert.date} onChange={(value) => update(cert.id, { date: value })} ariaLabel="Certification date" /></div>
              <div><label className={labelClass}>Certificate URL</label><input type="url" className={inputClass} placeholder="https://..." value={cert.url} onChange={(e) => update(cert.id, { url: e.target.value })} /></div>
            </div>
          </div>
        ))}
      </div>
      <button onClick={add} className="flex items-center gap-2 w-full mt-4 py-3 px-4 rounded-xl border border-dashed border-white/[0.1] text-muted text-[13px] hover:text-primary hover:border-white/[0.2] transition-all">
        <Plus size={14} /> Add certification
      </button>
    </div>
  );
}
