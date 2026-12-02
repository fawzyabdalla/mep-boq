/**
 * SheetJS (.xlsx) Exact Template Export with Live Excel Formulas
 * Matches the user's Egyptian MEP Contracting Analysis Sheet layout 1:1
 */
window.MEPExcelExport = (() => {
  function setCell(ws, r, c, val, fmt = null) {
    const addr = XLSX.utils.encode_cell({ r, c });
    if (typeof val === 'string' && val.startsWith('=')) {
      ws[addr] = { t: 'n', f: val.slice(1) };
    } else if (typeof val === 'number') {
      ws[addr] = { t: 'n', v: val };
    } else {
      ws[addr] = { t: 's', v: String(val ?? '') };
    }
    if (fmt) ws[addr].z = fmt;
  }

  function exportBOQ(db) {
    if (typeof XLSX === 'undefined') {
      throw new Error('مكتبة SheetJS (XLSX) غير محملة. تأكد من الاتصال بالإنترنت.');
    }

    const wb = XLSX.utils.book_new();
    const ws = {};
    const { items, percentages } = db;

    const vatDec = (Number(percentages.vat) || 0) / 100;
    const insDec = (Number(percentages.insuranceTaxes) || 0) / 100;
    const ovhDec = (Number(percentages.overheads) || 0) / 100;
    const prfDec = (Number(percentages.profit) || 0) / 100;

    // ---------------------------------------------------------
    // 1. Top Percentages Block (Rows 4..22, 0-indexed: 3..21)
    // ---------------------------------------------------------
    setCell(ws, 3, 1, 'لا يتم التعديل على تلك النسب');
    setCell(ws, 3, 2, 'تفصيلي');

    setCell(ws, 4, 1, 'نسبة الضريبة المضافة');
    setCell(ws, 4, 5, vatDec, '0.0%'); // F5

    setCell(ws, 5, 1, 'نسبة تأمينات + أرباح تجارية + دمغات');
    setCell(ws, 5, 2, 0.036, '0.0%');
    setCell(ws, 5, 3, 0.02, '0.0%');
    setCell(ws, 5, 4, 0.01, '0.0%');
    setCell(ws, 5, 5, insDec, '0.0%'); // F6

    setCell(ws, 7, 1, 'إجمالي نسب الضرائب و التامينات و خلافه');
    setCell(ws, 7, 5, '=F5+F6', '0.0%'); // F8

    setCell(ws, 14, 1, 'نسبة التجهيزات و المصاريف و المحملات');
    setCell(ws, 14, 5, ovhDec, '0.0%'); // F15

    setCell(ws, 15, 1, 'نسبة الربح');
    setCell(ws, 15, 5, prfDec, '0.0%'); // F16

    setCell(ws, 18, 1, 'إجمالي نسب المشروع');
    setCell(ws, 18, 5, '=F8+F15+F16', '0.0%'); // F19

    // ---------------------------------------------------------
    // 2. Sheet Title & Main Table Header (Rows 24 & 26, 0-indexed: 23 & 25)
    // ---------------------------------------------------------
    setCell(ws, 23, 1, 'تحليل أسعار بنود مشروع');
    setCell(ws, 23, 29, 'التاريخ :');
    setCell(ws, 23, 30, new Date().toISOString().slice(0, 10));

    const headers = [
      '', // A (0)
      '#', // B (1)
      'البند', // C (2)
      'وحدة', // D (3)
      'كمية', // E (4)
      'توصيف خامات', // F (5)
      'وحدة خامة', // G (6)
      'كمية خامة لوحدة البند', // H (7)
      'هالك خامة في وحدة البند', // I (8)
      'إجمالي كمية خامة لإجمالي كمية البند', // J (9)
      'سعر وحدة الخامة', // K (10)
      'تكلفة الخامة لوحدة البند', // L (11)
      'إجمالي تكلفة الخامة لإجمالي كمية البند', // M (12)
      'توصيف المصنعية', // N (13)
      'وحدة مصنعية', // O (14)
      'كمية مصنعية لوحدة البند', // P (15)
      'إجمالي كمية المصنعية لإجمالي كمية البند', // Q (16)
      'سعر وحدة المصنعية', // R (17)
      'تكلفة مصنعية لوحدة البند', // S (18)
      'إجمالي تكلفة المصنعية لإجمالي كمية البند', // T (19)
      'تكلفة وحدة البند المستهدفة', // U (20)
      'تكلفة الوحدة المستهدفة شامل الضريبة 14%', // V (21)
      'إجمالي التكلفة المستهدفة شامل الضريبة', // W (22)
      'نسبة التجهيزات و المصاريف المحملات', // X (23)
      'نسبة الأرباح', // Y (24)
      'إجمالي الربح', // Z (25)
      'تكلفة وحدة شامل ضريبة و أرباح و محملات', // AA (26)
      'فئة تحليلية في حال ضريبة منفصلة', // AB (27)
      'فئة البند التحليلية', // AC (28)
      'فئة البند النهائية', // AD (29)
      'إجمالي قيمة البند النهائية', // AE (30)
      '', '', '', '', // AF..AI (31..34)
      'قيمة إحتياطي لوحدة البند', // AJ (35) -> wait: CSV had 4 empty cols after AE, so col 34/35
    ];

    // Write headers A..AE (0..30)
    for (let c = 1; c <= 30; c++) {
      setCell(ws, 25, c, headers[c]);
    }
    setCell(ws, 25, 35, 'قيمة إحتياطي لوحدة البند'); // AJ
    setCell(ws, 25, 36, 'قيمة إحتياطي للإجمالي كمية البند'); // AK

    // ---------------------------------------------------------
    // 3. Items Blocks (starting at 0-indexed row 27, Excel row 28)
    // ---------------------------------------------------------
    let curRow = 27;
    const itemSummaryRows = [];

    items.forEach((item) => {
      const mats = item.materials || [];
      const labs = item.laborStages || [];
      const blockHeight = Math.max(10, mats.length, labs.length);
      const rStart = curRow;
      const rEnd = curRow + blockHeight - 1;
      const exStart = rStart + 1; // 1-based Excel row
      const exEnd = rEnd + 1;

      itemSummaryRows.push(exStart);

      // Main item identity on first row of block
      setCell(ws, rStart, 1, item.code); // B
      setCell(ws, rStart, 2, item.description); // C
      setCell(ws, rStart, 3, item.unit); // D
      setCell(ws, rStart, 4, Number(item.quantity) || 0, '#,##0.##'); // E

      // Sub-rows for materials & labor
      for (let i = 0; i < blockHeight; i++) {
        const r = rStart + i;
        const exR = r + 1;

        const mat = mats[i];
        if (mat) {
          const cons = mat.included ? (Number(mat.consumptionRate) || 0) : 0;
          const wasteAmt = cons * ((Number(mat.wastePct) || 0) / 100);
          setCell(ws, r, 5, mat.name); // F
          setCell(ws, r, 6, mat.unit); // G
          setCell(ws, r, 7, cons, '#,##0.###'); // H
          setCell(ws, r, 8, wasteAmt, '#,##0.####'); // I
          setCell(ws, r, 9, `=(H${exR}+I${exR})*$E$${exStart}`, '#,##0.##'); // J
          setCell(ws, r, 10, Number(mat.unitPrice) || 0, '#,##0.##'); // K
          setCell(ws, r, 11, `=(H${exR}+I${exR})*K${exR}`, '#,##0.##'); // L
          setCell(ws, r, 12, `=J${exR}*K${exR}`, '#,##0.##'); // M
        } else {
          setCell(ws, r, 7, 0);
          setCell(ws, r, 8, 0);
          setCell(ws, r, 9, `=(H${exR}+I${exR})*$E$${exStart}`, '#,##0.##');
          setCell(ws, r, 11, `=(H${exR}+I${exR})*K${exR}`, '#,##0.##');
          setCell(ws, r, 12, `=J${exR}*K${exR}`, '#,##0.##');
        }

        const lab = labs[i];
        if (lab) {
          const rate = lab.included ? (Number(lab.ratePerMainUnit) || 0) : 0;
          setCell(ws, r, 13, lab.name); // N
          setCell(ws, r, 14, lab.unit); // O
          setCell(ws, r, 15, rate, '#,##0.###'); // P
          setCell(ws, r, 16, `=P${exR}*$E$${exStart}`, '#,##0.##'); // Q
          setCell(ws, r, 17, Number(lab.unitPrice) || 0, '#,##0.##'); // R
          setCell(ws, r, 18, `=P${exR}*R${exR}`, '#,##0.##'); // S
          setCell(ws, r, 19, `=Q${exR}*R${exR}`, '#,##0.##'); // T
        } else {
          setCell(ws, r, 15, 0);
          setCell(ws, r, 16, `=P${exR}*$E$${exStart}`, '#,##0.##');
          setCell(ws, r, 18, `=P${exR}*R${exR}`, '#,##0.##');
          setCell(ws, r, 19, `=Q${exR}*R${exR}`, '#,##0.##');
        }
      }

      // Main item summary formulas on first row of block
      setCell(ws, rStart, 20, `=SUM(L${exStart}:L${exEnd})+SUM(S${exStart}:S${exEnd})`, '#,##0.00'); // U: تكلفة وحدة البند المستهدفة
      setCell(ws, rStart, 21, `=U${exStart}*(1+$F$5)`, '#,##0.00'); // V: شامل الضريبة 14%
      setCell(ws, rStart, 22, `=V${exStart}*E${exStart}`, '#,##0.00'); // W: إجمالي التكلفة المستهدفة شامل الضريبة
      setCell(ws, rStart, 23, `=$F$15`, '0.0%'); // X: نسبة التجهيزات والمصاريف
      setCell(ws, rStart, 24, `=$F$16`, '0.0%'); // Y: نسبة الأرباح
      setCell(ws, rStart, 25, `=W${exStart}*Y${exStart}`, '#,##0.00'); // Z: إجمالي الربح
      setCell(ws, rStart, 26, `=V${exStart}*(1+X${exStart}+Y${exStart})`, '#,##0.00'); // AA
      setCell(ws, rStart, 27, `=AC${exStart}/(1+$F$5)`, '#,##0.00'); // AB: فئة تحليلية في حال ضريبة منفصلة
      setCell(ws, rStart, 28, `=(U${exStart}+V${exStart}*(X${exStart}+Y${exStart}))/(1-$F$8)`, '#,##0.00'); // AC: فئة البند التحليلية
      setCell(ws, rStart, 29, `=MROUND(AC${exStart},5)`, '#,##0.00'); // AD: فئة البند النهائية
      setCell(ws, rStart, 30, `=AD${exStart}*E${exStart}`, '#,##0.00'); // AE: إجمالي قيمة البند النهائية
      setCell(ws, rStart, 35, `=AD${exStart}-AC${exStart}`, '#,##0.00'); // AJ: قيمة إحتياطي لوحدة البند
      setCell(ws, rStart, 36, `=AJ${exStart}*E${exStart}`, '#,##0.00'); // AK: قيمة إحتياطي للإجمالي كمية البند

      curRow += blockHeight;
    });

    // ---------------------------------------------------------
    // 4. Bottom Project Summary Block
    // ---------------------------------------------------------
    const lastDataRow = curRow; // 1-based Excel row of last item row
    const firstDataRow = 28;
    const sumStart = curRow + 1;

    setCell(ws, sumStart, 2, 'ملخص إجماليات مشروع');
    setCell(ws, sumStart, 13, 'تاريخ :');
    setCell(ws, sumStart, 14, new Date().toISOString().slice(0, 10));

    setCell(ws, sumStart + 2, 2, 'إجمالي قيمة المقايسة    ج.م');
    setCell(ws, sumStart + 2, 13, `=SUM(AE${firstDataRow}:AE${lastDataRow})`, '#,##0.00');

    setCell(ws, sumStart + 4, 2, 'إجمالي قيمة إحتياطي المقايسة    ج.م');
    setCell(ws, sumStart + 4, 10, `=SUM(AK${firstDataRow}:AK${lastDataRow})`, '#,##0.00');

    setCell(ws, sumStart + 6, 2, 'إجمالي التكلفة المستهدفة شامل الضريبة 14 %');
    setCell(ws, sumStart + 6, 10, `=SUM(W${firstDataRow}:W${lastDataRow})`, '#,##0.00');

    setCell(ws, sumStart + 8, 2, 'نسبة دراسة المشروع النهائية');
    setCell(ws, sumStart + 8, 10, '=F16', '0.0%');

    // Sheet range, column widths, and RTL view
    ws['!ref'] = XLSX.utils.encode_range({
      s: { r: 0, c: 0 },
      e: { r: sumStart + 9, c: 36 },
    });
    ws['!cols'] = [
      { wch: 3 }, { wch: 8 }, { wch: 44 }, { wch: 10 }, { wch: 10 },
      { wch: 24 }, { wch: 10 }, { wch: 14 }, { wch: 14 }, { wch: 16 },
      { wch: 12 }, { wch: 14 }, { wch: 16 }, { wch: 22 }, { wch: 10 },
      { wch: 14 }, { wch: 16 }, { wch: 12 }, { wch: 14 }, { wch: 16 },
      { wch: 16 }, { wch: 18 }, { wch: 18 }, { wch: 14 }, { wch: 12 },
      { wch: 15 }, { wch: 18 }, { wch: 18 }, { wch: 18 }, { wch: 16 },
      { wch: 18 }, { wch: 3 }, { wch: 3 }, { wch: 3 }, { wch: 3 },
      { wch: 16 }, { wch: 18 },
    ];
    ws['!views'] = [{ rightToLeft: true }];

    XLSX.utils.book_append_sheet(wb, ws, 'تحليل أسعار بنود مشروع');

    const dateStr = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(wb, `MEP_BOQ_Analysis_${dateStr}.xlsx`);
  }

  return { exportBOQ };
})();
