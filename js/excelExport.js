/**
 * ExcelJS Styled RTL 3-Sheet Export Matching 'Mosque Building mac.xlsx' 1:1
 * Sheet 1: '%' (نسب المشروع)
 * Sheet 2: 'Analysis' (تحليل الأسعار)
 * Sheet 3: 'Summary' (ملخص إجماليات مشروع)
 */
window.MEPExcelExport = (() => {
  const THIN_BORDER = {
    top: { style: 'thin', color: { argb: 'FFBFBFBF' } },
    left: { style: 'thin', color: { argb: 'FFBFBFBF' } },
    bottom: { style: 'thin', color: { argb: 'FFBFBFBF' } },
    right: { style: 'thin', color: { argb: 'FFBFBFBF' } },
  };

  const DARK_BORDER = {
    top: { style: 'thin', color: { argb: 'FF475569' } },
    left: { style: 'thin', color: { argb: 'FF475569' } },
    bottom: { style: 'thin', color: { argb: 'FF475569' } },
    right: { style: 'thin', color: { argb: 'FF475569' } },
  };

  function styleCell(
    cell,
    {
      fillArgb = null,
      fontColorArgb = 'FF0F172A',
      bold = false,
      align = 'center',
      wrap = false,
      numFmt = null,
      border = THIN_BORDER,
    } = {}
  ) {
    if (fillArgb) {
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: fillArgb } };
    }
    cell.font = { name: 'Cairo', size: 11, bold, color: { argb: fontColorArgb } };
    cell.alignment = { horizontal: align, vertical: 'middle', wrapText: wrap };
    if (border) cell.border = border;
    if (numFmt) cell.numFmt = numFmt;
  }

  function toEnglishSectionTitle(deptName) {
    const map = {
      'مكافحة حريق (Firefighting)': 'FIRE FIGHTING',
      'تكييف وتهوية (HVAC)': 'HVAC',
      'أعمال صحية وسباكة (Plumbing)': 'PLUMBING',
      'غازات طبية وصناعية (Medical & Industrial Gases)': 'MEDICAL & INDUSTRIAL GASES',
      'محطات التبريد والمضخات (Chilled Water & Pump Rooms)': 'CHILLED WATER & PUMP ROOMS',
      "أعمال عامة ومساعدة (General & Builder's Works)": "GENERAL & BUILDER'S WORKS",
    };
    if (map[deptName]) return map[deptName];
    const match = String(deptName || '').match(/\(([^)]+)\)/);
    return match ? match[1].toUpperCase() : String(deptName || 'GENERAL').toUpperCase();
  }

  async function exportBOQ(db) {
    if (typeof ExcelJS === 'undefined') {
      throw new Error('مكتبة ExcelJS غير محملة. تأكد من الاتصال بالإنترنت.');
    }

    const wb = new ExcelJS.Workbook();
    wb.creator = 'MEP BOQ & Cost Analysis';
    wb.created = new Date();

    const Calc = window.MEPCalculator;
    const { items, percentages } = db;
    const vatDec = (Number(percentages.vat) || 0) / 100;
    const insDec = (Number(percentages.insuranceTaxes) || 0) / 100;
    const ovhDec = (Number(percentages.overheads) || 0) / 100;
    const prfDec = (Number(percentages.profit) || 0) / 100;

    // =========================================================
    // SHEET 1: '%' (نسب المشروع)
    // =========================================================
    const wsPct = wb.addWorksheet('%', { views: [{ rightToLeft: true }] });
    wsPct.columns = [
      { width: 4 },  // A
      { width: 40 }, // B
      { width: 10 }, // C
      { width: 10 }, // D
      { width: 10 }, // E
      { width: 14 }, // F
      { width: 4 }, { width: 4 }, { width: 4 }, { width: 4 }, { width: 4 }, // G..K
      { width: 40 }, // L
      { width: 10 }, // M
      { width: 10 }, // N
      { width: 10 }, // O
      { width: 14 }, // P
    ];

    // Primary Block (B4:F25)
    wsPct.getCell('B4').value = 'لا يتم التعديل على تلك النسب';
    wsPct.getCell('C4').value = 'تفصيلي';
    styleCell(wsPct.getCell('B4'), { bold: true, align: 'right', border: THIN_BORDER });
    styleCell(wsPct.getCell('C4'), { bold: true, align: 'center', border: THIN_BORDER });

    wsPct.getCell('B5').value = 'نسبة الضريبة المضافة';
    wsPct.getCell('F5').value = vatDec;
    styleCell(wsPct.getCell('B5'), { align: 'right', border: THIN_BORDER });
    styleCell(wsPct.getCell('F5'), { fillArgb: 'FFFF0000', fontColorArgb: 'FFFFFFFF', bold: true, numFmt: '0.0%', border: THIN_BORDER });

    const isDefaultIns = Math.abs(insDec - 0.066) < 1e-6;
    wsPct.getCell('B6').value = 'نسبة تأمينات + أرباح تجارية + دمغات';
    wsPct.getCell('C6').value = isDefaultIns ? 0.036 : insDec;
    wsPct.getCell('D6').value = isDefaultIns ? 0.02 : 0;
    wsPct.getCell('E6').value = isDefaultIns ? 0.01 : 0;
    wsPct.getCell('F6').value = { formula: 'C6+D6+E6' };
    styleCell(wsPct.getCell('B6'), { align: 'right', border: THIN_BORDER });
    ['C6', 'D6', 'E6'].forEach((ref) => styleCell(wsPct.getCell(ref), { numFmt: '0.0%', border: THIN_BORDER }));
    styleCell(wsPct.getCell('F6'), { fillArgb: 'FFFF0000', fontColorArgb: 'FFFFFFFF', bold: true, numFmt: '0.0%', border: THIN_BORDER });

    wsPct.getCell('B8').value = 'إجمالي نسب الضرائب و التامينات و خلافه';
    wsPct.getCell('F8').value = { formula: 'SUM(F5:F6)' };
    styleCell(wsPct.getCell('B8'), { bold: true, align: 'right', border: THIN_BORDER });
    styleCell(wsPct.getCell('F8'), { fillArgb: 'FFFF0000', fontColorArgb: 'FFFFFFFF', bold: true, numFmt: '0.0%', border: THIN_BORDER });

    wsPct.getCell('B14').value = 'نسبة التجهيزات و المصاريف و المحملات';
    wsPct.getCell('F14').value = ovhDec;
    styleCell(wsPct.getCell('B14'), { align: 'right', border: THIN_BORDER });
    styleCell(wsPct.getCell('F14'), { numFmt: '0.0%', border: THIN_BORDER });

    wsPct.getCell('B15').value = 'نسبة الربح';
    wsPct.getCell('F15').value = prfDec;
    styleCell(wsPct.getCell('B15'), { bold: true, align: 'right', border: THIN_BORDER });
    styleCell(wsPct.getCell('F15'), { bold: true, numFmt: '0.0%', border: THIN_BORDER });

    wsPct.getCell('B21').value = 'إجمالي نسب المشروع';
    wsPct.getCell('F21').value = { formula: 'F8+F14+F15' };
    styleCell(wsPct.getCell('B21'), { bold: true, align: 'right', border: THIN_BORDER });
    styleCell(wsPct.getCell('F21'), { bold: true, numFmt: '0.0%', border: THIN_BORDER });

    wsPct.getCell('B25').value = 'نسبة المشروع بمثيلتها قبل تعديل الضريبة';
    wsPct.getCell('F25').value = { formula: 'F21-0.061' };
    styleCell(wsPct.getCell('B25'), { bold: true, align: 'right', border: THIN_BORDER });
    styleCell(wsPct.getCell('F25'), { bold: true, numFmt: '0.0%', border: THIN_BORDER });

    // Secondary 25% Reference Block (L4:P21)
    wsPct.getCell('L4').value = 'نسب ما يعادل دراسة 25 %';
    wsPct.getCell('M4').value = 'تفصيلي';
    styleCell(wsPct.getCell('L4'), { bold: true, align: 'right', border: THIN_BORDER });
    styleCell(wsPct.getCell('M4'), { bold: true, align: 'center', border: THIN_BORDER });

    wsPct.getCell('L5').value = 'نسبة الضريبة المضافة';
    wsPct.getCell('P5').value = 0.05;
    styleCell(wsPct.getCell('L5'), { align: 'right', border: THIN_BORDER });
    styleCell(wsPct.getCell('P5'), { fillArgb: 'FFFF0000', fontColorArgb: 'FFFFFFFF', bold: true, numFmt: '0.0%', border: THIN_BORDER });

    wsPct.getCell('L6').value = 'نسبة تأمينات + أرباح تجارية + دمغات';
    wsPct.getCell('M6').value = 0.036;
    wsPct.getCell('N6').value = 0.02;
    wsPct.getCell('O6').value = 0.01;
    wsPct.getCell('P6').value = { formula: 'M6+N6+O6' };
    styleCell(wsPct.getCell('L6'), { align: 'right', border: THIN_BORDER });
    ['M6', 'N6', 'O6'].forEach((ref) => styleCell(wsPct.getCell(ref), { numFmt: '0.0%', border: THIN_BORDER }));
    styleCell(wsPct.getCell('P6'), { fillArgb: 'FFFF0000', fontColorArgb: 'FFFFFFFF', bold: true, numFmt: '0.0%', border: THIN_BORDER });

    wsPct.getCell('L8').value = 'إجمالي نسب المشروع';
    wsPct.getCell('P8').value = { formula: 'SUM(P5:P6)' };
    styleCell(wsPct.getCell('L8'), { bold: true, align: 'right', border: THIN_BORDER });
    styleCell(wsPct.getCell('P8'), { fillArgb: 'FFFF0000', fontColorArgb: 'FFFFFFFF', bold: true, numFmt: '0.0%', border: THIN_BORDER });

    wsPct.getCell('L14').value = 'نسبة الربح و التجهيزات و المحملات';
    wsPct.getCell('P14').value = 0.034;
    styleCell(wsPct.getCell('L14'), { align: 'right', border: THIN_BORDER });
    styleCell(wsPct.getCell('P14'), { numFmt: '0.0%', border: THIN_BORDER });

    wsPct.getCell('L15').value = 'نسبة الربح و التجهيزات و المحملات';
    wsPct.getCell('P15').value = 0.1;
    styleCell(wsPct.getCell('L15'), { bold: true, align: 'right', border: THIN_BORDER });
    styleCell(wsPct.getCell('P15'), { bold: true, numFmt: '0.0%', border: THIN_BORDER });

    wsPct.getCell('L21').value = 'إجمالي نسب المشروع';
    wsPct.getCell('P21').value = { formula: 'P8+P14+P15' };
    styleCell(wsPct.getCell('L21'), { bold: true, align: 'right', border: THIN_BORDER });
    styleCell(wsPct.getCell('P21'), { bold: true, numFmt: '0.0%', border: THIN_BORDER });

    // =========================================================
    // SHEET 2: 'Analysis' (تحليل الأسعار)
    // =========================================================
    const wsAnalysis = wb.addWorksheet('Analysis', { views: [{ rightToLeft: true }] });
    wsAnalysis.columns = [
      { width: 3 },  // A (1)
      { width: 10 }, // B (2) #
      { width: 42 }, // C (3) البند
      { width: 10 }, // D (4) وحدة
      { width: 11 }, // E (5) كمية
      { width: 24 }, // F (6) توصيف خامات
      { width: 10 }, // G (7) وحدة خامة
      { width: 14 }, // H (8) كمية خامة لوحدة البند
      { width: 14 }, // I (9) هالك خامة في وحدة البند
      { width: 16 }, // J (10) إجمالي كمية خامة
      { width: 13 }, // K (11) سعر وحدة الخامة
      { width: 15 }, // L (12) تكلفة الخامة لوحدة البند
      { width: 17 }, // M (13) إجمالي تكلفة الخامة
      { width: 22 }, // N (14) توصيف المصنعية
      { width: 10 }, // O (15) وحدة مصنعية
      { width: 14 }, // P (16) كمية مصنعية لوحدة البند
      { width: 16 }, // Q (17) إجمالي كمية المصنعية
      { width: 13 }, // R (18) سعر وحدة المصنعية
      { width: 15 }, // S (19) تكلفة مصنعية لوحدة البند
      { width: 17 }, // T (20) إجمالي تكلفة المصنعية
      { width: 16 }, // U (21) تكلفة وحدة البند المستهدفة
      { width: 18 }, // V (22) تكلفة الوحدة المستهدفة شامل الضريبة 14%
      { width: 18 }, // W (23) إجمالي التكلفة المستهدفة شامل الضريبة
      { width: 14 }, // X (24) نسبة التجهيزات و المصاريف المحملات
      { width: 12 }, // Y (25) نسبة الأرباح
      { width: 16 }, // Z (26) إجمالي الربح
      { width: 18 }, // AA (27) تكلفة وحدة شامل ضريبة و أرباح و محملات
      { width: 18 }, // AB (28) فئة تحليلية في حال ضريبة منفصلة
      { width: 18 }, // AC (29) فئة البند التحليلية
      { width: 16 }, // AD (30) فئة البند النهائية
      { width: 18 }, // AE (31) إجمالي قيمة البند النهائية
      { width: 3 }, { width: 3 }, { width: 3 }, { width: 3 }, // AF..AI (32..35)
      { width: 16 }, // AJ (36) قيمة إحتياطي لوحدة البند
      { width: 18 }, // AK (37) قيمة إحتياطي للإجمالي كمية البند
    ];

    wsAnalysis.getCell('B2').value = 'تحليل أسعار بنود مشروع';
    styleCell(wsAnalysis.getCell('B2'), { bold: true, align: 'right', border: null });
    wsAnalysis.getCell('F2').value = 'مقايسة الأعمال الميكانيكية';
    styleCell(wsAnalysis.getCell('F2'), { bold: true, align: 'right', border: null });

    const analysisHeaders = [
      { col: 2, text: '#', fill: 'FFFFFFFF' },
      { col: 3, text: 'البند', fill: 'FFFFFFFF' },
      { col: 4, text: 'وحدة', fill: 'FFFFFFFF' },
      { col: 5, text: 'كمية', fill: 'FFFFFFFF' },
      { col: 6, text: 'توصيف خامات', fill: 'FFFFFFFF' },
      { col: 7, text: 'وحدة خامة', fill: 'FFFFFFFF' },
      { col: 8, text: 'كمية خامة لوحدة البند', fill: 'FFE2EFDA' },
      { col: 9, text: 'هالك خامة في وحدة البند', fill: 'FFE2EFDA' },
      { col: 10, text: 'إجمالي كمية خامة لإجمالي كمية البند', fill: 'FFDDEBF7' },
      { col: 11, text: 'سعر وحدة الخامة', fill: 'FFFFFFFF' },
      { col: 12, text: 'تكلفة الخامة لوحدة البند', fill: 'FFE2EFDA' },
      { col: 13, text: 'إجمالي تكلفة الخامة لإجمالي كمية البند', fill: 'FFDDEBF7' },
      { col: 14, text: 'توصيف المصنعية', fill: 'FFFFFFFF' },
      { col: 15, text: 'وحدة مصنعية', fill: 'FFFFFFFF' },
      { col: 16, text: 'كمية مصنعية لوحدة البند', fill: 'FFE2EFDA' },
      { col: 17, text: 'إجمالي كمية المصنعية لإجمالي كمية البند', fill: 'FFDDEBF7' },
      { col: 18, text: 'سعر وحدة المصنعية', fill: 'FFFFFFFF' },
      { col: 19, text: 'تكلفة مصنعية لوحدة البند', fill: 'FFE2EFDA' },
      { col: 20, text: 'إجمالي تكلفة المصنعية لإجمالي كمية البند', fill: 'FFDDEBF7' },
      { col: 21, text: 'تكلفة وحدة البند المستهدفة', fill: 'FFFCE4D6' },
      { col: 22, text: 'تكلفة الوحدة المستهدفة شامل الضريبة 14%', fill: 'FFFCE4D6' },
      { col: 23, text: 'إجمالي التكلفة المستهدفة شامل الضريبة', fill: 'FFFCE4D6' },
      { col: 24, text: 'نسبة التجهيزات و المصاريف المحملات', fill: 'FFFF0000', font: 'FFFFFFFF' },
      { col: 25, text: 'نسبة الأرباح', fill: 'FFFF0000', font: 'FFFFFFFF' },
      { col: 26, text: 'إجمالي الربح', fill: 'FFFF0000', font: 'FFFFFFFF' },
      { col: 27, text: 'تكلفة وحدة شامل ضريبة و أرباح و محملات', fill: 'FFFF0000', font: 'FFFFFFFF' },
      { col: 28, text: 'فئة تحليلية في حال ضريبة منفصلة', fill: 'FFFFFFFF' },
      { col: 29, text: 'فئة البند التحليلية', fill: 'FFFFFFFF' },
      { col: 30, text: 'فئة البند النهائية', fill: 'FFFFFFFF' },
      { col: 31, text: 'إجمالي قيمة البند النهائية', fill: 'FFFFFFFF' },
      { col: 36, text: 'قيمة إحتياطي لوحدة البند', fill: 'FFFFFFFF' },
      { col: 37, text: 'قيمة إحتياطي للإجمالي كمية البند', fill: 'FFFFFFFF' },
    ];

    const headerRow = wsAnalysis.getRow(4);
    headerRow.height = 40;
    analysisHeaders.forEach((h) => {
      const cell = headerRow.getCell(h.col);
      cell.value = h.text;
      styleCell(cell, {
        fillArgb: h.fill,
        fontColorArgb: h.font || 'FF0F172A',
        bold: true,
        align: 'center',
        wrap: true,
        border: DARK_BORDER,
      });
    });

    const depts =
      Array.isArray(db.departments) && db.departments.length > 0
        ? db.departments
        : ['تكييف وتهوية (HVAC)'];

    const deptGroups = [];
    depts.forEach((dept) => {
      const deptItems = items.filter((it) => (it.department || depts[0]) === dept);
      if (deptItems.length > 0) {
        deptGroups.push({ dept, items: deptItems });
      }
    });
    const extraItems = items.filter((it) => it.department && !depts.includes(it.department));
    if (extraItems.length > 0) {
      deptGroups.push({ dept: extraItems[0].department, items: extraItems });
    }

    let curRow = 5;
    const deptRanges = [];

    deptGroups.forEach((group) => {
      // Yellow Section Header Row (#FFFF00): ONLY English section title in Column C, Column B empty
      const deptHeaderRow = wsAnalysis.getRow(curRow);
      deptHeaderRow.height = 24;
      deptHeaderRow.getCell(3).value = toEnglishSectionTitle(group.dept);
      for (let col = 2; col <= 31; col++) {
        styleCell(deptHeaderRow.getCell(col), {
          fillArgb: 'FFFFFF00',
          fontColorArgb: 'FF000000',
          bold: true,
          align: col === 3 ? 'right' : 'center',
          border: DARK_BORDER,
        });
      }
      curRow += 1;

      const deptStartRow = curRow;

      group.items.forEach((item) => {
        const checkedMats = (item.materials || []).filter((m) => m.included);
        const checkedLabs = (item.laborStages || []).filter((l) => l.included);
        const blockHeight = Math.max(1, checkedMats.length, checkedLabs.length);
        const rStart = curRow;
        const rEnd = curRow + blockHeight - 1;
        const itemCalc = Calc.calcItem(item, percentages);

        const rowMain = wsAnalysis.getRow(rStart);
        rowMain.getCell(2).value = item.code;
        rowMain.getCell(3).value = item.description;
        rowMain.getCell(4).value = item.unit;
        rowMain.getCell(5).value = Number(item.quantity) || 0;

        styleCell(rowMain.getCell(2), { bold: true });
        styleCell(rowMain.getCell(3), { align: 'right', wrap: true });
        styleCell(rowMain.getCell(4), { align: 'center' });
        styleCell(rowMain.getCell(5), { bold: true, numFmt: '#,##0.00' });

        for (let i = 0; i < blockHeight; i++) {
          const r = rStart + i;
          const row = wsAnalysis.getRow(r);
          const mat = checkedMats[i];
          const lab = checkedLabs[i];

          if (i > 0) {
            for (let c = 2; c <= 5; c++) {
              styleCell(row.getCell(c), { fillArgb: 'FFD9D9D9' });
            }
          }

          if (mat) {
            const wasteDec = (Number(mat.wastePct) || 0) / 100;
            row.getCell(6).value = mat.name;
            row.getCell(7).value = mat.unit;
            row.getCell(8).value = Number(mat.consumptionRate) || 0;
            row.getCell(9).value = { formula: `H${r}*${wasteDec}` };
            row.getCell(10).value = { formula: `(H${r}+I${r})*$E$${rStart}` };
            row.getCell(11).value = Number(mat.unitPrice) || 0;
            row.getCell(12).value = { formula: `(H${r}+I${r})*K${r}` };
            row.getCell(13).value = { formula: `J${r}*K${r}` };

            styleCell(row.getCell(6), { align: 'right' });
            styleCell(row.getCell(7), { align: 'center' });
            styleCell(row.getCell(8), { fillArgb: 'FFE2EFDA', numFmt: '#,##0.00' });
            styleCell(row.getCell(9), { fillArgb: 'FFE2EFDA', numFmt: '#,##0.00' });
            styleCell(row.getCell(10), { fillArgb: 'FFDDEBF7', numFmt: '#,##0.00' });
            styleCell(row.getCell(11), { numFmt: '#,##0.00' });
            styleCell(row.getCell(12), { fillArgb: 'FFE2EFDA', numFmt: '#,##0.00' });
            styleCell(row.getCell(13), { fillArgb: 'FFDDEBF7', numFmt: '#,##0.00' });
          } else {
            for (let c = 6; c <= 13; c++) {
              styleCell(row.getCell(c), { fillArgb: 'FFD9D9D9' });
            }
          }

          if (lab) {
            row.getCell(14).value = lab.name;
            row.getCell(15).value = lab.unit;
            row.getCell(16).value = Number(lab.ratePerMainUnit) || 0;
            row.getCell(17).value = { formula: `P${r}*$E$${rStart}` };
            row.getCell(18).value = Number(lab.unitPrice) || 0;
            row.getCell(19).value = { formula: `P${r}*R${r}` };
            row.getCell(20).value = { formula: `Q${r}*R${r}` };

            styleCell(row.getCell(14), { align: 'right' });
            styleCell(row.getCell(15), { align: 'center' });
            styleCell(row.getCell(16), { fillArgb: 'FFE2EFDA', numFmt: '#,##0.00' });
            styleCell(row.getCell(17), { fillArgb: 'FFDDEBF7', numFmt: '#,##0.00' });
            styleCell(row.getCell(18), { numFmt: '#,##0.00' });
            styleCell(row.getCell(19), { fillArgb: 'FFE2EFDA', numFmt: '#,##0.00' });
            styleCell(row.getCell(20), { fillArgb: 'FFDDEBF7', numFmt: '#,##0.00' });
          } else {
            for (let c = 14; c <= 20; c++) {
              styleCell(row.getCell(c), { fillArgb: 'FFD9D9D9' });
            }
          }

          if (i > 0) {
            for (let c = 21; c <= 31; c++) styleCell(row.getCell(c), { fillArgb: 'FFD9D9D9' });
            styleCell(row.getCell(36), { fillArgb: 'FFD9D9D9' });
            styleCell(row.getCell(37), { fillArgb: 'FFD9D9D9' });
          }
        }

        // Exact Item Top Row Formulas
        rowMain.getCell(21).value = { formula: `(SUM(L${rStart}:L${rEnd}))+(SUM(S${rStart}:S${rEnd}))` }; // U
        rowMain.getCell(22).value = { formula: `U${rStart}*(1+'%'!$F$5)` }; // V
        rowMain.getCell(23).value = { formula: `E${rStart}*V${rStart}` }; // W
        rowMain.getCell(24).value = { formula: `'%'!$F$14` }; // X
        rowMain.getCell(25).value = { formula: `'%'!$F$15` }; // Y
        rowMain.getCell(26).value = { formula: `W${rStart}*Y${rStart}` }; // Z
        rowMain.getCell(27).value = { formula: `V${rStart}*(1+X${rStart}+Y${rStart})` }; // AA
        rowMain.getCell(28).value = { formula: `AC${rStart}/(1+'%'!$F$5)` }; // AB
        rowMain.getCell(29).value = { formula: `(AA${rStart}-(U${rStart}*'%'!$F$5))/(1-('%'!$F$8))` }; // AC
        rowMain.getCell(30).value = Number(itemCalc.finalUnitRate.toFixed(2)); // AD: Exact rounded/manual rate from UI
        rowMain.getCell(31).value = { formula: `E${rStart}*AD${rStart}` }; // AE
        rowMain.getCell(36).value = { formula: `AD${rStart}-AC${rStart}` }; // AJ
        rowMain.getCell(37).value = { formula: `E${rStart}*AJ${rStart}` }; // AK

        styleCell(rowMain.getCell(21), { fillArgb: 'FFFCE4D6', bold: true, numFmt: '#,##0.00' });
        styleCell(rowMain.getCell(22), { fillArgb: 'FFFCE4D6', bold: true, numFmt: '#,##0.00' });
        styleCell(rowMain.getCell(23), { fillArgb: 'FFFCE4D6', bold: true, numFmt: '#,##0.00' });
        styleCell(rowMain.getCell(24), { numFmt: '0.0%' });
        styleCell(rowMain.getCell(25), { numFmt: '0.0%' });
        styleCell(rowMain.getCell(26), { numFmt: '#,##0.00' });
        styleCell(rowMain.getCell(27), { numFmt: '#,##0.00' });
        styleCell(rowMain.getCell(28), { numFmt: '#,##0.00' });
        styleCell(rowMain.getCell(29), { bold: true, numFmt: '#,##0.00' });
        styleCell(rowMain.getCell(30), { bold: true, numFmt: '#,##0.00' });
        styleCell(rowMain.getCell(31), { bold: true, numFmt: '#,##0.00' });
        styleCell(rowMain.getCell(36), { numFmt: '#,##0.00' });
        styleCell(rowMain.getCell(37), { bold: true, numFmt: '#,##0.00' });

        curRow += blockHeight + 2; // 2 blank separator rows
      });

      const deptEndRow = curRow - 3;
      deptRanges.push({ dept: group.dept, count: group.items.length, start: deptStartRow, end: deptEndRow });
    });

    // =========================================================
    // SHEET 3: 'Summary' (ملخص إجماليات مشروع)
    // =========================================================
    const wsSum = wb.addWorksheet('Summary', { views: [{ rightToLeft: true }] });
    wsSum.columns = [
      { width: 4 },  // A
      { width: 4 },  // B
      { width: 44 }, // C
      { width: 10 }, // D
      { width: 10 }, // E
      { width: 22 }, // F
      { width: 10 }, // G
      { width: 10 }, // H
      { width: 10 }, // I
      { width: 12 }, // J
      { width: 20 }, // K
      { width: 10 }, // L
      { width: 10 }, // M
      { width: 18 }, // N
      { width: 16 }, // O
    ];

    // Row 2: Title, Project Ref, Date
    wsSum.getCell('C2').value = 'ملخص إجماليات مشروع';
    wsSum.getCell('F2').value = { formula: 'Analysis!F2' };
    wsSum.getCell('N2').value = 'تاريخ :';
    wsSum.getCell('O2').value = { formula: 'TODAY()' };
    styleCell(wsSum.getCell('C2'), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', bold: true, align: 'right', border: THIN_BORDER });
    styleCell(wsSum.getCell('F2'), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', bold: true, align: 'center', border: THIN_BORDER });
    styleCell(wsSum.getCell('N2'), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', bold: true, align: 'center', border: THIN_BORDER });
    styleCell(wsSum.getCell('O2'), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', bold: true, align: 'center', numFmt: 'yyyy-mm-dd', border: THIN_BORDER });

    // Row 5, 7, 9, 11: Exact coordinates matching Mosque Building mac.xlsx
    wsSum.getCell('C5').value = 'إجمالي قيمة المقايسة    ج.م';
    wsSum.getCell('N5').value = { formula: 'SUM(Analysis!AE:AE)' };
    styleCell(wsSum.getCell('C5'), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', bold: true, align: 'right', border: THIN_BORDER });
    styleCell(wsSum.getCell('N5'), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', bold: true, align: 'center', numFmt: '#,##0.00', border: THIN_BORDER });

    wsSum.getCell('C7').value = 'إجمالي قيمة إحتياطي المقايسة    ج.م';
    wsSum.getCell('K7').value = { formula: 'SUM(Analysis!AK:AK)' };
    styleCell(wsSum.getCell('C7'), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', bold: true, align: 'right', border: THIN_BORDER });
    styleCell(wsSum.getCell('K7'), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', bold: true, align: 'center', numFmt: '#,##0.00', border: THIN_BORDER });

    wsSum.getCell('C9').value = 'إجمالي التكلفة المستهدفة شامل الضريبة 14 %';
    wsSum.getCell('K9').value = { formula: 'SUM(Analysis!W:W)' };
    styleCell(wsSum.getCell('C9'), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', bold: true, align: 'right', border: THIN_BORDER });
    styleCell(wsSum.getCell('K9'), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', bold: true, align: 'center', numFmt: '#,##0.00', border: THIN_BORDER });

    wsSum.getCell('C11').value = 'نسبة دراسة المشروع النهائية';
    wsSum.getCell('K11').value = { formula: 'IF(Summary!K9=0,0,(SUM(Analysis!Z:Z))/Summary!K9)' };
    styleCell(wsSum.getCell('C11'), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', bold: true, align: 'right', border: THIN_BORDER });
    styleCell(wsSum.getCell('K11'), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', bold: true, align: 'center', numFmt: '0.0%', border: THIN_BORDER });

    // Department Breakdown Table starting at Row 14 (C14:K...)
    if (deptRanges.length > 0) {
      let dRow = 14;
      wsSum.getCell(`C${dRow}`).value = 'ملخص إجماليات الأقسام';
      wsSum.getCell(`I${dRow}`).value = 'عدد البنود';
      wsSum.getCell(`J${dRow}`).value = 'النسبة %';
      wsSum.getCell(`K${dRow}`).value = 'إجمالي القسم (ج.م)';
      ['C', 'I', 'J', 'K'].forEach((col) => {
        styleCell(wsSum.getCell(`${col}${dRow}`), {
          fillArgb: 'FFF2F4F7',
          fontColorArgb: 'FF000000',
          bold: true,
          align: col === 'C' ? 'right' : 'center',
          border: DARK_BORDER,
        });
      });

      dRow += 1;
      const firstDeptRow = dRow;
      deptRanges.forEach((dr) => {
        wsSum.getCell(`C${dRow}`).value = dr.dept;
        wsSum.getCell(`I${dRow}`).value = dr.count;
        wsSum.getCell(`J${dRow}`).value = { formula: `IF($N$5=0,0,K${dRow}/$N$5)` };
        wsSum.getCell(`K${dRow}`).value = { formula: `SUM(Analysis!AE${dr.start}:AE${dr.end})` };

        styleCell(wsSum.getCell(`C${dRow}`), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', align: 'right', bold: true, border: THIN_BORDER });
        styleCell(wsSum.getCell(`I${dRow}`), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', align: 'center', border: THIN_BORDER });
        styleCell(wsSum.getCell(`J${dRow}`), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', align: 'center', numFmt: '0.0%', border: THIN_BORDER });
        styleCell(wsSum.getCell(`K${dRow}`), { fillArgb: 'FFFFFFFF', fontColorArgb: 'FF000000', align: 'center', bold: true, numFmt: '#,##0.00', border: THIN_BORDER });
        dRow += 1;
      });
      const lastDeptRow = dRow - 1;

      wsSum.getCell(`C${dRow}`).value = 'الإجمالي الكلي للأقسام';
      wsSum.getCell(`I${dRow}`).value = { formula: `SUM(I${firstDeptRow}:I${lastDeptRow})` };
      wsSum.getCell(`J${dRow}`).value = { formula: `SUM(J${firstDeptRow}:J${lastDeptRow})` };
      wsSum.getCell(`K${dRow}`).value = { formula: `SUM(K${firstDeptRow}:K${lastDeptRow})` };
      ['C', 'I', 'J', 'K'].forEach((col) => {
        styleCell(wsSum.getCell(`${col}${dRow}`), {
          fillArgb: 'FFE2EFDA',
          fontColorArgb: 'FF000000',
          bold: true,
          align: col === 'C' ? 'right' : 'center',
          numFmt: col === 'J' ? '0.0%' : col === 'K' ? '#,##0.00' : null,
          border: DARK_BORDER,
        });
      });
    }

    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `MEP_BOQ_Analysis_${dateStr}.xlsx`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return { exportBOQ };
})();
