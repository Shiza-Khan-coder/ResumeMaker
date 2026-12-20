
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

function cleanName(name) {
  return (
    String(name || 'Resume')
      .trim()
      .replace(/[<>:"/\\|?*]+/g, '')
      .replace(/\s+/g, '-') || 'Resume'
  );
}

function sanitizeCssColors(doc) {
  const stylesheets = Array.from(doc.styleSheets);

  stylesheets.forEach((sheet) => {
    let rules;

    try {
      rules = sheet.cssRules;
    } catch {
      return;
    }

    if (!rules) return;

    Array.from(rules).forEach((rule) => {
      if (!rule.style) return;

      const cssText = rule.style.cssText;

      if (!cssText.includes('color(')) return;

      const properties = [
        'color',
        'background',
        'background-color',
        'border',
        'border-color',
        'border-top',
        'border-right',
        'border-bottom',
        'border-left',
        'border-top-color',
        'border-right-color',
        'border-bottom-color',
        'border-left-color',
        'outline',
        'outline-color',
        'text-decoration',
        'text-decoration-color',
        'fill',
        'stroke',
      ];

      properties.forEach((property) => {
        const value = rule.style.getPropertyValue(property);

        if (value && value.includes('color(')) {
          rule.style.setProperty(
            property,
            '#000000',
            rule.style.getPropertyPriority(property)
          );
        }
      });
    });
  });
}

function sanitizeInlineStyles(doc) {
  const elements = doc.querySelectorAll('*');

  elements.forEach((el) => {
    const style = el.getAttribute('style');

    if (!style || !style.includes('color(')) return;

    const properties = [
      'color',
      'background',
      'background-color',
      'border',
      'border-color',
      'border-top',
      'border-right',
      'border-bottom',
      'border-left',
      'border-top-color',
      'border-right-color',
      'border-bottom-color',
      'border-left-color',
      'outline',
      'outline-color',
      'text-decoration',
      'text-decoration-color',
      'fill',
      'stroke',
    ];

    properties.forEach((property) => {
      const value = el.style.getPropertyValue(property);

      if (value && value.includes('color(')) {
        el.style.setProperty(property, '#000000');
      }
    });
  });
}

export async function exportResumePdf(
  element,
  resumeName = 'Resume'
) {
  if (!element) {
    throw new Error('PDF content not found');
  }

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    allowTaint: false,
    backgroundColor: '#ffffff',
    logging: false,

    width: 794,
    height: 1123,

    windowWidth: 794,
    windowHeight: 1123,

    scrollX: 0,
    scrollY: 0,

    onclone: (clonedDoc) => {
      sanitizeCssColors(clonedDoc);
      sanitizeInlineStyles(clonedDoc);

      const root = clonedDoc.querySelector(
        '[data-pdf-root="true"]'
      );

      if (root) {
        root.style.background = '#ffffff';
        root.style.backgroundColor = '#ffffff';
        root.style.transform = 'none';
        root.style.width = '794px';
        root.style.height = '1123px';
        root.style.overflow = 'hidden';
      }
    },
  });

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  pdf.addImage(
    canvas.toDataURL('image/png'),
    'PNG',
    0,
    0,
    595.28,
    841.89
  );

  pdf.save(`${cleanName(resumeName)}.pdf`);

  return { ok: true };
}
