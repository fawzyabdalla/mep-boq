/**
 * Dynamic Cost Calculation Engine (Egyptian MEP Contracting Analysis)
 */
window.MEPCalculator = (() => {
  const num = (v) => {
    const n = parseFloat(v);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  };

  function calcMaterialRow(mat) {
    const rate = num(mat.consumptionRate);
    const price = num(mat.unitPrice);
    const wastePct = num(mat.wastePct);
    const netCost = rate * price;
    const wasteCost = netCost * (wastePct / 100);
    const grossCost = netCost + wasteCost;
    return { netCost, wasteCost, grossCost };
  }

  function calcLaborRow(labor) {
    const rate = num(labor.ratePerMainUnit);
    const price = num(labor.unitPrice);
    return { stageCost: rate * price };
  }

  function roundUpStep(value, step) {
    const s = Number(step) || 0;
    if (s <= 0) return value;
    return Math.ceil(value / s) * s;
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
    const roundingStep = Number(percentages.roundingStep ?? 5);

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
    const targetInclVatUnit = directUnitCost * (1 + vatPct / 100);
    const targetInclVatTotal = targetInclVatUnit * qty;

    const overheadsAmount = targetInclVatUnit * (overheadsPct / 100);
    const profitAmount = targetInclVatUnit * (profitPct / 100);
    const unitWithProfitAndOverheads = targetInclVatUnit * (1 + (overheadsPct + profitPct) / 100);

    // Egyptian Analytical Rate Formula matching the Excel template:
    // AC = (U + V * (X + Y)) / (1 - (VAT + Insurance))
    const taxInsTotalDec = (vatPct + insurancePct) / 100;
    const denom = taxInsTotalDec < 0.99 ? 1 - taxInsTotalDec : 0.01;
    const analyticalRate = (directUnitCost + targetInclVatUnit * ((overheadsPct + profitPct) / 100)) / denom;
    const analyticalRateExclVat = analyticalRate / (1 + vatPct / 100);

    const autoRoundedRate = roundUpStep(analyticalRate, roundingStep);
    const isManual = Boolean(item.isManualRate) && Number.isFinite(parseFloat(item.manualRate));
    const finalUnitRate = isManual ? num(item.manualRate) : autoRoundedRate;

    const unitReserve = finalUnitRate - analyticalRate;
    const totalItemReserve = unitReserve * qty;
    const totalItemPrice = finalUnitRate * qty;
    const totalExclVatPrice = (finalUnitRate / (1 + vatPct / 100)) * qty;
    const vatAmount = finalUnitRate - finalUnitRate / (1 + vatPct / 100);

    return {
      quantity: qty,
      includedMaterialsCount,
      includedLaborCount,
      netMaterialCost,
      materialWasteCost,
      grossMaterialCost,
      totalLaborCost,
      directUnitCost,
      targetInclVatUnit,
      targetInclVatTotal,
      overheadsAmount,
      profitAmount,
      unitWithProfitAndOverheads,
      analyticalRateExclVat,
      analyticalRate,
      autoRoundedRate,
      isManual,
      finalUnitRate,
      unitReserve,
      totalItemReserve,
      vatAmount,
      totalExclVatPrice,
      totalItemPrice,
    };
  }

  function calcProjectTotals(items, percentages) {
    let totalDirect = 0;
    let totalTargetInclVat = 0;
    let totalExclVat = 0;
    let totalVat = 0;
    let totalReserve = 0;
    let grandTotal = 0;

    (items || []).forEach((item) => {
      const c = calcItem(item, percentages);
      totalDirect += c.directUnitCost * c.quantity;
      totalTargetInclVat += c.targetInclVatTotal;
      totalExclVat += c.totalExclVatPrice;
      totalVat += c.vatAmount * c.quantity;
      totalReserve += c.totalItemReserve;
      grandTotal += c.totalItemPrice;
    });

    return {
      itemCount: (items || []).length,
      totalDirect,
      totalTargetInclVat,
      totalExclVat,
      totalVat,
      totalReserve,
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
