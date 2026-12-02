/**
 * SheetJS (.xlsx) 3-Sheet Export:
 * 1. Summary
 * 2. Analysis
 * 3. Percentages
 */
window.MEPExcelExport = (() => {
  const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

  function setSheetRTL(ws) {
    ws['!views'] = [{ rightToLeft: true }];
  }

  function exportBOQ(db) {
    if (typeof XLSX === 'undefined') {
      throw new Error('مكتبة SheetJS (XLSX) غير محملة. تأكد من الاتصال بالإنترنت.');
    }

    const wb = XLSX.utils.book_new();
    const { items, percentages } = db;
    const calc = window.MEPCalculator;

    // ---------------------------------------------------------
    // Sheet 1: Summary
    // ---------------------------------------------------------
    const summaryHeaders = [
      'م',
      'كود البند',
      'وصف البند',
      'الوحدة',
      'كمية المشروع',
      'صافي الخامات',
      'إجمالي الخامات (بالهالك)',
      'إجمالي المصنعيات',
      'التكلفة المباشرة للوحدة',
      'المصاريف الإدارية والتجهيز',
      'التأمينات والضرائب',
      'هامش الربح',
      'فئة الوحدة قبل الضريبة',
      'ضريبة القيمة المضافة (VAT)',
      'فئة البند النهائية (شامل الضريبة)',
      'إجمالي سعر البند',
    ];

    const summaryRows = [summaryHeaders];
    let grandTotalExclVat = 0;
    let grandTotalVat = 0;
    let grandTotalInclVat = 0;

    items.forEach((item, idx) => {
      const c = calc.calcItem(item, percentages);
      grandTotalExclVat += c.totalExclVatPrice;
      grandTotalVat += c.vatAmount * c.quantity;
      grandTotalInclVat += c.totalItemPrice;

      summaryRows.push([
        idx + 1,
        item.code,
        item.description,
        item.unit,
        round2(c.quantity),
        round2(c.netMaterialCost),
        round2(c.grossMaterialCost),
        round2(c.totalLaborCost),
        round2(c.directUnitCost),
        round2(c.overheadsAmount),
        round2(c.insuranceTaxesAmount),
        round2(c.profitAmount),
        round2(c.unitRateExclVat),
        round2(c.vatAmount),
        round2(c.finalUnitRate),
        round2(c.totalItemPrice),
      ]);
    });

    summaryRows.push([]);
    summaryRows.push([
      '',
      '',
      'الإجمالي الكلي للمشروع (قبل ضريبة القيمة المضافة)',
      '',
      '', '', '', '', '', '', '', '', '', '', '',
      round2(grandTotalExclVat),
    ]);
    summaryRows.push([
      '',
      '',
      'إجمالي ضريبة القيمة المضافة (VAT)',
      '',
      '', '', '', '', '', '', '', '', '', '', '',
      round2(grandTotalVat),
    ]);
    summaryRows.push([
      '',
      '',
      'الإجمالي النهائي للمقايسة (شامل الضريبة)',
      '',
      '', '', '', '', '', '', '', '', '', '', '',
      round2(grandTotalInclVat),
    ]);

    const wsSummary = XLSX.utils.aoa_to_sheet(summaryRows);
    wsSummary['!cols'] = [
      { wch: 5 }, { wch: 12 }, { wch: 48 }, { wch: 10 }, { wch: 14 },
      { wch: 14 }, { wch: 18 }, { wch: 16 }, { wch: 18 }, { wch: 18 },
      { wch: 16 }, { wch: 14 }, { wch: 18 }, { wch: 18 }, { wch: 22 }, { wch: 20 },
    ];
    setSheetRTL(wsSummary);
    XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

    // ---------------------------------------------------------
    // Sheet 2: Analysis (Detailed Materials & Labor per Item)
    // ---------------------------------------------------------
    const analysisRows = [
      [
        'كود البند',
        'وصف البند الرئيسي',
        'النوع',
        'البيان (الخامة / مرحلة المصنعية)',
        'الحالة',
        'الوحدة',
        'معدل الاستهلاك / المعامل',
        'نسبة الهالك %',
        'سعر الوحدة',
        'التكلفة الصافية',
        'التكلفة الإجمالية (بالهالك)',
      ],
    ];

    items.forEach((item) => {
      const c = calc.calcItem(item, percentages);

      (item.materials || []).forEach((mat) => {
        const mr = calc.calcMaterialRow(mat);
        analysisRows.push([
          item.code,
          item.description,
          'خامات ومهمات',
          mat.name,
          mat.included ? 'مشمول' : 'مستبعد',
          mat.unit,
          round2(mat.consumptionRate),
          round2(mat.wastePct),
          round2(mat.unitPrice),
          round2(mat.included ? mr.netCost : 0),
          round2(mat.included ? mr.grossCost : 0),
        ]);
      });

      (item.laborStages || []).forEach((lab) => {
        const lr = calc.calcLaborRow(lab);
        analysisRows.push([
          item.code,
          item.description,
          'مصنعيات',
          lab.name,
          lab.included ? 'مشمول' : 'مستبعد',
          lab.unit,
          round2(lab.ratePerMainUnit),
          0,
          round2(lab.unitPrice),
          round2(lab.included ? lr.stageCost : 0),
          round2(lab.included ? lr.stageCost : 0),
        ]);
      });

      analysisRows.push([
        item.code,
        'ملخص تكلفة الوحدة المباشرة للبند',
        'ملخص',
        `خامات: ${round2(c.grossMaterialCost)} | مصنعيات: ${round2(c.totalLaborCost)}`,
        '',
        item.unit,
        '',
        '',
        '',
        round2(c.netMaterialCost + c.totalLaborCost),
        round2(c.directUnitCost),
      ]);

      analysisRows.push([]);
    });

    const wsAnalysis = XLSX.utils.aoa_to_sheet(analysisRows);
    wsAnalysis['!cols'] = [
      { wch: 12 }, { wch: 42 }, { wch: 15 }, { wch: 36 }, { wch: 10 },
      { wch: 10 }, { wch: 18 }, { wch: 14 }, { wch: 14 }, { wch: 16 }, { wch: 20 },
    ];
    setSheetRTL(wsAnalysis);
    XLSX.utils.book_append_sheet(wb, wsAnalysis, 'Analysis');

    // ---------------------------------------------------------
    // Sheet 3: Percentages
    // ---------------------------------------------------------
    const pctRows = [
      ['إعدادات نسب المشروع (التحليل المصري للمقاولات)', '', ''],
      ['البند', 'النسبة (%)', 'أساس التطبيق'],
      ['مصاريف إدارية وتجهيز (Overheads / Mobilization)', round2(percentages.overheads), 'تُحسب كنسبة من التكلفة المباشرة للوحدة'],
      ['تأمينات وضرائب (Insurance & Taxes)', round2(percentages.insuranceTaxes), 'تُحسب كنسبة من التكلفة المباشرة للوحدة'],
      ['هامش الربح (Profit Margin)', round2(percentages.profit), 'يُحسب على (التكلفة المباشرة + الإدارية + التأمينات)'],
      ['ضريبة القيمة المضافة (VAT)', round2(percentages.vat), 'تُحسب على فئة الوحدة قبل الضريبة'],
      [],
      ['تاريخ التصدير', new Date().toLocaleString('ar-EG'), ''],
    ];

    const wsPct = XLSX.utils.aoa_to_sheet(pctRows);
    wsPct['!cols'] = [{ wch: 44 }, { wch: 14 }, { wch: 48 }];
    setSheetRTL(wsPct);
    XLSX.utils.book_append_sheet(wb, wsPct, 'Percentages');

    const dateStr = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(wb, `MEP_BOQ_Analysis_${dateStr}.xlsx`);
  }

  return { exportBOQ };
})();
