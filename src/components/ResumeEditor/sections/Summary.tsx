import { useResume } from '../../../hooks/useResume';

export default function Summary() {
  const { resume, dispatch } = useResume();
  return (
    <div>
      <h2 className="text-muted text-[11px] tracking-[0.15em] uppercase mb-6">Professional Summary</h2>
      <textarea className="w-full bg-transparent border border-white/[0.1] rounded-lg px-4 py-3 text-[14px] text-primary placeholder:text-muted/50 focus:outline-none focus:border-white/[0.25] transition-colors resize-none min-h-[160px]" placeholder="Write a professional summary highlighting your key achievements, skills, and career objectives..." value={resume.summary} onChange={(e) => dispatch({ type: 'UPDATE_SUMMARY', payload: e.target.value })} />
      <div className="flex items-center justify-between mt-3"><span className="text-muted text-[12px]">{resume.summary.length} characters</span></div>
    </div>
  );
}
