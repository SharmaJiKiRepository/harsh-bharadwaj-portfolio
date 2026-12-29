const STORAGE_KEY = 'harsh_bharadwaj_editorial_v4';

const DEFAULT_CONFIG = {
  ownerName: 'Harsh Bharadwaj',
  ownerPractice: 'Brand Strategy & Commercial Growth',
  email: 'harshsharmasince2004@gmail.com',
  whatsapp: '919817523917',
  brands: [
    {
      id: 'amintiri',
      name: 'Amintiri',
      sector: 'Patisserie & Celebration Cakes',
      handle: '@amintiriindia',
      instagramUrl: 'https://www.instagram.com/amintiriindia/',
      adSpend: 145000,
      conversions: 460,
      conversionUnit: 'Direct Web & DM Orders',
      aov: 1780,
      marginNote: '~₹1.96L/mo saved vs. app cut'
    },
    {
      id: 'trippygoat',
      name: 'Trippy Goat Cafe & Wine Bar',
      sector: 'Specialty Coffee & Wine Bar',
      handle: '@trippygoatcafe',
      instagramUrl: 'https://www.instagram.com/trippygoatcafe/',
      adSpend: 110000,
      conversions: 310,
      conversionUnit: 'Reserved Evening Tables',
      aov: 2150,
      marginNote: '₹355 CAC per ₹2,150 table'
    },
    {
      id: 'kathe',
      name: 'Kathe Specialty Coffee',
      sector: 'Vegetarian Coffee & Matcha Sanctuary',
      handle: '@kathe.blr',
      instagramUrl: 'https://www.instagram.com/kathe.blr/',
      adSpend: 75000,
      conversions: 540,
      conversionUnit: 'New Regulars (1.9× 30d)',
      aov: 885,
      marginNote: '₹139 first-visit walk-in CAC'
    }
  ]
};

function formatINR(n) {
  return '₹' + Math.round(n).toLocaleString('en-IN');
}

function formatLakhs(n) {
  return n >= 100000 ? '₹' + (n / 100000).toFixed(2) + 'L' : formatINR(n);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_CONFIG);
    const parsed = JSON.parse(raw);
    if (!parsed.brands || parsed.brands.length !== 3) return structuredClone(DEFAULT_CONFIG);
    return { ...structuredClone(DEFAULT_CONFIG), ...parsed };
  } catch {
    return structuredClone(DEFAULT_CONFIG);
  }
}

let state = loadState();

function buildWhatsAppHref(customText) {
  const digits = (state.whatsapp || '').replace(/\D/g, '');
  const msg = encodeURIComponent(
    customText ||
      `Hi ${state.ownerName}, I just reviewed your Brand & Revenue portfolio and would like to discuss our brand.`
  );
  return digits ? `https://wa.me/${digits}?text=${msg}` : `https://wa.me/?text=${msg}`;
}

function syncDynamicMetrics() {
  document.querySelectorAll('[data-owner-name]').forEach((el) => {
    el.textContent = state.ownerName;
  });
  const practiceEl = document.getElementById('mastheadPractice');
  if (practiceEl) practiceEl.textContent = state.ownerPractice;

  const emailHref = `mailto:${state.email}`;
  document.querySelectorAll('[data-email-link]').forEach((el) => {
    el.href = emailHref;
    if (el.dataset.emailText === 'true') el.textContent = state.email;
  });
  document.querySelectorAll('[data-wa-link]').forEach((el) => {
    el.href = buildWhatsAppHref();
  });

  let totalSpend = 0, totalRev = 0, totalConv = 0;
  let maxRev = 1;
  state.brands.forEach((b) => {
    const rev = Number(b.conversions) * Number(b.aov);
    totalSpend += Number(b.adSpend);
    totalRev += rev;
    totalConv += Number(b.conversions);
    if (rev > maxRev) maxRev = rev;
  });
  const blended = totalSpend > 0 ? (totalRev / totalSpend).toFixed(2) : '0.00';

  const figRev = document.getElementById('figTotalRev');
  const figRoas = document.getElementById('figBlendedRoas');
  const figSpend = document.getElementById('figSpendNote');
  if (figRev) figRev.textContent = `${formatLakhs(totalRev)}/mo`;
  if (figRoas) figRoas.textContent = `${blended}× blended · ${totalConv.toLocaleString('en-IN')} orders`;
  if (figSpend) figSpend.textContent = `${blended}× return on ${formatLakhs(totalSpend)} Meta spend`;

  // Update each brand card econ strip & ratio bar
  state.brands.forEach((b) => {
    const rev = b.conversions * b.aov;
    const roas = b.adSpend > 0 ? (rev / b.adSpend).toFixed(2) : '0.00';
    const spendPct = rev > 0 ? Math.max(8, Math.min(45, Math.round((b.adSpend / rev) * 100))) : 20;

    const revEl = document.querySelector(`[data-brand-rev="${b.id}"]`);
    const roasEl = document.querySelector(`[data-brand-roas="${b.id}"]`);
    const spendNoteEl = document.querySelector(`[data-brand-spend-note="${b.id}"]`);
    const convEl = document.querySelector(`[data-brand-conv="${b.id}"]`);
    const aovEl = document.querySelector(`[data-brand-aov="${b.id}"]`);
    const marginEl = document.querySelector(`[data-brand-margin="${b.id}"]`);
    const ratioSpendEl = document.querySelector(`[data-ratio-spend="${b.id}"]`);
    const ratioLabelEl = document.querySelector(`[data-ratio-label="${b.id}"]`);
    const idxMetricEl = document.querySelector(`[data-idx-metric="${b.id}"]`);

    if (revEl) revEl.textContent = `${formatINR(rev)}/mo`;
    if (roasEl) roasEl.textContent = `${roas}×`;
    if (spendNoteEl) spendNoteEl.textContent = `${formatINR(b.adSpend)} spend`;
    if (convEl) convEl.textContent = b.conversions.toLocaleString('en-IN');
    if (aovEl) aovEl.textContent = formatINR(b.aov);
    if (marginEl) marginEl.textContent = b.marginNote;
    if (ratioSpendEl) ratioSpendEl.style.width = `${spendPct}%`;
    if (ratioLabelEl) ratioLabelEl.textContent = `Spend ${formatLakhs(b.adSpend)}  →  Gross ${formatLakhs(rev)} (${roas}×)`;
    if (idxMetricEl) idxMetricEl.textContent = `${formatLakhs(rev)}/mo · ${roas}×`;
  });

  // Update visual chart
  const chartMount = document.getElementById('ledgerChartMount');
  if (chartMount) {
    chartMount.innerHTML = state.brands.map((b) => {
      const rev = b.conversions * b.aov;
      const roas = b.adSpend > 0 ? (rev / b.adSpend).toFixed(2) : '0.00';
      const revW = Math.max(20, Math.round((rev / maxRev) * 100));
      const spendW = Math.max(8, Math.round((b.adSpend / maxRev) * 100));
      return `<div class="lc-row">
        <div class="lc-brand">${escapeHtml(b.name)}<small>${escapeHtml(b.handle)}</small></div>
        <div class="lc-bars">
          <div class="lc-bar-line"><div class="lc-bar-spend" style="width:${spendW}%"></div><span class="lc-val">${formatINR(b.adSpend)} spend</span></div>
          <div class="lc-bar-line"><div class="lc-bar-rev" style="width:${revW}%"></div><span class="lc-val">${formatINR(rev)} gross</span></div>
        </div>
        <div class="lc-roas">${roas}× ROAS</div>
      </div>`;
    }).join('');
  }

  // Update ledger table
  const ledgerWrap = document.getElementById('ledgerTableMount');
  if (ledgerWrap) {
    const rows = state.brands.map((b) => {
      const rev = b.conversions * b.aov;
      const roas = b.adSpend > 0 ? (rev / b.adSpend).toFixed(2) : '0.00';
      return `<tr>
        <td class="tbl-brand"><strong>${escapeHtml(b.name)}</strong><a href="${escapeHtml(b.instagramUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(b.handle)} ↗</a></td>
        <td>${escapeHtml(b.conversionUnit)}</td>
        <td class="num">${formatINR(b.aov)}</td>
        <td class="num">${formatINR(b.adSpend)}</td>
        <td class="num">${b.conversions.toLocaleString('en-IN')}</td>
        <td class="num">${roas}×</td>
        <td class="num">${formatINR(rev)}</td>
      </tr>`;
    }).join('');

    ledgerWrap.innerHTML = `<table class="editorial-table">
      <thead>
        <tr>
          <th>Account</th>
          <th>Conversion Channel</th>
          <th class="num">Unit Value</th>
          <th class="num">Monthly Spend</th>
          <th class="num">Volume</th>
          <th class="num">ROAS</th>
          <th class="num">Monthly Gross</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
      <tfoot>
        <tr>
          <td colspan="3">Combined Monthly Portfolio Model (3 Bengaluru Accounts)</td>
          <td class="num">${formatINR(totalSpend)}</td>
          <td class="num">${totalConv.toLocaleString('en-IN')}</td>
          <td class="num">${blended}×</td>
          <td class="num">${formatINR(totalRev)}</td>
        </tr>
      </tfoot>
    </table>`;
  }
}

/* PROOF GALLERY FILTER TABS */
function initFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.proof-card');
  if (!tabs.length) return;

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      tabs.forEach((t) => {
        t.classList.toggle('active', t === btn);
        t.setAttribute('aria-pressed', t === btn ? 'true' : 'false');
      });
      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.hidden = !show;
        if (filter !== 'all') {
          card.classList.remove('is-featured');
        } else if (card.dataset.defaultFeatured === 'true') {
          card.classList.add('is-featured');
        }
      });
    });
  });
}

/* ZERO-DEPENDENCY FULLSCREEN LIGHTBOX */
function initLightbox() {
  const modal = document.getElementById('lightbox');
  const imgEl = document.getElementById('lbImage');
  const badgeEl = document.getElementById('lbBadge');
  const capEl = document.getElementById('lbCaption');
  const cntEl = document.getElementById('lbCounter');
  const closeBtn = document.getElementById('lbClose');
  const prevBtn = document.getElementById('lbPrev');
  const nextBtn = document.getElementById('lbNext');
  if (!modal || !imgEl) return;

  let items = [];
  let activeIdx = 0;

  function buildList() {
    items = [];
    document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
      if (el.closest('[hidden]')) return;
      items.push({
        src: el.dataset.lightboxSrc,
        badge: el.dataset.lightboxBadge || '',
        caption: el.dataset.lightboxCaption || ''
      });
    });
  }

  function showAt(i) {
    if (!items.length) return;
    activeIdx = (i + items.length) % items.length;
    const it = items[activeIdx];
    imgEl.src = it.src;
    imgEl.alt = it.caption || it.badge;
    badgeEl.textContent = it.badge;
    capEl.textContent = it.caption;
    cntEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  }

  function openFor(target) {
    buildList();
    const src = target.dataset.lightboxSrc;
    const found = items.findIndex((it) => it.src === src && it.caption === (target.dataset.lightboxCaption || ''));
    showAt(found >= 0 ? found : 0);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function close() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const trig = e.target.closest('[data-lightbox-src]');
    if (trig) {
      e.preventDefault();
      openFor(trig);
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showAt(activeIdx - 1); });
  if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showAt(activeIdx + 1); });
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.id === 'lbStage') close();
  });

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') showAt(activeIdx - 1);
    if (e.key === 'ArrowRight') showAt(activeIdx + 1);
  });
}

/* WHATSAPP BRIEF COMPOSER */
function initBriefForm() {
  const form = document.getElementById('whatsappBriefForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bfName').value.trim();
    const handle = document.getElementById('bfHandle').value.trim();
    const goal = document.getElementById('bfGoal').value.trim();
    const lines = [
      `Hi ${state.ownerName}, I reviewed your portfolio.`,
      name ? `Name: ${name}` : '',
      handle ? `Brand / IG: ${handle}` : '',
      goal ? `Focus: ${goal}` : ''
    ].filter(Boolean);
    window.open(buildWhatsAppHref(lines.join('\n')), '_blank', 'noopener,noreferrer');
  });
}

/* OWNER-ONLY STUDIO DRAWER (?edit=1 or Shift+E) */
function openStudio() {
  document.getElementById('edName').value = state.ownerName;
  document.getElementById('edEmail').value = state.email;
  document.getElementById('edWa').value = state.whatsapp || '';
  document.getElementById('studioBrandRows').innerHTML = state.brands.map((b, i) => `
    <div class="studio-block">
      <h3>${escapeHtml(b.name)} (${escapeHtml(b.handle)})</h3>
      <div class="studio-grid">
        <label>Monthly Spend (₹)<input type="number" data-b="${i}" data-f="adSpend" value="${b.adSpend}" /></label>
        <label>Monthly Volume<input type="number" data-b="${i}" data-f="conversions" value="${b.conversions}" /></label>
        <label>Unit Value (₹)<input type="number" data-b="${i}" data-f="aov" value="${b.aov}" /></label>
        <label>Margin Note<input type="text" data-b="${i}" data-f="marginNote" value="${escapeHtml(b.marginNote)}" /></label>
      </div>
    </div>`).join('');
  document.getElementById('studioBackdrop').hidden = false;
  document.getElementById('studioDrawer').hidden = false;
}

function closeStudio() {
  document.getElementById('studioBackdrop').hidden = true;
  document.getElementById('studioDrawer').hidden = true;
}

function initOwnerStudio() {
  const closeBtn = document.getElementById('closeStudioBtn');
  const backdrop = document.getElementById('studioBackdrop');
  const saveBtn = document.getElementById('saveStudioBtn');
  const resetBtn = document.getElementById('resetStudioBtn');

  if (closeBtn) closeBtn.addEventListener('click', closeStudio);
  if (backdrop) backdrop.addEventListener('click', closeStudio);

  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      state.ownerName = document.getElementById('edName').value.trim() || DEFAULT_CONFIG.ownerName;
      state.email = document.getElementById('edEmail').value.trim() || DEFAULT_CONFIG.email;
      state.whatsapp = document.getElementById('edWa').value.trim();
      document.querySelectorAll('#studioBrandRows input').forEach((inp) => {
        const bi = Number(inp.dataset.b);
        const f = inp.dataset.f;
        state.brands[bi][f] = f === 'marginNote' ? inp.value.trim() : Math.max(0, Number(inp.value) || 0);
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      syncDynamicMetrics();
      closeStudio();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      state = structuredClone(DEFAULT_CONFIG);
      syncDynamicMetrics();
      closeStudio();
    });
  }

  if (new URLSearchParams(window.location.search).get('edit') === '1') openStudio();
  document.addEventListener('keydown', (e) => {
    if (e.shiftKey && e.key.toLowerCase() === 'e' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      openStudio();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  syncDynamicMetrics();
  initFilters();
  initLightbox();
  initBriefForm();
  initOwnerStudio();
});
