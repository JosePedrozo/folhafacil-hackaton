export async function exportToPdf(
  element: HTMLElement,
  filename = 'atividade-folhafacil.pdf',
): Promise<void> {
  const html2pdf = (await import('html2pdf.js')).default;

  element.classList.add('is-exporting');

  // Margem só no eixo Y; largura horizontal fica no padding da folha (16mm)
  const marginMm = [20, 0, 20, 0] as const;

  const opt = {
    margin: [...marginMm],
    filename,
    image: { type: 'jpeg' as const, quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      letterRendering: true,
      backgroundColor: '#ffffff',
    },
    jsPDF: {
      unit: 'mm' as const,
      format: 'a4' as const,
      orientation: 'portrait' as const,
    },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] as const },
  };

  try {
    await html2pdf().set(opt).from(element).save();
  } finally {
    element.classList.remove('is-exporting');
  }
}
