const STORAGE_KEY = 'harsh_bharadwaj_editorial_v2';

const DEFAULT_CONFIG = {
  ownerName: 'Harsh Bharadwaj',
  ownerPractice: 'Brand Strategy & Commercial Growth',
  email: 'harsh@harshbharadwaj.com',
  whatsapp: '',
  brands: [
    {
      id: 'amintiri',
      name: 'Amintiri',
      sector: 'Patisserie & Celebration Cakes',
      handle: '@amintiriindia',
      instagramUrl: 'https://www.instagram.com/amintiriindia/',
      locations: 'Museum Road · HSR Layout · amintiri.in',
      layout: 'spread-photo-left',
      image: (window.__EMBEDDED_IMAGES__ && window.__EMBEDDED_IMAGES__.amintiri) || './assets/amintiri.jpg',
      caption: 'Fig. 01 — Signature high-ticket SKUs: Chocolate Pistachio Kunafa (₹1,540), Lotus Biscoff Pull-Up (₹1,540), Viral London Chocolate (₹2,310).',
      mandate: 'Moving high-ticket celebration cake buyers off 25% commission apps and onto direct web checkout.',
      context: 'Celebration cakes carry high urgency and strong order values, yet most patisseries surrender nearly a quarter of top-line revenue and every buyer phone number to food delivery aggregators.',
      vision: 'Establish Amintiri as Bengaluru’s default celebration centerpiece rather than another dessert kitchen discounting on aggregator carousels.',
      network: 'Built a 7 km warm viewer and DM engager pool around recognizable Bengaluru hosting, anniversary, and gifting moments across Museum Road and HSR.',
      adSpend: 145000,
      conversions: 460,
      conversionUnit: 'Direct Web & DM Orders',
      aov: 1780,
      marginNote: '~₹1.96L/mo retained vs. 24% app cut',
      plays: [
        {
          title: 'Occasion-led hooks over studio cake turntables',
          detail: 'Replaced sterile catalog clips with real Bengaluru gifting moments: 11 PM forgotten-anniversary rescues, founder milestone cakes, and Sunday dinner-host tables built around Pull-Up and Pistachio Kunafa cakes.'
        },
        {
          title: 'Warm-pool retargeting straight to amintiri.in',
          detail: 'Served SKU-matched Meta conversion ads exclusively to 50%+ local video viewers and Instagram engagers within delivery radius, capturing the full ₹1,780 basket directly.'
        },
        {
          title: '45-day repeat gifting & festive cohorts',
          detail: 'Segmented past celebration buyers into custom Meta cohorts ahead of festive and corporate gifting windows with Macaron boxes and Pistachio Kunafa Brownie loaves (₹670–₹1,520).'
        }
      ]
    },
    {
      id: 'trippygoat',
      name: 'Trippy Goat Cafe & Wine Bar',
      sector: 'Specialty Coffee & Wine Bar',
      handle: '@trippygoatcafe',
      instagramUrl: 'https://www.instagram.com/trippygoatcafe/',
      locations: 'Ashok Nagar / MG Road · Cunningham Rd · RMZ Ecoworld',
      layout: 'spread-photo-right',
      image: (window.__EMBEDDED_IMAGES__ && window.__EMBEDDED_IMAGES__.trippygoat) || './assets/trippy-goat.jpg',
      caption: 'Fig. 02 — Daypart unit-economics shift: South Indian manual pour-overs by day (₹240) transitioning into evening wine & small-plates tables (₹2,150 avg).',
      mandate: 'Shifting post-5 PM capacity from single-coffee laptop sessions to high-margin wine and dining tables.',
      context: 'A hybrid specialty coffee house and wine bar lives on its evening transition. Generic cafe reels fill prime evening seats with ₹250 four-hour laptop sitters while wine inventory sits untouched.',
      vision: 'Honor Western Ghats farm-to-cup coffee craft by day while building an unpretentious, conversational evening wine culture after dusk.',
      network: 'Separated two distinct local circles: weekday CBD and Bellandur specialty coffee regulars, and Thursday-to-Sunday wine-and-small-plates social groups.',
      adSpend: 110000,
      conversions: 310,
      conversionUnit: 'Reserved Evening & Tasting Tables',
      aov: 2150,
      marginNote: '₹355 cost per ₹2,150 evening table',
      plays: [
        {
          title: 'The 5 PM daypart creative split',
          detail: 'Built separate editorial tracks for daytime estate-brew purists and evening diners, stripping sommelier stiffness out of wine content so younger Bengaluru groups ordered bottles comfortably.'
        },
        {
          title: 'Click-to-DM wine tasting & table funnels',
          detail: 'Ran Wednesday-to-Saturday Meta DM booking campaigns within 4 km of Ashok Nagar and RMZ Ecoworld around wine-tasting pop-ups and weekend dinner tables.'
        },
        {
          title: 'Courtyard & Sunday brunch community loops',
          detail: 'Turned weekend courtyard regulars and pet-friendly brunch tables into recurring organic distribution nodes whose tagged stories seeded local lookalike pools each week.'
        }
      ]
    },
    {
      id: 'kathe',
      name: 'Kathe Specialty Coffee',
      sector: 'Vegetarian Coffee & Matcha Sanctuary',
      handle: '@kathe.blr',
      instagramUrl: 'https://www.instagram.com/kathe.blr/',
      locations: 'HSR Layout (27th Main) · Basavanagudi (Gandhi Bazaar)',
      layout: 'spread-photo-left',
      image: (window.__EMBEDDED_IMAGES__ && window.__EMBEDDED_IMAGES__.kathe) || './assets/kathe.jpg',
      caption: 'Fig. 03 — Neighborhood ritual anchors: Iced Matcha Cloud (₹259), Spanish Latte (₹249), and made-to-order croissants across HSR & Basavanagudi.',
      mandate: 'Compounding ₹139 hyperlocal first visits into twice-a-month neighborhood coffee and matcha regulars.',
      context: 'In cafe-saturated HSR Layout and heritage Basavanagudi, one-off curiosity visits never pay back ad spend. Because “Kathe” means story in Kannada, we built neighborhood ritual stories engineered for 30-day repeat frequency.',
      vision: 'Own the unhurried third place between home and office from 8 AM to 11 PM across two distinct Bengaluru neighborhoods.',
      network: 'Wove HSR founders and remote designers together with Basavanagudi students and readers through regular-led corner-table vignettes.',
      adSpend: 75000,
      conversions: 540,
      conversionUnit: 'Tracked New Regulars (1.9x 30d visits)',
      aov: 885,
      marginNote: '₹139 first-visit walk-in CAC',
      plays: [
        {
          title: '“Kathe” corner-table micro-stories',
          detail: 'Filmed calm documentary vignettes around why regulars return to the same table on HSR 27th Main and near Gandhi Bazaar, earning organic shares inside local peer circles.'
        },
        {
          title: 'Dayparted 2.5 km matcha & bake pairings',
          detail: 'Scheduled pin-drop ads strictly ahead of morning work blocks (7:30–10:30 AM) and afternoon slumps (3:30–6:00 PM), pairing Iced Matcha Cloud or Spanish Latte with fresh croissants (₹465 avg check).'
        },
        {
          title: 'Branch reservation & 30-day habit retargeting',
          detail: 'Directed remote-work and weekend groups to kathecoffeeblr.in’s branch reservation form while re-engaging first-time visitors on weekday mornings (₹465 check × 1.9 visits = ₹885 30-day value).'
        }
      ]
    }
  ]
};

const ROMANS = ['I', 'II', 'III', 'IV'];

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
    // Preserve runtime image URIs
    parsed.brands.forEach((b, i) => {
      b.image = DEFAULT_CONFIG.brands[i].image;
      b.layout = DEFAULT_CONFIG.brands[i].layout;
    });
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

function renderAll() {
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

  // Aggregate figures
  let totalSpend = 0;
  let totalRev = 0;
  let totalConv = 0;

  state.brands.forEach((b) => {
    totalSpend += Number(b.adSpend);
    totalRev += Number(b.conversions) * Number(b.aov);
    totalConv += Number(b.conversions);
  });

  const blendedRoas = totalSpend > 0 ? (totalRev / totalSpend).toFixed(2) : '0.00';

  const figRev = document.getElementById('figTotalRev');
  const figRoas = document.getElementById('figBlendedRoas');
  const figSpend = document.getElementById('figSpendNote');
  const figConv = document.getElementById('figTotalConv');

  if (figRev) figRev.textContent = `${formatLakhs(totalRev)}/mo`;
  if (figRoas) figRoas.textContent = `${blendedRoas}×`;
  if (figSpend) figSpend.textContent = `On ${formatLakhs(totalSpend)} monthly Meta spend`;
  if (figConv) figConv.textContent = totalConv.toLocaleString('en-IN');

  // Render 3 Editorial Chapters
  const workContainer = document.getElementById('workChapters');
  if (workContainer) {
    workContainer.innerHTML = state.brands
      .map((b, idx) => {
        const rev = b.conversions * b.aov;
        const roas = b.adSpend > 0 ? (rev / b.adSpend).toFixed(2) : '0.00';

        const playsRows = b.plays
          .map(
            (p, pIdx) => `
            <div class="spec-row">
              <span class="spec-roman">${ROMANS[pIdx] || pIdx + 1}.</span>
              <h4 class="spec-title">${escapeHtml(p.title)}</h4>
              <p class="spec-detail">${escapeHtml(p.detail)}</p>
            </div>`
          )
          .join('');

        return `
        <article class="case-chapter" id="brand-${escapeHtml(b.id)}">
          <header class="chapter-head">
            <span class="chapter-idx">0${idx + 1} / 03</span>
            <div class="chapter-title-block">
              <h3 class="chapter-brand">${escapeHtml(b.name)}</h3>
              <p class="chapter-sub">${escapeHtml(b.sector)} — ${escapeHtml(b.locations)}</p>
            </div>
            <div class="chapter-handle-col">
              <a href="${escapeHtml(b.instagramUrl)}" target="_blank" rel="noopener noreferrer" class="handle-link">${escapeHtml(b.handle)} ↗</a>
            </div>
          </header>

          <div class="chapter-spread ${escapeHtml(b.layout)}">
            <figure class="chapter-figure">
              <div class="chapter-photo-frame" data-img-key="${escapeHtml(b.id)}" style="background-image: url('${b.image}')"></div>
              <figcaption class="chapter-figcaption">${escapeHtml(b.caption)}</figcaption>
            </figure>

            <div class="chapter-brief">
              <h4 class="chapter-mandate">${escapeHtml(b.mandate)}</h4>
              <p class="chapter-context">${escapeHtml(b.context)}</p>

              <div class="chapter-notes">
                <div class="note-pair">
                  <strong>Brand Vision</strong>
                  <p>${escapeHtml(b.vision)}</p>
                </div>
                <div class="note-pair">
                  <strong>Network Built</strong>
                  <p>${escapeHtml(b.network)}</p>
                </div>
              </div>

              <div class="chapter-econ" aria-label="Commercial metrics">
                <div class="econ-cell">
                  <span>Ad-Driven Revenue</span>
                  <strong>${formatINR(rev)}/mo</strong>
                  <small>${escapeHtml(b.marginNote)}</small>
                </div>
                <div class="econ-cell">
                  <span>Return / Spend</span>
                  <strong>${roas}× ROAS</strong>
                  <small>${formatINR(b.adSpend)} monthly Meta spend</small>
                </div>
                <div class="econ-cell">
                  <span>Monthly Volume</span>
                  <strong>${b.conversions.toLocaleString('en-IN')}</strong>
                  <small>${escapeHtml(b.conversionUnit)}</small>
                </div>
                <div class="econ-cell">
                  <span>Unit Value</span>
                  <strong>${formatINR(b.aov)}</strong>
                  <small>Menu / 30-day guest value</small>
                </div>
              </div>
            </div>
          </div>

          <div class="plays-spec">
            <div class="plays-spec-label">
              <span class="meta-label">Commercial Execution</span>
              <strong>How the network monetized</strong>
            </div>
            <div class="plays-spec-list">
              ${playsRows}
            </div>
          </div>
        </article>`;
      })
      .join('');
  }

  // Render Ledger Table
  const ledgerWrap = document.getElementById('ledgerTableMount');
  if (ledgerWrap) {
    const rows = state.brands
      .map((b) => {
        const rev = b.conversions * b.aov;
        const roas = b.adSpend > 0 ? (rev / b.adSpend).toFixed(2) : '0.00';
        return `<tr>
          <td class="tbl-brand">
            <strong>${escapeHtml(b.name)}</strong>
            <a href="${escapeHtml(b.instagramUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(b.handle)} ↗</a>
          </td>
          <td>${escapeHtml(b.conversionUnit)}</td>
          <td class="num">${formatINR(b.aov)}</td>
          <td class="num">${formatINR(b.adSpend)}</td>
          <td class="num">${b.conversions.toLocaleString('en-IN')}</td>
          <td class="num">${roas}×</td>
          <td class="num">${formatINR(rev)}</td>
        </tr>`;
      })
      .join('');

    ledgerWrap.innerHTML = `<table class="editorial-table">
      <thead>
        <tr>
          <th>Account</th>
          <th>Monetization Mechanism</th>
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
          <td class="num">${blendedRoas}×</td>
          <td class="num">${formatINR(totalRev)}</td>
        </tr>
      </tfoot>
    </table>`;
  }
}

/* WHATSAPP QUICK-BRIEF COMPOSER */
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

/* OWNER-ONLY STUDIO DRAWER (Triggered via ?edit=1 or Shift+E so clients never see template buttons) */
function openStudio() {
  document.getElementById('edName').value = state.ownerName;
  document.getElementById('edEmail').value = state.email;
  document.getElementById('edWa').value = state.whatsapp || '';

  document.getElementById('studioBrandRows').innerHTML = state.brands
    .map(
      (b, i) => `
      <div class="studio-block">
        <h3>${escapeHtml(b.name)} (${escapeHtml(b.handle)})</h3>
        <div class="studio-grid">
          <label>Monthly Spend (₹)<input type="number" data-b="${i}" data-f="adSpend" value="${b.adSpend}" /></label>
          <label>Monthly Volume<input type="number" data-b="${i}" data-f="conversions" value="${b.conversions}" /></label>
          <label>Unit Value (₹)<input type="number" data-b="${i}" data-f="aov" value="${b.aov}" /></label>
          <label>Margin Note<input type="text" data-b="${i}" data-f="marginNote" value="${escapeHtml(b.marginNote)}" /></label>
        </div>
      </div>`
    )
    .join('');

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

      document.querySelectorAll('#studioBrandRows input[data-b]').forEach((inp) => {
        const idx = Number(inp.dataset.b);
        const f = inp.dataset.f;
        state.brands[idx][f] = f === 'marginNote' ? inp.value.trim() : Math.max(0, Number(inp.value) || 0);
      });

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {}
      renderAll();
      closeStudio();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
      state = structuredClone(DEFAULT_CONFIG);
      renderAll();
      closeStudio();
    });
  }

  // Secret owner shortcut: Shift + E or ?edit=1 in URL
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.shiftKey && e.key.toLowerCase() === 'e') {
      e.preventDefault();
      openStudio();
    }
  });

  if (window.location.search.includes('edit=1')) {
    openStudio();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderAll();
  initBriefForm();
  initOwnerStudio();
});
