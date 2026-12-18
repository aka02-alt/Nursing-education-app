import * as pdfjsLib from 'pdfjs-dist';

// استخدام Worker من CDN لتجنب مشاكل البناء في Vite ودعم الملفات الكبيرة بسرعة
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cloudflare.com{pdfjsLib.version}/pdf.worker.min.mjs`;

export interface PdfExtractionResult {
  text: string;
  totalPages: number;
  extractedPages: number;
}

export async function extractTextFromLargePdf(
  file: File,
  startPage = 1,
  endPage?: number,
  maxChars = 45000
): Promise<PdfExtractionResult> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;

  const totalPages = pdf.numPages;
  const first = Math.max(1, Math.min(startPage, totalPages));
  const last = endPage ? Math.max(first, Math.min(endPage, totalPages)) : totalPages;

  let fullText = '';
  let pagesRead = 0;

  for (let pageNum = first; pageNum <= last; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const textContent = await page.getTextContent();
    const pageText = textContent.items
      .map((item: any) => ('str' in item ? item.str : ''))
      .join(' ');

    fullText += `\n--- Page ${pageNum} ---\n${pageText}`;
    pagesRead++;

    // التوقف عند الوصول للحد الآمن للنص لتفادي بطء الشبكة وحدود Vercel
    if (fullText.length >= maxChars) {
      fullText = fullText.slice(0, maxChars);
      break;
    }
  }

  return {
    text: fullText.trim(),
    totalPages,
    extractedPages: pagesRead,
  };
}
