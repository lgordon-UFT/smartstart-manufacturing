/* ============================================================
   SMART START MANUFACTURING — PDF GENERATOR
   Branded PDF creation using jsPDF
   ============================================================ */

const PDFGenerator = {

  // Brand colors (RGB)
  colors: {
    navy:  [26, 31, 58],
    cyan:  [0, 196, 204],
    blue:  [0, 102, 255],
    light: [107, 114, 128],
    white: [255, 255, 255]
  },

  init() {
    if (typeof window.jspdf === 'undefined') {
      console.error('[PDF Generator] jsPDF not loaded. Include the CDN script.');
      return null;
    }
    return new window.jspdf.jsPDF({ unit: 'pt', format: 'letter' });
  },

  addHeader(doc, title, subtitle) {
    const pageWidth = doc.internal.pageSize.getWidth();

    // Navy header bar
    doc.setFillColor(...this.colors.navy);
    doc.rect(0, 0, pageWidth, 90, 'F');

    // Cyan accent bar
    doc.setFillColor(...this.colors.cyan);
    doc.rect(0, 90, pageWidth, 4, 'F');

    // WEF + AFT logos (text placeholders)
    doc.setTextColor(...this.colors.white);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('WEF', 40, 30);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.text('WORLD ECONOMIC FORUM', 60, 30);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('AFT', pageWidth - 80, 30);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.text('AMERICAN FEDERATION OF TEACHERS', pageWidth - 200, 30);

    // Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(title || 'Smart Start Manufacturing', 40, 60);

    if (subtitle) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(0, 196, 204);
      doc.text(subtitle, 40, 76);
    }

    return 110; // Y-position after header
  },

  addFooter(doc, pageNum) {
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Cyan accent line
    doc.setDrawColor(...this.colors.cyan);
    doc.setLineWidth(2);
    doc.line(40, pageHeight - 40, pageWidth - 40, pageHeight - 40);

    doc.setTextColor(...this.colors.light);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('Smart Start Manufacturing | WEF + AFT Initiative', 40, pageHeight - 25);
    doc.text(`Page ${pageNum}`, pageWidth - 60, pageHeight - 25);
  },

  addSection(doc, y, title) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...this.colors.navy);
    doc.text(title.toUpperCase(), 40, y);

    doc.setDrawColor(...this.colors.cyan);
    doc.setLineWidth(1);
    doc.line(40, y + 4, 100, y + 4);

    return y + 22;
  },

  addText(doc, y, text, opts = {}) {
    const fontSize = opts.fontSize || 10;
    const color = opts.color || this.colors.navy;
    const bold = opts.bold || false;
    const indent = opts.indent || 40;

    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);

    const maxWidth = doc.internal.pageSize.getWidth() - indent - 40;
    const lines = doc.splitTextToSize(text, maxWidth);
    doc.text(lines, indent, y);

    return y + (lines.length * (fontSize + 2));
  },

  addBullet(doc, y, text) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...this.colors.cyan);
    doc.text('•', 50, y);
    doc.setTextColor(...this.colors.navy);
    const lines = doc.splitTextToSize(text, doc.internal.pageSize.getWidth() - 110);
    doc.text(lines, 65, y);
    return y + (lines.length * 13);
  },

  checkPageBreak(doc, y, neededSpace = 100) {
    const pageHeight = doc.internal.pageSize.getHeight();
    if (y + neededSpace > pageHeight - 60) {
      doc.addPage();
      this.addFooter(doc, doc.internal.getNumberOfPages());
      return this.addHeader(doc, 'Smart Start Manufacturing', 'Continued');
    }
    return y;
  },

  // ── Lesson Plan PDF ──
  generateLessonPlan(unit, year) {
    const doc = this.init();
    if (!doc) return;

    let y = this.addHeader(doc, unit.unitName, `${year} | Unit ${unit.unitNumber} | ${unit.duration}`);

    // Unit info
    y = this.addSection(doc, y + 20, 'Unit Overview');
    y = this.addText(doc, y, `Duration: ${unit.duration}`, { bold: true });
    y = this.addText(doc, y + 4, `Credits: ${unit.credits}`, { bold: true });
    y = this.addText(doc, y + 4, `Prerequisites: ${unit.prerequisites}`, { bold: true });
    y = this.addText(doc, y + 8, unit.description, { color: this.colors.light });

    y = this.checkPageBreak(doc, y, 150);

    // Learning objectives
    y = this.addSection(doc, y + 20, 'Learning Objectives');
    unit.learningObjectives.forEach(obj => {
      y = this.checkPageBreak(doc, y, 30);
      y = this.addBullet(doc, y, obj);
    });

    y = this.checkPageBreak(doc, y, 100);
    y = this.addSection(doc, y + 12, 'Essential Questions');
    unit.essentialQuestions.forEach(q => {
      y = this.checkPageBreak(doc, y, 30);
      y = this.addBullet(doc, y, q);
    });

    y = this.checkPageBreak(doc, y, 100);
    y = this.addSection(doc, y + 12, 'Key Vocabulary');
    unit.keyVocabulary.forEach(v => {
      y = this.checkPageBreak(doc, y, 30);
      y = this.addText(doc, y, v.term, { bold: true, fontSize: 10 });
      y = this.addText(doc, y + 2, v.definition, { fontSize: 9, color: this.colors.light, indent: 50 });
      y += 4;
    });

    y = this.checkPageBreak(doc, y, 100);
    y = this.addSection(doc, y + 12, 'Instructional Activities');
    unit.instructionalActivities.forEach((a, i) => {
      y = this.checkPageBreak(doc, y, 30);
      y = this.addBullet(doc, y, `${i + 1}. ${a}`);
    });

    y = this.checkPageBreak(doc, y, 80);
    y = this.addSection(doc, y + 12, 'Career Connections');
    y = this.addText(doc, y, unit.careerConnections.join(' | '), { color: this.colors.cyan, bold: true });

    y += 8;
    y = this.addText(doc, y + 10, `Certification Target: ${unit.certificationTarget}`, { bold: true, fontSize: 10 });

    this.addFooter(doc, 1);
    doc.save(`SmartStart_Unit${unit.unitNumber}_${unit.unitName.replace(/[^a-z0-9]/gi, '_')}.pdf`);

    ProgressTracker.unlockBadge('download_pro');
  },

  // ── Resource Pack PDF (Student) ──
  generateResourcePack(unit, year, resources) {
    const doc = this.init();
    if (!doc) return;

    let y = this.addHeader(doc, unit.unitName, `Student Resource Pack | ${year} | Unit ${unit.unitNumber}`);

    // Table of contents
    y = this.addSection(doc, y + 30, 'In This Pack');
    const sections = ['📚 Study Guide', '✏️ Practice Quiz', '📖 Glossary', '💼 Career Connections', '🎥 Video Resources'];
    sections.forEach((s, i) => {
      y = this.addText(doc, y, `${i + 1}. ${s}`, { fontSize: 11 });
      y += 4;
    });

    // Add resources content
    if (resources?.studyGuide) {
      doc.addPage();
      y = this.addHeader(doc, 'Study Guide', unit.unitName);
      y = this.addSection(doc, y + 20, 'Key Concepts');
      const text = (resources.studyGuide || '').replace(/[#*_`]/g, '').substring(0, 3000);
      y = this.addText(doc, y, text, { fontSize: 10 });
    }

    this.addFooter(doc, doc.internal.getNumberOfPages());
    doc.save(`SmartStart_${unit.unitName.replace(/[^a-z0-9]/gi, '_')}_ResourcePack.pdf`);

    ProgressTracker.unlockBadge('download_pro');
  },

  // ── Single Resource Section PDF ──
  generateSingleSection(unit, sectionType, content) {
    const doc = this.init();
    if (!doc) return;

    let y = this.addHeader(doc, sectionType, `${unit.unitName} | Unit ${unit.unitNumber}`);
    y = this.addSection(doc, y + 30, sectionType);

    const cleanText = String(content).replace(/<[^>]+>/g, '').replace(/[#*_`]/g, '');
    y = this.addText(doc, y, cleanText.substring(0, 5000), { fontSize: 10 });

    this.addFooter(doc, doc.internal.getNumberOfPages());
    doc.save(`SmartStart_${sectionType.replace(/\s+/g, '_')}_Unit${unit.unitNumber}.pdf`);

    ProgressTracker.unlockBadge('download_pro');
  },

  // ── Standards Crosswalk PDF (Teacher) ──
  generateCrosswalkPDF(unit, year, state, framework, crosswalkData) {
    const doc = this.init();
    if (!doc) return;

    let y = this.addHeader(doc, 'Standards Crosswalk', `${unit.unitName} | ${state} | ${framework}`);

    // Disclaimer
    y = this.addSection(doc, y + 20, 'Important Notice');
    doc.setFillColor(255, 248, 220);
    doc.rect(40, y - 10, doc.internal.pageSize.getWidth() - 80, 60, 'F');
    y = this.addText(doc, y + 4, '⚠ AI-generated alignments should be verified against current state Department of Education publications and official framework standards before use in accreditation reporting.', { fontSize: 9, indent: 50 });

    y += 20;

    // Crosswalk table
    if (Array.isArray(crosswalkData)) {
      crosswalkData.forEach(item => {
        y = this.checkPageBreak(doc, y, 60);
        y = this.addText(doc, y, `${item.standardCode} — ${item.alignmentLevel}`, { bold: true, fontSize: 10 });
        y = this.addText(doc, y + 2, item.standardDescription, { fontSize: 9, indent: 50 });
        y = this.addText(doc, y + 4, `Activity: ${item.specificActivity || '-'}`, { fontSize: 8, color: this.colors.light, indent: 50 });
        y += 12;
      });
    }

    this.addFooter(doc, doc.internal.getNumberOfPages());
    doc.save(`SmartStart_Crosswalk_${state}_Unit${unit.unitNumber}.pdf`);
  }
};
