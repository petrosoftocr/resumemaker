import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const PDF_WIDTH_MM = 210;
const PDF_HEIGHT_MM = 297;

function nextFrame(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

async function waitForImages(root: HTMLElement): Promise<void> {
  const images = Array.from(root.querySelectorAll('img'));
  await Promise.all(images.map((img) => {
    if (img.complete) return Promise.resolve();
    return new Promise<void>((resolve) => {
      img.addEventListener('load', () => resolve(), { once: true });
      img.addEventListener('error', () => resolve(), { once: true });
    });
  }));
}

/**
 * Safari/html2canvas can occasionally calculate a different line box than the
 * visible resume. Freeze the computed font metrics into explicit pixel values
 * before capture. This keeps letters, spaces, and line height from collapsing
 * or overlapping in the downloaded PDF.
 */
function stabilizeCloneTypography(root: HTMLElement): void {
  const elements = [root, ...Array.from(root.querySelectorAll<HTMLElement>('*'))];
  for (const element of elements) {
    const computed = window.getComputedStyle(element);
    const fontSize = Number.parseFloat(computed.fontSize);
    const computedLineHeight = Number.parseFloat(computed.lineHeight);

    if (Number.isFinite(fontSize) && fontSize > 0) {
      element.style.fontSize = `${fontSize}px`;
      const minimumLineHeight = fontSize * 1.28;
      const safeLineHeight = Number.isFinite(computedLineHeight)
        ? Math.max(computedLineHeight, minimumLineHeight)
        : minimumLineHeight;
      element.style.lineHeight = `${safeLineHeight}px`;
    }

    element.style.fontFamily = computed.fontFamily;
    element.style.fontWeight = computed.fontWeight;
    element.style.fontStyle = computed.fontStyle;
    element.style.letterSpacing = computed.letterSpacing;
    element.style.wordSpacing = computed.wordSpacing;
    element.style.textAlign = computed.textAlign;
    element.style.whiteSpace = computed.whiteSpace;
    element.style.overflowWrap = 'break-word';
    element.style.wordBreak = 'normal';
    element.style.fontKerning = 'normal';
  }
}

/**
 * html2canvas can mis-measure text when the source lives inside the Builder's
 * zoomed preview (the preview uses CSS transform: scale(...)). On Safari this
 * can make the PDF text overlap even though the on-screen preview looks fine.
 *
 * Capture an unscaled, off-screen clone instead so layout and font metrics are
 * calculated at their real A4 size.
 */
async function captureUnscaled(source: HTMLElement): Promise<HTMLCanvasElement> {
  if (document.fonts?.ready) {
    try { await document.fonts.ready; } catch { /* keep exporting with fallback fonts */ }
  }

  const host = document.createElement('div');
  Object.assign(host.style, {
    position: 'fixed',
    left: '-12000px',
    top: '0',
    width: '210mm',
    minHeight: '297mm',
    margin: '0',
    padding: '0',
    background: '#ffffff',
    zIndex: '-2147483647',
    pointerEvents: 'none',
    overflow: 'visible',
  } satisfies Partial<CSSStyleDeclaration>);

  const clone = source.cloneNode(true) as HTMLElement;
  clone.style.transform = 'none';
  clone.style.transformOrigin = 'top left';
  clone.style.transition = 'none';
  clone.style.margin = '0';
  clone.style.maxWidth = 'none';
  clone.style.height = 'auto';
  clone.style.boxShadow = 'none';
  clone.style.overflow = 'visible';

  // A resume page is always A4. The fallback root can contain an A4 page,
  // so only force the dimensions when this node is itself a resume page.
  if (clone.classList.contains('resume-page')) {
    clone.style.width = '210mm';
    clone.style.minHeight = '297mm';
  }

  host.appendChild(clone);
  document.body.appendChild(host);

  try {
    stabilizeCloneTypography(clone);
    await waitForImages(clone);
    // Two frames lets Safari finish layout/font painting after insertion.
    await nextFrame();
    await nextFrame();

    const rect = clone.getBoundingClientRect();
    const width = Math.max(1, Math.ceil(rect.width || clone.scrollWidth));
    const height = Math.max(1, Math.ceil(Math.max(rect.height, clone.scrollHeight)));

    return await html2canvas(clone, {
      scale: 2.25,
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#ffffff',
      logging: false,
      width,
      height,
      windowWidth: width,
      windowHeight: height,
      scrollX: 0,
      scrollY: 0,
    });
  } finally {
    host.remove();
  }
}

function addCanvasToPdf(pdf: jsPDF, canvas: HTMLCanvasElement, hasPage: boolean): boolean {
  // Number of source pixels that fit on one A4 PDF page at the canvas aspect ratio.
  const pixelsPerPdfPage = canvas.width * (PDF_HEIGHT_MM / PDF_WIDTH_MM);
  let offsetY = 0;
  let wrotePage = hasPage;

  while (offsetY < canvas.height) {
    const sliceHeight = Math.min(Math.ceil(pixelsPerPdfPage), canvas.height - offsetY);
    const slice = document.createElement('canvas');
    slice.width = canvas.width;
    slice.height = sliceHeight;

    const ctx = slice.getContext('2d');
    if (!ctx) throw new Error('Could not create PDF canvas context');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, slice.width, slice.height);
    ctx.drawImage(
      canvas,
      0,
      offsetY,
      canvas.width,
      sliceHeight,
      0,
      0,
      canvas.width,
      sliceHeight,
    );

    if (wrotePage) pdf.addPage('a4', 'portrait');
    const imageHeightMm = (sliceHeight * PDF_WIDTH_MM) / canvas.width;
    pdf.addImage(slice.toDataURL('image/png'), 'PNG', 0, 0, PDF_WIDTH_MM, imageHeightMm, undefined, 'FAST');

    wrotePage = true;
    offsetY += sliceHeight;
  }

  return wrotePage;
}

export async function generatePDF(elementId: string, filename: string = 'resume.pdf'): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) throw new Error('Resume element not found');

  const sourcePages = Array.from(element.querySelectorAll<HTMLElement>('.resume-page'));
  const captureTargets = sourcePages.length ? sourcePages : [element];
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  let hasPage = false;

  for (const target of captureTargets) {
    const canvas = await captureUnscaled(target);
    hasPage = addCanvasToPdf(pdf, canvas, hasPage);
  }

  if (!hasPage) throw new Error('Nothing to export');
  pdf.save(filename);
}

export function printResume(elementId: string): void {
  const element = document.getElementById(elementId);
  if (!element) return;

  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const pages = Array.from(element.querySelectorAll<HTMLElement>('.resume-page'));
  const html = (pages.length ? pages : [element]).map((page) => {
    const clone = page.cloneNode(true) as HTMLElement;
    clone.style.transform = 'none';
    clone.style.transformOrigin = 'top left';
    clone.style.margin = '0';
    return clone.outerHTML;
  }).join('');

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Resume</title>
      <meta charset="utf-8" />
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body { margin: 0; padding: 0; background: #fff; }
        .resume-page { break-after: page; page-break-after: always; }
        .resume-page:last-child { break-after: auto; page-break-after: auto; }
        @page { margin: 0; size: A4 portrait; }
        @media print {
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      </style>
    </head>
    <body>${html}</body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => {
    printWindow.print();
    printWindow.close();
  }, 500);
}
