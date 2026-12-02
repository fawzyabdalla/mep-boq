/**
 * Master Database & LocalStorage Persistence + JSON Backup
 * Clean/empty default state for public privacy; relies on LocalStorage & JSON Import/Export
 */
window.MEPStore = (() => {
  const STORAGE_KEY = 'mep_boq_master_db_v3';

  const DEFAULT_PERCENTAGES = {
    vat: 14.0,
    insuranceTaxes: 6.6,
    overheads: 3.4,
    profit: 10.0,
    roundingStep: 5,
  };

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function getSampleData() {
    return {
      version: 3,
      percentages: { ...DEFAULT_PERCENTAGES },
      items: [],
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const sample = getSampleData();
        save(sample);
        return sample;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.items)) {
        return getSampleData();
      }
      return {
        version: 3,
        percentages: { ...DEFAULT_PERCENTAGES, ...(parsed.percentages || {}) },
        items: parsed.items,
      };
    } catch (e) {
      console.error('Failed to load DB from localStorage:', e);
      return getSampleData();
    }
  }

  function save(db) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (e) {
      console.error('Failed to save DB to localStorage:', e);
    }
  }

  function resetToSample() {
    const sample = getSampleData();
    save(sample);
    return sample;
  }

  function exportJSON(db) {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'MEP-BOQ-Arabic',
      version: 3,
      percentages: db.percentages,
      items: db.items,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `MEP_BOQ_Backup_${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function validateImportedJSON(data) {
    if (!data || typeof data !== 'object' || !Array.isArray(data.items)) {
      throw new Error('صيغة ملف JSON غير صالحة: لا يحتوي على مصفوفة البنود (items).');
    }
    const sanitizedItems = data.items.map((item) => ({
      id: item.id || uid('item'),
      code: String(item.code || ''),
      description: String(item.description || ''),
      unit: String(item.unit || ''),
      quantity: Number(item.quantity) || 0,
      isManualRate: Boolean(item.isManualRate),
      manualRate: item.manualRate !== undefined && item.manualRate !== null ? Number(item.manualRate) : null,
      materials: Array.isArray(item.materials)
        ? item.materials.map((m) => ({
            id: m.id || uid('mat'),
            included: Boolean(m.included),
            name: String(m.name || ''),
            unit: String(m.unit || ''),
            consumptionRate: Number(m.consumptionRate) || 0,
            wastePct: Number(m.wastePct) || 0,
            unitPrice: Number(m.unitPrice) || 0,
          }))
        : [],
      laborStages: Array.isArray(item.laborStages)
        ? item.laborStages.map((l) => ({
            id: l.id || uid('lab'),
            included: Boolean(l.included),
            name: String(l.name || ''),
            unit: String(l.unit || ''),
            ratePerMainUnit: Number(l.ratePerMainUnit) || 0,
            unitPrice: Number(l.unitPrice) || 0,
          }))
        : [],
    }));

    return {
      version: 3,
      percentages: {
        ...DEFAULT_PERCENTAGES,
        ...(data.percentages || {}),
      },
      items: sanitizedItems,
    };
  }

  return {
    DEFAULT_PERCENTAGES,
    uid,
    load,
    save,
    resetToSample,
    exportJSON,
    validateImportedJSON,
  };
})();
