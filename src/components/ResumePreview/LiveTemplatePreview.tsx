import { useEffect, useRef, useState } from 'react';
import type { ResumeData, TemplateId, ThemeSettings } from '../../types/resume';
import { ResumeTemplate } from './TemplateRenderer';

const A4_WIDTH_PX = 793.7;
const A4_HEIGHT_PX = 1122.5;

export default function LiveTemplatePreview({
  data,
  theme,
  templateId,
}: {
  data: ResumeData;
  theme: ThemeSettings;
  templateId: TemplateId;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const updateScale = () => {
      const { width, height } = node.getBoundingClientRect();
      if (!width || !height) return;
      setScale(Math.min(width / A4_WIDTH_PX, height / A4_HEIGHT_PX));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-[#ececec]">
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          width: `${A4_WIDTH_PX}px`,
          height: `${A4_HEIGHT_PX}px`,
          transform: `translate(-50%, -50%) scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <ResumeTemplate data={data} theme={theme} templateId={templateId} />
      </div>
    </div>
  );
}
