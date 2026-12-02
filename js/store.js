/**
 * Master Database & LocalStorage Persistence + JSON Backup (v4)
 * Pre-loaded with 23 HVAC items & Mechanical Engineering Departments
 */
window.MEPStore = (() => {
  const STORAGE_KEY = 'mep_boq_master_db_v4';

  const DEFAULT_PERCENTAGES = {
    vat: 14.0,
    insuranceTaxes: 6.6,
    overheads: 3.4,
    profit: 10.0,
    roundingStep: 5,
  };

  const DEFAULT_DEPARTMENTS = [
    'تكييف وتهوية (HVAC)',
    'مكافحة حريق (Firefighting)',
    'أعمال صحية وسباكة (Plumbing)',
    'غازات طبية وصناعية (Medical & Industrial Gases)',
    'محطات التبريد والمضخات (Chilled Water & Pump Rooms)',
    "أعمال عامة ومساعدة (General & Builder's Works)",
  ];

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function getSampleData() {
    if (window.DEFAULT_BOQ_DATA && Array.isArray(window.DEFAULT_BOQ_DATA.items)) {
      return JSON.parse(JSON.stringify(window.DEFAULT_BOQ_DATA));
    }
    return {
      version: 4,
      percentages: { ...DEFAULT_PERCENTAGES },
      departments: [...DEFAULT_DEPARTMENTS],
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
      const depts = Array.isArray(parsed.departments) && parsed.departments.length > 0
        ? parsed.departments
        : [...DEFAULT_DEPARTMENTS];
      return {
        version: 4,
        percentages: { ...DEFAULT_PERCENTAGES, ...(parsed.percentages || {}) },
        departments: depts,
        items: parsed.items.map((it) => ({
          ...it,
          department: it.department || depts[0],
        })),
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
      version: 4,
      percentages: db.percentages,
      departments: db.departments,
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

    const depts = Array.isArray(data.departments) && data.departments.length > 0
      ? data.departments.map((d) => String(d).trim()).filter(Boolean)
      : [...DEFAULT_DEPARTMENTS];

    const fallbackDept = depts.includes('تكييف وتهوية (HVAC)') ? 'تكييف وتهوية (HVAC)' : depts[0];

    const sanitizedItems = data.items.map((item) => {
      const itemDept = item.department ? String(item.department).trim() : fallbackDept;
      if (itemDept && !depts.includes(itemDept)) {
        depts.push(itemDept);
      }
      return {
        id: item.id || uid('item'),
        department: itemDept || fallbackDept,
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
      };
    });

    return {
      version: 4,
      percentages: {
        ...DEFAULT_PERCENTAGES,
        ...(data.percentages || {}),
      },
      departments: depts,
      items: sanitizedItems,
    };
  }

  return {
    DEFAULT_PERCENTAGES,
    DEFAULT_DEPARTMENTS,
    uid,
    load,
    save,
    resetToSample,
    exportJSON,
    validateImportedJSON,
  };
})();
