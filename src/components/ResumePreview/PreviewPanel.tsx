import { useResume } from '../../hooks/useResume';
import TemplateRenderer from './TemplateRenderer';
import { Minus, Plus, Maximize2 } from 'lucide-react';

export default function PreviewPanel() {
  const { editor, setEditor } = useResume();

  const zoomIn = () => setEditor({ zoom: Math.min(editor.zoom + 10, 150) });
  const zoomOut = () => setEditor({ zoom: Math.max(editor.zoom - 10, 30) });
  const fitZoom = () => setEditor({ zoom: 60 });
  const fullZoom = () => setEditor({ zoom: 100 });

  return (
    <div className="h-full flex flex-col">
      {/* Zoom controls */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.06] shrink-0">
        <span className="text-muted text-[12px]">Preview</span>
        <div className="flex items-center gap-2">
          <button onClick={zoomOut} className="p-1 text-muted hover:text-primary transition-colors"><Minus size={14} /></button>
          <span className="text-muted text-[12px] min-w-[40px] text-center">{editor.zoom}%</span>
          <button onClick={zoomIn} className="p-1 text-muted hover:text-primary transition-colors"><Plus size={14} /></button>
          <div className="w-px h-4 bg-white/[0.08] mx-1" />
          <button onClick={fitZoom} className="text-muted text-[11px] hover:text-primary transition-colors px-1.5">Fit</button>
          <button onClick={fullZoom} className="text-muted text-[11px] hover:text-primary transition-colors px-1.5">100%</button>
          <button onClick={fullZoom} className="p-1 text-muted hover:text-primary transition-colors"><Maximize2 size={13} /></button>
        </div>
      </div>

      {/* Preview area */}
      <div className="flex-1 overflow-auto p-6 flex justify-center">
        <div
          id="resume-preview-content"
          style={{ transform: `scale(${editor.zoom / 100})`, transformOrigin: 'top center' }}
          className="transition-transform duration-200"
        >
          <TemplateRenderer />
        </div>
      </div>
    </div>
  );
}
