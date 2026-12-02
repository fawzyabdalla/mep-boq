/**
 * Main Application Controller & E-Commerce Configurator UI
 */
(() => {
  const Store = window.MEPStore;
  const Calc = window.MEPCalculator;
  const Excel = window.MEPExcelExport;

  let db = Store.load();
  let selectedItemId = db.items.length > 0 ? db.items[0].id : null;
  let searchQuery = '';

  // DOM References
  const elItemsList = document.getElementById('mainItemsList');
  const elItemsCount = document.getElementById('itemsCountBadge');
  const elCenter = document.getElementById('centerWorkspace');
  const elSummary = document.getElementById('summaryCard');
  const elProjectTotal = document.getElementById('projectTotalCard');
  const elSearch = document.getElementById('searchMainItems');
  const elToast = document.getElementById('toast');

  // Modals
  const modalMainItem = document.getElementById('modalMainItem');
  const formMainItem = document.getElementById('formMainItem');
  const modalPercentages = document.getElementById('modalPercentages');
  const formPercentages = document.getElementById('formPercentages');

  // Escape HTML safely
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  function showToast(msg, type = 'info') {
    elToast.textContent = msg;
    elToast.className = `fixed bottom-5 left-5 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-bold text-white transition-all ${
      type === 'error' ? 'bg-rose-600' : type === 'success' ? 'bg-emerald-600' : 'bg-slate-900'
    }`;
    elToast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elToast.classList.add('hidden'), 3200);
  }

  function persist() {
    Store.save(db);
    const badge = document.getElementById('autoSaveBadge');
    if (badge) {
      const now = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
      badge.textContent = `✓ محفوظ تلقائياً (${now})`;
    }
  }

  function getSelectedItem() {
    if (!selectedItemId && db.items.length > 0) {
      selectedItemId = db.items[0].id;
    }
    return db.items.find((it) => it.id === selectedItemId) || null;
  }

  // ---------------------------------------------------------
  // Render Right Sidebar: Main BOQ Items List
  // ---------------------------------------------------------
  function renderSidebar() {
    elItemsCount.textContent = db.items.length;
    const q = searchQuery.trim().toLowerCase();
    const filtered = db.items.filter(
      (it) =>
        !q ||
        it.code.toLowerCase().includes(q) ||
        it.description.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      elItemsList.innerHTML = `
        <div class="text-center py-10 px-4 text-slate-400 text-sm">
          لا توجد بنود مطابقة. اضغط على "+ إضافة بند رئيسي جديد" للبدء.
        </div>
      `;
      return;
    }

    elItemsList.innerHTML = filtered
      .map((item) => {
        const isActive = item.id === selectedItemId;
        const c = Calc.calcItem(item, db.percentages);
        return `
          <div data-item-id="${esc(item.id)}"
            class="sidebar-item group relative p-3.5 rounded-xl border transition cursor-pointer ${
              isActive
                ? 'bg-brand-50/90 border-brand-500 shadow-xs'
                : 'bg-white border-slate-200 hover:border-brand-300 hover:bg-slate-50/60'
            }">
            <div class="flex items-start justify-between gap-2 mb-1.5">
              <span class="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-extrabold ${
                isActive ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700'
              }">${esc(item.code)}</span>

              <div class="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                <button type="button" data-action="edit-item" data-id="${esc(item.id)}" title="تعديل البند"
                  class="p-1 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-100/60 transition cursor-pointer">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button type="button" data-action="delete-item" data-id="${esc(item.id)}" title="حذف البند"
                  class="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-100/60 transition cursor-pointer">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>

            <p class="text-xs font-semibold text-slate-800 line-clamp-2 leading-relaxed mb-2.5">
              ${esc(item.description)}
            </p>

            <div class="flex items-center justify-between text-[11px] pt-2 border-t border-slate-200/70">
              <span class="text-slate-500 font-medium">
                الكمية: <strong class="text-slate-800">${Calc.formatNumber(item.quantity)}</strong> ${esc(item.unit)}
              </span>
              <span class="font-extrabold text-brand-700" data-sidebar-total="${esc(item.id)}">
                ${Calc.formatMoney(c.totalItemPrice)} ج.م
              </span>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // ---------------------------------------------------------
  // Render Center Workspace: Selected Item & Checklists
  // ---------------------------------------------------------
  function renderCenter() {
    const item = getSelectedItem();
    if (!item) {
      elCenter.innerHTML = `
        <div class="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
          <div class="w-16 h-16 rounded-2xl bg-brand-50 text-brand-600 mx-auto flex items-center justify-center mb-4">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 class="text-lg font-bold text-slate-900 mb-2">لا يوجد بند محدد</h3>
          <p class="text-sm text-slate-500 mb-5">اختر بنداً من القائمة اليمنى أو أضف بنداً رئيسياً جديداً لبدء تحليل التكلفة.</p>
          <button type="button" onclick="document.getElementById('btnAddMainItem').click()"
            class="px-5 py-2.5 rounded-xl bg-brand-600 text-white font-bold text-sm hover:bg-brand-700 transition cursor-pointer">
            + إضافة بند رئيسي جديد
          </button>
        </div>
      `;
      return;
    }

    const materialsRows = (item.materials || [])
      .map((mat) => {
        const mr = Calc.calcMaterialRow(mat);
        const muted = mat.included ? '' : 'opacity-50 bg-slate-50/70';
        return `
          <tr class="border-b border-slate-100 hover:bg-slate-50/80 transition ${muted}" data-mat-row="${esc(mat.id)}">
            <td class="p-2.5 text-center">
              <input type="checkbox" ${mat.included ? 'checked' : ''}
                data-type="mat" data-id="${esc(mat.id)}" data-field="included"
                class="w-4 h-4 rounded accent-brand-600 cursor-pointer" />
            </td>
            <td class="p-2 min-w-[170px]">
              <input type="text" value="${esc(mat.name)}"
                data-type="mat" data-id="${esc(mat.id)}" data-field="name"
                class="w-full px-2 py-1.5 text-xs font-semibold rounded-md border border-transparent hover:border-slate-200 focus:border-brand-500 focus:bg-white bg-transparent outline-none" />
            </td>
            <td class="p-2 w-20">
              <input type="text" value="${esc(mat.unit)}"
                data-type="mat" data-id="${esc(mat.id)}" data-field="unit"
                class="w-full px-2 py-1.5 text-xs text-center rounded-md border border-transparent hover:border-slate-200 focus:border-brand-500 focus:bg-white bg-transparent outline-none" />
            </td>
            <td class="p-2 w-20">
              <input type="number" step="any" min="0" value="${mat.consumptionRate}"
                data-type="mat" data-id="${esc(mat.id)}" data-field="consumptionRate"
                class="no-spinner w-full px-2 py-1.5 text-xs text-center font-semibold rounded-md border border-slate-200 focus:border-brand-500 bg-white outline-none" />
            </td>
            <td class="p-2 w-20">
              <input type="number" step="any" min="0" value="${mat.wastePct}"
                data-type="mat" data-id="${esc(mat.id)}" data-field="wastePct"
                class="no-spinner w-full px-2 py-1.5 text-xs text-center font-semibold rounded-md border border-slate-200 focus:border-brand-500 bg-white outline-none" />
            </td>
            <td class="p-2 w-24">
              <input type="number" step="any" min="0" value="${mat.unitPrice}"
                data-type="mat" data-id="${esc(mat.id)}" data-field="unitPrice"
                class="no-spinner w-full px-2 py-1.5 text-xs text-center font-semibold rounded-md border border-slate-200 focus:border-brand-500 bg-white outline-none" />
            </td>
            <td class="p-2.5 text-xs font-bold text-slate-700 whitespace-nowrap text-left" data-mat-gross="${esc(mat.id)}">
              ${mat.included ? Calc.formatMoney(mr.grossCost) : '0.00'}
            </td>
            <td class="p-2 text-center">
              <button type="button" data-action="delete-mat" data-id="${esc(mat.id)}" title="حذف الخامة"
                class="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </td>
          </tr>
        `;
      })
      .join('');

    const laborRows = (item.laborStages || [])
      .map((lab) => {
        const lr = Calc.calcLaborRow(lab);
        const muted = lab.included ? '' : 'opacity-50 bg-slate-50/70';
        return `
          <tr class="border-b border-slate-100 hover:bg-slate-50/80 transition ${muted}" data-lab-row="${esc(lab.id)}">
            <td class="p-2.5 text-center">
              <input type="checkbox" ${lab.included ? 'checked' : ''}
                data-type="lab" data-id="${esc(lab.id)}" data-field="included"
                class="w-4 h-4 rounded accent-indigo-600 cursor-pointer" />
            </td>
            <td class="p-2 min-w-[210px]">
              <input type="text" value="${esc(lab.name)}"
                data-type="lab" data-id="${esc(lab.id)}" data-field="name"
                class="w-full px-2 py-1.5 text-xs font-semibold rounded-md border border-transparent hover:border-slate-200 focus:border-indigo-500 focus:bg-white bg-transparent outline-none" />
            </td>
            <td class="p-2 w-20">
              <input type="text" value="${esc(lab.unit)}"
                data-type="lab" data-id="${esc(lab.id)}" data-field="unit"
                class="w-full px-2 py-1.5 text-xs text-center rounded-md border border-transparent hover:border-slate-200 focus:border-indigo-500 focus:bg-white bg-transparent outline-none" />
            </td>
            <td class="p-2 w-24">
              <input type="number" step="any" min="0" value="${lab.ratePerMainUnit}"
                data-type="lab" data-id="${esc(lab.id)}" data-field="ratePerMainUnit"
                class="no-spinner w-full px-2 py-1.5 text-xs text-center font-semibold rounded-md border border-slate-200 focus:border-indigo-500 bg-white outline-none" />
            </td>
            <td class="p-2 w-24">
              <input type="number" step="any" min="0" value="${lab.unitPrice}"
                data-type="lab" data-id="${esc(lab.id)}" data-field="unitPrice"
                class="no-spinner w-full px-2 py-1.5 text-xs text-center font-semibold rounded-md border border-slate-200 focus:border-indigo-500 bg-white outline-none" />
            </td>
            <td class="p-2.5 text-xs font-bold text-slate-700 whitespace-nowrap text-left" data-lab-cost="${esc(lab.id)}">
              ${lab.included ? Calc.formatMoney(lr.stageCost) : '0.00'}
            </td>
            <td class="p-2 text-center">
              <button type="button" data-action="delete-lab" data-id="${esc(lab.id)}" title="حذف المصنعية"
                class="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </td>
          </tr>
        `;
      })
      .join('');

    elCenter.innerHTML = `
      <!-- Selected Main Item Header Card -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <div class="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div class="flex items-center gap-2.5">
            <span class="px-3 py-1 rounded-lg bg-brand-600 text-white text-xs font-extrabold tracking-wide">
              ${esc(item.code)}
            </span>
            <span class="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
              الوحدة: <strong class="text-slate-800">${esc(item.unit)}</strong>
            </span>
          </div>

          <div class="flex items-center gap-2">
            <label class="text-xs font-bold text-slate-600">كمية المشروع:</label>
            <input id="inlineItemQty" type="number" step="any" min="0" value="${item.quantity}"
              class="no-spinner w-24 px-2.5 py-1 text-sm font-extrabold text-center rounded-lg border border-slate-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none" />
            <button type="button" data-action="edit-item" data-id="${esc(item.id)}"
              class="px-3 py-1.5 rounded-lg text-xs font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 transition cursor-pointer">
              تعديل بيانات البند
            </button>
          </div>
        </div>
        <h2 class="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
          ${esc(item.description)}
        </h2>
      </div>

      <!-- Section A: Materials & Accessories Checklist -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-5 py-3.5 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="font-extrabold text-slate-900 text-sm sm:text-base flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-brand-600"></span>
              <span>القسم أ: محملات الخامات والمهمات</span>
            </h3>
            <p class="text-[11px] text-slate-500 mt-0.5">حدد الخامات الداخلة في التسعير وعدّل معدلات الاستهلاك والهالك والأسعار مباشرة</p>
          </div>
          <button id="btnAddMaterial" type="button"
            class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-brand-600 text-white hover:bg-brand-700 transition cursor-pointer">
            <span>+ إضافة خامة</span>
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-right border-collapse">
            <thead>
              <tr class="bg-slate-50 text-[11px] font-bold text-slate-500 border-b border-slate-200">
                <th class="p-2.5 text-center w-10">تضمين</th>
                <th class="p-2.5">اسم الخامة / المهمات</th>
                <th class="p-2.5 text-center">الوحدة</th>
                <th class="p-2.5 text-center">معدل الاستهلاك</th>
                <th class="p-2.5 text-center">الهالك %</th>
                <th class="p-2.5 text-center">سعر الوحدة</th>
                <th class="p-2.5 text-left">الإجمالي (بالهالك)</th>
                <th class="p-2.5 text-center w-10"></th>
              </tr>
            </thead>
            <tbody>
              ${
                materialsRows ||
                `<tr><td colspan="8" class="p-6 text-center text-xs text-slate-400">لا توجد خامات مضافة. اضغط "+ إضافة خامة" لإضافة أول خامة.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      </div>

      <!-- Section B: Multi-Stage Labor Checklist -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-5 py-3.5 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="font-extrabold text-slate-900 text-sm sm:text-base flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-indigo-600"></span>
              <span>القسم ب: بنود المصنعيات المتعددة</span>
            </h3>
            <p class="text-[11px] text-slate-500 mt-0.5">أضف مراحل المصنعية (تكسير، تركيب، تغليف، اختبار...) وحدد المراحل المطلوبة</p>
          </div>
          <button id="btnAddLabor" type="button"
            class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition cursor-pointer">
            <span>+ إضافة مصنعية</span>
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-right border-collapse">
            <thead>
              <tr class="bg-slate-50 text-[11px] font-bold text-slate-500 border-b border-slate-200">
                <th class="p-2.5 text-center w-10">تضمين</th>
                <th class="p-2.5">مرحلة المصنعية</th>
                <th class="p-2.5 text-center">الوحدة</th>
                <th class="p-2.5 text-center">المعامل / الكمية</th>
                <th class="p-2.5 text-center">سعر المصنعية</th>
                <th class="p-2.5 text-left">تكلفة المرحلة</th>
                <th class="p-2.5 text-center w-10"></th>
              </tr>
            </thead>
            <tbody>
              ${
                laborRows ||
                `<tr><td colspan="7" class="p-6 text-center text-xs text-slate-400">لا توجد مراحل مصنعية مضافة. اضغط "+ إضافة مصنعية" لإضافة مرحلة.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------
  // Render Left Summary Card & Overall Project Total
  // ---------------------------------------------------------
  function renderSummary() {
    const item = getSelectedItem();
    const proj = Calc.calcProjectTotals(db.items, db.percentages);

    if (!item) {
      elSummary.innerHTML = `
        <div class="p-6 text-center text-xs text-slate-400">
          اختر بنداً لعرض ملخص التكلفة التفصيلي.
        </div>
      `;
    } else {
      const c = Calc.calcItem(item, db.percentages);
      const p = db.percentages;
      elSummary.innerHTML = `
        <div class="px-5 py-3.5 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
          <h3 class="font-extrabold text-slate-900 text-sm">ملخص تكلفة البند</h3>
          <span class="text-xs font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-md">${esc(item.code)}</span>
        </div>

        <div class="p-5 space-y-3 text-xs">
          <div class="flex justify-between text-slate-600">
            <span>صافي الخامات (${c.includedMaterialsCount})</span>
            <span class="font-bold text-slate-800">${Calc.formatMoney(c.netMaterialCost)} ج.م</span>
          </div>
          <div class="flex justify-between text-slate-600">
            <span>قيمة الهالك</span>
            <span class="font-bold text-amber-700">+ ${Calc.formatMoney(c.materialWasteCost)} ج.م</span>
          </div>
          <div class="flex justify-between text-slate-800 font-bold pt-1 border-t border-dashed border-slate-200">
            <span>إجمالي الخامات بالهالك</span>
            <span>${Calc.formatMoney(c.grossMaterialCost)} ج.م</span>
          </div>

          <div class="flex justify-between text-slate-800 font-bold">
            <span>إجمالي المصنعيات (${c.includedLaborCount})</span>
            <span>${Calc.formatMoney(c.totalLaborCost)} ج.م</span>
          </div>

          <div class="p-2.5 rounded-xl bg-slate-100 flex justify-between items-center font-extrabold text-slate-900">
            <span>التكلفة المباشرة للوحدة</span>
            <span>${Calc.formatMoney(c.directUnitCost)} ج.م</span>
          </div>

          <div class="space-y-2 pt-1 text-slate-600">
            <div class="flex justify-between">
              <span>مصاريف إدارية وتجهيز (${p.overheads}%)</span>
              <span class="font-semibold">${Calc.formatMoney(c.overheadsAmount)} ج.م</span>
            </div>
            <div class="flex justify-between">
              <span>تأمينات وضرائب (${p.insuranceTaxes}%)</span>
              <span class="font-semibold">${Calc.formatMoney(c.insuranceTaxesAmount)} ج.م</span>
            </div>
            <div class="flex justify-between">
              <span>هامش الربح (${p.profit}%)</span>
              <span class="font-semibold text-emerald-700">${Calc.formatMoney(c.profitAmount)} ج.م</span>
            </div>
            <div class="flex justify-between font-bold text-slate-800 pt-1 border-t border-slate-100">
              <span>فئة الوحدة قبل الضريبة</span>
              <span>${Calc.formatMoney(c.unitRateExclVat)} ج.م</span>
            </div>
            <div class="flex justify-between">
              <span>ضريبة القيمة المضافة (${p.vat}%)</span>
              <span class="font-semibold">${Calc.formatMoney(c.vatAmount)} ج.م</span>
            </div>
          </div>

          <div class="p-3.5 rounded-xl bg-brand-50 border border-brand-200 space-y-1.5">
            <div class="flex justify-between items-center">
              <span class="font-extrabold text-brand-900">فئة البند النهائية</span>
              <span class="text-base font-extrabold text-brand-700">${Calc.formatMoney(c.finalUnitRate)} ج.م</span>
            </div>
            <div class="flex justify-between items-center text-[11px] text-brand-800 pt-1.5 border-t border-brand-200/70">
              <span>إجمالي البند (${Calc.formatNumber(c.quantity)} ${esc(item.unit)})</span>
              <span class="text-sm font-extrabold">${Calc.formatMoney(c.totalItemPrice)} ج.م</span>
            </div>
          </div>
        </div>
      `;
    }

    elProjectTotal.innerHTML = `
      <div class="flex items-center justify-between mb-3">
        <span class="text-xs font-bold text-brand-200">إجمالي المقايسة الكلي</span>
        <span class="text-[11px] px-2 py-0.5 rounded-full bg-white/15 font-bold">${proj.itemCount} بنود</span>
      </div>
      <div class="text-2xl font-extrabold tracking-tight mb-3">
        ${Calc.formatMoney(proj.grandTotal)} <span class="text-sm font-semibold text-brand-200">ج.م</span>
      </div>
      <div class="space-y-1.5 text-[11px] text-slate-300 pt-3 border-t border-white/15">
        <div class="flex justify-between">
          <span>التكلفة المباشرة الإجمالية:</span>
          <span class="font-bold text-white">${Calc.formatMoney(proj.totalDirect)} ج.م</span>
        </div>
        <div class="flex justify-between">
          <span>الإجمالي قبل الضريبة:</span>
          <span class="font-bold text-white">${Calc.formatMoney(proj.totalExclVat)} ج.م</span>
        </div>
        <div class="flex justify-between">
          <span>ضريبة القيمة المضافة (VAT):</span>
          <span class="font-bold text-white">${Calc.formatMoney(proj.totalVat)} ج.م</span>
        </div>
      </div>
    `;
  }

  function renderAll() {
    renderSidebar();
    renderCenter();
    renderSummary();
  }

  // ---------------------------------------------------------
  // Modal Helpers
  // ---------------------------------------------------------
  function openModal(modalEl) {
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
  }

  function closeModal(modalEl) {
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
  }

  document.querySelectorAll('.close-modal').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.modal);
      if (target) closeModal(target);
    });
  });

  function openMainItemModal(item = null) {
    document.getElementById('modalMainItemTitle').textContent = item
      ? 'تعديل بيانات البند الرئيسي'
      : 'إضافة بند رئيسي جديد';
    document.getElementById('fieldItemId').value = item ? item.id : '';
    document.getElementById('fieldItemCode').value = item ? item.code : '';
    document.getElementById('fieldItemUnit').value = item ? item.unit : 'م.ط';
    document.getElementById('fieldItemQty').value = item ? item.quantity : 1;
    document.getElementById('fieldItemDesc').value = item ? item.description : '';
    openModal(modalMainItem);
  }

  // ---------------------------------------------------------
  // Event Listeners
  // ---------------------------------------------------------
  elSearch.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderSidebar();
  });

  document.getElementById('btnAddMainItem').addEventListener('click', () => {
    openMainItemModal(null);
  });

  formMainItem.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('fieldItemId').value;
    const code = document.getElementById('fieldItemCode').value.trim();
    const unit = document.getElementById('fieldItemUnit').value.trim();
    const quantity = parseFloat(document.getElementById('fieldItemQty').value) || 0;
    const description = document.getElementById('fieldItemDesc').value.trim();

    if (id) {
      const target = db.items.find((it) => it.id === id);
      if (target) {
        target.code = code;
        target.unit = unit;
        target.quantity = quantity;
        target.description = description;
        showToast('تم تحديث بيانات البند بنجاح', 'success');
      }
    } else {
      const newItem = {
        id: Store.uid('item'),
        code,
        unit,
        quantity,
        description,
        materials: [
          {
            id: Store.uid('mat'),
            included: true,
            name: 'خامة أساسية',
            unit,
            consumptionRate: 1,
            wastePct: 5,
            unitPrice: 0,
          },
        ],
        laborStages: [
          {
            id: Store.uid('lab'),
            included: true,
            name: 'مصنعية 1: توريد وتركيب',
            unit,
            ratePerMainUnit: 1,
            unitPrice: 0,
          },
        ],
      };
      db.items.push(newItem);
      selectedItemId = newItem.id;
      showToast('تمت إضافة البند الجديد', 'success');
    }

    persist();
    closeModal(modalMainItem);
    renderAll();
  });

  // Sidebar click delegation (select, edit, delete)
  elItemsList.addEventListener('click', (e) => {
    const btnEdit = e.target.closest('[data-action="edit-item"]');
    if (btnEdit) {
      e.stopPropagation();
      const item = db.items.find((it) => it.id === btnEdit.dataset.id);
      if (item) openMainItemModal(item);
      return;
    }

    const btnDel = e.target.closest('[data-action="delete-item"]');
    if (btnDel) {
      e.stopPropagation();
      const id = btnDel.dataset.id;
      if (confirm('هل أنت متأكد من حذف هذا البند وجميع مكوناته؟')) {
        db.items = db.items.filter((it) => it.id !== id);
        if (selectedItemId === id) {
          selectedItemId = db.items.length > 0 ? db.items[0].id : null;
        }
        persist();
        renderAll();
        showToast('تم حذف البند');
      }
      return;
    }

    const card = e.target.closest('.sidebar-item');
    if (card) {
      selectedItemId = card.dataset.itemId;
      renderAll();
    }
  });

  // Center Workspace click delegation
  elCenter.addEventListener('click', (e) => {
    const item = getSelectedItem();
    if (!item) return;

    if (e.target.closest('#btnAddMaterial')) {
      item.materials.push({
        id: Store.uid('mat'),
        included: true,
        name: 'خامة جديدة',
        unit: item.unit || 'عدد',
        consumptionRate: 1,
        wastePct: 5,
        unitPrice: 0,
      });
      persist();
      renderAll();
      return;
    }

    if (e.target.closest('#btnAddLabor')) {
      const nextNum = (item.laborStages || []).length + 1;
      item.laborStages.push({
        id: Store.uid('lab'),
        included: true,
        name: `مصنعية ${nextNum}: مرحلة جديدة`,
        unit: item.unit || 'م.ط',
        ratePerMainUnit: 1,
        unitPrice: 0,
      });
      persist();
      renderAll();
      return;
    }

    const btnEdit = e.target.closest('[data-action="edit-item"]');
    if (btnEdit) {
      openMainItemModal(item);
      return;
    }

    const delMat = e.target.closest('[data-action="delete-mat"]');
    if (delMat) {
      item.materials = item.materials.filter((m) => m.id !== delMat.dataset.id);
      persist();
      renderAll();
      return;
    }

    const delLab = e.target.closest('[data-action="delete-lab"]');
    if (delLab) {
      item.laborStages = item.laborStages.filter((l) => l.id !== delLab.dataset.id);
      persist();
      renderAll();
      return;
    }
  });

  // Center Workspace inline input & checkbox handling (preserves input focus!)
  elCenter.addEventListener('input', (e) => {
    const item = getSelectedItem();
    if (!item) return;

    if (e.target.id === 'inlineItemQty') {
      item.quantity = parseFloat(e.target.value) || 0;
      persist();
      renderSummary();
      const sidebarTotal = document.querySelector(`[data-sidebar-total="${item.id}"]`);
      if (sidebarTotal) {
        sidebarTotal.textContent = `${Calc.formatMoney(Calc.calcItem(item, db.percentages).totalItemPrice)} ج.م`;
      }
      return;
    }

    const { type, id, field } = e.target.dataset;
    if (!type || !id || !field) return;

    if (type === 'mat') {
      const mat = item.materials.find((m) => m.id === id);
      if (!mat) return;
      if (field === 'name' || field === 'unit') {
        mat[field] = e.target.value;
      } else if (field !== 'included') {
        mat[field] = parseFloat(e.target.value) || 0;
      }
      const mr = Calc.calcMaterialRow(mat);
      const cell = elCenter.querySelector(`[data-mat-gross="${id}"]`);
      if (cell) cell.textContent = mat.included ? Calc.formatMoney(mr.grossCost) : '0.00';
    } else if (type === 'lab') {
      const lab = item.laborStages.find((l) => l.id === id);
      if (!lab) return;
      if (field === 'name' || field === 'unit') {
        lab[field] = e.target.value;
      } else if (field !== 'included') {
        lab[field] = parseFloat(e.target.value) || 0;
      }
      const lr = Calc.calcLaborRow(lab);
      const cell = elCenter.querySelector(`[data-lab-cost="${id}"]`);
      if (cell) cell.textContent = lab.included ? Calc.formatMoney(lr.stageCost) : '0.00';
    }

    persist();
    renderSummary();
    const sidebarTotal = document.querySelector(`[data-sidebar-total="${item.id}"]`);
    if (sidebarTotal) {
      sidebarTotal.textContent = `${Calc.formatMoney(Calc.calcItem(item, db.percentages).totalItemPrice)} ج.م`;
    }
  });

  elCenter.addEventListener('change', (e) => {
    const item = getSelectedItem();
    if (!item) return;
    const { type, id, field } = e.target.dataset;
    if (field !== 'included') return;

    if (type === 'mat') {
      const mat = item.materials.find((m) => m.id === id);
      if (mat) mat.included = e.target.checked;
    } else if (type === 'lab') {
      const lab = item.laborStages.find((l) => l.id === id);
      if (lab) lab.included = e.target.checked;
    }
    persist();
    renderAll();
  });

  // Project Percentages Settings Modal
  document.getElementById('btnOpenPercentages').addEventListener('click', () => {
    document.getElementById('pctVat').value = db.percentages.vat;
    document.getElementById('pctInsurance').value = db.percentages.insuranceTaxes;
    document.getElementById('pctOverheads').value = db.percentages.overheads;
    document.getElementById('pctProfit').value = db.percentages.profit;
    openModal(modalPercentages);
  });

  document.getElementById('btnResetPercentages').addEventListener('click', () => {
    const def = Store.DEFAULT_PERCENTAGES;
    document.getElementById('pctVat').value = def.vat;
    document.getElementById('pctInsurance').value = def.insuranceTaxes;
    document.getElementById('pctOverheads').value = def.overheads;
    document.getElementById('pctProfit').value = def.profit;
  });

  formPercentages.addEventListener('submit', (e) => {
    e.preventDefault();
    db.percentages = {
      vat: parseFloat(document.getElementById('pctVat').value) || 0,
      insuranceTaxes: parseFloat(document.getElementById('pctInsurance').value) || 0,
      overheads: parseFloat(document.getElementById('pctOverheads').value) || 0,
      profit: parseFloat(document.getElementById('pctProfit').value) || 0,
    };
    persist();
    closeModal(modalPercentages);
    renderAll();
    showToast('تم تحديث نسب المشروع وإعادة حساب المقايسة', 'success');
  });

  // JSON Export / Import
  document.getElementById('btnExportJSON').addEventListener('click', () => {
    Store.exportJSON(db);
    showToast('تم تصدير نسخة احتياطية JSON بنجاح', 'success');
  });

  document.getElementById('inputImportJSON').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        db = Store.validateImportedJSON(parsed);
        selectedItemId = db.items.length > 0 ? db.items[0].id : null;
        persist();
        renderAll();
        showToast('تم استيراد قاعدة البيانات بنجاح', 'success');
      } catch (err) {
        showToast(err.message || 'فشل استيراد ملف JSON', 'error');
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file, 'utf-8');
  });

  // Excel Export (.xlsx)
  document.getElementById('btnExportExcel').addEventListener('click', () => {
    try {
      Excel.exportBOQ(db);
      showToast('تم تصدير ملف Excel (3 شيتات) بنجاح', 'success');
    } catch (err) {
      showToast(err.message || 'حدث خطأ أثناء التصدير', 'error');
    }
  });

  // Reset Demo Data
  document.getElementById('btnResetDemo').addEventListener('click', () => {
    if (confirm('هل تريد استعادة البيانات الافتراضية للمقايسة؟ سيتم استبدال البيانات الحالية.')) {
      db = Store.resetToSample();
      selectedItemId = db.items.length > 0 ? db.items[0].id : null;
      renderAll();
      showToast('تمت استعادة البيانات الافتراضية');
    }
  });

  // Initial Render
  renderAll();
})();
