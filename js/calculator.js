/**
 * Dynamic Cost Calculation Engine (Egyptian MEP Contracting Analysis)
 */
window.MEPCalculator = (() => {
  const num = (v) => {
    const n = parseFloat(v);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  };

  /**
   * Calculate cost breakdown for a single material row
   */
  function calcMaterialRow(mat) {
    const rate = num(mat.consumptionRate);
    const price = num(mat.unitPrice);
    const wastePct = num(mat.wastePct);
    const netCost = rate * price;
    const wasteCost = netCost * (wastePct / 100);
    const grossCost = netCost + wasteCost;
    return {
      netCost,
      wasteCost,
      grossCost,
    };
  }

  /**
   * Calculate cost for a single labor stage row
   */
  function calcLaborRow(labor) {
    const rate = num(labor.ratePerMainUnit);
    const price = num(labor.unitPrice);
    return {
      stageCost: rate * price,
    };
  }

  /**
   * Calculate full cost breakdown for a Main BOQ Item
   */
  function calcItem(item, percentages) {
    const qty = num(item.quantity);
    const vatPct = num(percentages.vat);
    const insurancePct = num(percentages.insuranceTaxes);
    const overheadsPct = num(percentages.overheads);
    const profitPct = num(percentages.profit);

    let netMaterialCost = 0;
    let grossMaterialCost = 0;
    let includedMaterialsCount = 0;

    (item.materials || []).forEach((mat) => {
      if (mat.included) {
        const res = calcMaterialRow(mat);
        netMaterialCost += res.netCost;
        grossMaterialCost += res.grossCost;
        includedMaterialsCount += 1;
      }
    });

    const materialWasteCost = grossMaterialCost - netMaterialCost;

    let totalLaborCost = 0;
    let includedLaborCount = 0;

    (item.laborStages || []).forEach((lab) => {
      if (lab.included) {
        const res = calcLaborRow(lab);
        totalLaborCost += res.stageCost;
        includedLaborCount += 1;
      }
    });

    const directUnitCost = grossMaterialCost + totalLaborCost;

    // Egyptian Contracting Indirects & Profit Breakdown
    const overheadsAmount = directUnitCost * (overheadsPct / 100);
    const insuranceTaxesAmount = directUnitCost * (insurancePct / 100);
    const subtotalWithIndirects = directUnitCost + overheadsAmount + insuranceTaxesAmount;
    const profitAmount = subtotalWithIndirects * (profitPct / 100);
    const unitRateExclVat = subtotalWithIndirects + profitAmount;
    const vatAmount = unitRateExclVat * (vatPct / 100);
    const finalUnitRate = unitRateExclVat + vatAmount;
    const totalItemPrice = finalUnitRate * qty;
    const totalExclVatPrice = unitRateExclVat * qty;

    return {
      quantity: qty,
      includedMaterialsCount,
      includedLaborCount,
      netMaterialCost,
      materialWasteCost,
      grossMaterialCost,
      totalLaborCost,
      directUnitCost,
      overheadsAmount,
      insuranceTaxesAmount,
      subtotalWithIndirects,
      profitAmount,
      unitRateExclVat,
      vatAmount,
      finalUnitRate,
      totalExclVatPrice,
      totalItemPrice,
    };
  }

  /**
   * Calculate overall project totals across all Main BOQ Items
   */
  function calcProjectTotals(items, percentages) {
    let totalDirect = 0;
    let totalExclVat = 0;
    let totalVat = 0;
    let grandTotal = 0;

    (items || []).forEach((item) => {
      const c = calcItem(item, percentages);
      totalDirect += c.directUnitCost * c.quantity;
      totalExclVat += c.totalExclVatPrice;
      totalVat += c.vatAmount * c.quantity;
      grandTotal += c.totalItemPrice;
    });

    return {
      itemCount: (items || []).length,
      totalDirect,
      totalExclVat,
      totalVat,
      grandTotal,
    };
  }

  function formatMoney(val) {
    return new Intl.NumberFormat('ar-EG', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number.isFinite(val) ? val : 0);
  }

  function formatNumber(val, maxDigits = 3) {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: maxDigits,
    }).format(Number.isFinite(val) ? val : 0);
  }

  return {
    calcMaterialRow,
    calcLaborRow,
    calcItem,
    calcProjectTotals,
    formatMoney,
    formatNumber,
  };
})();
