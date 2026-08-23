import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Eye, EyeOff, FileText } from 'lucide-react';
import { useResume } from '../hooks/useResume';
import EditorSidebar from '../components/ResumeEditor/EditorSidebar';
import EditorPanel from '../components/ResumeEditor/EditorPanel';
import PreviewPanel from '../components/ResumePreview/PreviewPanel';
import { generatePDF } from '../services/pdf';
import { generateDOCX } from '../services/docx';
import DisplayAd from '../components/Ads/DisplayAd';
import DownloadAdGate from '../components/Ads/DownloadAdGate';
import { ADSENSE_BUILDER_SLOT, trackDownloadConversion, type DownloadFormat } from '../services/ads';

export default function Builder() {
  const { resume, theme, editor, setEditor, lastSaved, isLoading } = useResume();
  const [downloadGate, setDownloadGate] = useState<DownloadFormat | null>(null);
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [exportingPDF, setExportingPDF] = useState(false);
  const [exportingDOCX, setExportingDOCX] = useState(false);

  if (isLoading) {
    return <div className="min-h-screen bg-bg" />;
  }

  if (!theme.hasChosenTemplate) {
    return <Navigate to="/templates?new=1" replace />;
  }

  const fileBase = (resume.personal.name || 'resume').trim().replace(/[^a-z0-9-_]+/gi, '-') || 'resume';

  const handleExportPDF = async () => {
    setExportingPDF(true);
    try {
      await generatePDF('resume-preview-content', `${fileBase}.pdf`);
      trackDownloadConversion('pdf');
    }
    catch (error) { console.error(error); alert('PDF export failed. Please try again.'); }
    finally { setExportingPDF(false); }
  };

  const handleExportDOCX = async () => {
    setExportingDOCX(true);
    try {
      await generateDOCX(resume, `${fileBase}.docx`, theme);
      trackDownloadConversion('docx');
    }
    catch (error) { console.error(error); alert('DOCX export failed. Please try again.'); }
    finally { setExportingDOCX(false); }
  };

  const savedText = lastSaved
    ? `Saved ${new Date(lastSaved).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    : 'Not saved yet';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-screen flex flex-col bg-bg pt-16">
      <div className="h-14 border-b border-white/[0.08] flex items-center justify-between px-4 bg-bg-elevated/50 backdrop-blur-sm shrink-0 gap-3">
        <div className="flex items-center gap-4 min-w-0">
          <h1 className="text-primary text-[14px] font-medium truncate">{resume.personal.name || 'My Resume'}</h1>
          <span className="text-muted text-[12px] items-center gap-1.5 hidden sm:flex whitespace-nowrap"><span className="w-1.5 h-1.5 rounded-full bg-green-500/70" />{savedText}</span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto shrink-0">
          <button onClick={() => setShowMobilePreview(!showMobilePreview)} className="md:hidden flex items-center gap-1.5 px-3 py-1.5 text-[12px] text-secondary hover:text-primary border border-white/[0.08] rounded-full hover:border-white/[0.2] whitespace-nowrap">{showMobilePreview ? <EyeOff size={12} /> : <Eye size={12} />}{showMobilePreview ? 'Edit' : 'Preview'}</button>
          <button onClick={() => setEditor({ showPreview: !editor.showPreview })} className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-[12px] text-secondary hover:text-primary border border-white/[0.08] rounded-full hover:border-white/[0.2] whitespace-nowrap">{editor.showPreview ? <EyeOff size={12} /> : <Eye size={12} />} Preview</button>
          <button onClick={() => setDownloadGate('docx')} disabled={exportingDOCX} className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] text-secondary hover:text-primary border border-white/[0.08] rounded-full hover:border-white/[0.2] disabled:opacity-50 whitespace-nowrap"><FileText size={12} />{exportingDOCX ? 'Exporting…' : 'DOCX'}</button>
          <button onClick={() => setDownloadGate('pdf')} disabled={exportingPDF} className="flex items-center gap-1.5 px-4 py-1.5 text-[12px] bg-primary text-black rounded-full font-medium hover:bg-white disabled:opacity-50 whitespace-nowrap"><Download size={12} />{exportingPDF ? 'Exporting…' : 'PDF'}</button>
        </div>
      </div>

      <div className="px-4 py-2 border-b border-white/[0.06] text-[12px] text-secondary bg-bg/80">
        Selected template: <span className="text-primary font-medium capitalize">{theme.templateId.replace(/-/g, ' ')}</span>
        {' '}·{' '}
        <Link to={`/templates?mode=change&template=${theme.templateId}`} className="text-primary underline underline-offset-2">Change template</Link>
      </div>

      <DisplayAd slot={ADSENSE_BUILDER_SLOT} className="shrink-0 border-b border-white/[0.06] bg-black" />

      <div className="flex-1 flex overflow-hidden">
        <div className={`${showMobilePreview ? 'hidden' : 'block'} md:block`}><EditorSidebar /></div>
        <div className={`flex-1 overflow-y-auto ${showMobilePreview ? 'hidden' : 'block'} md:block`}><EditorPanel /></div>
        {(editor.showPreview || showMobilePreview) && <div className={`${showMobilePreview ? 'flex-1' : 'hidden'} lg:block lg:flex-1 border-l border-white/[0.08] bg-white/[0.02] overflow-hidden`}><PreviewPanel /></div>}
      </div>

      <DownloadAdGate
        open={downloadGate !== null}
        format={downloadGate || 'pdf'}
        onClose={() => setDownloadGate(null)}
        onUnlocked={downloadGate === 'docx' ? handleExportDOCX : handleExportPDF}
      />
    </motion.div>
  );
}
