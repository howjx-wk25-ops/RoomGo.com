document.addEventListener('DOMContentLoaded', () => {
  // RoomGo custom dialog system: replaces browser-native alert/confirm popups.
  const roomGoDialogLang = () => {
    const raw = (localStorage.getItem('roomgo_lang') || localStorage.getItem('roomgo_lang_v1') || 'en').toLowerCase();
    if (raw.startsWith('zh')) return 'zh-CN';
    if (raw === 'ms' || raw === 'bm' || raw.includes('malay')) return 'ms';
    return 'en';
  };

  function showRoomGoDialog({
  type = 'notice',
  tone = 'primary',
  icon = '',
  kicker = '',
  badge = '',
  title = '',
  message = '',
  confirmText = '',
  cancelText = ''
} = {}) {
    const lang = roomGoDialogLang();
    const words = {
      'zh-CN': { ok: '知道了', cancel: '取消', confirm: '确认', success: '操作成功', question: '请确认操作', close: '关闭' },
      en: { ok: 'Got it', cancel: 'Cancel', confirm: 'Confirm', success: 'Completed', question: 'Please confirm', close: 'Close' },
      ms: { ok: 'Faham', cancel: 'Batal', confirm: 'Sahkan', success: 'Berjaya', question: 'Sila sahkan', close: 'Tutup' }
    }[lang];

    return new Promise((resolve) => {
      const old = document.getElementById('roomgoElegantDialog');
      if (old) old.remove();

      const isConfirm = type === 'confirm';
      const isDanger = tone === 'danger';
      const overlay = document.createElement('div');
      overlay.id = 'roomgoElegantDialog';
      overlay.className = 'rg-elegant-overlay';

const cancelSvg = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;

const iconSvg =
  icon === 'cancel'
    ? cancelSvg
    : isDanger
    ? `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`
    : isConfirm
    ? `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`
    : `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

      overlay.innerHTML = `
        <section class="rg-elegant-dialog" role="dialog" aria-modal="true" aria-labelledby="rgElegantTitle" aria-describedby="rgElegantMessage">
          <button class="rg-elegant-x" type="button" aria-label="${words.close}">×</button>
          <div class="rg-elegant-icon ${isDanger ? 'is-danger' : isConfirm ? 'is-question' : 'is-success'}">${iconSvg}</div>
          <div class="rg-elegant-kicker">${kicker || (isConfirm ? 'ROOMGO · CONFIRMATION' : 'ROOMGO · NOTIFICATION')}</div>
          <h2 id="rgElegantTitle"></h2>
          ${badge ? `<div class="rg-elegant-badge" id="rgElegantBadge"></div>` : ''}
          <p id="rgElegantMessage"></p>
          <div class="rg-elegant-actions">
            ${isConfirm ? `<button type="button" class="rg-elegant-btn rg-elegant-secondary" data-result="false">${cancelText || words.cancel}</button>` : ''}
            <button type="button" class="rg-elegant-btn ${isDanger ? 'rg-elegant-danger' : 'rg-elegant-primary'}" data-result="true">${confirmText || (isConfirm ? words.confirm : words.ok)}</button>
          </div>
        </section>`;

      const styleId = 'roomgoElegantDialogStyles';
      if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
          .rg-elegant-overlay{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:22px;background:rgba(10,16,38,.52);backdrop-filter:blur(10px) saturate(135%);-webkit-backdrop-filter:blur(10px) saturate(135%);animation:rgFadeIn .2s ease both}
          .rg-elegant-dialog{position:relative;box-sizing:border-box;width:min(420px,100%);padding:34px 30px 28px;border:1px solid rgba(255,255,255,.95);border-radius:28px;background:radial-gradient(circle at top right,rgba(94,131,174,.14),transparent 55%),linear-gradient(165deg,#ffffff 0%,#f5f8fc 100%);box-shadow:0 28px 80px rgba(20,23,68,.22),0 2px 10px rgba(94,131,174,.08);text-align:center;color:#141744;animation:rgDialogIn .26s cubic-bezier(.22,1,.36,1) both}
          .rg-elegant-x{position:absolute;top:15px;right:15px;width:32px;height:32px;border:1px solid #dfe7f2;border-radius:50%;background:#f7fafe;color:#5E83AE;font-size:20px;line-height:1;display:grid;place-items:center;cursor:pointer;transition:all .16s ease}
          .rg-elegant-x:hover{background:#eaf1f8;color:#141744;transform:rotate(90deg)}
          .rg-elegant-icon{width:60px;height:60px;margin:0 auto 14px;border-radius:20px;display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.85)}
          .rg-elegant-icon.is-success{background:linear-gradient(145deg,#eaf4f0,#d7ebe3);color:#2c6e58}
          .rg-elegant-icon.is-question{background:linear-gradient(145deg,#edf3fa,#dce8f5);color:#5E83AE}
          .rg-elegant-icon.is-danger{background:linear-gradient(145deg,#eef4fa,#dce8f5);color:#5E83AE;border:1px solid rgba(94,131,174,.22);box-shadow:0 8px 20px rgba(94,131,174,.16)}
          .rg-elegant-kicker{margin-bottom:7px;color:#5E83AE;font-size:10.5px;font-weight:800;letter-spacing:2.1px;text-transform:uppercase}
          .rg-elegant-dialog h2{margin:0;color:#141744;font-size:21px;line-height:1.35;font-weight:800;letter-spacing:-.2px}
          .rg-elegant-badge{display:inline-flex;align-items:center;gap:6px;margin-top:11px;padding:5px 13px;border-radius:999px;background:#eef3f9;border:1px solid #d7e3f0;color:#2b4363;font-size:12.5px;font-weight:700;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
          .rg-elegant-dialog p{margin:12px 0 24px;color:#52627a;font-size:13.8px;line-height:1.68;overflow-wrap:anywhere}
          .rg-elegant-actions{display:flex;justify-content:center;gap:11px}
          .rg-elegant-btn{min-width:118px;min-height:44px;padding:0 22px;border-radius:999px;font-size:13.5px;font-weight:750;cursor:pointer;transition:transform .18s ease,box-shadow .18s ease,background .18s ease}
          .rg-elegant-btn:hover{transform:translateY(-1px)}
          .rg-elegant-btn:active{transform:scale(.98)}
          .rg-elegant-primary{border:none;background:linear-gradient(135deg,#5E83AE,#466891);color:#fff;box-shadow:0 8px 20px rgba(94,131,174,.28)}
          .rg-elegant-primary:hover{background:linear-gradient(135deg,#4f729c,#141744);box-shadow:0 11px 24px rgba(94,131,174,.34)}
          .rg-elegant-danger{border:none;background:linear-gradient(135deg,#5E83AE,#44658c);color:#fff;box-shadow:0 8px 20px rgba(94,131,174,.30)}
          .rg-elegant-danger:hover{background:linear-gradient(135deg,#4c6f98,#141744);box-shadow:0 11px 24px rgba(94,131,174,.36)}
          .rg-elegant-secondary{border:1px solid #d5e0ec;background:#ffffff;color:#466282}
          .rg-elegant-secondary:hover{background:#f2f6fb;border-color:#5E83AE;color:#141744}
          @keyframes rgFadeIn{from{opacity:0}to{opacity:1}}
          @keyframes rgDialogIn{from{opacity:0;transform:translateY(12px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}
          @media(max-width:480px){.rg-elegant-dialog{padding:30px 22px 24px;border-radius:24px}.rg-elegant-dialog h2{font-size:19px}.rg-elegant-actions{gap:8px}.rg-elegant-btn{flex:1;min-width:0}}
        `;
        document.head.appendChild(style);
      }

      overlay.querySelector('#rgElegantTitle').textContent = title || (isConfirm ? words.question : words.success);
      if (badge) overlay.querySelector('#rgElegantBadge').textContent = badge;
      overlay.querySelector('#rgElegantMessage').textContent = message;
      document.body.appendChild(overlay);

      const finish = (result) => {
        if (!overlay.isConnected) return;
        overlay.remove();
        document.removeEventListener('keydown', onKeyDown);
        resolve(result);
      };
      const onKeyDown = (event) => {
        if (event.key === 'Escape') finish(false);
      };
      overlay.querySelectorAll('[data-result]').forEach((button) => {
        button.addEventListener('click', () => finish(button.dataset.result === 'true'));
      });
      overlay.querySelector('.rg-elegant-x').addEventListener('click', () => finish(false));
      overlay.addEventListener('click', (event) => {
        if (event.target === overlay) finish(false);
      });
      document.addEventListener('keydown', onKeyDown);
      overlay.querySelector('[data-result="true"]')?.focus();
    });
  }
  window.__ROOMGO_DIALOG__ = showRoomGoDialog;
  const STORAGE_KEYS = {
    FAVOURITES: 'roomgo_favourites_v1',
    RECENTLY_VIEWED: 'roomgo_recently_viewed_v1',
    DISPLAY_STATE: 'roomgo_display_state_v1'
  };

  const NAV_ROUTES = {
    home: 'index.html',
    stays: 'stay.html',
    menu: 'menu.html',
    about: 'about.html',
    contact: 'contact.html'
  };

  // =========================================================
  // 首页搜索栏：原位无打字效果 + 双月日历 / 房间人数浮窗
  // =========================================================
  const homeSearchFormEl = document.getElementById('homeSearchForm');
  if (homeSearchFormEl) {
    homeSearchFormEl.querySelectorAll('.rg-pill-trigger').forEach((el) => el.remove());

    const allInputs = Array.from(homeSearchFormEl.querySelectorAll('input'));
    const dateInput = allInputs[1] || null;
    const guestInput = allInputs[2] || null;

    if (dateInput) {
      dateInput.type = 'text';
      dateInput.readOnly = true;
      dateInput.style.cursor = 'pointer';
    }
    if (guestInput) {
      guestInput.type = 'text';
      guestInput.readOnly = true;
      guestInput.style.cursor = 'pointer';
    }

    let viewYear = 2026;
    let viewMonth = 11;
    let checkInDate = new Date(2026, 11, 12);
    let checkOutDate = new Date(2026, 11, 13);
    let roomsState = [{ adults: 2, children: 0 }];

    function getSearchDict() {
      return TRANSLATIONS[currentLangCode] || TRANSLATIONS.en;
    }

    function formatShortDate(d) {
      const dict = getSearchDict();
      const days = dict.dayNames || TRANSLATIONS.en.dayNames;
      const months = dict.shortMonthNames || TRANSLATIONS.en.shortMonthNames;
      return currentLangCode === 'zh-CN'
        ? `${months[d.getMonth()]}${d.getDate()}日（周${days[d.getDay()]}）`
        : `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}`;
    }

    function syncDateText() {
      if (!dateInput) return;
      if (checkInDate && checkOutDate) {
        dateInput.value = `${formatShortDate(checkInDate)} - ${formatShortDate(checkOutDate)}`;
      } else if (checkInDate) {
        dateInput.value = `${formatShortDate(checkInDate)} - ${getSearchDict().calendarCheckOut}`;
      } else {
        dateInput.value = getSearchDict().calendarCheckInOut;
      }
    }

    function syncGuestText() {
      if (!guestInput) return;
      const totalGuests = roomsState.reduce((sum, r) => sum + r.adults + r.children, 0);
      const roomCount = roomsState.length;
      const dict = getSearchDict();
      const traveler = totalGuests === 1 ? dict.travelerUnit : dict.travelersUnit;
      const room = roomCount === 1 ? dict.roomUnit : dict.roomsUnit;
      guestInput.value = currentLangCode === 'zh-CN'
        ? `${totalGuests}${traveler} · ${roomCount}${room}`
        : `${totalGuests} ${traveler}, ${roomCount} ${room}`;
    }

    function positionPopoverNear(popover, anchorEl, alignRight = false) {
      if (!anchorEl) return;
      const anchorRect = anchorEl.getBoundingClientRect();
      const formRect = homeSearchFormEl.getBoundingClientRect();
      const margin = 12;
      const maxWidth = window.innerWidth - margin * 2;
      popover.style.maxWidth = `${maxWidth}px`;
      const popWidth = Math.min(popover.offsetWidth || (alignRight ? 390 : 680), maxWidth);

      let left = alignRight
        ? anchorRect.right - popWidth
        : anchorRect.left + anchorRect.width / 2 - popWidth / 2;

      left = Math.max(margin, Math.min(left, window.innerWidth - popWidth - margin));
      const top = Math.min(formRect.bottom + 10, window.innerHeight - 360);

      popover.style.left = `${Math.round(left)}px`;
      popover.style.top = `${Math.max(12, Math.round(top))}px`;
    }

    document.querySelectorAll('.rg-date-popover').forEach((el) => el.remove());
    const datePopover = document.createElement('div');
    datePopover.className = 'rg-search-popover rg-date-popover';
    document.body.appendChild(datePopover);

    function isSameDay(a, b) {
      return a && b &&
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate();
    }

    function renderMonthColumn(year, month) {
      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      let cellsHtml = '';
      for (let i = 0; i < firstDay; i++) {
        cellsHtml += `<span></span>`;
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const cur = new Date(year, month, day);
        const isStart = isSameDay(cur, checkInDate);
        const isEnd = isSameDay(cur, checkOutDate);
        const inRange = checkInDate && checkOutDate && cur > checkInDate && cur < checkOutDate;

        const cls = [
          'rg-cal-day',
          (isStart || isEnd) ? 'selected' : '',
          inRange ? 'in-range' : ''
        ].filter(Boolean).join(' ');

        cellsHtml += `<button type="button" class="${cls}" data-ts="${cur.getTime()}">${day}</button>`;
      }

      const dict = getSearchDict();
      const monthNames = dict.monthNames || TRANSLATIONS.en.monthNames;
      const dayNames = dict.dayNames || TRANSLATIONS.en.dayNames;
      return `
        <div>
          <div class="rg-cal-month-title">${monthNames[month]} ${year}</div>
          <div class="rg-cal-weekdays">
            ${dayNames.map((day) => `<span>${day}</span>`).join('')}
          </div>
          <div class="rg-cal-days">${cellsHtml}</div>
        </div>
      `;
    }

    function renderCalendarPopover() {
      const nextMonth = (viewMonth + 1) % 12;
      const nextYear = viewMonth === 11 ? viewYear + 1 : viewYear;

      const dict = getSearchDict();
      datePopover.innerHTML = `
        <div class="rg-cal-header-nav">
          <button type="button" class="rg-cal-nav-btn" id="rgPrevMonthBtn" aria-label="${dict.calendarPrevious}">‹</button>
          <span style="font-size:13px;color:#141744;font-weight:700;">${dict.calendarSelectDates}</span>
          <button type="button" class="rg-cal-nav-btn" id="rgNextMonthBtn" aria-label="${dict.calendarNext}">›</button>
        </div>
        <div class="rg-cal-months-grid">
          ${renderMonthColumn(viewYear, viewMonth)}
          ${renderMonthColumn(nextYear, nextMonth)}
        </div>
      `;

      datePopover.querySelector('#rgPrevMonthBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        viewMonth -= 1;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear -= 1;
        }
        renderCalendarPopover();
      });

      datePopover.querySelector('#rgNextMonthBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        viewMonth += 1;
        if (viewMonth > 11) {
          viewMonth = 0;
          viewYear += 1;
        }
        renderCalendarPopover();
      });

      datePopover.querySelectorAll('.rg-cal-day').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const picked = new Date(Number(btn.dataset.ts));
          if (!checkInDate || (checkInDate && checkOutDate) || picked <= checkInDate) {
            checkInDate = picked;
            checkOutDate = null;
          } else {
            checkOutDate = picked;
          }
          syncDateText();
          renderCalendarPopover();
        });
      });
    }

    document.querySelectorAll('.rg-guest-popover').forEach((el) => el.remove());
    const guestPopover = document.createElement('div');
    guestPopover.className = 'rg-search-popover rg-guest-popover';
    document.body.appendChild(guestPopover);

    function renderGuestPopover() {
      const dict = getSearchDict();
      const roomsHtml = roomsState.map((room, idx) => `
        <div class="rg-room-block">
          <div class="rg-room-head">
            <span>${dict.roomLabel} ${idx + 1}</span>
            ${roomsState.length > 1 ? `<button type="button" class="rg-remove-room" data-remove="${idx}">${dict.removeRoom}</button>` : ''}
          </div>
          <div class="rg-stepper-row">
            <div>
              <div class="rg-stepper-label">${dict.adultsLabel}</div>
            </div>
            <div class="rg-stepper-ctrl">
              <button type="button" class="rg-step-btn" data-idx="${idx}" data-type="adults" data-delta="-1" ${room.adults <= 1 ? 'disabled' : ''}>−</button>
              <span class="rg-step-val">${room.adults}</span>
              <button type="button" class="rg-step-btn" data-idx="${idx}" data-type="adults" data-delta="1" ${room.adults >= 8 ? 'disabled' : ''}>+</button>
            </div>
          </div>
          <div class="rg-stepper-row">
            <div>
              <div class="rg-stepper-label">${dict.childrenLabel}</div>
              <div class="rg-stepper-sub">${dict.childrenAges}</div>
            </div>
            <div class="rg-stepper-ctrl">
              <button type="button" class="rg-step-btn" data-idx="${idx}" data-type="children" data-delta="-1" ${room.children <= 0 ? 'disabled' : ''}>−</button>
              <span class="rg-step-val">${room.children}</span>
              <button type="button" class="rg-step-btn" data-idx="${idx}" data-type="children" data-delta="1" ${room.children >= 6 ? 'disabled' : ''}>+</button>
            </div>
          </div>
        </div>
      `).join('');

      guestPopover.innerHTML = `
        ${roomsHtml}
        ${roomsState.length < 8 ? `<button type="button" class="rg-add-room-btn" id="rgAddRoomBtn">${dict.addRoom}</button>` : ''}
        <div class="rg-guest-footer">
          <span class="rg-group-hint">${dict.groupBookingHint}</span>
          <button type="button" class="rg-done-btn" id="rgGuestDoneBtn">${dict.done}</button>
        </div>
      `;

      guestPopover.querySelectorAll('.rg-step-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const idx = Number(btn.dataset.idx);
          const type = btn.dataset.type;
          const delta = Number(btn.dataset.delta);
          roomsState[idx][type] += delta;
          syncGuestText();
          renderGuestPopover();
        });
      });

      guestPopover.querySelectorAll('.rg-remove-room').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const idx = Number(btn.dataset.remove);
          roomsState.splice(idx, 1);
          syncGuestText();
          renderGuestPopover();
        });
      });

      const addRoomBtn = guestPopover.querySelector('#rgAddRoomBtn');
      if (addRoomBtn) {
        addRoomBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          roomsState.push({ adults: 1, children: 0 });
          syncGuestText();
          renderGuestPopover();
        });
      }

      guestPopover.querySelector('#rgGuestDoneBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        guestPopover.classList.remove('open');
      });
    }

    const dateBox = dateInput ? (dateInput.closest('.search-field') || dateInput.parentElement) : null;
    const guestBox = guestInput ? (guestInput.closest('.search-field') || guestInput.parentElement) : null;

    if (dateBox) {
      dateBox.classList.add('rg-no-caret');
      dateBox.style.cursor = 'pointer';
      dateBox.addEventListener('mousedown', (e) => {
        if (e.target === dateInput) e.preventDefault();
      });
      dateBox.addEventListener('click', (e) => {
        e.stopPropagation();
        guestPopover.classList.remove('open');
        const willOpen = !datePopover.classList.contains('open');
        datePopover.classList.toggle('open', willOpen);
        if (willOpen) {
          renderCalendarPopover();
          positionPopoverNear(datePopover, dateBox, false);
        }
      });
    }

    if (guestBox) {
      guestBox.classList.add('rg-no-caret');
      guestBox.style.cursor = 'pointer';
      guestBox.addEventListener('mousedown', (e) => {
        if (e.target === guestInput) e.preventDefault();
      });
      guestBox.addEventListener('click', (e) => {
        e.stopPropagation();
        datePopover.classList.remove('open');
        const willOpen = !guestPopover.classList.contains('open');
        guestPopover.classList.toggle('open', willOpen);
        if (willOpen) {
          renderGuestPopover();
          positionPopoverNear(guestPopover, guestBox, true);
        }
      });
    }

    const repositionOpenPopovers = () => {
      if (datePopover.classList.contains('open') && dateBox) {
        positionPopoverNear(datePopover, dateBox, false);
      }
      if (guestPopover.classList.contains('open') && guestBox) {
        positionPopoverNear(guestPopover, guestBox, true);
      }
    };

    window.addEventListener('resize', repositionOpenPopovers);
    window.addEventListener('scroll', repositionOpenPopovers, { passive: true });

    document.addEventListener('click', (e) => {
      const clickedInside =
        homeSearchFormEl.contains(e.target) ||
        datePopover.contains(e.target) ||
        guestPopover.contains(e.target);
      if (!clickedInside) {
        datePopover.classList.remove('open');
        guestPopover.classList.remove('open');
      }
    });

    window.addEventListener('roomgo:langchange', () => {
      syncDateText();
      syncGuestText();
      if (datePopover.classList.contains('open')) renderCalendarPopover();
      if (guestPopover.classList.contains('open')) renderGuestPopover();
    });
  }

  const HOTELS_DATA = [
    {
      id: 'silverscape-melaka',
      name: 'Silverscape Sea View',
      fullName: 'Silverscape Residence Sea View Melaka by Stayrene',
      city: 'Melaka',
      locationLabel: 'Malaysia, Melaka · Sea View',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
      score: '7.3',
      scoreLabel: 'Okay',
      reviewsCount: '56 guest reviews',
      shortDesc: 'Two-bedroom sea view apartment with balcony, living room, kitchen & 2 queen beds. Ideal for coastal weekend stays.',
      specs: 'Two-bedroom apartment with balcony · 1 fully rented apartment · 2 bedrooms · 1 living room · 2 bathrooms · 1 kitchen · 71 m² · 2 queen beds',
      urgency: 'There is only one option left for this price',
      stayMeta: '3 nights, 2 adults',
      distance: '145 KM',
      temp: '31°C',
      price: 'MYR 527',
      taxNote: 'Additional fees may apply',
      defaultLiked: true,
      defaultReviewed: true,
      latestReview: '“海景阳台视野很棒，适合家庭短途入住，楼下餐饮方便。” — Aisyah R.'
    },
    {
      id: 'jomstay-sunway-ipoh',
      name: 'Sunway Onsen Suites',
      fullName: 'JOMSTAY Sunway Onsen Suites Ipoh - Lost World of Tambun Ipoh Waterpark',
      city: 'Ipoh',
      locationLabel: 'Malaysia, Ipoh · Tambun',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
      score: '9.1',
      scoreLabel: 'Excellent',
      reviewsCount: '389 guest reviews',
      shortDesc: 'Studio suite with balcony steps from hot springs & waterpark. Relaxing mountain-valley getaway with family perks.',
      specs: 'Studio apartment · with balcony · 1 whole studio apartment · 1 bathroom · 1 kitchen · 51 m² · 2 beds (1 double bed, 1 Japanese-style mattress)',
      urgency: 'There is only one option left for this price',
      stayMeta: '3 nights, 2 adults',
      distance: '205 KM',
      temp: '29°C',
      price: 'MYR 1219',
      taxNote: 'Additional fees may apply',
      defaultLiked: true,
      defaultReviewed: true,
      latestReview: '“紧邻水上乐园与温泉，泳池干净，带娃出行体验极佳。” — Daniel Tan'
    },
    {
      id: 'klcc-skyline-suite',
      name: 'Pavilion KL Skyline',
      fullName: 'Pavilion Suites KL Skyline Residence by RoomGo',
      city: 'Kuala Lumpur',
      locationLabel: 'Malaysia, Kuala Lumpur · Bukit Bintang',
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80',
      score: '9.4',
      scoreLabel: 'Superb',
      reviewsCount: '642 guest reviews',
      shortDesc: 'Executive skyline suite with panoramic city views, lounge access & fast rail links right outside the lobby.',
      specs: 'Executive city suite · 1 king bed · Skyline lounge · 64 m² · High-speed Wi-Fi & rain shower',
      urgency: '2 rooms left at member rate',
      stayMeta: '2 nights, 2 adults',
      distance: '12 KM',
      temp: '30°C',
      price: 'MYR 890',
      taxNote: 'Includes city tax & late checkout option',
      defaultLiked: false,
      defaultReviewed: false,
      latestReview: '“步行可达双子塔与商圈，夜景观赏度很高，隔音出色。” — Mei Ling'
    },
    {
      id: 'penang-hill-heritage',
      name: 'George Town Villa',
      fullName: 'George Town Heritage Courtyard Villa & Spa',
      city: 'Penang',
      locationLabel: 'Malaysia, Penang · George Town',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80',
      score: '8.9',
      scoreLabel: 'Fabulous',
      reviewsCount: '218 guest reviews',
      shortDesc: 'Charming heritage courtyard villa with private garden patio & morning coffee near historic streets.',
      specs: 'Heritage courtyard suite · 1 queen bed · Private garden patio · 58 m² · Complimentary breakfast',
      urgency: 'Free cancellation until 24h before check-in',
      stayMeta: '2 nights, 2 adults',
      distance: '355 KM',
      temp: '31°C',
      price: 'MYR 640',
      taxNote: 'Additional fees may apply',
      defaultLiked: false,
      defaultReviewed: false,
      latestReview: '“南洋老宅改建很有格调，早晨鸟鸣与庭院咖啡让人放松。” — Farhan Z.'
    },
    {
      id: 'langkawi-azure-bay',
      name: 'Azure Bay Retreat',
      fullName: 'Azure Bay Coastal Suites & Infinity Pool',
      city: 'Langkawi',
      locationLabel: 'Malaysia, Kedah · Pantai Cenang',
      image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=80',
      score: '9.2',
      scoreLabel: 'Superb',
      reviewsCount: '412 guest reviews',
      shortDesc: 'Sunlit coastal suites overlooking turquoise waters with sunset pool deck and tranquil island breeze.',
      specs: 'Oceanfront suite · 1 king bed · Private balcony · 60 m² · Sunset pool & breakfast',
      urgency: 'Limited island promo available',
      stayMeta: '3 nights, 2 adults',
      distance: '480 KM',
      temp: '32°C',
      price: 'MYR 960',
      taxNote: 'Additional fees may apply',
      defaultLiked: false,
      defaultReviewed: false,
      latestReview: '“傍晚泳池边看日落非常治愈，房间干净且服务贴心。” — Nurul H.'
    }
  ];

const MALAYSIA_50_HOTELS = [
    ['kl-1', 'Royale Chulan Kuala Lumpur', 'Kuala Lumpur', '1,001', '8.4', 'RM 188 off', 'RM 266 total', 'RM 654', 'RM 76 nightly', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80'],
    ['kl-2', 'Impiana KLCC Hotel', 'Kuala Lumpur', '1,001', '8.2', 'RM 210 off', 'RM 388 total', 'RM 769', 'RM 118 nightly', 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80'],
    ['kl-3', 'Mandarin Oriental, Kuala Lumpur', 'Kuala Lumpur', '1,097', '9.6', 'Member deal', 'RM 1,420 total', 'RM 1,980', 'RM 473 nightly', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80'],
    ['kl-4', 'Shangri-La Kuala Lumpur', 'Kuala Lumpur', '1,010', '9.4', 'Up to 35% off', 'RM 960 total', 'RM 1,420', 'RM 320 nightly', 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80'],
    ['kl-5', 'Grand Hyatt Kuala Lumpur', 'Kuala Lumpur', '1,009', '9.4', 'City view deal', 'RM 1,180 total', 'RM 1,650', 'RM 393 nightly', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80'],
    ['kl-6', 'Traders Kuala Lumpur', 'Kuala Lumpur', '1,003', '9.2', 'Twin towers view', 'RM 840 total', 'RM 1,260', 'RM 280 nightly', 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80'],
    ['kl-7', 'DoubleTree by Hilton Hotel Kuala Lumpur', 'Kuala Lumpur', '1,053', '9.2', 'Breakfast deal', 'RM 780 total', 'RM 1,140', 'RM 260 nightly', 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80'],
    ['kl-8', 'Hyatt Centric City Centre Kuala Lumpur', 'Kuala Lumpur', '1,339', '9.2', 'Save up to 30%', 'RM 720 total', 'RM 1,030', 'RM 240 nightly', 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80'],
    ['kl-9', 'Hotel Indigo Kuala Lumpur on the Park', 'Kuala Lumpur', '1,919', '9.2', 'Boutique stay', 'RM 690 total', 'RM 980', 'RM 230 nightly', 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80'],
    ['kl-10', 'Grand Millennium Kuala Lumpur', 'Kuala Lumpur', '2,800', '8.7', 'Bukit Bintang deal', 'RM 615 total', 'RM 890', 'RM 205 nightly', 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80'],
    ['png-1', 'Eastern & Oriental Hotel', 'Penang · George Town', '1,002', '9.2', 'Heritage luxury', 'RM 1,680 total', 'RM 2,350', 'RM 560 nightly', 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80'],
    ['png-2', 'Shangri-La Rasa Sayang, Penang', 'Penang · Batu Ferringhi', '1,004', '9.0', 'Beachfront deal', 'RM 1,590 total', 'RM 2,200', 'RM 530 nightly', 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80'],
    ['png-3', 'PARKROYAL Penang Resort', 'Penang · Batu Ferringhi', '22,776', '9.0', 'Family resort deal', 'RM 990 total', 'RM 1,450', 'RM 330 nightly', 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=80'],
    ['png-4', 'JEN Penang Georgetown by Shangri-La', 'Penang · George Town', '11,699', '8.8', 'Central stay deal', 'RM 630 total', 'RM 920', 'RM 210 nightly', 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&w=900&q=80'],
    ['png-5', 'G Hotel Gurney', 'Penang · George Town', '1,001', '9.0', 'Gurney Drive deal', 'RM 810 total', 'RM 1,180', 'RM 270 nightly', 'https://images.unsplash.com/photo-1522798514-97ceb3f822c0?auto=format&fit=crop&w=900&q=80'],
    ['png-6', 'Jazz Hotel Penang', 'Penang · Tanjung Tokong', '13,419', '8.8', 'Sea view deal', 'RM 570 total', 'RM 840', 'RM 190 nightly', 'https://images.unsplash.com/photo-1506059612708-99d6c258160e?auto=format&fit=crop&w=900&q=80'],
    ['png-7', 'Citadines Connect Cecil Georgetown', 'Penang · George Town', '750', '9.0', 'Smart stay deal', 'RM 445 total', 'RM 660', 'RM 148 nightly', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80'],
    ['png-8', 'Lexis Suites Penang', 'Penang · Bayan Lepas', '788', '8.6', 'Private pool deal', 'RM 885 total', 'RM 1,290', 'RM 295 nightly', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80'],
    ['png-9', 'Bayview Beach Resort', 'Penang · Batu Ferringhi', '33,310', '8.5', 'Coastal value', 'RM 495 total', 'RM 760', 'RM 165 nightly', 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80'],
    ['png-10', 'Cheong Fatt Tze - The Blue Mansion', 'Penang · George Town', '542', '9.3', 'Heritage icon', 'RM 1,140 total', 'RM 1,560', 'RM 380 nightly', 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=900&q=80'],
    ['lgk-1', 'The Danna Langkawi', 'Langkawi · Pantai Kok', '1,000', '9.6', 'Luxury island deal', 'RM 2,250 total', 'RM 3,100', 'RM 750 nightly', 'https://images.unsplash.com/photo-1549294413-26f195200c16?auto=format&fit=crop&w=900&q=80'],
    ['lgk-2', 'The Ritz-Carlton, Langkawi', 'Langkawi · Pantai Kok', '890', '9.5', 'Rainforest & sea', 'RM 2,640 total', 'RM 3,600', 'RM 880 nightly', 'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?auto=format&fit=crop&w=900&q=80'],
    ['lgk-3', 'Berjaya Langkawi Resort', 'Langkawi · Burau Bay', '1,004', '8.8', 'Rainforest chalet', 'RM 930 total', 'RM 1,380', 'RM 310 nightly', 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80'],
    ['lgk-4', 'Pelangi Beach Resort & Spa', 'Langkawi · Pantai Cenang', '1,003', '9.2', 'Beachfront promo', 'RM 1,260 total', 'RM 1,780', 'RM 420 nightly', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80'],
    ['lgk-5', 'PARKROYAL Langkawi Resort', 'Langkawi · Pantai Tengah', '3,028', '9.1', 'Sunset pool deal', 'RM 1,050 total', 'RM 1,520', 'RM 350 nightly', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80'],
    ['lgk-6', 'The Bayou Hotel Langkawi', 'Langkawi · Pantai Tengah', '2,474', '9.2', 'Resort stay deal', 'RM 540 total', 'RM 790', 'RM 180 nightly', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80'],
    ['mk-1', 'Swiss-Garden Hotel Melaka', 'Melaka · City Centre', '1,365', '8.3', 'River view deal', 'RM 510 total', 'RM 750', 'RM 170 nightly', 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80'],
    ['mk-2', 'The Shore Hotel & Residences', 'Melaka · Melaka River', '4,918', '7.8', 'Sky pool stay', 'RM 465 total', 'RM 690', 'RM 155 nightly', 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80'],
    ['mk-3', 'Hatten Hotel Melaka', 'Melaka · Bandar Hilir', '6,420', '8.2', 'Heritage walk deal', 'RM 480 total', 'RM 710', 'RM 160 nightly', 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?auto=format&fit=crop&w=900&q=80'],
    ['mk-4', 'Casa del Rio Melaka', 'Melaka · Kota Laksamana', '2,190', '9.1', 'Riverside luxury', 'RM 1,170 total', 'RM 1,620', 'RM 390 nightly', 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=900&q=80'],
    ['iph-1', 'The Banjaran Hotsprings Retreat', 'Ipoh · Tambun', '1,420', '9.5', 'Geothermal wellness', 'RM 2,400 total', 'RM 3,200', 'RM 800 nightly', 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=900&q=80'],
    ['iph-2', 'WEIL Hotel Ipoh', 'Ipoh · City Centre', '3,810', '8.7', 'Foodie hub deal', 'RM 585 total', 'RM 840', 'RM 195 nightly', 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=900&q=80'],
    ['iph-3', 'Travelodge Ipoh', 'Ipoh · Garden City', '2,940', '8.4', 'Central value', 'RM 360 total', 'RM 540', 'RM 120 nightly', 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80'],
    ['iph-4', "Miner's House Ipoh", 'Ipoh · Old Town', '610', '8.6', 'Boutique heritage', 'RM 330 total', 'RM 480', 'RM 110 nightly', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80'],
    ['jb-1', 'Sheraton Johor Bahru', 'Johor Bahru · Central District', '81', '9.2', 'Causeway gateway', 'RM 870 total', 'RM 1,240', 'RM 290 nightly', 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80'],
    ['jb-2', 'DoubleTree by Hilton Hotel Johor Bahru', 'Johor Bahru · Central District', '1,000', '9.0', 'City center deal', 'RM 765 total', 'RM 1,110', 'RM 255 nightly', 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80'],
    ['jb-3', 'Holiday Villa Johor Bahru City Centre', 'Johor Bahru · City Centre', '5,988', '7.7', 'Rooftop pool deal', 'RM 435 total', 'RM 660', 'RM 145 nightly', 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=900&q=80'],
    ['jb-4', 'KSL Hotel & Resort', 'Johor Bahru · Taman Abad', '7,000', '7.8', 'Mall & resort stay', 'RM 390 total', 'RM 590', 'RM 130 nightly', 'https://images.unsplash.com/photo-1562438668-bcf0ca6578f0?auto=format&fit=crop&w=900&q=80'],
    ['jb-5', 'St. Giles Southkey', 'Johor Bahru · Southkey', '1,000', '8.8', 'Southkey stay deal', 'RM 615 total', 'RM 880', 'RM 205 nightly', 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80'],
    ['gnt-1', 'Resorts World Genting - First World Hotel', 'Genting Highlands', '81,046', '7.3', 'Highland value', 'RM 345 total', 'RM 520', 'RM 115 nightly', 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=900&q=80'],
    ['gnt-2', 'Resorts World Genting - Genting SkyWorlds Hotel', 'Genting Highlands', '38,538', '8.3', 'Theme park stay', 'RM 885 total', 'RM 1,260', 'RM 295 nightly', 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80'],
    ['gnt-3', 'Ion Delemon Premier Suites Genting Highlands', 'Genting Highlands', '18,598', '7.9', 'Mountain suite deal', 'RM 420 total', 'RM 630', 'RM 140 nightly', 'https://images.unsplash.com/photo-1587874599537-38a422e19e6a?auto=format&fit=crop&w=900&q=80'],
    ['gnt-4', 'The Yanné, Onsen Hotel', 'Genting Highlands', '1,510', '8.1', 'Onsen retreat deal', 'RM 765 total', 'RM 1,080', 'RM 255 nightly', 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=900&q=80'],
    ['cmr-1', 'The Lakehouse Cameron Highlands', 'Cameron Highlands · Ringlet', '1,820', '9.1', 'English estate stay', 'RM 1,290 total', 'RM 1,780', 'RM 430 nightly', 'https://images.unsplash.com/photo-1501117716987-c8e1ecb2101f?auto=format&fit=crop&w=900&q=80'],
    ['cmr-2', 'Cameron Highlands Resort', 'Cameron Highlands · Tanah Rata', '1,540', '8.9', 'Cool highland deal', 'RM 1,350 total', 'RM 1,860', 'RM 450 nightly', 'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=900&q=80'],
    ['kk-1', 'Shangri-La Rasa Ria, Kota Kinabalu', 'Sabah · Kota Kinabalu', '2,410', '9.3', 'Beach & nature deal', 'RM 1,920 total', 'RM 2,680', 'RM 640 nightly', 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80'],
    ['kk-2', 'Sheraton Kota Kinabalu', 'Sabah · Kota Kinabalu', '1,180', '8.9', 'Harbour view deal', 'RM 855 total', 'RM 1,220', 'RM 285 nightly', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80'],
    ['kk-3', 'Hyatt Regency Kinabalu', 'Sabah · Kota Kinabalu', '3,290', '8.6', 'Kota Kinabalu deal', 'RM 795 total', 'RM 1,140', 'RM 265 nightly', 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80'],
    ['kch-1', 'Hilton Kuching', 'Sarawak · Kuching', '2,650', '8.8', 'Sarawak river deal', 'RM 735 total', 'RM 1,050', 'RM 245 nightly', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80'],
    ['kch-2', 'Riverside Majestic Hotel', 'Sarawak · Kuching', '3,120', '8.2', 'Waterfront stay deal', 'RM 450 total', 'RM 680', 'RM 150 nightly', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80']
  ];

  
  const HOTEL_TRANSLATIONS = {
    'silverscape-melaka': {
      en: {
        name: 'Silverscape Sea View',
        fullName: 'Silverscape Residence Sea View Melaka by Stayrene',
        city: 'Melaka',
        locationLabel: 'Malaysia, Melaka · Sea View',
        shortDesc: 'Two-bedroom sea view apartment with balcony, living room, kitchen & 2 queen beds. Ideal for coastal weekend stays.',
        specs: 'Two-bedroom apartment with balcony · 1 fully rented apartment · 2 bedrooms · 1 living room · 2 bathrooms · 1 kitchen · 71 m² · 2 queen beds',
        urgency: 'There is only one option left for this price',
        taxNote: 'Additional fees may apply',
        latestReview: '“Great sea view from the balcony and ideal for family weekend trips with easy dining nearby.” — Aisyah R.'
      },
      ms: {
        name: 'Silverscape Pemandangan Laut',
        fullName: 'Silverscape Residence Pemandangan Laut Melaka oleh Stayrene',
        city: 'Melaka',
        locationLabel: 'Malaysia, Melaka · Pemandangan Laut',
        shortDesc: 'Pangsapuri dua bilik tidur menghadap laut dengan balkoni, ruang tamu, dapur & 2 katil queen. Sesuai untuk percutian hujung minggu.',
        specs: 'Pangsapuri dua bilik tidur dengan balkoni · 1 unit penuh · 2 bilik tidur · 1 ruang tamu · 2 bilik mandi · 1 dapur · 71 m² · 2 katil queen',
        urgency: 'Hanya satu pilihan lagi pada harga ini',
        taxNote: 'Caj tambahan mungkin dikenakan',
        latestReview: '“Pemandangan laut dari balkoni sangat cantik dan sesuai untuk percutian keluarga hujung minggu.” — Aisyah R.'
      },
      'zh-CN': {
        name: '银禧海景公寓',
        fullName: '马六甲银禧海景居所（Stayrene 精选）',
        city: '马六甲',
        locationLabel: '马来西亚 · 马六甲 · 海景视野',
        shortDesc: '两居室海景公寓，配备阳台、客厅、厨房与两张大床，适合海滨周末度假。',
        specs: '带阳台两居室公寓 · 整套出租 · 2 间卧室 · 1 间客厅 · 2 间浴室 · 1 间厨房 · 71 m² · 2 张大床',
        urgency: '此价格仅剩最后一个房型',
        taxNote: '可能需要支付额外费用',
        latestReview: '“海景阳台视野很棒，适合家庭短途入住，楼下餐饮方便。” — Aisyah R.'
      }
    },
    'jomstay-sunway-ipoh': {
      en: {
        name: 'Sunway Onsen Suites',
        fullName: 'JOMSTAY Sunway Onsen Suites Ipoh - Lost World of Tambun Ipoh Waterpark',
        city: 'Ipoh',
        locationLabel: 'Malaysia, Ipoh · Tambun',
        shortDesc: 'Studio suite with balcony steps from hot springs & waterpark. Relaxing mountain-valley getaway with family perks.',
        specs: 'Studio apartment · with balcony · 1 whole studio apartment · 1 bathroom · 1 kitchen · 51 m² · 2 beds (1 double bed, 1 Japanese-style mattress)',
        urgency: 'There is only one option left for this price',
        taxNote: 'Additional fees may apply',
        latestReview: '“Steps away from the hot springs and waterpark, clean pool and great for families.” — Daniel Tan'
      },
      ms: {
        name: 'Suite Onsen Sunway',
        fullName: 'JOMSTAY Suite Onsen Sunway Ipoh - Taman Tema Air Lost World of Tambun',
        city: 'Ipoh',
        locationLabel: 'Malaysia, Ipoh · Tambun',
        shortDesc: 'Suite studio dengan balkoni berhampiran kolam air panas & taman tema air. Percutian lembah gunung yang menenangkan.',
        specs: 'Pangsapuri studio · dengan balkoni · 1 unit studio penuh · 1 bilik mandi · 1 dapur · 51 m² · 2 katil (1 katil double, 1 tilam gaya Jepun)',
        urgency: 'Hanya satu pilihan lagi pada harga ini',
        taxNote: 'Caj tambahan mungkin dikenakan',
        latestReview: '“Sangat dekat dengan kolam air panas dan taman tema air, bersih dan selesa untuk keluarga.” — Daniel Tan'
      },
      'zh-CN': {
        name: '双威温泉套房',
        fullName: '怡保双威温泉套房（紧邻打扪迷失乐园水上乐园）',
        city: '怡保',
        locationLabel: '马来西亚 · 怡保 · 打扪',
        shortDesc: '带阳台单卧套房，步行可达温泉与水上乐园，山谷环抱，适合家庭放松度假。',
        specs: '单卧套房公寓 · 带阳台 · 整套单卧公寓 · 1 间浴室 · 1 间厨房 · 51 m² · 2 张床（1 张双人床 + 1 张日式床垫）',
        urgency: '此价格仅剩最后一个房型',
        taxNote: '可能需要支付额外费用',
        latestReview: '“紧邻水上乐园与温泉，泳池干净，带娃出行体验极佳。” — Daniel Tan'
      }
    },
    'klcc-skyline-suite': {
      en: {
        name: 'Pavilion KL Skyline',
        fullName: 'Pavilion Suites KL Skyline Residence by RoomGo',
        city: 'Kuala Lumpur',
        locationLabel: 'Malaysia, Kuala Lumpur · Bukit Bintang',
        shortDesc: 'Executive skyline suite with panoramic city views, lounge access & fast rail links right outside the lobby.',
        specs: 'Executive city suite · 1 king bed · Skyline lounge · 64 m² · High-speed Wi-Fi & rain shower',
        urgency: '2 rooms left at member rate',
        taxNote: 'Includes city tax & late checkout option',
        latestReview: '“Walking distance to shopping malls and landmarks with crisp skyline views and quiet rooms.” — Mei Ling'
      },
      ms: {
        name: 'Pavilion KL Skyline',
        fullName: 'Pavilion Suites KL Skyline Residence oleh RoomGo',
        city: 'Kuala Lumpur',
        locationLabel: 'Malaysia, Kuala Lumpur · Bukit Bintang',
        shortDesc: 'Suite eksekutif pemandangan latar langit bandar dengan akses ruang rehat & sambungan rel berhampiran lobi.',
        specs: 'Suite bandar eksekutif · 1 katil king · Ruang rehat aras tinggi · 64 m² · Wi-Fi berkelajuan tinggi & pancuran hujan',
        urgency: '2 bilik berbaki pada kadar ahli',
        taxNote: 'Termasuk cukai bandar & pilihan daftar keluar lewat',
        latestReview: '“Mudah berjalan kaki ke pusat beli-belah dan tarikan utama dengan pemandangan bandar yang menawan.” — Mei Ling'
      },
      'zh-CN': {
        name: '柏威年天际套房',
        fullName: '吉隆坡柏威年天际行政居所（RoomGo 精选）',
        city: '吉隆坡',
        locationLabel: '马来西亚 · 吉隆坡 · 武吉免登',
        shortDesc: '行政天际套房，坐拥全景城市天际线，享行政酒廊礼遇，楼下轨交接驳便捷。',
        specs: '行政城市套房 · 1 张特大床 · 天际酒廊 · 64 m² · 高速 Wi-Fi 与热带雨林花洒',
        urgency: '会员价仅剩 2 间房',
        taxNote: '含城市税费并支持延迟退房申请',
        latestReview: '“步行可达双子塔与商圈，夜景观赏度很高，隔音出色。” — Mei Ling'
      }
    },
    'penang-hill-heritage': {
      en: {
        name: 'George Town Villa',
        fullName: 'George Town Heritage Courtyard Villa & Spa',
        city: 'Penang',
        locationLabel: 'Malaysia, Penang · George Town',
        shortDesc: 'Charming heritage courtyard villa with private garden patio & morning coffee near historic streets.',
        specs: 'Heritage courtyard suite · 1 queen bed · Private garden patio · 58 m² · Complimentary breakfast',
        urgency: 'Free cancellation until 24h before check-in',
        taxNote: 'Additional fees may apply',
        latestReview: '“Restored heritage courtyard full of character, peaceful morning coffee and central location.” — Farhan Z.'
      },
      ms: {
        name: 'Vila George Town',
        fullName: 'Vila & Spa Halaman Warisan George Town',
        city: 'Pulau Pinang',
        locationLabel: 'Malaysia, Pulau Pinang · George Town',
        shortDesc: 'Vila halaman warisan yang menawan dengan taman peribadi & kopi pagi berhampiran jalan bersejarah.',
        specs: 'Suite halaman warisan · 1 katil queen · Taman peribadi · 58 m² · Sarapan percuma',
        urgency: 'Pembatalan percuma sehingga 24 jam sebelum daftar masuk',
        taxNote: 'Caj tambahan mungkin dikenakan',
        latestReview: '“Bangunan warisan yang dipelihara dengan baik, tenang pada waktu pagi dan lokasi strategik.” — Farhan Z.'
      },
      'zh-CN': {
        name: '乔治市庭院别墅',
        fullName: '槟城乔治市南洋庭院别墅与水疗馆',
        city: '槟城',
        locationLabel: '马来西亚 · 槟城 · 乔治市',
        shortDesc: '别致南洋庭院别墅，配私人花园露台与晨间咖啡，邻近历史老街与美食区。',
        specs: '庭院文化套房 · 1 张大床 · 私人花园露台 · 58 m² · 含双人早餐',
        urgency: '入住前 24 小时可免费取消',
        taxNote: '可能需要支付额外费用',
        latestReview: '“南洋老宅改建很有格调，早晨鸟鸣与庭院咖啡让人放松。” — Farhan Z.'
      }
    },
    'langkawi-azure-bay': {
      en: {
        name: 'Azure Bay Retreat',
        fullName: 'Azure Bay Coastal Suites & Infinity Pool',
        city: 'Langkawi',
        locationLabel: 'Malaysia, Kedah · Pantai Cenang',
        shortDesc: 'Sunlit coastal suites overlooking turquoise waters with sunset pool deck and tranquil island breeze.',
        specs: 'Oceanfront suite · 1 king bed · Private balcony · 60 m² · Sunset pool & breakfast',
        urgency: 'Limited island promo available',
        taxNote: 'Additional fees may apply',
        latestReview: '“Sunset by the pool is unforgettable, spotless rooms and warm hospitality.” — Nurul H.'
      },
      ms: {
        name: 'Peranginan Teluk Azure',
        fullName: 'Suite Pesisir Teluk Azure & Kolam Infiniti',
        city: 'Langkawi',
        locationLabel: 'Malaysia, Kedah · Pantai Cenang',
        shortDesc: 'Suite pesisir yang cerah menghadap air biru jernih dengan dek kolam matahari terbenam & bayu pulau.',
        specs: 'Suite tepi laut · 1 katil king · Balkoni peribadi · 60 m² · Kolam matahari terbenam & sarapan',
        urgency: 'Promosi pulau terhad tersedia',
        taxNote: 'Caj tambahan mungkin dikenakan',
        latestReview: '“Pemandangan matahari terbenam di tepi kolam sangat menenangkan, bilik bersih dan layanan mesra.” — Nurul H.'
      },
      'zh-CN': {
        name: '蔚蓝湾海岛度假套房',
        fullName: '兰卡威蔚蓝湾海景套房与无边泳池居所',
        city: '兰卡威',
        locationLabel: '马来西亚 · 吉打 · 珍南海滩',
        shortDesc: '明亮海滨套房坐拥碧蓝海景，设落日泳池露台与舒缓海风，尽享悠闲海岛时光。',
        specs: '一线海景套房 · 1 张特大床 · 私人观景阳台 · 60 m² · 落日泳池与早餐',
        urgency: '限时海岛特惠房源可订',
        taxNote: '可能需要支付额外费用',
        latestReview: '“傍晚泳池边看日落非常治愈，房间干净且服务贴心。” — Nurul H.'
      }
    }
  };

  const CITY_LOCALE_MAP = {
    'Kuala Lumpur': { en: 'Kuala Lumpur', ms: 'Kuala Lumpur', 'zh-CN': '吉隆坡' },
    'Penang · George Town': { en: 'Penang · George Town', ms: 'Pulau Pinang · George Town', 'zh-CN': '槟城 · 乔治市' },
    'Penang · Batu Ferringhi': { en: 'Penang · Batu Ferringhi', ms: 'Pulau Pinang · Batu Ferringhi', 'zh-CN': '槟城 · 峇都丁宜' },
    'Penang · Tanjung Tokong': { en: 'Penang · Tanjung Tokong', ms: 'Pulau Pinang · Tanjung Tokong', 'zh-CN': '槟城 · 丹绒道光' },
    'Penang · Bayan Lepas': { en: 'Penang · Bayan Lepas', ms: 'Pulau Pinang · Bayan Lepas', 'zh-CN': '槟城 · 峇六拜' },
    'Langkawi · Pantai Kok': { en: 'Langkawi · Pantai Kok', ms: 'Langkawi · Pantai Kok', 'zh-CN': '兰卡威 · 郭海滩' },
    'Langkawi · Burau Bay': { en: 'Langkawi · Burau Bay', ms: 'Langkawi · Teluk Burau', 'zh-CN': '兰卡威 · 布劳湾' },
    'Langkawi · Pantai Cenang': { en: 'Langkawi · Pantai Cenang', ms: 'Langkawi · Pantai Cenang', 'zh-CN': '兰卡威 · 珍南海滩' },
    'Langkawi · Pantai Tengah': { en: 'Langkawi · Pantai Tengah', ms: 'Langkawi · Pantai Tengah', 'zh-CN': '兰卡威 · 登加海滩' },
    'Melaka · City Centre': { en: 'Melaka · City Centre', ms: 'Melaka · Pusat Bandar', 'zh-CN': '马六甲 · 市中心' },
    'Melaka · Melaka River': { en: 'Melaka · Melaka River', ms: 'Melaka · Sungai Melaka', 'zh-CN': '马六甲 · 马六甲河畔' },
    'Melaka · Bandar Hilir': { en: 'Melaka · Bandar Hilir', ms: 'Melaka · Bandar Hilir', 'zh-CN': '马六甲 · 怡力区' },
    'Melaka · Kota Laksamana': { en: 'Melaka · Kota Laksamana', ms: 'Melaka · Kota Laksamana', 'zh-CN': '马六甲 · 哥打拉沙马那' },
    'Ipoh · Tambun': { en: 'Ipoh · Tambun', ms: 'Ipoh · Tambun', 'zh-CN': '怡保 · 打扪' },
    'Ipoh · City Centre': { en: 'Ipoh · City Centre', ms: 'Ipoh · Pusat Bandar', 'zh-CN': '怡保 · 市中心' },
    'Ipoh · Garden City': { en: 'Ipoh · Garden City', ms: 'Ipoh · Bandar Taman', 'zh-CN': '怡保 · 花园城' },
    'Ipoh · Old Town': { en: 'Ipoh · Old Town', ms: 'Ipoh · Pekan Lama', 'zh-CN': '怡保 · 旧街场' },
    'Johor Bahru · Central District': { en: 'Johor Bahru · Central District', ms: 'Johor Bahru · Pusat Bandar', 'zh-CN': '新山 · 核心商圈' },
    'Johor Bahru · City Centre': { en: 'Johor Bahru · City Centre', ms: 'Johor Bahru · Pusat Bandar', 'zh-CN': '新山 · 市中心' },
    'Johor Bahru · Taman Abad': { en: 'Johor Bahru · Taman Abad', ms: 'Johor Bahru · Taman Abad', 'zh-CN': '新山 · 世纪花园' },
    'Johor Bahru · Southkey': { en: 'Johor Bahru · Southkey', ms: 'Johor Bahru · Southkey', 'zh-CN': '新山 · 南钥城' },
    'Genting Highlands': { en: 'Genting Highlands', ms: 'Tanah Tinggi Genting', 'zh-CN': '云顶高原' },
    'Cameron Highlands · Ringlet': { en: 'Cameron Highlands · Ringlet', ms: 'Cameron Highlands · Ringlet', 'zh-CN': '金马伦高原 · 玲珑' },
    'Cameron Highlands · Tanah Rata': { en: 'Cameron Highlands · Tanah Rata', ms: 'Cameron Highlands · Tanah Rata', 'zh-CN': '金马伦高原 · 丹那拉打' },
    'Sabah · Kota Kinabalu': { en: 'Sabah · Kota Kinabalu', ms: 'Sabah · Kota Kinabalu', 'zh-CN': '沙巴 · 亚庇' },
    'Sarawak · Kuching': { en: 'Sarawak · Kuching', ms: 'Sarawak · Kuching', 'zh-CN': '砂拉越 · 古晋' }
  };

  const HOTEL_NAME_ZH_MAP = {
    'Royale Chulan Kuala Lumpur': '吉隆坡皇家朱兰酒店',
    'Impiana KLCC Hotel': '吉隆坡城中城英皮亚纳酒店',
    'Mandarin Oriental, Kuala Lumpur': '吉隆坡文华东方酒店',
    'Shangri-La Kuala Lumpur': '吉隆坡香格里拉大酒店',
    'Grand Hyatt Kuala Lumpur': '吉隆坡君悦酒店',
    'Traders Kuala Lumpur': '吉隆坡盛贸饭店',
    'DoubleTree by Hilton Hotel Kuala Lumpur': '吉隆坡希尔顿逸林酒店',
    'Hyatt Centric City Centre Kuala Lumpur': '吉隆坡市中心凯悦尚萃酒店',
    'Hotel Indigo Kuala Lumpur on the Park': '吉隆坡公园英迪格酒店',
    'Grand Millennium Kuala Lumpur': '吉隆坡千禧大酒店',
    'Eastern & Oriental Hotel': '槟城东家酒店（E&O）',
    'Shangri-La Rasa Sayang, Penang': '槟城沙洋香格里拉度假酒店',
    'PARKROYAL Penang Resort': '槟城宾乐雅度假酒店',
    'JEN Penang Georgetown by Shangri-La': '槟城乔治市 JEN 酒店',
    'G Hotel Gurney': '槟城合您 G 酒店',
    'Jazz Hotel Penang': '槟城爵士酒店',
    'Citadines Connect Cecil Georgetown': '乔治市赛斯尔馨乐庭连廊酒店',
    'Lexis Suites Penang': '槟城丽昇套房酒店',
    'Bayview Beach Resort': '槟城海景海滩度假村',
    'Cheong Fatt Tze - The Blue Mansion': '槟城张弼士故居（蓝屋）',
    'The Danna Langkawi': '兰卡威达纳酒店',
    'The Ritz-Carlton, Langkawi': '兰卡威丽思卡尔顿酒店',
    'Berjaya Langkawi Resort': '兰卡威成功度假村',
    'Pelangi Beach Resort & Spa': '兰卡威彩虹海滩水疗度假村',
    'PARKROYAL Langkawi Resort': '兰卡威宾乐雅度假酒店',
    'The Bayou Hotel Langkawi': '兰卡威巴尤酒店',
    'Swiss-Garden Hotel Melaka': '马六甲瑞士花园酒店',
    'The Shore Hotel & Residences': '马六甲岸酒店及公寓',
    'Hatten Hotel Melaka': '马六甲惠胜酒店',
    'Casa del Rio Melaka': '马六甲河畔里约之家酒店',
    'The Banjaran Hotsprings Retreat': '怡保班加兰温泉度假村',
    'WEIL Hotel Ipoh': '怡保威逸酒店',
    'Travelodge Ipoh': '怡保华美达精选酒店',
    "Miner's House Ipoh": '怡保矿工之家精品酒店',
    'Sheraton Johor Bahru': '新山喜来登酒店',
    'DoubleTree by Hilton Hotel Johor Bahru': '新山希尔顿逸林酒店',
    'Holiday Villa Johor Bahru City Centre': '新山市中心假日别墅酒店',
    'KSL Hotel & Resort': '新山 KSL 酒店及度假村',
    'St. Giles Southkey': '新山南钥圣吉尔斯酒店',
    'Resorts World Genting - First World Hotel': '云顶世界第一大酒店',
    'Resorts World Genting - Genting SkyWorlds Hotel': '云顶世界天城世界酒店',
    'Ion Delemon Premier Suites Genting Highlands': '云顶高原永安尊贵套房',
    'The Yanné, Onsen Hotel': '云顶高原雅妮温泉酒店',
    'The Lakehouse Cameron Highlands': '金马伦高原湖畔英式庄园酒店',
    'Cameron Highlands Resort': '金马伦高原度假酒店',
    'Shangri-La Rasa Ria, Kota Kinabalu': '亚庇香格里拉莎利雅度假酒店',
    'Sheraton Kota Kinabalu': '亚庇喜来登酒店',
    'Hyatt Regency Kinabalu': '亚庇凯悦酒店',
    'Hilton Kuching': '古晋希尔顿酒店',
    'Riverside Majestic Hotel': '古晋河滨君乐酒店'
  };

  function translateBadgeText(badge, lang) {
    const raw = String(badge || '').trim();
    if (!raw || lang === 'en') return raw;

    const zhMap = {
      'Member deal': '会员专享价', 'Up to 35% off': '低至 65 折', 'City view deal': '城景特惠',
      'Twin towers view': '双子塔景观特惠', 'Breakfast deal': '含早特惠', 'Save up to 30%': '最高立省 30%',
      'Boutique stay': '精品旅宿', 'Bukit Bintang deal': '武吉免登特惠', 'Heritage luxury': '历史奢华',
      'Beachfront deal': '一线海滩特惠', 'Family resort deal': '亲子度假特惠', 'Central stay deal': '市中心特惠',
      'Gurney Drive deal': '合您海滨特惠', 'Sea view deal': '海景特惠', 'Smart stay deal': '轻享潮宿',
      'Private pool deal': '私人泳池特惠', 'Coastal value': '海岸高性价比', 'Heritage icon': '文物地标',
      'Luxury island deal': '奢华海岛特惠', 'Rainforest & sea': '雨林与海景', 'Rainforest chalet': '雨林木屋',
      'Beachfront promo': '海滨限时促', 'Sunset pool deal': '落日泳池特惠', 'Resort stay deal': '度假村特惠',
      'River view deal': '河景特惠', 'Sky pool stay': '高空泳池居停', 'Heritage walk deal': '古城漫步特惠',
      'Riverside luxury': '河畔奢华', 'Geothermal wellness': '地热康养', 'Foodie hub deal': '美食商圈特惠',
      'Central value': '核心高性价比', 'Boutique heritage': '精品老宅', 'Causeway gateway': '关卡门户特惠',
      'City center deal': '市中心特惠', 'Rooftop pool deal': '顶层泳池特惠', 'Mall & resort stay': '商场度假双享',
      'Southkey stay deal': '南钥商圈特惠', 'Highland value': '高原高性价比', 'Theme park stay': '主题乐园居停',
      'Mountain suite deal': '山景套房特惠', 'Onsen retreat deal': '温泉静谧特惠', 'English estate stay': '英式庄园居停',
      'Cool highland deal': '清凉高原特惠', 'Beach & nature deal': '海滩与自然特惠', 'Harbour view deal': '海港景观特惠',
      'Kota Kinabalu deal': '亚庇精选特惠', 'Sarawak river deal': '砂拉越河畔特惠', 'Waterfront stay deal': '亲水滨江特惠'
    };

    const msMap = {
      'Member deal': 'Tawaran ahli', 'Up to 35% off': 'Diskaun sehingga 35%', 'City view deal': 'Pemandangan bandar',
      'Twin towers view': 'Pemandangan menara berkembar', 'Breakfast deal': 'Termasuk sarapan', 'Save up to 30%': 'Jimat sehingga 30%',
      'Boutique stay': 'Penginapan butik', 'Bukit Bintang deal': 'Tawaran Bukit Bintang', 'Heritage luxury': 'Kemewahan warisan',
      'Beachfront deal': 'Tepi pantai', 'Family resort deal': 'Resort keluarga', 'Central stay deal': 'Pusat bandar',
      'Gurney Drive deal': 'Persiaran Gurney', 'Sea view deal': 'Pemandangan laut', 'Smart stay deal': 'Penginapan pintar',
      'Private pool deal': 'Kolam renang peribadi', 'Coastal value': 'Nilai pesisir', 'Heritage icon': 'Ikon warisan',
      'Luxury island deal': 'Pulau mewah', 'Rainforest & sea': 'Hutan hujan & laut', 'Rainforest chalet': 'Chalet hutan hujan',
      'Beachfront promo': 'Promosi tepi pantai', 'Sunset pool deal': 'Kolam matahari terbenam', 'Resort stay deal': 'Tawaran resort',
      'River view deal': 'Pemandangan sungai', 'Sky pool stay': 'Kolam atas awan', 'Heritage walk deal': 'Laluan warisan',
      'Riverside luxury': 'Kemewahan tepi sungai', 'Geothermal wellness': 'Kesejahteraan geoterma', 'Foodie hub deal': 'Pusat makanan',
      'Central value': 'Nilai pusat bandar', 'Boutique heritage': 'Butik warisan', 'Causeway gateway': 'Gerbang tambak',
      'City center deal': 'Pusat bandar', 'Rooftop pool deal': 'Kolam atas bumbung', 'Mall & resort stay': 'Pusat beli-belah & resort',
      'Southkey stay deal': 'Tawaran Southkey', 'Highland value': 'Nilai tanah tinggi', 'Theme park stay': 'Penginapan taman tema',
      'Mountain suite deal': 'Suite tanah tinggi', 'Onsen retreat deal': 'Percutian onsen', 'English estate stay': 'Estet Inggeris',
      'Cool highland deal': 'Tanah tinggi nyaman', 'Beach & nature deal': 'Pantai & alam semula jadi', 'Harbour view deal': 'Pemandangan pelabuhan',
      'Kota Kinabalu deal': 'Tawaran Kota Kinabalu', 'Sarawak river deal': 'Tawaran Sungai Sarawak', 'Waterfront stay deal': 'Tepi air'
    };

    if (lang === 'zh-CN') return zhMap[raw] || raw.replace(/\s*off$/i, ' 立减');
    if (lang === 'ms') return msMap[raw] || raw.replace(/\s*off$/i, ' diskaun');
    return raw;
  }

function localizeHotelRecord(hotel, lang = currentLangCode) {
    const activeLang = ['en', 'ms', 'zh-CN'].includes(lang) ? lang : 'en';
    const custom = HOTEL_TRANSLATIONS[hotel.id]?.[activeLang];
    if (custom) return Object.assign({}, hotel, custom);

    const baseCityKey = hotel._rawCityKey || hotel.city || '';
    const cityLocale = CITY_LOCALE_MAP[baseCityKey];
    const localizedCityLabel = cityLocale ? cityLocale[activeLang] : baseCityKey;
    const baseCityShort = localizedCityLabel.split('·')[0].trim();
    const baseName = hotel._rawName || hotel.name;
    const displayName = activeLang === 'zh-CN' ? (HOTEL_NAME_ZH_MAP[baseName] || baseName) : baseName;
    const badgeLocalized = translateBadgeText(hotel._rawBadge || hotel.urgency || 'Member deal', activeLang);
    const nightlyVal = hotel._nightlyVal || '';
    const oldVal = hotel._oldVal || '';
    const reviewsNum = hotel._reviewsNum || '1,000';

    if (activeLang === 'zh-CN') {
      return Object.assign({}, hotel, {
        name: displayName,
        fullName: `${displayName}（${localizedCityLabel}）`,
        city: baseCityShort,
        locationLabel: `马来西亚 · ${localizedCityLabel}`,
        shortDesc: `${badgeLocalized} · ${nightlyVal}/晚。精选${localizedCityLabel}优质住宿，交通便利、客房舒适。`,
        specs: `${localizedCityLabel} · ${badgeLocalized} · ${nightlyVal}/晚 · 住客评分 ${hotel.score}/10（${reviewsNum} 条评价）`,
        urgency: badgeLocalized,
        taxNote: oldVal ? `原价 ${oldVal} · 含税及服务费总价` : '含税及服务费总价',
        latestReview: `“${displayName} 在${baseCityShort}位置不错，性价比与入住体验都很稳定。” — RoomGo 住客`
      });
    }
    if (activeLang === 'ms') {
      return Object.assign({}, hotel, {
        name: displayName,
        fullName: `${displayName} (${localizedCityLabel})`,
        city: baseCityShort,
        locationLabel: `Malaysia, ${localizedCityLabel}`,
        shortDesc: `${badgeLocalized} · ${nightlyVal} semalam. Penginapan terpilih di ${localizedCityLabel} dengan akses mudah dan bilik selesa.`,
        specs: `${localizedCityLabel} · ${badgeLocalized} · ${nightlyVal} semalam · Penilaian tetamu ${hotel.score}/10 (${reviewsNum} ulasan)`,
        urgency: badgeLocalized,
        taxNote: oldVal ? `Asal ${oldVal} · Jumlah termasuk cukai & yuran` : 'Jumlah termasuk cukai & yuran',
        latestReview: `“${displayName} di ${baseCityShort} mempunyai lokasi yang mudah dengan nilai penginapan yang baik.” — Tetamu RoomGo`
      });
    }
    return Object.assign({}, hotel, {
      name: baseName,
      fullName: `${baseName} (${localizedCityLabel})`,
      city: baseCityShort,
      locationLabel: `Malaysia, ${localizedCityLabel}`,
      shortDesc: `${badgeLocalized} · ${nightlyVal} nightly. Curated stay in ${localizedCityLabel} with convenient access and comfortable rooms.`,
      specs: `${localizedCityLabel} · ${badgeLocalized} · ${nightlyVal} nightly · Guest rating ${hotel.score}/10 (${reviewsNum} reviews)`,
      urgency: badgeLocalized,
      taxNote: oldVal ? `Original ${oldVal} · Total with taxes & fees` : 'Total with taxes & fees',
      latestReview: `“${baseName} in ${baseCityShort} offers a convenient location with reliable comfort and value.” — RoomGo Guest`
    });
  }

  const EXTRA_REGIONAL_HOTELS = MALAYSIA_50_HOTELS.map(([id, name, city, reviews, score, badge, totalPrice, oldPrice, nightlyPrice, image], idx) => {
    const scoreNum = parseFloat(score);
    const scoreLabel = scoreNum >= 9.0 ? 'Superb' : scoreNum >= 8.5 ? 'Fabulous' : scoreNum >= 8.0 ? 'Very Good' : 'Good';
    const baseCity = city.split('·')[0].trim();
    const nightlyVal = nightlyPrice.replace(/\s*nightly$/i, '');
    return {
      id,
      _rawName: name,
      _rawCityKey: city,
      _rawBadge: badge,
      _nightlyVal: nightlyVal,
      _oldVal: oldPrice,
      _reviewsNum: reviews,
      name,
      fullName: `${name} (${city})`,
      city: baseCity,
      locationLabel: `Malaysia, ${city}`,
      image,
      score,
      scoreLabel,
      reviewsCount: `${reviews} reviews`,
      shortDesc: `${badge} · ${nightlyPrice}. Curated stay in ${city} with convenient access and comfortable rooms.`,
      specs: `${city} · ${badge} · ${nightlyPrice} · Guest rating ${score}/10 (${reviews} reviews)`,
      urgency: badge,
      stayMeta: '3 nights, 2 adults',
      distance: `${18 + idx * 7} KM`,
      temp: `${26 + (idx % 6)}°C`,
      price: totalPrice.replace(/\s*total$/i, ''),
      taxNote: `Original ${oldPrice} · Total with taxes & fees`,
      defaultLiked: idx < 2,
      defaultReviewed: idx < 2,
      latestReview: `“${name} in ${baseCity} offers a convenient location with reliable comfort and value.” — RoomGo Guest`
    };
  });

  const ALL_HOTELS = [...HOTELS_DATA, ...EXTRA_REGIONAL_HOTELS];
  window.__ROOMGO_ALL_HOTELS__ = ALL_HOTELS;
  window.__ROOMGO_GET_HOTELS__ = (lang = currentLangCode) => ALL_HOTELS.map((h) => localizeHotelRecord(h, lang));
window.__ROOMGO_LOCALIZE_HOTEL__ = localizeHotelRecord;

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (err) {
      // ignore storage errors
    }
  }

  
  function getEffectiveFavouriteIds() {
    if (!isUserSignedIn()) return [];
    const stored = loadJson(STORAGE_KEYS.FAVOURITES, null);
    if (Array.isArray(stored)) return stored;
    return HOTELS_DATA.filter((h) => h.defaultLiked).map((h) => h.id);
  }

  function getEffectiveRecentlyViewedIds() {
    if (!isUserSignedIn()) return [];
    const stored = loadJson(STORAGE_KEYS.RECENTLY_VIEWED, null);
    if (Array.isArray(stored)) return stored;
    return HOTELS_DATA.filter((h) => h.defaultReviewed).map((h) => h.id);
  }

  let favouriteIds = getEffectiveFavouriteIds();

  let recentlyViewedIds = getEffectiveRecentlyViewedIds();

  let featuredHotelId = HOTELS_DATA[1].id;
  let activeRegionFilter = '';

  function markHotelAsViewed(hotelId) {
    if (!isUserSignedIn()) {
      recentlyViewedIds = [];
      return;
    }
    recentlyViewedIds = [hotelId, ...recentlyViewedIds.filter((id) => id !== hotelId)];
    saveJson(STORAGE_KEYS.RECENTLY_VIEWED, recentlyViewedIds);
  }

  function syncLikeButtonsInDom(hotelId) {
    const isLiked = favouriteIds.includes(hotelId);
    document.querySelectorAll(`.like-btn[data-hotel-id="${hotelId}"]`).forEach((btn) => {
      btn.classList.toggle('liked', isLiked);
      btn.setAttribute('aria-label', isLiked ? 'Unlike' : 'Like');
      btn.setAttribute('title', isLiked ? 'Unlike' : 'Like');
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', isLiked ? 'currentColor' : 'none');
    });
  }
  const AUTH_USER_KEY = 'roomgo_user_email';
  const AUTH_RETURN_KEY = 'roomgo_signin_return';
  const PENDING_FAV_KEY = 'roomgo_pending_fav_v1';
  const PENDING_BOOKING_KEY = 'roomgo_pending_booking_v1';

  function isUserSignedIn() {
    try {
      return Boolean((localStorage.getItem(AUTH_USER_KEY) || '').trim());
    } catch (_) {
      return false;
    }
  }

  function redirectToSignInWithPending({ favHotelId = '', pendingBooking = null } = {}) {
    try {
      sessionStorage.setItem(AUTH_RETURN_KEY, window.location.href);
      if (favHotelId) {
        sessionStorage.setItem(PENDING_FAV_KEY, favHotelId);
      }
      if (pendingBooking) {
        sessionStorage.setItem(PENDING_BOOKING_KEY, JSON.stringify(pendingBooking));
      }
    } catch (_) {}
    window.location.href = 'signin.html';
  }
  
  function toggleLikeHotel(hotelId) {
    if (!isUserSignedIn()) {
      redirectToSignInWithPending({ favHotelId: hotelId });
      return;
    }

    if (favouriteIds.includes(hotelId)) {
      favouriteIds = favouriteIds.filter((id) => id !== hotelId);
    } else {
      favouriteIds = [hotelId, ...favouriteIds];
    }
    saveJson(STORAGE_KEYS.FAVOURITES, favouriteIds);

    const page = document.body.dataset.page || '';
    if (page === 'favourite') {
      renderFavouriteList();
    } else {
      syncLikeButtonsInDom(hotelId);
      renderFavouriteList();
    }
  }

  const FLAGS = {
    MY: `<svg class="rg-flag" viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg">
      <rect width="28" height="20" fill="#fff"/>
      <path d="M0 0h28v1.43H0zm0 2.86h28v1.43H0zm0 2.85h28v1.43H0zm0 2.86h28v1.43H0zm0 2.86h28v1.43H0zm0 2.86h28v1.43H0zm0 2.85h28V20H0z" fill="#cc0001"/>
      <rect width="14" height="11.4" fill="#010066"/>
      <circle cx="6.2" cy="5.7" r="3.4" fill="#ffcc00"/>
      <circle cx="7.1" cy="5.7" r="2.8" fill="#010066"/>
      <polygon points="10.2,3.1 10.7,4.7 12.3,4.2 11.2,5.5 12.6,6.4 10.9,6.5 11.3,8.1 10.2,6.9 9.1,8.1 9.5,6.5 7.8,6.4 9.2,5.5 8.1,4.2 9.7,4.7" fill="#ffcc00"/>
    </svg>`,
    CN: `<svg class="rg-flag" viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg">
      <rect width="28" height="20" fill="#de2910"/>
      <polygon points="4.5,2.2 5.3,4.6 7.8,4.6 5.8,6.1 6.5,8.5 4.5,7 2.5,8.5 3.2,6.1 1.2,4.6 3.7,4.6" fill="#ffde00"/>
      <circle cx="9.8" cy="2.4" r="0.7" fill="#ffde00"/>
      <circle cx="11.4" cy="4.2" r="0.7" fill="#ffde00"/>
      <circle cx="11.4" cy="6.6" r="0.7" fill="#ffde00"/>
      <circle cx="9.8" cy="8.4" r="0.7" fill="#ffde00"/>
    </svg>`,
    SG: `<svg class="rg-flag" viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg">
      <rect width="28" height="10" fill="#ef3340"/>
      <rect y="10" width="28" height="10" fill="#ffffff"/>
      <circle cx="6.2" cy="5" r="3.1" fill="#ffffff"/>
      <circle cx="7.4" cy="5" r="2.6" fill="#ef3340"/>
      <circle cx="8.6" cy="3.5" r="0.55" fill="#fff"/>
      <circle cx="10.2" cy="4.6" r="0.55" fill="#fff"/>
      <circle cx="9.6" cy="6.5" r="0.55" fill="#fff"/>
      <circle cx="7.6" cy="6.5" r="0.55" fill="#fff"/>
      <circle cx="7" cy="4.6" r="0.55" fill="#fff"/>
    </svg>`
  };

  const REGION_OPTIONS = [
    { id: 'MY', label: '马来西亚 · Malaysia', currency: 'MYR (RM) · Ringgit Malaysia', flag: FLAGS.MY },
    { id: 'SG', label: '新加坡 · Singapore', currency: 'SGD (S$) · Singapore Dollar', flag: FLAGS.SG },
    { id: 'CN', label: '中国大陆 · China', currency: 'CNY (¥) · Chinese Yuan', flag: FLAGS.CN }
  ];

  const LANGUAGE_OPTIONS = [
    { code: 'ms', label: 'Melayu · Malaysia', flag: FLAGS.MY },
    { code: 'en', label: 'English · Malaysia', flag: FLAGS.MY },
    { code: 'zh-CN', label: '简体中文 · 中国', flag: FLAGS.CN }
  ];

const TRANSLATIONS = {
    en: {
      calendarSelectDates: 'Select check-in & check-out dates', calendarPrevious: 'Previous month', calendarNext: 'Next month',
      calendarCheckOut: 'Check-out', calendarCheckInOut: 'Check-in — Check-out',
      dayNames: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      monthNames: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      shortMonthNames: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      travelerUnit: 'traveler', travelersUnit: 'travelers', roomUnit: 'room', roomsUnit: 'rooms',
      roomLabel: 'Room', removeRoom: 'Remove', adultsLabel: 'Adults', childrenLabel: 'Children',
      childrenAges: 'Ages 0 to 17', addRoom: 'Add another room', groupBookingHint: 'Need to book 9 or more rooms?', done: 'Done',
      guestReviewsSuffix: 'guest reviews', savedCountSuffix: 'SAVED', staysCountSuffix: 'STAYS',
      bookingButton: 'BOOKING', noSavedHotels: 'No saved hotels yet. Visit', staysLink: 'Stays', orText: 'or',
      recentlyReviewedLink: 'Recently Reviewed', saveHeartHint: 'and tap the heart icon to save.',
      roomsLeftUrgency: 'There is only one option left for this price', additionalFees: 'Additional fees may apply',
      taxIncluded: 'Total with taxes and fees', dealMember: 'Member deal', dealOffSuffix: ' off',
      dealUpToPrefix: 'Up to ', dealUpToSuffix: '% off', dealTotal: 'total', dealNightly: 'nightly',
      scoreOkay: 'Okay', scoreExcellent: 'Excellent', scoreSuperb: 'Superb', scoreFabulous: 'Fabulous', scoreVeryGood: 'Very Good',
      bookingStayMeta: 'nights, adults',
      navStays: 'Stays', navMenu: 'Menu', navAbout: 'About', navContact: 'Contact us',
      signIn: 'Sign-In', myProfile: 'My Profile',
      homeEyebrow: 'ROOMGO HOTEL & STAY DISCOVERY', homeTitle: '- Your Next Trip Start Here -',
      homeHeroNote: 'Handpicked city suites, sea-view apartments & hot-spring retreats — tap to save or book and sync to Recently Reviewed.',
      filterAll: 'All Featured',
      cityMelaka: 'Melaka', cityIpoh: 'Ipoh', cityKL: 'Kuala Lumpur', cityPenang: 'Penang',
      searchDest: 'Destination', searchDestPlaceholder: 'Where u want to go',
      searchDate: 'Add date', searchDatePlaceholder: 'Check-in — Check-out',
      searchGuest: 'Add person', searchGuestPlaceholder: '2 adults · 1 room',
      findRoom: 'Find a Room', destEyebrow: 'CURATED GETAWAYS', destHeading: 'Featured Destinations & Stays',
      homeCardTip: 'Hover or click a card to focus; click the heart to like/unlike, or click the card / plane icon to log in Recently Reviewed.',
      goFavourite: 'Your Favourite ♥', goReviewed: 'Recently Reviewed 🕒',
      cardDescLabel: 'Description', cardDistance: 'Distance', cardTemp: 'Temp', cardRating: 'Rating', cardTotalPrice: 'Total Price',
      dealsTitle: 'Sale: Up to 50% off select stays', dealsSub: 'Showing deals across 50+ stays in Malaysia · Click → for more',
      hotelsCountSuffix: 'Hotels · MY', heroEyebrow: 'ROOMGO CURATED STAYS', menuTitle: '- Menu -',
      heroNote: 'Every journey starts with the right room — handpicked stays, seamless check-ins.',
      tagInstant: 'Instant Check-In', tagVerified: 'Verified Suites', tagMember: 'Member Perks', scrollHint: 'SCROLL TO EXPLORE',
      favBadge: '01 · SAVED PICKS', favTitle: '- Your Favourite -',
      favNote: 'Your bookmarked hotels & weekend escapes waiting for your next takeoff.',
      favMeta: 'Boutique city lofts · Airport transfers · Late checkout', ctaExplore: 'Explore',
      revBadge: '02 · GUEST STORIES', revTitle: '- Recently Reviewed -',
      revNote: 'Honest ratings & fresh stay notes from travelers right beside the rail line.',
      revMeta: 'Freshly rated rooms · Real guest notes · Transit-friendly', ctaView: 'View Notes',
      backToMenu: 'Back to Menu', favPageNote: 'All your hearted hotels in one place — toggle likes anytime or book directly.',
      favHeading: 'Saved Hotels & Suites', favSubnote: 'Click the heart to like/unlike; clicking a hotel or BOOKING logs it in Recently Reviewed.',
      browseMoreStays: '+ Browse More Stays', revPageNote: 'Every hotel you view or click BOOKING on appears here with guest reviews.',
      revHeading: 'Recently Viewed & Reviewed Stays', revSubnote: 'Viewed or booked hotels appear first here, synced with your likes and reviews.',
      aboutEyebrow: 'OUR STORY & MISSION', aboutTitle: '- About RoomGo -',
      aboutNote: 'Designed for effortless hotel discovery, transparent pricing, and memorable stays.',
      aboutHeroBadge: 'ROOMGO HOTEL & STAY DISCOVERY',
      aboutOverviewTitle: 'COMPANY OVERVIEW',
      aboutOverviewP1: "RoomGo.com was established in 2024 with the idea of making hotel booking easier and more enjoyable for everyone. We are here to help travellers find a comfortable place to stay while exploring beautiful places in Malaysia.",
      aboutOverviewP2: "Whether you are planning a family holiday, a trip with friends, or a short getaway, RoomGo.com offers different hotel choices to suit your budget and needs.",
      aboutOverviewP3: "With our easy-to-use website, you can search for hotels, compare prices, check hotel details, and save your favourite places all in one place.",
      aboutOverviewP4: "We believe every great trip starts with a comfortable stay. Let RoomGo.com help you find the right place and make your next trip a wonderful experience!",
      aboutWhyTitle: 'Why Choose Us',
      aboutWhy1Title: 'Wide Hotel Choices',
      aboutWhy1Desc: "We offer different types of hotels across Malaysia to suit everyone's needs and budget.",
      aboutWhy2Title: 'Easy Price Comparison',
      aboutWhy2Desc: 'Compare hotel prices easily and choose the best option for your budget.',
      aboutWhy3Title: 'Easy Hotel Booking',
      aboutWhy3Desc: 'Book your favourite hotel easily through our simple and user-friendly website.',
      aboutMissionTitle: 'Our Mission',
      aboutMissionDesc: 'Our mission is to make hotel booking simple, easy, and convenient for everyone. We want to help users find suitable hotels at reasonable prices and enjoy a smooth booking experience.',
      aboutVisionTitle: 'Our Vision',
      aboutVisionDesc: 'Our vision is to become a trusted hotel booking website in Malaysia. We hope to provide more hotel choices, improve our services, and become a popular choice for people looking for hotels.',
      aboutCard1Title: 'Curated Stays & Real Reviews', aboutCard1Desc: 'Handpicked suites, sea-view apartments & hot-spring retreats with clear room details and guest ratings.',
      aboutCard2Title: 'Auto-Synced Favourites & History', aboutCard2Desc: 'Liked stays appear in Your Favourite; viewing or clicking BOOKING logs them in Recently Reviewed.',
      aboutCard3Title: 'Multi-Language Experience', aboutCard3Desc: 'Switch between Simplified Chinese, English & Malay while keeping consistent layout and motion.',
      contactEyebrow: '24/7 CONCIERGE SUPPORT', contactTitle: '- Contact Us -',
      contactNote: '24/7 concierge & booking support for your trips across cities and transit hubs.',
      contactNameLabel: 'Name', contactNamePlaceholder: 'Your name', contactEmailLabel: 'Email', contactEmailPlaceholder: 'you@example.com',
      contactMsgLabel: 'Message', contactMsgPlaceholder: 'Tell us about your trip or booking question...', contactSubmit: 'Send Message',
      modalSettingsTitle: 'Display settings', labelRegion: 'Region', labelLanguage: 'Language', labelCurrency: 'Currency', btnSave: 'Save',
      signinHeading: 'Sign in or create an account', signinSub: 'Unlock a world of travel with one account across RoomGo.com.',
      signinEmailLabel: 'Email', signinEmailPlaceholder: 'Enter your email address', signinContinue: 'Continue',
      signinOtpLabel: 'Verification Code', signinVerifyBtn: 'Verify & Sign in', signinChangeEmail: 'Change email',
      signinResendCode: 'Resend code', signinOr: 'or', signinGoogle: 'Continue with Google',
      signinFacebook: 'Continue with Facebook', signinApple: 'Continue with Apple',
      signinLegalPrefix: 'By signing in or registering, you are deemed to have agreed to the',
      signinTerms: 'RoomGo.com Terms and Conditions', signinLegalAnd: 'and', signinPrivacy: 'Privacy Statement',
      signinBackHome: '← Back to RoomGo.com', profTierBadge: '✨ RoomGo Silver Member',
      profStatBookings: 'Bookings', profStatSaved: 'Saved', profStatPoints: 'Points',
      profTabBookings: 'My Bookings', profTabDetails: 'Personal Details', profTabSaved: 'Saved & Recent', profTabRewards: 'Rewards & Perks',
      profSignOut: 'Sign Out', profBookingsTitle: 'My Bookings', profBookingsSub: 'View and manage your hotel reservations made on RoomGo.com.',
      profFilterAll: 'All', profFilterUpcoming: 'Upcoming', profFilterCancelled: 'Cancelled',
      profDetailsTitle: 'Personal Details', profDetailsSub: 'Keep your traveler information updated for faster hotel check-ins.',
      profFullName: 'Full Name', profFullNamePh: 'e.g. Alex Tan', profEmailAddr: 'Email Address', profPhone: 'Phone Number',
      profCountry: 'Nationality / Region', profRoomPref: 'Preferred Room Type', profRoomOpt1: 'King Bed · Non-smoking',
      profRoomOpt2: 'Twin Beds · High Floor', profRoomOpt3: 'Sea / City View Suite', profRoomOpt4: 'Family Apartment',
      profNotes: 'Dietary / Stay Notes', profNotesPh: 'e.g. Late check-in after 8 PM', profSaveChanges: 'Save Changes',
      profSavedTitle: 'Saved Stays & Favourites', profSavedSub: 'Hotels you liked across RoomGo.com. Book directly anytime.',
      profExploreMore: 'Explore More Stays', profRewardsTitle: 'RoomGo Rewards & Member Perks',
      profRewardsSub: 'Earn 100 points for every completed hotel booking.', profRewardKicker: 'CURRENT BALANCE',
      profRewardNextHint: 'Book 2 more stays to unlock Gold Tier (15% off + free late checkout).',
      profRewardTierProgress: 'Silver → Gold Tier', profPerk1Title: '🏷️ 10% Member Rate',
      profPerk1Desc: 'Instant savings on featured stays in Kuala Lumpur, Penang, Melaka & Ipoh.',
      profPerk2Title: '🕒 Priority Check-in', profPerk2Desc: 'Complimentary early check-in subject to room availability upon arrival.',
      profPerk3Title: '🔄 Flexible Modification', profPerk3Desc: 'Free date changes or cancellation up to 24 hours before check-in on eligible rooms.',
      navHome: 'Home',
      detailClose: 'Close', detailSynced: '✓ Recently Reviewed synced',
      detailConfirmedTitle: 'Booking Confirmed', detailConfirmedMsg: 'Your booking request has been confirmed and synced to Recently Reviewed.',
      staysEyebrow: 'ROOMGO HANDPICKED STAYS',
      staysTitle: '- STAYS -',
      staysNote: 'Curated city apartments, suites, and retreats with clear layouts and live rates.',
      staysTagInstant: 'Instant Booking',
      staysTagVerified: 'Verified Spaces',
      staysTagFlexible: 'Flexible Check-In',
      footerDest: 'Destination',
      footerDiscountStays: 'Discount Stays',
      footerHotels: 'Hotels',
      footerFiltersOfRoom: 'Filters of room',
      footerLocation: 'Location',
      footerAboutRoomGo: 'About RoomGo',
      footerWhyChooseUs: 'Why Choose Us',
      footerOurMission: 'Our Mission',
      footerOurVision: 'Our Vision',
      footerHelpCenter: 'Help center',
      footerSupport24h: '24H customer service',
      footerFaq: 'FAQ',
      footerFeedback: 'Feedback'
    },
    ms: {
      calendarSelectDates: 'Pilih tarikh daftar masuk & daftar keluar', calendarPrevious: 'Bulan sebelumnya', calendarNext: 'Bulan seterusnya',
      calendarCheckOut: 'Daftar keluar', calendarCheckInOut: 'Daftar masuk — Daftar keluar',
      dayNames: ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'],
      monthNames: ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'],
      shortMonthNames: ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'],
      travelerUnit: 'tetamu', travelersUnit: 'tetamu', roomUnit: 'bilik', roomsUnit: 'bilik',
      roomLabel: 'Bilik', removeRoom: 'Buang', adultsLabel: 'Dewasa', childrenLabel: 'Kanak-kanak',
      childrenAges: 'Umur 0 hingga 17', addRoom: 'Tambah bilik lain', groupBookingHint: 'Perlu menempah 9 bilik atau lebih?', done: 'Selesai',
      guestReviewsSuffix: 'ulasan tetamu', savedCountSuffix: 'DISIMPAN', staysCountSuffix: 'PENGINAPAN',
      bookingButton: 'TEMPAH', noSavedHotels: 'Belum ada hotel disimpan. Lawati', staysLink: 'Penginapan', orText: 'atau',
      recentlyReviewedLink: 'Baru Disemak', saveHeartHint: 'dan tekan ikon hati untuk menyimpan.',
      roomsLeftUrgency: 'Hanya satu pilihan lagi pada harga ini', additionalFees: 'Caj tambahan mungkin dikenakan',
      taxIncluded: 'Jumlah termasuk cukai dan yuran', dealMember: 'Tawaran ahli', dealOffSuffix: ' diskaun',
      dealUpToPrefix: 'Diskaun sehingga ', dealUpToSuffix: '%', dealTotal: 'jumlah', dealNightly: 'semalam',
      scoreOkay: 'Memuaskan', scoreExcellent: 'Cemerlang', scoreSuperb: 'Hebat', scoreFabulous: 'Menakjubkan', scoreVeryGood: 'Sangat Baik',
      bookingStayMeta: 'malam, dewasa',
      navStays: 'Penginapan', navMenu: 'Menu', navAbout: 'Tentang Kami', navContact: 'Hubungi Kami',
      signIn: 'Log Masuk', myProfile: 'Profil Saya',
      homeEyebrow: 'PENEROKA HOTEL & PENGINAPAN ROOMGO', homeTitle: '- Perjalanan Seterusnya Bermula Di Sini -',
      homeHeroNote: 'Suite bandar terpilih, pangsapuri pemandangan laut & inap desa air panas — tekan untuk simpan atau tempah ke Recently Reviewed.',
      filterAll: 'Semua Pilihan',
      cityMelaka: 'Melaka', cityIpoh: 'Ipoh', cityKL: 'Kuala Lumpur', cityPenang: 'Pulau Pinang',
      searchDest: 'Destinasi', searchDestPlaceholder: 'Ke mana anda ingin pergi',
      searchDate: 'Tambah tarikh', searchDatePlaceholder: 'Daftar masuk — Daftar keluar',
      searchGuest: 'Tambah tetamu', searchGuestPlaceholder: '2 dewasa · 1 bilik',
      findRoom: 'Cari Bilik', destEyebrow: 'PILIHAN PERCUTIAN', destHeading: 'Destinasi & Penginapan Pilihan',
      homeCardTip: 'Halakan atau klik kad untuk fokus; tekan hati untuk suka/batal suka, atau klik kad / ikon kapal terbang untuk rekod ke Recently Reviewed.',
      goFavourite: 'Kegemaran Anda ♥', goReviewed: 'Baru Disemak 🕒',
      cardDescLabel: 'Penerangan', cardDistance: 'Jarak', cardTemp: 'Suhu', cardRating: 'Penilaian', cardTotalPrice: 'Jumlah Harga',
      dealsTitle: 'Jualan: Diskaun sehingga 50% penginapan terpilih', dealsSub: 'Menunjukkan tawaran 50+ penginapan di Malaysia · Klik → untuk lagi',
      hotelsCountSuffix: 'Hotel · MY', heroEyebrow: 'PILIHAN PENGINAPAN ROOMGO', menuTitle: '- Menu -',
      heroNote: 'Setiap perjalanan bermula dengan bilik yang tepat — daftar masuk lancar & selesa.',
      tagInstant: 'Daftar Masuk Segera', tagVerified: 'Suite Disahkan', tagMember: 'Kelebihan Ahli', scrollHint: 'SKROL UNTUK TEROKA',
      favBadge: '01 · PILIHAN TERSIMPAN', favTitle: '- Kegemaran Anda -',
      favNote: 'Hotel kegemaran & percutian hujung minggu anda menanti penerbangan seterusnya.',
      favMeta: 'Loteng bandar butik · Pemindahan lapangan terbang · Daftar keluar lewat', ctaExplore: 'Teroka',
      revBadge: '02 · ULASAN TERKINI', revTitle: '- Baru Disemak -',
      revNote: 'Penilaian jujur & catatan penginapan baharu berhampiran laluan rel bandar.',
      revMeta: 'Bilik baru dinilai · Catatan tetamu sebenar · Mudah akses transit', ctaView: 'Lihat Catatan',
      backToMenu: 'Kembali ke Menu', favPageNote: 'Semua hotel bertanda suka anda di sini — suka atau batal suka pada bila-bila masa.',
      favHeading: 'Hotel & Suite Tersimpan', favSubnote: 'Tekan ikon hati untuk suka/batal suka; klik hotel atau BOOKING akan direkodkan.',
      browseMoreStays: '+ Teroka Penginapan', revPageNote: 'Hotel yang anda lihat atau klik BOOKING akan dipaparkan di sini bersama ulasan.',
      revHeading: 'Penginapan Dilihat & Disemak Terkini', revSubnote: 'Hotel yang baru dilihat dipaparkan di atas sekali dengan status suka & ulasan.',
      aboutEyebrow: 'KISAH & MISI KAMI', aboutTitle: '- Tentang RoomGo -',
      aboutNote: 'Direka untuk carian hotel yang mudah, harga telus dan pengalaman menginap terbaik.',
      aboutHeroBadge: 'PENEROKA HOTEL & PENGINAPAN ROOMGO',
      aboutOverviewTitle: 'GAMBARAN SYARIKAT',
      aboutOverviewP1: 'RoomGo.com ditubuhkan pada tahun 2024 dengan idea menjadikan tempahan hotel lebih mudah dan menyeronokkan untuk semua. Kami membantu pelancong mencari tempat menginap yang selesa sambil meneroka destinasi menarik di Malaysia.',
      aboutOverviewP2: 'Sama ada anda merancang percutian keluarga, perjalanan bersama rakan atau percutian singkat, RoomGo.com menawarkan pelbagai pilihan hotel mengikut bajet dan keperluan anda.',
      aboutOverviewP3: 'Melalui laman web yang mesra pengguna, anda boleh mencari hotel, membandingkan harga, menyemak butiran bilik dan menyimpan tempat kegemaran di satu tempat.',
      aboutOverviewP4: 'Kami percaya setiap perjalanan hebat bermula dengan penginapan yang selesa. Biar RoomGo.com bantu anda menemui pilihan terbaik untuk percutian seterusnya!',
      aboutWhyTitle: 'Mengapa Pilih Kami',
      aboutWhy1Title: 'Pilihan Hotel Luas',
      aboutWhy1Desc: 'Kami menawarkan pelbagai jenis hotel di seluruh Malaysia untuk memenuhi keperluan dan bajet setiap orang.',
      aboutWhy2Title: 'Perbandingan Harga Mudah',
      aboutWhy2Desc: 'Bandingkan harga hotel dengan mudah dan pilih opsyen terbaik mengikut bajet anda.',
      aboutWhy3Title: 'Tempahan Hotel Mudah',
      aboutWhy3Desc: 'Tempah hotel kegemaran anda dengan mudah melalui laman web kami yang ringkas dan mesra pengguna.',
      aboutMissionTitle: 'Misi Kami',
      aboutMissionDesc: 'Misi kami adalah menjadikan tempahan hotel ringkas, mudah dan selesa untuk semua. Kami ingin membantu pengguna mencari hotel yang sesuai pada harga berpatutan serta pengalaman tempahan yang lancar.',
      aboutVisionTitle: 'Visi Kami',
      aboutVisionDesc: 'Visi kami adalah menjadi laman web tempahan hotel yang dipercayai di Malaysia. Kami berharap dapat menyediakan lebih banyak pilihan hotel, meningkatkan perkhidmatan serta menjadi pilihan utama pencari hotel.',
      aboutCard1Title: 'Penginapan Terpilih & Ulasan Benar', aboutCard1Desc: 'Suite bandar, pangsapuri pemandangan laut & inap desa air panas dengan info bilik jelas.',
      aboutCard2Title: 'Segerak Kegemaran & Rekod Terkini', aboutCard2Desc: 'Hotel disukai masuk ke Kegemaran; klik lihat atau BOOKING direkodkan ke Recently Reviewed.',
      aboutCard3Title: 'Pengalaman Pelbagai Bahasa', aboutCard3Desc: 'Tukar antara Bahasa Melayu, English & Bahasa Cina dengan susun atur yang konsisten.',
      contactEyebrow: 'SOKONGAN BANTUAN 24/7', contactTitle: '- Hubungi Kami -',
      contactNote: 'Sokongan tempahan 24/7 untuk perjalanan anda di seluruh bandar & hab transit.',
      contactNameLabel: 'Nama', contactNamePlaceholder: 'Nama anda', contactEmailLabel: 'E-mel', contactEmailPlaceholder: 'anda@contoh.com',
      contactMsgLabel: 'Mesej', contactMsgPlaceholder: 'Kongsi pertanyaan perjalanan atau tempahan anda...', contactSubmit: 'Hantar Mesej',
      modalSettingsTitle: 'Tetapan paparan', labelRegion: 'Wilayah', labelLanguage: 'Bahasa', labelCurrency: 'Mata wang', btnSave: 'Simpan',
      signinHeading: 'Log masuk atau cipta akaun', signinSub: 'Nikmati perjalanan di seluruh RoomGo.com dengan satu akaun.',
      signinEmailLabel: 'E-mel', signinEmailPlaceholder: 'Masukkan alamat e-mel anda', signinContinue: 'Teruskan',
      signinOtpLabel: 'Kod Pengesahan', signinVerifyBtn: 'Sahkan & Log Masuk', signinChangeEmail: 'Tukar e-mel',
      signinResendCode: 'Hantar semula kod', signinOr: 'atau', signinGoogle: 'Teruskan dengan Google',
      signinFacebook: 'Teruskan dengan Facebook', signinApple: 'Teruskan dengan Apple',
      signinLegalPrefix: 'Dengan log masuk atau mendaftar, anda dianggap bersetuju dengan',
      signinTerms: 'Terma dan Syarat RoomGo.com', signinLegalAnd: 'dan', signinPrivacy: 'Penyata Privasi',
      signinBackHome: '← Kembali ke RoomGo.com', profTierBadge: '✨ Ahli Perak RoomGo',
      profStatBookings: 'Tempahan', profStatSaved: 'Disimpan', profStatPoints: 'Mata',
      profTabBookings: 'Tempahan Saya', profTabDetails: 'Butiran Peribadi', profTabSaved: 'Simpanan & Terkini', profTabRewards: 'Ganjaran & Kelebihan',
      profSignOut: 'Log Keluar', profBookingsTitle: 'Tempahan Saya', profBookingsSub: 'Lihat dan urus tempahan hotel anda yang dibuat di RoomGo.com.',
      profFilterAll: 'Semua', profFilterUpcoming: 'Akan Datang', profFilterCancelled: 'Dibatalkan',
      profDetailsTitle: 'Butiran Peribadi', profDetailsSub: 'Pastikan maklumat pengembara anda dikemas kini untuk daftar masuk hotel lebih pantas.',
      profFullName: 'Nama Penuh', profFullNamePh: 'cth. Alex Tan', profEmailAddr: 'Alamat E-mel', profPhone: 'Nombor Telefon',
      profCountry: 'Warganegara / Wilayah', profRoomPref: 'Jenis Bilik Pilihan', profRoomOpt1: 'Katil King · Bebas asap rokok',
      profRoomOpt2: 'Katil Berkembar · Tingkat Tinggi', profRoomOpt3: 'Suite Pemandangan Laut / Bandar', profRoomOpt4: 'Pangsapuri Keluarga',
      profNotes: 'Nota Pemakanan / Penginapan', profNotesPh: 'cth. Daftar masuk lewat selepas 8 malam', profSaveChanges: 'Simpan Perubahan',
      profSavedTitle: 'Penginapan Disimpan & Kegemaran', profSavedSub: 'Hotel yang anda sukai di seluruh RoomGo.com. Tempah terus pada bila-bila masa.',
      profExploreMore: 'Teroka Lebih Banyak Penginapan', profRewardsTitle: 'Ganjaran RoomGo & Kelebihan Ahli',
      profRewardsSub: 'Peroleh 100 mata untuk setiap tempahan hotel yang selesai.', profRewardKicker: 'BAKI SEMASA',
      profRewardNextHint: 'Tempah 2 lagi penginapan untuk membuka Tahap Emas (diskaun 15% + daftar keluar lewat percuma).',
      profRewardTierProgress: 'Tahap Perak → Emas', profPerk1Title: '🏷️ Kadar Ahli 10%',
      profPerk1Desc: 'Penjimatan segera untuk penginapan pilihan di Kuala Lumpur, Pulau Pinang, Melaka & Ipoh.',
      profPerk2Title: '🕒 Daftar Masuk Keutamaan', profPerk2Desc: 'Daftar masuk awal percuma tertakluk pada ketersediaan bilik semasa ketibaan.',
      profPerk3Title: '🔄 Pengubahsuaian Fleksibel', profPerk3Desc: 'Tukar tarikh atau batalkan secara percuma sehingga 24 jam sebelum daftar masuk bagi bilik layak.',
      navHome: 'Utama',
      detailClose: 'Tutup', detailSynced: '✓ Disegerakkan ke Baru Disemak',
      detailConfirmedTitle: 'Tempahan Disahkan', detailConfirmedMsg: 'Permintaan tempahan anda disahkan dan disegerakkan ke Baru Disemak.',
      staysEyebrow: 'PENGINAPAN PILIHAN ROOMGO',
      staysTitle: '- STAYS -',
      staysNote: 'Pangsapuri bandar, suite, dan percutian terpilih dengan susun atur jelas serta kadar semasa.',
      staysTagInstant: 'Tempahan Segera',
      staysTagVerified: 'Unit Disahkan',
      staysTagFlexible: 'Daftar Masuk Fleksibel',
      footerDest: 'Destinasi',
      footerDiscountStays: 'Penginapan Diskaun',
      footerHotels: 'Hotel',
      footerFiltersOfRoom: 'Penapis bilik',
      footerLocation: 'Lokasi',
      footerAboutRoomGo: 'Tentang RoomGo',
      footerWhyChooseUs: 'Mengapa Pilih Kami',
      footerOurMission: 'Misi Kami',
      footerOurVision: 'Visi Kami',
      footerHelpCenter: 'Pusat bantuan',
      footerSupport24h: 'Khidmat pelanggan 24 jam',
      footerFaq: 'Soalan lazim',
      footerFeedback: 'Maklum balas'
    },
    'zh-CN': {
      calendarSelectDates: '选择入住与退房日期', calendarPrevious: '上个月', calendarNext: '下个月',
      calendarCheckOut: '退房', calendarCheckInOut: '入住 — 退房',
      dayNames: ['日', '一', '二', '三', '四', '五', '六'],
      monthNames: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'],
      shortMonthNames: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
      travelerUnit: '位旅客', travelersUnit: '位旅客', roomUnit: '间房', roomsUnit: '间房',
      roomLabel: '房间', removeRoom: '移除', adultsLabel: '成人', childrenLabel: '儿童',
      childrenAges: '年龄 0 至 17 岁', addRoom: '添加房间', groupBookingHint: '需要预订 9 间或更多房间？', done: '完成',
      guestReviewsSuffix: '条住客评价', savedCountSuffix: '已收藏', staysCountSuffix: '家住宿',
      bookingButton: '立即预订', noSavedHotels: '还没有收藏酒店。前往', staysLink: '住宿', orText: '或',
      recentlyReviewedLink: '最近浏览', saveHeartHint: '点击爱心图标即可收藏。',
      roomsLeftUrgency: '此价格仅剩最后一个房型', additionalFees: '可能需要支付额外费用',
      taxIncluded: '含税及服务费总价', dealMember: '会员专享价', dealOffSuffix: ' 立减',
      dealUpToPrefix: '低至 ', dealUpToSuffix: ' 折', dealTotal: '总价', dealNightly: '每晚',
      scoreOkay: '尚可', scoreExcellent: '优秀', scoreSuperb: '卓越', scoreFabulous: '极佳', scoreVeryGood: '很好',
      bookingStayMeta: '晚，位成人',
      navStays: '住宿', navMenu: '菜单', navAbout: '关于我们', navContact: '联系我们',
      signIn: '登录', myProfile: '我的个人中心',
      homeEyebrow: 'ROOMGO 酒店与住宿精选主页', homeTitle: '- 开启你的下一段旅程 -',
      homeHeroNote: '精选城市套房、海景度假公寓与温泉旅宿 —— 滑动探索、一键收藏，点击预订自动记录至 Recently Reviewed。',
      filterAll: '全部精选',
      cityMelaka: '马六甲', cityIpoh: '怡保', cityKL: '吉隆坡', cityPenang: '槟城',
      searchDest: '目的地', searchDestPlaceholder: '你想去哪里',
      searchDate: '选择日期', searchDatePlaceholder: '入住 — 退房',
      searchGuest: '入住人数', searchGuestPlaceholder: '2 位成人 · 1 间房',
      findRoom: '查找房源', destEyebrow: '热门目的地与酒店', destHeading: '精选酒店与旅宿推荐',
      homeCardTip: '鼠标悬停或点击卡片可将其放大聚焦；点击右上角爱心点赞/取消赞，点击卡片或右下角 ✈ 将自动记录至 Recently Reviewed。',
      goFavourite: '我的收藏 ♥', goReviewed: '最近浏览 🕒',
      cardDescLabel: '简介', cardDistance: '距离', cardTemp: '气温', cardRating: '评分', cardTotalPrice: '总价',
      dealsTitle: '精选特惠：部分房源低至 5 折', dealsSub: '涵盖马来西亚 50+ 精选酒店 · 点击左右箭头浏览更多',
      hotelsCountSuffix: '家酒店 · 马来西亚', heroEyebrow: 'ROOMGO 精选酒店与住宿菜单', menuTitle: '- 菜单 -',
      heroNote: '每一段好旅途，都从选对一间房开始 —— 城市景观、顺滑入住与安心礼遇。',
      tagInstant: '极速入住', tagVerified: '严选房源', tagMember: '会员专享价', scrollHint: '向下滑动探索',
      favBadge: '01 · 专属收藏夹', favTitle: '- 我的收藏 -',
      favNote: '把心动的酒店与周末灵感收进这里，随时准备出发下一趟航班。',
      favMeta: '精品城市套房 · 机场接驳便捷 · 延迟退房礼遇', ctaExplore: '立即进入',
      revBadge: '02 · 真实住客口碑', revTitle: '- 最近浏览与评价 -',
      revNote: '沿城市轨道交通精选的新鲜点评，帮你挑出安静、好住又便利的房间。',
      revMeta: '最新入住评分 · 真实住客注解 · 地铁沿线优选', ctaView: '查看评价',
      backToMenu: '返回菜单', favPageNote: '你点赞收藏的酒店都在这里 —— 支持随时点赞/取消赞，点击预订即可记录浏览。',
      favHeading: '已收藏的酒店与套房', favSubnote: '点击图片右上角爱心可点赞或取消赞；点击酒店卡片或 BOOKING 将自动出现在最近浏览。',
      browseMoreStays: '+ 浏览更多酒店', revPageNote: '你查看过或点击过 BOOKING 的酒店会按最新时间出现在这里，附带住客评价。',
      revHeading: '最近看过与住客评价', revSubnote: '你刚刚看过的酒店会排在最前面，支持直接点赞、取消赞与查看预订详情。',
      aboutEyebrow: '品牌理念与愿景', aboutTitle: '- 关于 RoomGo -',
      aboutNote: '专注高颜值酒店发现与安心预订体验，让每一次出发都更从容。',
      aboutHeroBadge: 'ROOMGO 酒店与住宿精选探索',
      aboutOverviewTitle: '公司简介',
      aboutOverviewP1: 'RoomGo.com 创立于 2024 年，初衷是让每位旅客的酒店预订更轻松、更愉悦。我们致力于帮助大家在探索马来西亚迷人风光的同时，找到舒适安心的落脚处。',
      aboutOverviewP2: '无论是家庭度假、好友结伴出游，还是周末短途放松，RoomGo.com 都为你提供多元酒店选择，契合不同预算与出行需求。',
      aboutOverviewP3: '借助简洁易用的平台，你可以轻松搜索酒店、对比价格、查看房型详情，并将心仪的住处一站式收藏。',
      aboutOverviewP4: '我们相信每一段美好旅程都始于舒适的住宿。让 RoomGo.com 陪你选对理想居所，开启精彩旅程！',
      aboutWhyTitle: '为什么选择我们',
      aboutWhy1Title: '多元酒店选择',
      aboutWhy1Desc: '汇聚马来西亚各地多样化酒店与房型，满足不同旅程需求与预算。',
      aboutWhy2Title: '轻松比价透明',
      aboutWhy2Desc: '直观对比不同房源价格，帮你快速锁定高性价比之选。',
      aboutWhy3Title: '顺滑一键预订',
      aboutWhy3Desc: '通过清晰友好的交互流程，轻松完成心仪酒店的预订。',
      aboutMissionTitle: '我们的使命',
      aboutMissionDesc: '我们的使命是让酒店预订变得简单、轻松且便捷。帮助每位用户在合理预算内找到合适住处，享受顺畅安心的预订体验。',
      aboutVisionTitle: '我们的愿景',
      aboutVisionDesc: '我们的愿景是成为马来西亚值得信赖的酒店预订平台。持续拓展更丰富的住宿选择、优化服务体验，成为旅人们预订酒店时的热门首选。',
      aboutCard1Title: '精选房源与真实口碑', aboutCard1Desc: '筛选城市套房、海景公寓与温泉度假屋，结合真实住客评分与清晰房型参数，帮你快速锁定合适住所。',
      aboutCard2Title: '收藏与浏览自动同步', aboutCard2Desc: '点赞收藏的酒店会存入我的收藏，点击查看或 BOOKING 后会自动记录至最近浏览。',
      aboutCard3Title: '多语言与地区体验', aboutCard3Desc: '支持简体中文、English 与 Melayu 切换，跨页面保持统一视觉节奏与清晰交互反馈。',
      contactEyebrow: '全天候住宿顾问', contactTitle: '- 联系我们 -',
      contactNote: '全天候住宿顾问与订单协助，随时为你解答行程与入住问题。',
      contactNameLabel: '姓名', contactNamePlaceholder: '请输入你的姓名', contactEmailLabel: '邮箱', contactEmailPlaceholder: 'you@example.com',
      contactMsgLabel: '留言', contactMsgPlaceholder: '请写下你的行程或预订问题...', contactSubmit: '发送留言',
      modalSettingsTitle: '显示设置', labelRegion: '地区', labelLanguage: '语言', labelCurrency: '币种', btnSave: '保存',
      signinHeading: '登录或创建账号', signinSub: '一个 RoomGo.com 账号畅享全站旅行预订服务。',
      signinEmailLabel: '邮箱地址', signinEmailPlaceholder: '请输入你的邮箱地址', signinContinue: '继续',
      signinOtpLabel: '验证码', signinVerifyBtn: '验证并登录', signinChangeEmail: '更换邮箱',
      signinResendCode: '重新发送验证码', signinOr: '或', signinGoogle: '使用 Google 继续',
      signinFacebook: '使用 Facebook 继续', signinApple: '使用 Apple 继续',
      signinLegalPrefix: '登录或注册即表示你同意',
      signinTerms: 'RoomGo.com 条款与细则', signinLegalAnd: '及', signinPrivacy: '隐私声明',
      signinBackHome: '← 返回 RoomGo.com', profTierBadge: '✨ RoomGo 银卡会员',
      profStatBookings: '预订数', profStatSaved: '已收藏', profStatPoints: '积分',
      profTabBookings: '我的预订', profTabDetails: '个人资料', profTabSaved: '收藏与足迹', profTabRewards: '奖励与特权',
      profSignOut: '退出登录', profBookingsTitle: '我的预订', profBookingsSub: '查看并管理你在 RoomGo.com 预订的所有酒店订单。',
      profFilterAll: '全部', profFilterUpcoming: '即将入住', profFilterCancelled: '已取消',
      profDetailsTitle: '个人资料', profDetailsSub: '保持旅客信息最新，享受更快捷的酒店办理入住体验。',
      profFullName: '姓名', profFullNamePh: '例如：Alex Tan', profEmailAddr: '电子邮箱', profPhone: '手机号码',
      profCountry: '国籍 / 地区', profRoomPref: '偏好房型', profRoomOpt1: '大床房 · 无烟楼层',
      profRoomOpt2: '双床房 · 高楼层', profRoomOpt3: '海景 / 城景套房', profRoomOpt4: '家庭公寓',
      profNotes: '饮食 / 入住备注', profNotesPh: '例如：晚上 8 点后延迟入住', profSaveChanges: '保存更改',
      profSavedTitle: '已收藏住宿与心愿单', profSavedSub: '你在 RoomGo.com 点赞收藏的酒店，随时可直接预订。',
      profExploreMore: '探索更多住宿', profRewardsTitle: 'RoomGo 积分奖励与会员特权',
      profRewardsSub: '每完成 1 笔酒店预订即可赚取 100 积分。', profRewardKicker: '当前积分余额',
      profRewardNextHint: '再预订 2 次住宿即可解锁金卡会员（享 85 折 + 免费延迟退房）。',
      profRewardTierProgress: '银卡 → 金卡会员', profPerk1Title: '🏷️ 会员专享 9 折',
      profPerk1Desc: '预订吉隆坡、槟城、马六甲与怡保精选酒店享立减优惠。',
      profPerk2Title: '🕒 优先办理入住', profPerk2Desc: '到店后视房态免费享受提前入住礼遇。',
      profPerk3Title: '🔄 灵活修改订单', profPerk3Desc: '符合条件的房型在入住前 24 小时可免费更改日期或取消。',
      navHome: '首页',
      detailClose: '关闭', detailSynced: '✓ 已同步至最近浏览',
      detailConfirmedTitle: '预订请求已确认', detailConfirmedMsg: '您的预订请求已确认，并已同步至最近浏览记录。',
      staysEyebrow: 'ROOMGO 精选房源',
      staysTitle: '- STAYS -',
      staysNote: '严选城市公寓、海景套房与温泉度假居所，透明房型与实时房态。',
      staysTagInstant: '即时确认',
      staysTagVerified: '实拍验真',
      staysTagFlexible: '灵活入住',
      footerDest: '目的地',
      footerDiscountStays: '特惠住宿',
      footerHotels: '酒店列表',
      footerFiltersOfRoom: '房型筛选',
      footerLocation: '所在位置',
      footerAboutRoomGo: '关于 RoomGo',
      footerWhyChooseUs: '为什么选择我们',
      footerOurMission: '我们的使命',
      footerOurVision: '我们的愿景',
      footerHelpCenter: '帮助中心',
      footerSupport24h: '24 小时客服',
      footerFaq: '常见问题',
      footerFeedback: '意见反馈'
    }
  };

  function applyRoomGoTranslations(lang) {
    const code = TRANSLATIONS[lang] ? lang : 'en';
    const dict = TRANSLATIONS[code];
    localStorage.setItem('roomgo_lang', code);
    localStorage.setItem('roomgo_lang_v1', code);
    try {
      const state = JSON.parse(localStorage.getItem('roomgo_display_state_v1') || '{}');
      state.langCode = code;
      localStorage.setItem('roomgo_display_state_v1', JSON.stringify(state));
    } catch (_) {
      localStorage.setItem('roomgo_display_state_v1', JSON.stringify({ regionId: 'MY', langCode: code }));
    }
    document.documentElement.lang = code;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    window.dispatchEvent(new CustomEvent('roomgo:langchange', { detail: { lang: code, dict } }));
  }

  window.RoomGoI18n = {
    translations: TRANSLATIONS,
    apply: applyRoomGoTranslations,
    getLang: () => {
      try {
        const state = JSON.parse(localStorage.getItem('roomgo_display_state_v1') || '{}');
        return localStorage.getItem('roomgo_lang') || state.langCode || 'en';
      } catch (_) {
        return localStorage.getItem('roomgo_lang') || 'en';
      }
    }
  };

  const savedDisplay = loadJson(STORAGE_KEYS.DISPLAY_STATE, {
    regionId: 'MY',
    langCode: localStorage.getItem('roomgo_lang') || 'zh-CN'
  });
  let currentLangCode = localStorage.getItem('roomgo_lang') || savedDisplay.langCode || 'zh-CN';

  // 酒店详情 / 预订弹窗
  const detailBackdrop = document.createElement('div');
  detailBackdrop.className = 'hotel-detail-backdrop';
  detailBackdrop.id = 'hotelDetailBackdrop';
  detailBackdrop.innerHTML = `
    <div class="hotel-detail-card" role="dialog" aria-modal="true">
      <img id="detailImg" src="" alt="" class="hotel-detail-hero" />
      <div class="hotel-detail-body">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
          <h3 id="detailTitle" style="font-size:18px;font-weight:800;color:#141744;"></h3>
          <span id="detailScore" class="hotel-score-badge"></span>
        </div>
        <div id="detailLoc" class="hotel-location-link"></div>
        <p id="detailSpecs" class="hotel-room-specs"></p>
        <div id="detailQuote" class="hotel-review-quote"></div>
        <div class="hotel-detail-actions">
          <div>
            <div id="detailPrice" style="font-size:19px;font-weight:800;color:#111318;"></div>
            <div id="detailSyncedLabel" style="font-size:11px;color:#5E83AE;font-weight:600;">✓ Recently Reviewed synced</div>
          </div>
          <div style="display:flex;gap:10px;">
            <button type="button" id="detailCloseBtn" style="height:38px;padding:0 16px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:600;">Close</button>
            <button type="button" id="detailConfirmBtn" class="booking-btn" style="margin-top:0;">BOOKING</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(detailBackdrop);

  function syncDetailModalLang() {
    const dict = TRANSLATIONS[currentLangCode] || TRANSLATIONS.en;
    const closeBtn = document.getElementById('detailCloseBtn');
    const confirmBtn = document.getElementById('detailConfirmBtn');
    const syncedLabel = document.getElementById('detailSyncedLabel');
    if (closeBtn) closeBtn.textContent = dict.detailClose || 'Close';
    if (confirmBtn) confirmBtn.textContent = dict.bookingButton || 'BOOKING';
    if (syncedLabel) syncedLabel.textContent = dict.detailSynced || '✓ Recently Reviewed synced';
  }

let activeDetailHotelId = '';

  function openHotelDetail(hotelId) {
    activeDetailHotelId = hotelId;
    const rawHotel = ALL_HOTELS.find((h) => h.id === hotelId);
    if (!rawHotel) return;
    const hotel = localizeHotelRecord(rawHotel, currentLangCode);

    markHotelAsViewed(hotel.id);
    syncDetailModalLang();

    document.getElementById('detailImg').src = hotel.image;
    document.getElementById('detailImg').alt = hotel.fullName || hotel.name;
    document.getElementById('detailTitle').textContent = hotel.fullName || hotel.name;
    document.getElementById('detailScore').textContent = hotel.score;
    document.getElementById('detailLoc').textContent = hotel.locationLabel;
    document.getElementById('detailSpecs').textContent = hotel.specs;
    document.getElementById('detailQuote').textContent = hotel.latestReview;
    document.getElementById('detailPrice').textContent = `${hotel.price} · ${hotel.stayMeta}`;

    detailBackdrop.classList.add('open');
  }

  document.getElementById('detailCloseBtn').addEventListener('click', () => {
    detailBackdrop.classList.remove('open');
    if (document.body.dataset.page === 'reviewed') {
      renderReviewedList();
    }
  });

  document.getElementById('detailConfirmBtn').addEventListener('click', async () => {
    const rawHotel = ALL_HOTELS.find((h) => h.id === activeDetailHotelId);
    const hotel = rawHotel ? localizeHotelRecord(rawHotel, currentLangCode) : null;

    if (!isUserSignedIn()) {
      const orderPayload = hotel
        ? {
            bookingId: 'RG-' + Math.floor(100000 + Math.random() * 900000),
            hotelId: hotel.id,
            hotelName: hotel.fullName || hotel.name,
            location: hotel.locationLabel || hotel.city,
            image: hotel.image,
            dateRange: document.querySelector('#homeSearchForm input:nth-of-type(2)')?.value || '12 Dec 2026 - 13 Dec 2026',
            guests: hotel.stayMeta || '2 travelers, 1 room',
            price: hotel.price,
            status: 'Confirmed',
            bookedAt: new Date().toLocaleDateString()
          }
        : null;

      detailBackdrop.classList.remove('open');
      redirectToSignInWithPending({ pendingBooking: orderPayload });
      return;
    }

    detailBackdrop.classList.remove('open');
    if (document.body.dataset.page === 'reviewed') {
      renderReviewedList();
    }
  });

detailBackdrop.addEventListener('click', (e) => {
    if (e.target === detailBackdrop) {
      detailBackdrop.classList.remove('open');
      if (document.body.dataset.page === 'reviewed') {
        renderReviewedList();
      }
    }
  });

  document.getElementById('detailConfirmBtn').addEventListener('click', async () => {
    const rawHotel = ALL_HOTELS.find((h) => h.id === activeDetailHotelId);
    const hotel = rawHotel ? localizeHotelRecord(rawHotel, currentLangCode) : null;
    const dateRangeVal =
      document.querySelector('#homeSearchForm input:nth-of-type(2)')?.value || '12 Dec 2026 - 13 Dec 2026';

    const orderPayload = hotel
      ? {
          bookingId: 'RG-' + Math.floor(100000 + Math.random() * 900000),
          hotelId: hotel.id,
          hotelName: hotel.fullName || hotel.name,
          location: hotel.locationLabel || hotel.city,
          image: hotel.image,
          dateRange: dateRangeVal,
          guests: hotel.stayMeta || '2 travelers, 1 room',
          price: hotel.price,
          status: 'Confirmed',
          bookedAt: new Date().toLocaleDateString()
        }
      : null;

    detailBackdrop.classList.remove('open');

    if (!isUserSignedIn()) {
      redirectToSignInWithPending({ pendingBooking: orderPayload });
      return;
    }

    if (window.RoomGoPayment && typeof window.RoomGoPayment.openCheckout === 'function') {
      window.RoomGoPayment.openCheckout(orderPayload || {});
      return;
    }

    if (orderPayload) {
      const list = loadJson('roomgo_bookings_v1', []);
      list.unshift(orderPayload);
      saveJson('roomgo_bookings_v1', list);
    }

    const dict = TRANSLATIONS[currentLangCode] || TRANSLATIONS.en;
    await showRoomGoDialog({
      type: 'notice',
      title: dict.detailConfirmedTitle || 'Booking Confirmed',
      message: dict.detailConfirmedMsg || 'Your booking request has been confirmed and synced to Recently Reviewed.'
    });
    if (document.body.dataset.page === 'reviewed') {
      renderReviewedList();
    }
  });

  function createHeartButton(hotelId) {
    const isLiked = favouriteIds.includes(hotelId);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `like-btn ${isLiked ? 'liked' : ''}`;
    btn.dataset.hotelId = hotelId;
    btn.setAttribute('aria-label', isLiked ? 'Unlike' : 'Like');
    btn.title = isLiked ? 'Unlike' : 'Like';
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    `;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleLikeHotel(hotelId);
    });
    return btn;
  }

  function createHotelRowCard(rawHotel, showReviewQuote = false) {
    const hotel = localizeHotelRecord(rawHotel, currentLangCode);
    const dict = TRANSLATIONS[currentLangCode] || TRANSLATIONS.en;
    const scoreLabel = ({
      Okay: dict.scoreOkay,
      Excellent: dict.scoreExcellent,
      Superb: dict.scoreSuperb,
      Fabulous: dict.scoreFabulous,
      'Very Good': dict.scoreVeryGood
    })[hotel.scoreLabel] || hotel.scoreLabel;
    const reviewsCount = String(hotel.reviewsCount || '').replace(/guest reviews/i, dict.guestReviewsSuffix);
    const urgency = hotel.urgency === 'There is only one option left for this price' ? dict.roomsLeftUrgency : hotel.urgency;
    const taxNote = hotel.taxNote === 'Additional fees may apply' ? dict.additionalFees : hotel.taxNote;
    const stayMeta = String(hotel.stayMeta || '').replace(/(\d+) nights?, (\d+) adults?/i, (_, nights, adults) => {
      if (currentLangCode === 'zh-CN') return `${nights}晚 · ${adults}位成人`;
      const units = dict.bookingStayMeta.split(', ');
      return `${nights} ${units[0]}, ${adults} ${units[1]}`;
    });

    const card = document.createElement('article');
    card.className = 'hotel-item-card';

    const thumbWrap = document.createElement('div');
    thumbWrap.className = 'hotel-thumb-wrap';
    thumbWrap.innerHTML = `<img src="${hotel.image}" alt="${hotel.fullName || hotel.name}" />`;
    thumbWrap.appendChild(createHeartButton(hotel.id));

    const infoMain = document.createElement('div');
    infoMain.className = 'hotel-info-main';
    infoMain.innerHTML = `
      <div>
        <div class="hotel-top-row">
          <h3 class="hotel-name">${hotel.fullName || hotel.name}</h3>
          <div class="hotel-score-box">
            <div class="hotel-score-text">
              <span class="hotel-score-label">${scoreLabel}</span>
              <span class="hotel-review-count">${reviewsCount}</span>
            </div>
            <span class="hotel-score-badge">${hotel.score}</span>
          </div>
        </div>
        <div class="hotel-location-link">${hotel.locationLabel}</div>
        <p class="hotel-room-specs">${hotel.specs}</p>
        <div class="hotel-urgency">${urgency}</div>
        ${showReviewQuote ? `<div class="hotel-review-quote">${hotel.latestReview}</div>` : ''}
      </div>
      <div class="hotel-bottom-row">
        <div class="hotel-stay-meta">${stayMeta}</div>
        <div class="hotel-price-col">
          <div class="hotel-price-main">${hotel.price}</div>
          <div class="hotel-tax-note">${taxNote}</div>
          <button type="button" class="booking-btn">${dict.bookingButton}</button>
        </div>
      </div>
    `;

    infoMain.querySelector('.booking-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      openHotelDetail(hotel.id);
    });

    card.addEventListener('click', () => {
      openHotelDetail(hotel.id);
    });

    card.appendChild(thumbWrap);
    card.appendChild(infoMain);
    return card;
  }

  function renderHomeFeatured(filterKeyword = '') {
    const track = document.getElementById('homeFeaturedHotels');
    if (!track) return;
    track.innerHTML = '';

    const dict = TRANSLATIONS[currentLangCode] || TRANSLATIONS['zh-CN'];
    const kw = (filterKeyword || activeRegionFilter || '').trim().toLowerCase();

    const byScoreDesc = (a, b) => (parseFloat(b.score) || 0) - (parseFloat(a.score) || 0);

    const seenIds = new Set();
    const uniqueAll = ALL_HOTELS.filter((h) => {
      if (seenIds.has(h.id)) return false;
      seenIds.add(h.id);
      return true;
    }).sort(byScoreDesc);

    let matched = uniqueAll.filter((h) => {
      if (!kw || kw === 'all' || kw === 'all featured' || kw === '全部精选') return true;
      const loc = localizeHotelRecord(h, currentLangCode);
      return (
        h.name.toLowerCase().includes(kw) ||
        loc.name.toLowerCase().includes(kw) ||
        (h.fullName && h.fullName.toLowerCase().includes(kw)) ||
        (loc.fullName && loc.fullName.toLowerCase().includes(kw)) ||
        h.city.toLowerCase().includes(kw) ||
        loc.city.toLowerCase().includes(kw) ||
        h.locationLabel.toLowerCase().includes(kw) ||
        loc.locationLabel.toLowerCase().includes(kw)
      );
    });

    if (matched.length < 5) {
      const existingIds = new Set(matched.map((h) => h.id));
      for (const h of uniqueAll) {
        if (!existingIds.has(h.id)) {
          existingIds.add(h.id);
          matched.push(h);
        }
        if (matched.length >= 5) break;
      }
    }

    const top5List = matched.slice(0, 5);
    if (!top5List.some((h) => h.id === featuredHotelId)) {
      featuredHotelId = top5List[Math.floor(top5List.length / 2)]?.id || '';
    }

    top5List.forEach((rawHotel) => {
      const hotel = localizeHotelRecord(rawHotel, currentLangCode);
      const card = document.createElement('article');
      card.className = 'p2-hotel-card' + (hotel.id === featuredHotelId ? ' is-featured' : '');

      const imgBox = document.createElement('div');
      imgBox.className = 'p2-card-img-box';
      imgBox.innerHTML = `<img src="${hotel.image}" alt="${hotel.name}" />`;
      imgBox.appendChild(createHeartButton(hotel.id));

      const body = document.createElement('div');
      body.className = 'p2-card-body';
      body.innerHTML = `
        <h3 class="p2-card-title">${hotel.name}</h3>
        <div class="p2-card-loc">📍 ${hotel.locationLabel}</div>
        <div class="p2-card-desc-label">${dict.cardDescLabel}</div>
        <p class="p2-card-desc">${hotel.shortDesc}</p>
        <div class="p2-metrics-row">
          <div>
            <div class="p2-metric-name">${dict.cardDistance}</div>
            <div class="p2-metric-val">${hotel.distance}</div>
          </div>
          <div>
            <div class="p2-metric-name">${dict.cardTemp}</div>
            <div class="p2-metric-val">${hotel.temp}</div>
          </div>
          <div>
            <div class="p2-metric-name">${dict.cardRating}</div>
            <div class="p2-metric-val">${hotel.score}</div>
          </div>
        </div>
        <div class="p2-card-footer">
          <div>
            <div class="p2-price-label">${dict.cardTotalPrice}</div>
            <div class="p2-price-val">${hotel.price}</div>
          </div>
          <button type="button" class="p2-plane-btn" aria-label="View & Book" title="View & Book">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
            </svg>
          </button>
        </div>
      `;

      card.addEventListener('mouseenter', () => {
        featuredHotelId = hotel.id;
        track.querySelectorAll('.p2-hotel-card').forEach((el) => el.classList.remove('is-featured'));
        card.classList.add('is-featured');
      });

      body.querySelector('.p2-plane-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        openHotelDetail(hotel.id);
      });

      card.addEventListener('click', () => {
        featuredHotelId = hotel.id;
        openHotelDetail(hotel.id);
      });

      card.appendChild(imgBox);
      card.appendChild(body);
      track.appendChild(card);
    });
  }

 function renderFavouriteList() {
    favouriteIds = getEffectiveFavouriteIds();
    const listEl = document.getElementById('favouriteHotelList');
    const badgeEl = document.getElementById('favCountBadge');
    if (!listEl) return;

    const dict = TRANSLATIONS[currentLangCode] || TRANSLATIONS.en;

    if (!isUserSignedIn()) {
      if (badgeEl) badgeEl.textContent = `0 ${dict.savedCountSuffix}`;
      listEl.innerHTML = `
        <div class="empty-state-box">
          ${dict.noSavedHotels} <a href="signin.html" style="color:#5E83AE;font-weight:700;">${dict.signIn}</a> ${dict.saveHeartHint}
        </div>
      `;
      return;
    }

    const likedHotels = favouriteIds
      .map((id) => ALL_HOTELS.find((h) => h.id === id))
      .filter(Boolean);

    if (badgeEl) badgeEl.textContent = `${likedHotels.length} ${dict.savedCountSuffix}`;

    if (!likedHotels.length) {
      listEl.innerHTML = `
        <div class="empty-state-box">
          ${dict.noSavedHotels} <a href="stay.html" style="color:#5E83AE;font-weight:700;">${dict.staysLink}</a> ${dict.orText} <a href="recently-reviewed.html" style="color:#5E83AE;font-weight:700;">${dict.recentlyReviewedLink}</a> ${dict.saveHeartHint}
        </div>
      `;
      return;
    }

    listEl.innerHTML = '';
    likedHotels.forEach((hotel) => {
      listEl.appendChild(createHotelRowCard(hotel, false));
    });
  }

  function renderReviewedList() {
    const listEl = document.getElementById('reviewedHotelList');
    const badgeEl = document.getElementById('revCountBadge');
    if (!listEl) return;

    const viewedOrdered = recentlyViewedIds
      .map((id) => ALL_HOTELS.find((h) => h.id === id))
      .filter(Boolean);
    const remaining = HOTELS_DATA.filter((h) => !recentlyViewedIds.includes(h.id));
    const orderedHotels = [...viewedOrdered, ...remaining];

    const dict = TRANSLATIONS[currentLangCode] || TRANSLATIONS.en;
    if (badgeEl) badgeEl.textContent = `${orderedHotels.length} ${dict.staysCountSuffix}`;

    listEl.innerHTML = '';
    orderedHotels.forEach((hotel) => {
      listEl.appendChild(createHotelRowCard(hotel, true));
    });
  }

  function formatDealPriceLine(totalPrice, oldPrice, nightlyPrice, dict) {
    const totalVal = totalPrice.replace(/\s*total$/i, '');
    const nightlyVal = nightlyPrice.replace(/\s*nightly$/i, '');
    if (currentLangCode === 'zh-CN') {
      return `
        <span class="deal-total-price">${totalVal} ${dict.dealTotal}</span>
        <span class="deal-old-price">${oldPrice}</span>
        <span class="deal-nightly-price">· ${nightlyVal} / ${dict.dealNightly}</span>
      `;
    }
    return `
      <span class="deal-total-price">${totalVal} ${dict.dealTotal}</span>
      <span class="deal-old-price">${oldPrice}</span>
      <span class="deal-nightly-price">· ${nightlyVal} ${dict.dealNightly}</span>
    `;
  }

  function renderMalaysia50Deals() {
    const dealsTrack = document.getElementById('malaysiaDealsTrack');
    if (!dealsTrack) return;
    dealsTrack.innerHTML = '';

    const dict = TRANSLATIONS[currentLangCode] || TRANSLATIONS.en;
    MALAYSIA_50_HOTELS.forEach((item) => {
      const [id, rawName, rawCity, reviews, score, rawBadge, totalPrice, oldPrice, nightlyPrice, image] = item;
      const nightlyVal = nightlyPrice.replace(/\s*nightly$/i, '');
      const loc = localizeHotelRecord(
        {
          id,
          name: rawName,
          city: rawCity.split('·')[0].trim(),
          score,
          _rawName: rawName,
          _rawCityKey: rawCity,
          _rawBadge: rawBadge,
          _nightlyVal: nightlyVal,
          _oldVal: oldPrice,
          _reviewsNum: reviews
        },
        currentLangCode
      );

      const name = loc.name;
      const city = loc.city;
      const translatedBadge = loc.urgency;
      const isLiked = favouriteIds.includes(id);

      const card = document.createElement('article');
      card.className = 'deal-card';
      card.innerHTML = `
        <div class="deal-card-img-wrap">
          <img src="${image}" alt="${name}" />
          <button type="button" class="like-btn ${isLiked ? 'liked' : ''}" data-hotel-id="${id}" aria-label="Like ${name}">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>
        <div class="deal-card-body">
          <div class="deal-title-score">
            <h3 class="deal-hotel-name">${name}</h3>
            <span class="deal-rating-meta">
              <span>(${reviews})</span>
              <span class="deal-score-pill">${score}</span>
            </span>
          </div>
          <div class="deal-city-text">${city}</div>
          <span class="deal-badge-tag">${translatedBadge}</span>
          <div class="deal-price-line">
            ${formatDealPriceLine(totalPrice, oldPrice, nightlyPrice, dict)}
          </div>
          <div class="deal-tax-sub">${dict.taxIncluded}</div>
        </div>
      `;

      card.querySelector('.like-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleLikeHotel(id);
      });

      card.addEventListener('click', () => {
        openHotelDetail(id);
      });

      dealsTrack.appendChild(card);
    });
  }

  function renderAllPages() {
    favouriteIds = getEffectiveFavouriteIds();
    renderHomeFeatured(document.getElementById('destInput')?.value || activeRegionFilter);
    renderFavouriteList();
    renderReviewedList();
    renderMalaysia50Deals();
    syncDetailModalLang();
  }

  document.querySelectorAll('.filter-chip, [data-city], [data-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const rawVal = chip.dataset.city || chip.dataset.filter || (chip.textContent || '').trim();
      const isAll =
        !rawVal ||
        rawVal.toLowerCase() === 'all' ||
        rawVal.toLowerCase().includes('all featured') ||
        rawVal.includes('全部精选');

      activeRegionFilter = isAll ? '' : rawVal;

      document.querySelectorAll('.filter-chip, [data-city], [data-filter]').forEach((el) => {
        el.classList.remove('active', 'is-active');
      });
      chip.classList.add('active');

      const destEl = document.getElementById('destInput');
      if (destEl) destEl.value = activeRegionFilter;

      renderHomeFeatured(activeRegionFilter);
    });
  });

  const searchForm = document.getElementById('homeSearchForm');
  const destInput = document.getElementById('destInput');
  if (searchForm && destInput) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      activeRegionFilter = destInput.value.trim();
      renderHomeFeatured(activeRegionFilter);
      document.querySelector('.showcase-stage-wrap')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  const dealsPrevBtn = document.getElementById('dealsPrevBtn');
  const dealsNextBtn = document.getElementById('dealsNextBtn');
  const dealsTrackEl = document.getElementById('malaysiaDealsTrack');

  function syncDealsArrows() {
    if (!dealsTrackEl) return;
    const maxScrollLeft = Math.max(0, dealsTrackEl.scrollWidth - dealsTrackEl.clientWidth);
    const currentScroll = dealsTrackEl.scrollLeft;

    if (dealsPrevBtn) dealsPrevBtn.classList.toggle('is-hidden', currentScroll <= 4);
    if (dealsNextBtn) dealsNextBtn.classList.toggle('is-hidden', maxScrollLeft <= 4 || currentScroll >= maxScrollLeft - 4);
  }

  if (dealsPrevBtn && dealsTrackEl) {
    dealsPrevBtn.addEventListener('click', () => {
      dealsTrackEl.scrollBy({ left: -592, behavior: 'smooth' });
    });
  }

  if (dealsNextBtn && dealsTrackEl) {
    dealsNextBtn.addEventListener('click', () => {
      dealsTrackEl.scrollBy({ left: 592, behavior: 'smooth' });
    });
  }

  if (dealsTrackEl) {
    dealsTrackEl.addEventListener('scroll', syncDealsArrows, { passive: true });
    window.addEventListener('resize', syncDealsArrows);
    setTimeout(syncDealsArrows, 80);
  }

  function applyTexts(code) {
    let resolvedLang = code;
    if (!resolvedLang) {
      try {
        const state = JSON.parse(localStorage.getItem(STORAGE_KEYS.DISPLAY_STATE) || '{}');
        resolvedLang = localStorage.getItem('roomgo_lang') || state.langCode || 'en';
      } catch (_) {
        resolvedLang = localStorage.getItem('roomgo_lang') || 'en';
      }
    }
    if (!TRANSLATIONS[resolvedLang]) resolvedLang = 'en';
    currentLangCode = resolvedLang;
    try {
      const state = loadJson(STORAGE_KEYS.DISPLAY_STATE, { regionId: 'MY' });
      state.langCode = resolvedLang;
      saveJson(STORAGE_KEYS.DISPLAY_STATE, state);
      localStorage.setItem('roomgo_lang', resolvedLang);
      localStorage.setItem('roomgo_lang_v1', resolvedLang);
    } catch (_) {}

    document.documentElement.lang = resolvedLang;
    const dict = TRANSLATIONS[resolvedLang] || TRANSLATIONS.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (keyValid(dict, k)) el.placeholder = dict[k];
    });
    document.querySelectorAll('.typewriter-text[data-typewriter-key]').forEach((el) => {
      const k = el.getAttribute('data-typewriter-key');
      if (dict[k] !== undefined) el.textContent = dict[k];
    });

    renderAllPages();

    const email = (localStorage.getItem('roomgo_user_email') || '').trim();
    const isLoggedIn = Boolean(email);
    const profileLabel = dict.myProfile || 'My Profile';
    const signInLabel = dict.signIn || 'Sign-In';
    document.querySelectorAll('#signInBtn, .signin-btn, .sign-in-btn').forEach((btn) => {
      const label = isLoggedIn ? `👤 ${profileLabel}` : signInLabel;
      btn.textContent = label;
      if (btn.tagName === 'A') btn.setAttribute('href', isLoggedIn ? 'profile.html' : 'signin.html');
      btn.title = isLoggedIn ? `${profileLabel} (${email})` : signInLabel;
    });
    window.dispatchEvent(new CustomEvent('roomgo:langchange', { detail: { lang: resolvedLang, dict } }));
  }

  function keyValid(dict, k) {
    return k && dict[k] !== undefined;
  }

  applyTexts(currentLangCode);
  window.addEventListener('roomgo:langchange', (event) => {
    const nextLang = event.detail?.lang;
    if (!TRANSLATIONS[nextLang]) return;
    currentLangCode = nextLang;
    renderAllPages();
  });

  const revealCards = document.querySelectorAll('.reveal-card');
  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          cardObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealCards.forEach((c) => cardObserver.observe(c));

  const scrollProgress = document.getElementById('scrollProgress');
  const parallaxImgs = document.querySelectorAll('.parallax-img');

  function updateScrollEffects() {
    const scrollTop = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (scrollProgress && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      scrollProgress.style.width = `${pct}%`;
    }

    parallaxImgs.forEach((img) => {
      const speed = parseFloat(img.dataset.speed || '0.15');
      const parent = img.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const offset = (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) * speed;
      img.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollEffects();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  // 显示设置模态弹窗
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    .rg-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(12, 16, 30, 0.52);
      backdrop-filter: blur(4px);
      display: none;
      align-items: flex-start;
      justify-content: center;
      padding-top: 32px;
      z-index: 9999;
    }
    .rg-backdrop.open {
      display: flex;
      animation: rgFadeIn 0.2s ease;
    }
    @keyframes rgFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .rg-modal {
      width: 92%;
      max-width: 580px;
      background: #ffffff;
      border-radius: 26px;
      padding: 24px 30px 30px;
      box-shadow: 0 22px 54px rgba(10, 14, 32, 0.26);
      color: #141744;
    }
    .rg-view { display: none; }
    .rg-view.active { display: block; }
    .rg-header {
      display: flex;
      align-items: center;
      gap: 14px;
      margin-bottom: 22px;
    }
    .rg-circle-close {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: 1px solid #9ba0b2;
      background: #ffffff;
      color: #141744;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
    }
    .rg-circle-close:hover { background: #f4f5f8; }
    .rg-back-btn {
      width: 36px;
      height: 36px;
      border: none;
      border-radius: 50%;
      background: transparent;
      color: #141744;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
    }
    .rg-back-btn:hover { background: #f2f4f8; }
    .rg-title {
      font-size: 17px;
      font-weight: 600;
      color: #141744;
    }
    .rg-fields {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-bottom: 28px;
    }
    .rg-box {
      width: 100%;
      border: 1px solid #969bb0;
      border-radius: 12px;
      background: #ffffff;
      padding: 12px 18px;
      display: flex;
      align-items: center;
      gap: 16px;
      text-align: left;
      cursor: pointer;
    }
    .rg-box:not(.disabled):hover {
      border-color: #5E83AE;
      background: #f5f8fc;
    }
    .rg-box.disabled {
      border-color: #dcdde4;
      cursor: not-allowed;
      opacity: 0.62;
    }
    .rg-box-icon {
      color: #141744;
      display: inline-flex;
      flex-shrink: 0;
    }
    .rg-box-text {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .rg-box-label {
      font-size: 12px;
      font-weight: 600;
      color: #141744;
    }
    .rg-box-val {
      font-size: 15px;
      color: #141744;
    }
    .rg-save-btn {
      width: 100%;
      height: 52px;
      border: none;
      border-radius: 999px;
      background: #141744;
      color: #ffffff;
      font-size: 16px;
      font-weight: 600;
      letter-spacing: 1px;
      cursor: pointer;
    }
    .rg-save-btn:hover { background: #5E83AE; }
    .rg-sub-list {
      display: flex;
      flex-direction: column;
      padding: 4px 12px 12px;
    }
    .rg-sub-item {
      width: 100%;
      border: none;
      border-bottom: 1px solid #ebedf2;
      background: transparent;
      padding: 18px 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      color: #141744;
      font-size: 16px;
    }
    .rg-sub-item:last-child { border-bottom: none; }
    .rg-sub-item:hover { background: #f7f8fc; }
    .rg-sub-left {
      display: inline-flex;
      align-items: center;
      gap: 14px;
    }
    .rg-flag {
      width: 24px;
      height: 16px;
      border-radius: 2px;
      flex-shrink: 0;
    }
    .rg-check { opacity: 0; color: #5E83AE; }
    .rg-sub-item.selected .rg-check { opacity: 1; }
  `;
  document.head.appendChild(styleEl);

  const modalWrap = document.createElement('div');
  modalWrap.className = 'rg-backdrop';
  modalWrap.id = 'rgDisplayBackdrop';
  modalWrap.innerHTML = `
    <div class="rg-modal" role="dialog" aria-modal="true">
      <div class="rg-view active" id="rgMainView">
        <div class="rg-header">
          <button type="button" class="rg-circle-close" id="rgCloseBtn" aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <h3 class="rg-title" id="rgModalTitle">显示设置</h3>
        </div>

        <div class="rg-fields">
          <button type="button" class="rg-box" id="rgOpenRegionBtn">
            <span class="rg-box-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="12" cy="12" r="9.5" />
                <ellipse cx="12" cy="12" rx="4.2" ry="9.5" />
                <line x1="2.8" y1="9" x2="21.2" y2="9" />
                <line x1="2.8" y1="15" x2="21.2" y2="15" />
              </svg>
            </span>
            <span class="rg-box-text">
              <span class="rg-box-label" id="rgLabelRegion">地区</span>
              <span class="rg-box-val" id="rgValRegion">马来西亚 · Malaysia</span>
            </span>
          </button>

          <button type="button" class="rg-box" id="rgOpenLangBtn">
            <span class="rg-box-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 8l6 6" />
                <path d="M4 14l6-6 2-3" />
                <path d="M2 5h12" />
                <path d="M7 2h1" />
                <path d="M22 22l-5-10-5 10" />
                <path d="M14 18h6" />
              </svg>
            </span>
            <span class="rg-box-text">
              <span class="rg-box-label" id="rgLabelLang">语言</span>
              <span class="rg-box-val" id="rgValLang">简体中文 · 中国</span>
            </span>
          </button>

          <div class="rg-box disabled" aria-disabled="true">
            <span class="rg-box-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                <rect x="2.5" y="6" width="19" height="12" rx="2" />
                <circle cx="12" cy="12" r="2.2" />
                <circle cx="6" cy="12" r="0.8" fill="currentColor" />
                <circle cx="18" cy="12" r="0.8" fill="currentColor" />
              </svg>
            </span>
            <span class="rg-box-text">
              <span class="rg-box-label" id="rgLabelCurrency">币种</span>
              <span class="rg-box-val" id="rgValCurrency">MYR (RM) · Ringgit Malaysia</span>
            </span>
          </div>
        </div>

        <button type="button" class="rg-save-btn" id="rgSaveBtn">保存</button>
      </div>

      <div class="rg-view" id="rgSubView">
        <div class="rg-header">
          <button type="button" class="rg-back-btn" id="rgBackBtn" aria-label="Back">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
          <h3 class="rg-title" id="rgSubTitle">语言</h3>
        </div>
        <div class="rg-sub-list" id="rgSubList"></div>
      </div>
    </div>
  `;
  document.body.appendChild(modalWrap);

  let savedState = { ...savedDisplay };
  let draftState = { ...savedState };

  const mainView = document.getElementById('rgMainView');
  const subView = document.getElementById('rgSubView');
  const subTitle = document.getElementById('rgSubTitle');
  const subList = document.getElementById('rgSubList');

  function syncPreview() {
    const r = REGION_OPTIONS.find((x) => x.id === draftState.regionId) || REGION_OPTIONS[0];
    const l = LANGUAGE_OPTIONS.find((x) => x.code === draftState.langCode) || LANGUAGE_OPTIONS[2];
    const dict = TRANSLATIONS[draftState.langCode] || TRANSLATIONS['zh-CN'];

    document.getElementById('rgModalTitle').textContent = dict.modalSettingsTitle;
    document.getElementById('rgLabelRegion').textContent = dict.labelRegion;
    document.getElementById('rgLabelLang').textContent = dict.labelLanguage;
    document.getElementById('rgLabelCurrency').textContent = dict.labelCurrency;
    document.getElementById('rgSaveBtn').textContent = dict.btnSave;

    document.getElementById('rgValRegion').textContent = r.label;
    document.getElementById('rgValLang').textContent = l.label;
    document.getElementById('rgValCurrency').textContent = r.currency;
  }

  function showMain() {
    subView.classList.remove('active');
    mainView.classList.add('active');
  }

  function openSub(type) {
    const dict = TRANSLATIONS[draftState.langCode] || TRANSLATIONS['zh-CN'];
    subList.innerHTML = '';

    const items = type === 'language' ? LANGUAGE_OPTIONS : REGION_OPTIONS;
    const isSelected = (opt) => (type === 'language' ? opt.code === draftState.langCode : opt.id === draftState.regionId);
    const onSelect = (opt) => {
      if (type === 'language') draftState.langCode = opt.code;
      else draftState.regionId = opt.id;
      syncPreview();
      showMain();
    };

    subTitle.textContent = type === 'language' ? dict.labelLanguage : dict.labelRegion;
    items.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rg-sub-item' + (isSelected(opt) ? ' selected' : '');
      btn.innerHTML = `
        <span class="rg-sub-left">${opt.flag}<span>${opt.label}</span></span>
        <span class="rg-check">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      `;
      btn.addEventListener('click', () => onSelect(opt));
      subList.appendChild(btn);
    });

    mainView.classList.remove('active');
    subView.classList.add('active');
  }

  function openModal() {
    draftState = { ...savedState };
    syncPreview();
    showMain();
    modalWrap.classList.add('open');
  }

  function closeModal() {
    modalWrap.classList.remove('open');
  }

  const globeBtn =
    document.getElementById('openDisplayModalBtn') ||
    document.querySelector('.nav-actions .icon-btn');

  if (globeBtn) {
    globeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openModal();
    });
  }

  document.getElementById('rgCloseBtn').addEventListener('click', closeModal);
  document.getElementById('rgOpenRegionBtn').addEventListener('click', () => openSub('region'));
  document.getElementById('rgOpenLangBtn').addEventListener('click', () => openSub('language'));
  document.getElementById('rgBackBtn').addEventListener('click', showMain);
  document.getElementById('rgSaveBtn').addEventListener('click', () => {
    savedState = { ...draftState };
    saveJson(STORAGE_KEYS.DISPLAY_STATE, savedState);
    applyTexts(savedState.langCode);
    closeModal();
  });

  modalWrap.addEventListener('click', (e) => {
    if (e.target === modalWrap) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalWrap.classList.contains('open')) closeModal();
  });

  // 全站顶栏胶囊导航
  const navPill = document.querySelector('.nav-pill');
  const navItems = Array.from(document.querySelectorAll('.nav-item'));
  const currentPageName = document.body.dataset.page || 'menu';

  const pageToNavMap = {
    home: 'home',
    stays: 'stays',
    menu: 'menu',
    favourite: 'menu',
    reviewed: 'menu',
    about: 'about',
    contact: 'contact',
    profile: null
  };

  if (navPill && navItems.length > 0) {
    const indicator = document.createElement('span');
    indicator.className = 'nav-indicator';
    navPill.prepend(indicator);

    function updateNavIndicator(activeBtn, animate = true) {
      if (!activeBtn) {
        indicator.style.opacity = '0';
        indicator.style.width = '0px';
        navItems.forEach((item) => item.classList.remove('hide-divider'));
        return;
      }
      indicator.style.opacity = '';
      if (!animate) indicator.style.transition = 'none';

      const left = activeBtn.offsetLeft;
      const width = activeBtn.offsetWidth;
      indicator.style.width = `${width}px`;
      indicator.style.transform = `translateX(${left - 4}px)`;

      const activeIndex = navItems.indexOf(activeBtn);
      navItems.forEach((item, idx) => {
        item.classList.toggle('hide-divider', idx === activeIndex - 1);
      });

      if (!animate) {
        indicator.getBoundingClientRect();
        indicator.style.transition = '';
      }
    }

    const activeNavKey = Object.prototype.hasOwnProperty.call(pageToNavMap, currentPageName)
      ? pageToNavMap[currentPageName]
      : 'menu';
    const initialActive = activeNavKey
      ? (navItems.find((b) => b.dataset.nav === activeNavKey) || navPill.querySelector('.nav-item.active') || null)
      : null;

    navItems.forEach((i) => {
      i.classList.remove('active');
      i.removeAttribute('aria-current');
    });
    if (initialActive) {
      initialActive.classList.add('active');
      initialActive.setAttribute('aria-current', 'page');
    }
    updateNavIndicator(initialActive, false);

    navItems.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.nav;
        const targetUrl = NAV_ROUTES[target];
        if (!targetUrl) return;

        navItems.forEach((i) => {
          i.classList.remove('active');
          i.removeAttribute('aria-current');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-current', 'page');
        updateNavIndicator(btn, true);

        const currentHref = decodeURIComponent(window.location.pathname.split('/').pop() || 'index.html');
        if (currentHref === targetUrl) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        window.location.href = targetUrl;
      });
    });

    window.addEventListener('resize', () => {
      const currentActive = navPill.querySelector('.nav-item.active');
      updateNavIndicator(currentActive, false);
    });
  }

  window.__ROOMGO_ALL_HOTELS__ = ALL_HOTELS;
  window.__ROOMGO_OPEN_DETAIL__ = openHotelDetail;
  window.__ROOMGO_SET_FAVS__ = (nextIds) => {
    favouriteIds = Array.isArray(nextIds) ? nextIds : [];
    saveJson(STORAGE_KEYS.FAVOURITES, favouriteIds);
  };
  window.__ROOMGO_CLEAR_USER_DATA__ = () => {
    favouriteIds = [];
    recentlyViewedIds = [];
    try {
      localStorage.removeItem(STORAGE_KEYS.FAVOURITES);
      localStorage.removeItem(STORAGE_KEYS.RECENTLY_VIEWED);
    } catch (_) {}
    document.querySelectorAll('.like-btn').forEach((btn) => {
      btn.classList.remove('liked');
      btn.setAttribute('aria-label', 'Like');
      btn.setAttribute('title', 'Like');
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', 'none');
    });
    renderFavouriteList();
    renderReviewedList();
  };

  const PAYMENT_BANKS = [
    { code: 'MB2U', name: 'Maybank2u', sub: 'FPX Instant' },
    { code: 'CIMB', name: 'CIMB Clicks', sub: 'FPX Instant' },
    { code: 'PBB', name: 'Public Bank · PBe', sub: 'FPX Instant' },
    { code: 'RHB', name: 'RHB Now', sub: 'FPX Instant' },
    { code: 'HLB', name: 'Hong Leong Connect', sub: 'FPX Instant' },
    { code: 'AMBB', name: 'AmOnline · AmBank', sub: 'FPX Instant' }
  ];

const PAYMENT_I18N = {
    'zh-CN': {
      kicker: 'ROOMGO · 安全收银台',
      title: '完成酒店订单支付',
      sub: "支持 Touch 'n Go eWallet 与 FPX 马来西亚网银",
      tngTitle: "Touch 'n Go eWallet",
      tngDesc: '电子钱包余额 / 免密或扫码快捷支付',
      fpxTitle: 'FPX 网上银行',
      fpxDesc: '马来西亚主流银行即时转账',
      tngApp: '唤醒 TNG App',
      tngQr: '生成二维码',
      tngQrNote: '使用 TNG eWallet 扫一扫完成授权',
      tngPhone: 'TNG 手机号（可选）',
      tngPhonePh: '例如：+60 12-345 6789',
      fpxBank: '选择你的 FPX 银行',
      fpxPlaceholder: '请选择合作银行',
      fpxNeedBank: '请先选择一家 FPX 合作银行。',
      subtotal: '房费小计',
      fee: '税费与服务费',
      total: '应付总额',
      reward: '完成本单可赚取 +100 RoomGo 积分',
      processing: '正在安全处理支付...',
      processingSub: '正在确认交易状态，请勿关闭窗口',
      payBtn: '立即支付',
      cancel: '取消',
      close: '关闭',
      successTitle: '支付成功 · 预订已确认',
      successSub: '订单已写入“我的预订”，可在个人中心查看。',
      goProfile: '查看我的预订',
      done: '完成',
      tngBadge: 'TNG eWallet',
      fpxBadge: 'FPX'
    },
    en: {
      kicker: 'ROOMGO · SECURE CHECKOUT',
      title: 'Complete Hotel Payment',
      sub: "Instant confirmation via Touch 'n Go eWallet or FPX",
      tngTitle: "Touch 'n Go eWallet",
      tngDesc: 'Pay with eWallet balance or quick QR approval',
      fpxTitle: 'FPX Online Banking',
      fpxDesc: 'Direct transfer from Malaysian banks',
      tngApp: 'Open TNG App',
      tngQr: 'Payment QR',
      tngQrNote: 'Scan with Touch \'n Go eWallet to approve',
      tngPhone: 'TNG Mobile Number (optional)',
      tngPhonePh: 'e.g. +60 12-345 6789',
      fpxBank: 'Select your FPX bank',
      fpxPlaceholder: 'Choose a Malaysian bank',
      fpxNeedBank: 'Please select an FPX bank before continuing.',
      subtotal: 'Room Subtotal',
      fee: 'Taxes & Service Fee',
      total: 'Total Payable',
      reward: 'Earn +100 RoomGo Points upon completion',
      processing: 'Processing payment securely...',
      processingSub: 'Verifying your transaction, please wait',
      payBtn: 'Pay Now',
      cancel: 'Cancel',
      close: 'Close',
      successTitle: 'Payment Successful · Booking Confirmed',
      successSub: 'Your order is saved to My Bookings in your profile.',
      goProfile: 'View My Bookings',
      done: 'Done',
      tngBadge: 'TNG eWallet',
      fpxBadge: 'FPX'
    },
    ms: {
      kicker: 'ROOMGO · PEMBAYARAN SELAMAT',
      title: 'Selesaikan Pembayaran Hotel',
      sub: "Pengesahan segera melalui Touch 'n Go eWallet atau FPX",
      tngTitle: "Touch 'n Go eWallet",
      tngDesc: 'Bayar guna baki eWallet atau kod QR pantas',
      fpxTitle: 'Perbankan Internet FPX',
      fpxDesc: 'Pindahan terus bank utama Malaysia',
      tngApp: 'Buka Aplikasi TNG',
      tngQr: 'Kod QR',
      tngQrNote: 'Imbas dengan Touch \'n Go eWallet untuk meluluskan',
      tngPhone: 'No. Telefon TNG (pilihan)',
      tngPhonePh: 'cth. +60 12-345 6789',
      fpxBank: 'Pilih bank FPX anda',
      fpxPlaceholder: 'Pilih bank Malaysia',
      fpxNeedBank: 'Sila pilih bank FPX terlebih dahulu.',
      subtotal: 'Subjumlah Bilik',
      fee: 'Cukai & Caj Perkhidmatan',
      total: 'Jumlah Perlu Dibayar',
      reward: 'Peroleh +100 Mata RoomGo selepas selesai',
      processing: 'Memproses pembayaran dengan selamat...',
      processingSub: 'Sedang mengesahkan transaksi, sila tunggu',
      payBtn: 'Bayar Sekarang',
      cancel: 'Batal',
      close: 'Tutup',
      successTitle: 'Pembayaran Berjaya · Tempahan Disahkan',
      successSub: 'Tempahan telah disimpan ke Tempahan Saya di profil anda.',
      goProfile: 'Lihat Tempahan Saya',
      done: 'Selesai',
      tngBadge: 'TNG eWallet',
      fpxBadge: 'FPX'
    }
  };

  function parsePayAmount(priceRaw) {
    if (typeof priceRaw === 'number' && Number.isFinite(priceRaw) && priceRaw > 0) {
      return { currency: 'MYR', amount: Math.round(priceRaw) };
    }
    const str = String(priceRaw || '').trim();
    const num = parseFloat(str.replace(/[^0-9.]/g, ''));
    return {
      currency: 'MYR',
      amount: Number.isFinite(num) && num > 0 ? Math.round(num) : 450
    };
  }

  function fmtPayMoney(currency, amount) {
    return `${currency === 'MYR' ? 'MYR' : currency} ${Number(amount || 0).toLocaleString('en-US')}`;
  }

  function ensurePayStyles() {
    if (document.getElementById('rgPayModalStyle')) return;
    const s = document.createElement('style');
    s.id = 'rgPayModalStyle';
    s.textContent = `
      .rg-pm-backdrop{position:fixed;inset:0;z-index:100060;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(10,16,38,.56);backdrop-filter:blur(10px)}
      .rg-pm-card{box-sizing:border-box;width:min(520px,100%);max-height:92vh;overflow-y:auto;padding:24px;border-radius:24px;background:linear-gradient(165deg,#ffffff 0%,#f4f8fc 100%);border:1px solid rgba(255,255,255,.95);box-shadow:0 24px 70px rgba(20,23,68,.24)}
      .rg-pm-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:16px}
      .rg-pm-kicker{font-size:10.5px;font-weight:800;letter-spacing:1.8px;color:#5E83AE;text-transform:uppercase}
      .rg-pm-title{margin:3px 0 0;font-size:19px;font-weight:800;color:#141744}
      .rg-pm-sub{margin:4px 0 0;font-size:12.5px;color:#52627a}
      .rg-pm-x{width:34px;height:34px;border-radius:50%;border:1px solid #dce6f2;background:#fff;color:#141744;font-size:19px;cursor:pointer;flex-shrink:0}
      .rg-pm-hotel{display:flex;gap:12px;align-items:center;padding:12px;border-radius:16px;background:#fff;border:1px solid #e2eaf4;margin-bottom:14px}
      .rg-pm-hotel img{width:72px;height:56px;border-radius:10px;object-fit:cover;flex-shrink:0}
      .rg-pm-hname{font-size:14px;font-weight:800;color:#141744;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .rg-pm-hmeta{font-size:12px;color:#52627a;margin-top:2px}
      .rg-pm-methods{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}
      .rg-pm-mbtn{padding:12px;border-radius:15px;border:1.5px solid #dce6f2;background:#fff;text-align:left;cursor:pointer;transition:all .15s ease}
      .rg-pm-mbtn.active{border-color:#141744;background:#f2f7ff;box-shadow:0 6px 16px rgba(20,23,68,.08)}
      .rg-pm-tag{display:inline-block;padding:2px 8px;border-radius:7px;font-size:11px;font-weight:800;margin-bottom:6px}
      .rg-pm-tag.tng{background:#e6f2ff;color:#0057b8}
      .rg-pm-tag.fpx{background:#ffeef2;color:#b91c47}
      .rg-pm-mtitle{font-size:13.5px;font-weight:800;color:#141744}
      .rg-pm-mdesc{font-size:11.5px;color:#5c6d85;margin-top:2px}
      .rg-pm-box{padding:14px;border-radius:15px;background:#fff;border:1px solid #e2eaf4;margin-bottom:14px}
      .rg-pm-tabs{display:inline-flex;gap:6px;padding:3px;border-radius:10px;background:#eef3f9;margin-bottom:10px}
      .rg-pm-tab{border:none;background:transparent;padding:6px 11px;border-radius:8px;font-size:12px;font-weight:700;color:#4b5d75;cursor:pointer}
      .rg-pm-tab.active{background:#fff;color:#141744;box-shadow:0 2px 6px rgba(20,23,68,.08)}
      .rg-pm-input,.rg-pm-select{width:100%;box-sizing:border-box;height:40px;padding:0 12px;border-radius:10px;border:1px solid #cdd9e8;background:#f9fbfe;color:#141744;font-size:13px}
      .rg-pm-qr{display:flex;align-items:center;gap:12px;padding:10px;border-radius:12px;background:#f4f8fd;border:1px dashed #9cb5d3}
      .rg-pm-qr-code{width:56px;height:56px;border-radius:8px;background:#fff;padding:5px;border:1px solid #dbe4f0;display:grid;grid-template-columns:repeat(4,1fr);gap:2px;flex-shrink:0}
      .rg-pm-qr-code i{display:block;border-radius:1px;background:#141744}
      .rg-pm-qr-code i.b{background:#0057b8}
      .rg-pm-qr-code i.n{background:transparent}
      .rg-pm-sum{padding:12px 14px;border-radius:14px;background:#eef3f9;font-size:12.5px;color:#334155;margin-bottom:10px}
      .rg-pm-row{display:flex;justify-content:space-between;margin:4px 0}
      .rg-pm-row.tot{padding-top:7px;margin-top:7px;border-top:1px solid #d5e0ec;font-size:14.5px;font-weight:800;color:#141744}
      .rg-pm-err{min-height:18px;font-size:12px;font-weight:700;color:#dc2626;margin-bottom:10px}
      .rg-pm-foot{display:flex;gap:10px;justify-content:flex-end}
      .rg-pm-btn{min-height:42px;padding:0 18px;border-radius:999px;font-size:13px;font-weight:800;cursor:pointer}
      .rg-pm-btn:disabled{opacity:.55;cursor:not-allowed}
      .rg-pm-btn.sec{border:1px solid #d5e0ec;background:#fff;color:#466282}
      .rg-pm-btn.pri{border:none;background:linear-gradient(135deg,#141744,#5E83AE);color:#fff}
      .rg-pm-spin{width:38px;height:38px;margin:0 auto 12px;border-radius:50%;border:3px solid #dce6f2;border-top-color:#141744;animation:rgPmRot .8s linear infinite}
      @keyframes rgPmRot{to{transform:rotate(360deg)}}
      @media(max-width:500px){.rg-pm-methods{grid-template-columns:1fr}.rg-pm-foot{flex-direction:column-reverse}.rg-pm-btn{width:100%}}
    `;
    document.head.appendChild(s);
  }

  window.RoomGoPayment = {
    openCheckout(draft = {}) {
      ensurePayStyles();
      document.getElementById('rgPayModalBackdrop')?.remove();

      const t = PAYMENT_I18N[currentLangCode] || PAYMENT_I18N.en;
      const hotelName = String(draft.hotelName || 'RoomGo Stay').trim();
      const hotelId = String(draft.hotelId || 'roomgo-stay').trim();
      const location = String(draft.location || 'Malaysia').trim();
      const image = draft.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80';
      const dateRange = String(draft.dateRange || '12 Dec 2026 - 13 Dec 2026').trim();
      const guests = String(draft.guests || '3 nights, 2 adults').trim();

      const { currency, amount: baseAmount } = parsePayAmount(draft.price);
      const feeAmount = Math.max(15, Math.round(baseAmount * 0.06));
      const totalAmount = baseAmount + feeAmount;

      let method = 'tng';
      let tngMode = 'app';
      let bankCode = '';
      let busy = false;

      const backdrop = document.createElement('div');
      backdrop.id = 'rgPayModalBackdrop';
      backdrop.className = 'rg-pm-backdrop';

      const qrCells = [1,1,0,1, 1,0,1,1, 0,1,1,0, 1,1,0,1];

      function renderForm() {
        const channelBox =
          method === 'tng'
            ? `<div class="rg-pm-box">
                <div class="rg-pm-tabs">
                  <button type="button" class="rg-pm-tab ${tngMode === 'app' ? 'active' : ''}" data-tng="app">${t.tngApp}</button>
                  <button type="button" class="rg-pm-tab ${tngMode === 'qr' ? 'active' : ''}" data-tng="qr">${t.tngQr}</button>
                </div>
                ${
                  tngMode === 'qr'
                    ? `<div class="rg-pm-qr">
                        <div class="rg-pm-qr-code">${qrCells.map((v, i) => `<i class="${v === 0 ? 'n' : i % 3 === 0 ? 'b' : ''}"></i>`).join('')}</div>
                        <div style="font-size:12px;color:#334155;"><strong>${fmtPayMoney(currency, totalAmount)}</strong><br/>${t.tngQrNote}</div>
                      </div>`
                    : `<label style="display:block;font-size:12px;font-weight:700;color:#141744;margin-bottom:6px;">${t.tngPhone}</label>
                       <input type="tel" class="rg-pm-input" id="rgPmTngPhone" placeholder="${t.tngPhonePh}" />`
                }
              </div>`
            : `<div class="rg-pm-box">
                <label style="display:block;font-size:12px;font-weight:700;color:#141744;margin-bottom:6px;">${t.fpxBank}</label>
                <select class="rg-pm-select" id="rgPmBank">
                  <option value="">${t.fpxPlaceholder}</option>
                  ${PAYMENT_BANKS.map((b) => `<option value="${b.code}" ${bankCode === b.code ? 'selected' : ''}>${b.name} (${b.sub})</option>`).join('')}
                </select>
              </div>`;

        backdrop.innerHTML = `
          <div class="rg-pm-card" role="dialog" aria-modal="true">
            <div class="rg-pm-top">
              <div>
                <div class="rg-pm-kicker">${t.kicker}</div>
                <h2 class="rg-pm-title">${t.title}</h2>
                <p class="rg-pm-sub">${t.sub}</p>
              </div>
              <button type="button" class="rg-pm-x" id="rgPmClose" aria-label="${t.close}">×</button>
            </div>

            <div class="rg-pm-hotel">
              <img src="${image}" alt="${hotelName}" />
              <div style="min-width:0;flex:1;">
                <div class="rg-pm-hname">${hotelName}</div>
                <div class="rg-pm-hmeta">📍 ${location} · ${guests}</div>
                <div class="rg-pm-hmeta">📅 ${dateRange}</div>
              </div>
            </div>

            <div class="rg-pm-methods">
              <button type="button" class="rg-pm-mbtn ${method === 'tng' ? 'active' : ''}" data-pm="tng">
                <span class="rg-pm-tag tng">${t.tngBadge}</span>
                <div class="rg-pm-mtitle">${t.tngTitle}</div>
                <div class="rg-pm-mdesc">${t.tngDesc}</div>
              </button>
              <button type="button" class="rg-pm-mbtn ${method === 'fpx' ? 'active' : ''}" data-pm="fpx">
                <span class="rg-pm-tag fpx">${t.fpxBadge}</span>
                <div class="rg-pm-mtitle">${t.fpxTitle}</div>
                <div class="rg-pm-mdesc">${t.fpxDesc}</div>
              </button>
            </div>

            ${channelBox}

            <div class="rg-pm-sum">
              <div class="rg-pm-row"><span>${t.subtotal}</span><span>${fmtPayMoney(currency, baseAmount)}</span></div>
              <div class="rg-pm-row"><span>${t.fee}</span><span>${fmtPayMoney(currency, feeAmount)}</span></div>
              <div class="rg-pm-row tot"><span>${t.total}</span><span>${fmtPayMoney(currency, totalAmount)}</span></div>
            </div>

            <div style="font-size:11.5px;font-weight:700;color:#2c6e58;margin-bottom:8px;">✨ ${t.reward}</div>
            <div class="rg-pm-err" id="rgPmErr"></div>

            <div class="rg-pm-foot">
              <button type="button" class="rg-pm-btn sec" id="rgPmCancel">${t.cancel}</button>
              <button type="button" class="rg-pm-btn pri" id="rgPmSubmit">${t.payBtn} · ${fmtPayMoney(currency, totalAmount)}</button>
            </div>
          </div>
        `;

        backdrop.querySelector('#rgPmClose')?.addEventListener('click', () => {
          if (!busy) backdrop.remove();
        });
        backdrop.querySelector('#rgPmCancel')?.addEventListener('click', () => {
          if (!busy) backdrop.remove();
        });
        backdrop.addEventListener('click', (e) => {
          if (e.target === backdrop && !busy) backdrop.remove();
        });

        backdrop.querySelectorAll('[data-pm]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (busy) return;
            method = btn.dataset.pm;
            renderForm();
          });
        });

        backdrop.querySelectorAll('[data-tng]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (busy) return;
            tngMode = btn.dataset.tng;
            renderForm();
          });
        });

        backdrop.querySelector('#rgPmBank')?.addEventListener('change', (e) => {
          bankCode = e.target.value;
          const err = backdrop.querySelector('#rgPmErr');
          if (err && bankCode) err.textContent = '';
        });

        backdrop.querySelector('#rgPmSubmit')?.addEventListener('click', () => {
          if (busy) return;
          if (method === 'fpx') {
            bankCode = backdrop.querySelector('#rgPmBank')?.value || bankCode;
            if (!bankCode) {
              const err = backdrop.querySelector('#rgPmErr');
              if (err) err.textContent = t.fpxNeedBank;
              return;
            }
          }

          busy = true;
          backdrop.innerHTML = `
            <div class="rg-pm-card" style="text-align:center;padding:28px 20px;">
              <div class="rg-pm-spin"></div>
              <h2 class="rg-pm-title">${t.processing}</h2>
              <p class="rg-pm-sub">${t.processingSub}</p>
            </div>
          `;

          setTimeout(() => {
            const bookingId = 'RG-' + Math.floor(100000 + Math.random() * 900000);
            const record = {
              bookingId,
              hotelId,
              hotelName,
              location,
              image,
              dateRange,
              guests,
              price: fmtPayMoney(currency, totalAmount),
              paymentMethod: method === 'tng' ? t.tngBadge : `${t.fpxBadge} (${bankCode})`,
              status: 'Confirmed',
              bookedAt: new Date().toLocaleDateString()
            };

            const existing = loadJson('roomgo_bookings_v1', []);
            existing.unshift(record);
            saveJson('roomgo_bookings_v1', existing);
            window.dispatchEvent(new CustomEvent('roomgo:bookingcreated', { detail: record }));

            busy = false;
            backdrop.innerHTML = `
              <div class="rg-pm-card" style="text-align:center;padding:24px 20px;">
                <div class="rg-pm-kicker">${t.kicker}</div>
                <h2 class="rg-pm-title" style="margin-top:6px;">${t.successTitle}</h2>
                <p class="rg-pm-sub">${t.successSub}</p>
                <div style="margin:14px 0;padding:7px 14px;display:inline-block;border-radius:999px;background:#eef4fa;font-size:12.5px;font-weight:800;color:#141744;">
                  ${record.bookingId} · ${record.paymentMethod} · ${record.price}
                </div>
                <div class="rg-pm-foot" style="justify-content:center;margin-top:6px;">
                  <button type="button" class="rg-pm-btn sec" id="rgPmDone">${t.done}</button>
                  <button type="button" class="rg-pm-btn pri" id="rgPmProfile">${t.goProfile}</button>
                </div>
              </div>
            `;

            backdrop.querySelector('#rgPmDone')?.addEventListener('click', () => backdrop.remove());
            backdrop.querySelector('#rgPmProfile')?.addEventListener('click', () => {
              backdrop.remove();
              window.location.href = 'profile.html';
            });
          }, 900);
        });
      }

      document.body.appendChild(backdrop);
      renderForm();
    }
  };

  // 自动同步全局 footer（若当前页面已有 .rg-footer 或为 signin 页面则跳过）
  if (
    !document.body.classList.contains('rg-signin-body') &&
    !document.querySelector('footer.rg-footer') &&
    document.body
  ) {
    const footerEl = document.createElement('footer');
    footerEl.className = 'rg-footer';
    footerEl.innerHTML = `
      <div class="rg-footer-inner">
        <div class="rg-footer-col">
          <h4 data-i18n="navHome">Home</h4>
          <ul class="rg-footer-links">
            <li><a href="index.html#homeFeaturedHotels" data-i18n="footerDest">Destination</a></li>
            <li><a href="index.html#malaysiaDealsSection" data-i18n="footerDiscountStays">Discount Stays</a></li>
          </ul>
        </div>

        <div class="rg-footer-col">
          <h4 data-i18n="navMenu">Menu</h4>
          <ul class="rg-footer-links">
            <li><a href="stay.html" data-i18n="footerHotels">Hotels</a></li>
            <li><a href="menu.html" data-i18n="footerFiltersOfRoom">Filters of room</a></li>
            <li><a href="index.html#quickCityFilters" data-i18n="footerLocation">Location</a></li>
          </ul>
        </div>

        <div class="rg-footer-col">
          <h4 data-i18n="navAbout">About</h4>
          <ul class="rg-footer-links">
            <li><a href="about.html#top" data-i18n="footerAboutRoomGo">About RoomGo</a></li>
            <li><a href="about.html#whyChooseUs" data-i18n="footerWhyChooseUs">Why Choose Us</a></li>
            <li><a href="about.html#missionVisionSection" data-i18n="footerOurMission">Our Mission</a></li>
            <li><a href="about.html#missionVisionSection" data-i18n="footerOurVision">Our Vision</a></li>
          </ul>
        </div>

        <div class="rg-footer-col">
          <h4 data-i18n="navContact">Contact us</h4>
          <ul class="rg-footer-links">
            <li><a href="contact.html" data-i18n="footerHelpCenter">Help center</a></li>
            <li><a href="contact.html" data-i18n="footerSupport24h">24H customer service</a></li>
            <li><a href="contact.html" data-i18n="footerFaq">FAQ</a></li>
            <li><a href="contact.html" data-i18n="footerFeedback">Feedback</a></li>
          </ul>
        </div>

        <div class="rg-footer-divider" aria-hidden="true"></div>

        <div class="rg-footer-brand">
          <a href="index.html" class="rg-footer-logo-badge" aria-label="RoomGo.com">
            <img src="images/wlogo.png" alt="RoomGo.com" />
          </a>
          <div class="rg-social-row">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" class="rg-social-icon" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" class="rg-social-icon" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" class="rg-social-icon" aria-label="X">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(footerEl);
    applyTexts(currentLangCode);
  }

  document.querySelectorAll('.feature-card[data-target]').forEach((card) => {
    card.addEventListener('click', () => {
      const target = card.dataset.target;
      if (target === 'favourite') {
        window.location.href = 'favourite.html';
      } else if (target === 'reviewed') {
        window.location.href = 'recently-reviewed.html';
      }
    });
  });

  const apply333B49ToDarkText = () => {
    const TARGET_COLOR = '#333B49';

    const styleId = 'rgGlobalDarkTextTo333B49';
    let styleTag = document.getElementById(styleId);
    if (!styleTag) {
      styleTag = document.createElement('style');
      styleTag.id = styleId;
      document.head.appendChild(styleTag);
    }

    styleTag.textContent = `
      body,
      body h1, body h2, body h3, body h4, body h5, body h6,
      body p, body span, body a, body li, body label,
      body strong, body b, body em, body small, body div,
      body input, body textarea, body select, body option, body button,
      body th, body td {
        color: ${TARGET_COLOR};
      }

      body [style*="color:#000"], body [style*="color: #000"],
      body [style*="color:#000000"], body [style*="color: #000000"],
      body [style*="color:#111"], body [style*="color: #111"],
      body [style*="color:#111318"], body [style*="color: #111318"],
      body [style*="color:#141744"], body [style*="color: #141744"],
      body [style*="color:black"], body [style*="color: black"],
      body [style*="color:rgb(0, 0, 0)"], body [style*="color: rgb(0, 0, 0)"],
      body [style*="color:rgb(17, 19, 24)"], body [style*="color: rgb(17, 19, 24)"],
      body [style*="color:rgb(20, 23, 68)"], body [style*="color: rgb(20, 23, 68)"] {
        color: ${TARGET_COLOR} !important;
      }
    `;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
    const seenElements = new Set();
    let node = walker.currentNode;

    while (node) {
      if (!seenElements.has(node) && node.tagName !== 'SCRIPT' && node.tagName !== 'STYLE' && node.tagName !== 'SVG') {
        seenElements.add(node);
        const hasDirectText = Array.from(node.childNodes).some(
          (child) => child.nodeType === Node.TEXT_NODE && child.textContent.trim().length > 0
        );

        if (hasDirectText) {
          const computedColor = getComputedStyle(node).color;
          const match = computedColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
          if (match) {
            const r = Number(match[1]);
            const g = Number(match[2]);
            const b = Number(match[3]);
            if (r <= 65 && g <= 65 && b <= 75) {
              node.style.setProperty('color', TARGET_COLOR, 'important');
            }
          }
        }
      }
      node = walker.nextNode();
    }
  };

  apply333B49ToDarkText();
  window.addEventListener('roomgo:langchange', () => {
    setTimeout(apply333B49ToDarkText, 0);
  });
});

// =========================================================
// RoomGo.com 完整前端闭环：登录、验证码、My Bookings 与个人中心
// =========================================================
(function () {
  const USER_KEY = 'roomgo_user_email';
  const PROFILE_KEY = 'roomgo_user_profile_v1';
  const PREF_KEY = 'roomgo_user_prefs_v1';
  const BOOKINGS_KEY = 'roomgo_bookings_v1';
  const FAV_KEY = 'roomgo_favourites_v1';
  const RETURN_KEY = 'roomgo_signin_return';
  const PENDING_BOOKING_KEY = 'roomgo_pending_booking_v1';

  try {
    const existing = localStorage.getItem(USER_KEY);
    if (existing === 'Google Member' || existing === 'Apple Member' || existing === 'Facebook Member') {
      localStorage.removeItem(USER_KEY);
    }
  } catch (_) {}

  function getUserEmail() {
    try {
      return (localStorage.getItem(USER_KEY) || '').trim();
    } catch (_) {
      return '';
    }
  }

  function setUserEmail(email) {
    try {
      if (email) {
        localStorage.setItem(USER_KEY, email.trim());
      } else {
        localStorage.removeItem(USER_KEY);
      }
    } catch (_) {}
  }

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function addBooking(order) {
    if (!order || !order.hotelName) return;
    const list = readJSON(BOOKINGS_KEY, []);
    list.unshift(order);
    writeJSON(BOOKINGS_KEY, list);
  }

  function consumePendingBooking() {
    if (!getUserEmail()) return false;
    try {
      const raw = sessionStorage.getItem(PENDING_BOOKING_KEY);
      if (!raw) return false;
      sessionStorage.removeItem(PENDING_BOOKING_KEY);
      const order = JSON.parse(raw);
      if (order && order.hotelName) {
        addBooking(order);
        return true;
      }
    } catch (_) {}
    return false;
  }

  function getCanonicalRoomGoLang() {
    try {
      const state = JSON.parse(localStorage.getItem('roomgo_display_state_v1') || '{}');
      const code = localStorage.getItem('roomgo_lang') || state.langCode || 'en';
      return ['en', 'ms', 'zh-CN'].includes(code) ? code : 'en';
    } catch (_) {
      const code = localStorage.getItem('roomgo_lang') || 'en';
      return ['en', 'ms', 'zh-CN'].includes(code) ? code : 'en';
    }
  }

  function isAuthTrigger(el) {
    if (!el) return false;
    const tag = (el.tagName || '').toUpperCase();
    if (tag !== 'A' && tag !== 'BUTTON' && el.getAttribute('role') !== 'button') return false;
    const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
    return (
      text === 'Sign-In' ||
      text === 'Sign In' ||
      text === '登录' ||
      text === 'Log Masuk' ||
      text.includes('My Profile') ||
      text.includes('我的个人中心') ||
      text.includes('Profil Saya') ||
      el.classList.contains('sign-in-btn') ||
      el.id === 'signInBtn'
    );
  }

  function syncTopbarAuthButtons() {
    const email = getUserEmail();
    const rawLang = getCanonicalRoomGoLang();
    const langKey =
      typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS[rawLang]
        ? rawLang
        : String(rawLang).toLowerCase().indexOf('zh') === 0
        ? 'zh-CN'
        : String(rawLang).toLowerCase() === 'ms' || String(rawLang).toLowerCase() === 'bm'
        ? 'ms'
        : 'en';

    const dict = (typeof TRANSLATIONS !== 'undefined' && (TRANSLATIONS[langKey] || TRANSLATIONS.en)) || {};
    const profileLabel =
      dict.myProfile || (langKey === 'zh-CN' ? '我的个人中心' : langKey === 'ms' ? 'Profil Saya' : 'My Profile');
    const signInLabel =
      dict.signIn || (langKey === 'zh-CN' ? '登录' : langKey === 'ms' ? 'Log Masuk' : 'Sign-In');

    document.querySelectorAll('a, button, [role="button"]').forEach((el) => {
      if (!isAuthTrigger(el)) return;
      const svg = el.querySelector('svg');
      const labelSpan = el.querySelector('[data-i18n="signIn"]') || el.querySelector('span');
      const finalText = email ? `👤 ${profileLabel}` : signInLabel;

      if (labelSpan) {
        labelSpan.textContent = finalText;
      } else if (svg) {
        el.innerHTML = '';
        el.appendChild(svg);
        const span = document.createElement('span');
        span.textContent = finalText;
        el.appendChild(span);
      } else {
        el.innerHTML = `<span style="font-weight:700;">${finalText}</span>`;
      }

      if (el.tagName === 'A') el.setAttribute('href', email ? 'profile.html' : 'signin.html');
      el.title = email
        ? `${profileLabel} (${email})`
        : langKey === 'zh-CN'
        ? '登录 RoomGo.com'
        : langKey === 'ms'
        ? 'Log masuk ke RoomGo.com'
        : 'Sign in to RoomGo.com';

      if (!el.dataset.roomgoAuthClickBound) {
        el.dataset.roomgoAuthClickBound = '1';
        el.addEventListener('click', (event) => {
          event.preventDefault();
          if (getUserEmail()) {
            window.location.href = 'profile.html';
          } else {
            try {
              const current = new URL(window.location.href);
              const currentPage = current.pathname.split('/').pop() || 'index.html';
              if (!['index.html', 'signin.html', 'profile.html'].includes(currentPage)) {
                sessionStorage.setItem(RETURN_KEY, window.location.href);
              } else {
                sessionStorage.removeItem(RETURN_KEY);
              }
            } catch (_) {}
            window.location.href = 'signin.html';
          }
        });
      }
    });
  }

  function initSignInPage() {
    const form = document.getElementById('rgSigninForm');
    const emailInput = document.getElementById('rgSigninEmail');
    if (!form || !emailInput) return;

    const emailStep = document.getElementById('rgEmailStep');
    const otpStep = document.getElementById('rgOtpStep');
    const otpInput = document.getElementById('rgSigninOtp');
    const otpDesc = document.getElementById('rgOtpSentDesc');
    const verifyBtn = document.getElementById('rgVerifyOtpBtn');
    const changeEmailBtn = document.getElementById('rgChangeEmailBtn');
    const resendBtn = document.getElementById('rgResendOtpBtn');
    const feedback = document.getElementById('rgSigninFeedback');

    let currentCode = '';
    let currentEmail = '';
    let countdownId = null;
    let isNavigating = false;

    function setMsg(text, color) {
      if (!feedback) return;
      feedback.textContent = text;
      feedback.style.color = color || '#334155';
    }

    function startTimer(sec) {
      if (!resendBtn) return;
      clearInterval(countdownId);
      let left = sec;
      resendBtn.disabled = true;
      resendBtn.textContent = `Resend code (${left}s)`;
      countdownId = setInterval(() => {
        left -= 1;
        if (left <= 0) {
          clearInterval(countdownId);
          resendBtn.disabled = false;
          resendBtn.textContent = 'Resend code';
        } else {
          resendBtn.textContent = `Resend code (${left}s)`;
        }
      }, 1000);
    }

    function dispatchCode(email) {
      currentEmail = email;
      currentCode = String(Math.floor(100000 + Math.random() * 900000));
      if (emailStep) emailStep.style.display = 'none';
      if (otpStep) otpStep.style.display = 'flex';
      if (otpDesc) {
        otpDesc.innerHTML = `6-digit code sent to <strong>${email}</strong><br/><span class="rg-otp-demo-badge">Code: ${currentCode}</span>`;
      }
      if (otpInput) {
        otpInput.value = '';
        otpInput.focus();
      }
      setMsg('Enter the 6-digit verification code to complete sign-in.', '#1d4ed8');
      startTimer(30);
    }

    function finishLogin(verifiedEmail) {
      if (isNavigating) return;
      isNavigating = true;
      clearInterval(countdownId);

      setUserEmail(verifiedEmail);
      const addedPending = consumePendingBooking();

      let nextUrl = 'profile.html';
      try {
        const savedReturn = sessionStorage.getItem(RETURN_KEY);
        if (savedReturn) {
          const parsedReturn = new URL(savedReturn, window.location.origin);
          const returnPage = parsedReturn.pathname.split('/').pop() || 'index.html';
          if (
            parsedReturn.origin === window.location.origin &&
            !['index.html', 'signin.html', 'profile.html'].includes(returnPage)
          ) {
            nextUrl = parsedReturn.href;
          }
        }
        sessionStorage.removeItem(RETURN_KEY);
      } catch (_) {}

      if (addedPending) nextUrl = 'profile.html';

      setMsg(
        addedPending
          ? `Signed in as ${verifiedEmail}. Hotel saved to My Bookings – opening your profile...`
          : `Signed in as ${verifiedEmail}. Opening your profile...`,
        '#15803d'
      );
      syncTopbarAuthButtons();
      window.location.replace(nextUrl);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (otpStep && otpStep.style.display !== 'none') {
        verifyBtn?.click();
        return;
      }
      const email = emailInput.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setMsg('Please enter a valid email address.', '#b91c1c');
        emailInput.focus();
        return;
      }
      dispatchCode(email);
    });

    verifyBtn?.addEventListener('click', () => {
      if (verifyBtn.dataset.verifying === 'true' || isNavigating) return;

      const entered = (otpInput?.value || '').replace(/\D/g, '').trim();
      if (entered.length !== 6) {
        setMsg('Please enter the 6-digit verification code.', '#b91c1c');
        otpInput?.focus();
        return;
      }
      if (entered !== currentCode) {
        setMsg('Verification code does not match. Please try again.', '#b91c1c');
        otpInput?.focus();
        return;
      }

      verifyBtn.dataset.verifying = 'true';
      verifyBtn.disabled = true;
      if (otpInput) otpInput.disabled = true;
      if (changeEmailBtn) changeEmailBtn.disabled = true;
      if (resendBtn) resendBtn.disabled = true;

      const originalBtnText = verifyBtn.textContent;
      verifyBtn.textContent = 'Verifying... (3s)';
      setMsg('Verifying code and signing you in (3s)...', '#1d4ed8');

      setTimeout(() => {
        if (isNavigating) return;
        finishLogin(currentEmail);
      }, 3000);
    });

    otpInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        verifyBtn?.click();
      }
    });

    changeEmailBtn?.addEventListener('click', () => {
      clearInterval(countdownId);
      if (otpStep) otpStep.style.display = 'none';
      if (emailStep) emailStep.style.display = 'flex';
      setMsg('', '#334155');
      emailInput.focus();
    });

    resendBtn?.addEventListener('click', () => {
      if (currentEmail) dispatchCode(currentEmail);
    });

    document.querySelectorAll('.rg-signin-social-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const provider = (btn.dataset.provider || 'member').toLowerCase();
        const suggestedEmail = `${provider}.traveler@roomgo.com`;
        if (emailStep) emailStep.style.display = 'flex';
        if (otpStep) otpStep.style.display = 'none';
        emailInput.value = suggestedEmail;
        dispatchCode(suggestedEmail);
      });
    });
  }

  function initProfilePage() {
    const bookingsContainer = document.getElementById('rgBookingsList');
    if (!bookingsContainer) return;

    consumePendingBooking();
    const email = getUserEmail();
    if (!email) {
      try {
        sessionStorage.setItem(RETURN_KEY, 'profile.html');
      } catch (_) {}
      window.location.href = 'signin.html';
      return;
    }

    // 同步当前 localStorage 里的收藏到内存状态，避免残留
    const currentSavedIds = readJSON(FAV_KEY, []);
    if (typeof window.__ROOMGO_SET_FAVS__ === 'function') {
      window.__ROOMGO_SET_FAVS__(currentSavedIds);
    }

    const fallbackName = email.includes('@') ? email.split('@')[0] : email;
    const profile = Object.assign(
      {
        fullName: fallbackName,
        phone: '+60 12-345 6789',
        country: 'Malaysia',
        roomPref: 'King Bed · Non-smoking',
        emergency: '',
        notes: ''
      },
      readJSON(PROFILE_KEY, {})
    );

    const prefs = Object.assign(
      {
        currency: 'MYR (RM)',
        invoiceName: '',
        taxId: '',
        reminder: 'Email & On-site Alerts'
      },
      readJSON(PREF_KEY, {})
    );

    function updateSummary() {
      const bookings = readJSON(BOOKINGS_KEY, []);
      const savedIds = readJSON(FAV_KEY, []);
      const activeCount = bookings.filter((b) => b.status !== 'Cancelled').length;
      const points = 250 + activeCount * 100;
      const rawName = String(profile.fullName || fallbackName || '').trim();
      const nameToShow = rawName || 'RoomGo Traveler';
      const lettersOnly = nameToShow.replace(/[^a-zA-Z\u4e00-\u9fa5]/g, '');
      const avatarText = (lettersOnly.slice(0, 2) || 'RG').toUpperCase();

      const elAvatar = document.getElementById('rgProfAvatar');
      const elName = document.getElementById('rgProfDisplayName');
      const elEmail = document.getElementById('rgProfDisplayEmail');
      const elB = document.getElementById('rgStatBookings');
      const elS = document.getElementById('rgStatSaved');
      const elP = document.getElementById('rgStatPoints');
      const elTB = document.getElementById('rgTabBookingCount');
      const elTS = document.getElementById('rgTabSavedCount');
      const elTier = document.getElementById('rgProfTierBadge');
      const elBigPts = document.getElementById('rgRewardPointsBig');
      const elHint = document.getElementById('rgRewardNextHint');
      const elBar = document.getElementById('rgRewardBarFill');

      if (elAvatar) elAvatar.textContent = avatarText;
      if (elName) elName.textContent = nameToShow;
      if (elEmail) elEmail.textContent = email;
      if (elB) elB.textContent = String(activeCount);
      if (elS) elS.textContent = String(savedIds.length);
      if (elP) elP.textContent = String(points);
      if (elTB) elTB.textContent = String(bookings.length);
      if (elTS) elTS.textContent = String(savedIds.length);

      if (elTier) {
        elTier.textContent = points >= 500 ? '👑 RoomGo Gold Member' : '✨ RoomGo Silver Member';
      }
      if (elBigPts) elBigPts.textContent = `${points} RoomGo Points`;
      if (elHint) {
        elHint.textContent =
          points >= 500
            ? 'You have unlocked RoomGo Gold Member benefits!'
            : `Earn ${500 - points} more points to unlock Gold Member perks.`;
      }
      if (elBar) {
        elBar.style.width = `${Math.min(100, Math.round((points / 500) * 100))}%`;
      }
    }

   function drawSavedStays() {
  const savedContainer = document.getElementById('rgSavedList');
  if (!savedContainer) return;

  const lang = getCanonicalRoomGoLang();
  const dict = (typeof TRANSLATIONS !== 'undefined' && (TRANSLATIONS[lang] || TRANSLATIONS.en)) || {};
  const isZh = lang === 'zh-CN';
  const isMs = lang === 'ms';

  const savedIds = readJSON(FAV_KEY, []);
  const allHotels = Array.isArray(window.__ROOMGO_ALL_HOTELS__) ? window.__ROOMGO_ALL_HOTELS__ : [];
  const likedHotels = savedIds
    .map((id) => allHotels.find((h) => h.id === id))
    .filter(Boolean)
    .map((rawHotel) =>
      typeof window.__ROOMGO_LOCALIZE_HOTEL__ === 'function'
        ? window.__ROOMGO_LOCALIZE_HOTEL__(rawHotel, lang)
        : rawHotel
    );

  if (!likedHotels.length) {
    savedContainer.innerHTML = `
      <div class="rg-empty-box">
        <strong>${isZh ? '还没有收藏任何酒店。' : isMs ? 'Belum ada hotel disimpan.' : 'No saved hotels yet.'}</strong>
        <p style="margin:6px 0 0;font-size:13px;">
          ${isZh ? '前往首页或住宿列表点击爱心即可收藏。' : isMs ? 'Tekan ikon hati pada hotel di laman utama untuk menyimpan.' : 'Tap the heart icon on any hotel card to save it here.'}
        </p>
        <a href="index.html">${isZh ? '去探索酒店' : isMs ? 'Teroka Hotel' : 'Explore Stays'}</a>
      </div>
    `;
    return;
  }

  savedContainer.innerHTML = likedHotels
    .map((hotel) => {
      const stayMeta = String(hotel.stayMeta || '3 nights, 2 adults').replace(
        /(\d+)\s*nights?,\s*(\d+)\s*adults?/i,
        (_, nights, adults) => {
          if (isZh) return `${nights}晚 · ${adults}位成人`;
          const units = (dict.bookingStayMeta || 'nights, adults').split(', ');
          return `${nights} ${units[0]}, ${adults} ${units[1]}`;
        }
      );

      return `
        <article class="rg-saved-card" data-hotel-id="${hotel.id}">
          <img src="${hotel.image}" alt="${hotel.fullName || hotel.name}" />
          <div class="rg-saved-info">
            <div class="rg-saved-kicker">
              <span>❤️ ${isZh ? '已收藏心愿单' : isMs ? 'Disimpan' : 'Saved Stay'}</span>
              <span class="rg-saved-score-pill">⭐ ${hotel.score}</span>
            </div>
            <h3 class="rg-saved-title">${hotel.fullName || hotel.name}</h3>
            <div class="rg-saved-meta">
              📍 ${hotel.locationLabel || hotel.city}<br/>
              🛏️ ${stayMeta}
            </div>
          </div>
          <div class="rg-saved-right">
            <span class="rg-booking-status Confirmed">${isZh ? '可预订' : isMs ? 'Tersedia' : 'Available'}</span>
            <div class="rg-saved-price">${hotel.price}</div>
            <div class="rg-saved-actions">
              <button type="button" class="rg-unsave-btn" data-unsave="${hotel.id}">
                ${isZh ? '取消收藏' : isMs ? 'Buang' : 'Remove'}
              </button>
              <button type="button" class="rg-book-saved-btn" data-book-saved="${hotel.id}">
                ${isZh ? '立即预订' : isMs ? 'Tempah' : 'Book'}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  savedContainer.querySelectorAll('[data-unsave]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetId = btn.dataset.unsave;
      const nextIds = readJSON(FAV_KEY, []).filter((id) => id !== targetId);
      writeJSON(FAV_KEY, nextIds);
      if (typeof window.__ROOMGO_SET_FAVS__ === 'function') {
        window.__ROOMGO_SET_FAVS__(nextIds);
      }
      updateSummary();
      drawSavedStays();
    });
  });

  savedContainer.querySelectorAll('[data-book-saved]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetId = btn.dataset.bookSaved;
      if (typeof window.__ROOMGO_OPEN_DETAIL__ === 'function') {
        window.__ROOMGO_OPEN_DETAIL__(targetId);
      }
    });
  });
}

    function localizeBookingRecord(b, lang) {
      const isZh = lang === 'zh-CN';
      const isMs = lang === 'ms';
      const allHotels = Array.isArray(window.__ROOMGO_ALL_HOTELS__) ? window.__ROOMGO_ALL_HOTELS__ : [];

      const rawHotel =
        allHotels.find((h) => h.id === b.hotelId) ||
        allHotels.find(
          (h) =>
            h.name === b.hotelName ||
            h.fullName === b.hotelName ||
            (b.hotelName && String(b.hotelName).includes(h.name))
        );

      const locHotel =
        rawHotel && typeof window.__ROOMGO_LOCALIZE_HOTEL__ === 'function'
          ? window.__ROOMGO_LOCALIZE_HOTEL__(rawHotel, lang)
          : rawHotel;

      const hotelName = locHotel ? locHotel.fullName || locHotel.name : b.hotelName;
      let location = locHotel ? locHotel.locationLabel || locHotel.city : b.location || '';

      if (!locHotel && location) {
        const cityMap = isZh
          ? {
              'Kuala Lumpur': '吉隆坡',
              'Penang': '槟城',
              'Pulau Pinang': '槟城',
              'Langkawi': '兰卡威',
              'Melaka': '马六甲',
              'Ipoh': '怡保',
              'Johor Bahru': '新山',
              'Genting Highlands': '云顶高原',
              'Cameron Highlands': '金马伦高原',
              'Kota Kinabalu': '亚庇',
              'Kuching': '古晋',
              'Malaysia': '马来西亚'
            }
          : isMs
          ? {
              '吉隆坡': 'Kuala Lumpur',
              '槟城': 'Pulau Pinang',
              'Penang': 'Pulau Pinang',
              '兰卡威': 'Langkawi',
              '马六甲': 'Melaka',
              '怡保': 'Ipoh',
              '新山': 'Johor Bahru',
              '云顶高原': 'Tanah Tinggi Genting',
              '金马伦高原': 'Cameron Highlands',
              '亚庇': 'Kota Kinabalu',
              '古晋': 'Kuching',
              '马来西亚': 'Malaysia'
            }
          : {
              '吉隆坡': 'Kuala Lumpur',
              '槟城': 'Penang',
              'Pulau Pinang': 'Penang',
              '兰卡威': 'Langkawi',
              '马六甲': 'Melaka',
              '怡保': 'Ipoh',
              '新山': 'Johor Bahru',
              '云顶高原': 'Genting Highlands',
              '金马伦高原': 'Cameron Highlands',
              '亚庇': 'Kota Kinabalu',
              '古晋': 'Kuching',
              '马来西亚': 'Malaysia'
            };
        Object.keys(cityMap)
          .sort((a, b) => b.length - a.length)
          .forEach((k) => {
            if (location.includes(k)) location = location.split(k).join(cityMap[k]);
          });
      }

      let guestsText = String(b.guests || '')
        .replace(/(\d+)\s*(?:nights?|malam|晚)/gi, (_, n) =>
          isZh ? `${n}晚` : isMs ? `${n} malam` : `${n} nights`
        )
        .replace(/(\d+)\s*(?:adults?|dewasa|位?成人)/gi, (_, n) =>
          isZh ? `${n}位成人` : isMs ? `${n} dewasa` : `${n} adults`
        )
        .replace(/(\d+)\s*(?:travelers?|tetamu|位?旅客)/gi, (_, n) =>
          isZh ? `${n}位旅客` : isMs ? `${n} tetamu` : `${n} travelers`
        )
        .replace(/(\d+)\s*(?:rooms?|bilik|间房)/gi, (_, n) =>
          isZh ? `${n}间房` : isMs ? `${n} bilik` : `${n} room${Number(n) > 1 ? 's' : ''}`
        );
      if (isZh) {
        guestsText = guestsText.replace(/,\s*/g, ' · ');
      }

      let dateRangeText = String(b.dateRange || '');
      const monthEnToZh = {
        Jan: '1月', Feb: '2月', Mar: '3月', Apr: '4月', May: '5月', Jun: '6月',
        Jul: '7月', Aug: '8月', Sep: '9月', Oct: '10月', Nov: '11月', Dec: '12月'
      };
      const monthEnToMs = {
        Jan: 'Jan', Feb: 'Feb', Mar: 'Mac', Apr: 'Apr', May: 'Mei', Jun: 'Jun',
        Jul: 'Jul', Aug: 'Ogo', Sep: 'Sep', Oct: 'Okt', Nov: 'Nov', Dec: 'Dis'
      };
      if (isZh) {
        dateRangeText = dateRangeText.replace(
          /\b(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{4})\b/gi,
          (_, d, m, y) => {
            const key = m.charAt(0).toUpperCase() + m.slice(1, 3).toLowerCase();
            return `${y}年${monthEnToZh[key] || m}${d}日`;
          }
        );
      } else if (isMs) {
        dateRangeText = dateRangeText.replace(
          /\b(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{4})\b/gi,
          (_, d, m, y) => {
            const key = m.charAt(0).toUpperCase() + m.slice(1, 3).toLowerCase();
            return `${d} ${monthEnToMs[key] || m} ${y}`;
          }
        );
      }

      return {
        hotelName,
        location,
        guestsText,
        dateRangeText
      };
    }

    let filterMode = 'all';
    function drawBookings() {
      const lang = getCanonicalRoomGoLang();
      const dict = (typeof TRANSLATIONS !== 'undefined' && (TRANSLATIONS[lang] || TRANSLATIONS.en)) || {};
      const isZh = lang === 'zh-CN';
      const isMs = lang === 'ms';

      const refLabel = dict.bookingRefLabel || (isZh ? '订单号：' : isMs ? 'Ruj:' : 'Ref:');
      const todayLabel = isZh ? '今天' : isMs ? 'Hari ini' : 'Today';
      const confirmedLabel = dict.bookingStatusConfirmed || (isZh ? '已确认' : isMs ? 'Disahkan' : 'Confirmed');
      const cancelledLabel = dict.bookingStatusCancelled || (isZh ? '已取消' : isMs ? 'Dibatalkan' : 'Cancelled');
      const cancelBtnLabel = dict.bookingCancelBtn || (isZh ? '取消预订' : isMs ? 'Batal' : 'Cancel');
      const emptyTitle = isZh
        ? '当前视图暂无预订记录。'
        : isMs
        ? 'Tiada tempahan dalam paparan ini lagi.'
        : 'No bookings in this view yet.';
      const emptyDesc = isZh
        ? '点击任意酒店上的“预订”或“立即预订”即可添加到我的预订。'
        : isMs
        ? 'Klik "BOOKING" atau "BOOK NOW" pada mana-mana hotel untuk menambahkannya ke Tempahan Saya.'
        : 'Click "BOOKING" or "BOOK NOW" on any hotel to add it to My Bookings.';
      const emptyLink = dict.profExploreMore || (isZh ? '探索更多住宿' : isMs ? 'Teroka Lebih Banyak Penginapan' : 'Explore Stays');

      const all = readJSON(BOOKINGS_KEY, []);
      const rows = filterMode === 'all' ? all : all.filter((item) => item.status === filterMode);

      if (!rows.length) {
        bookingsContainer.innerHTML = `
          <div class="rg-empty-box">
            <strong>${emptyTitle}</strong>
            <p style="margin:6px 0 0;font-size:13px;">${emptyDesc}</p>
            <a href="index.html">${emptyLink}</a>
          </div>
        `;
        return;
      }

      bookingsContainer.innerHTML = rows
        .map((b) => {
          const statusText = b.status === 'Cancelled' ? cancelledLabel : confirmedLabel;
          const localized = localizeBookingRecord(b, lang);

          return `
            <article class="rg-booking-card">
              <img src="${b.image}" alt="${localized.hotelName}" />
              <div>
                <div class="rg-booking-ref">${refLabel} ${b.bookingId} · ${b.bookedAt || todayLabel}</div>
                <h3 class="rg-booking-title">${localized.hotelName}</h3>
                <div class="rg-booking-meta">
                  📍 ${localized.location}<br/>
                  📅 ${localized.dateRangeText} · 👤 ${localized.guestsText}
                </div>
              </div>
              <div class="rg-booking-right">
                <span class="rg-booking-status ${b.status}">${statusText}</span>
                <div class="rg-booking-price">${b.price}</div>
                ${
                  b.status === 'Confirmed'
                    ? `<button type="button" class="rg-booking-cancel-btn" data-cancel="${b.bookingId}">${cancelBtnLabel}</button>`
                    : ''
                }
              </div>
            </article>
          `;
        })
        .join('');

      bookingsContainer.querySelectorAll('[data-cancel]').forEach((btn) => {
        btn.onclick = async (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (btn.dataset.processing === 'true') return;
          btn.dataset.processing = 'true';

          const id = btn.dataset.cancel;
          const confirmMsg = isZh
            ? `取消后该订单将变为“已取消”状态，确定要取消预订 ${id} 吗？`
            : isMs
            ? `Tempahan ini akan ditandakan sebagai dibatalkan. Batalkan tempahan ${id}?`
            : `This booking will be marked as cancelled. Cancel booking ${id}?`;

          const updateBookingStatus = () => {
            const currentBookings = readJSON(BOOKINGS_KEY, []);
            const next = currentBookings.map((item) =>
              String(item.bookingId) === String(id)
                ? Object.assign({}, item, { status: 'Cancelled' })
                : item
            );
            writeJSON(BOOKINGS_KEY, next);
            drawBookings();
            updateSummary();
          };

          try {
            const dialog =
              window.__ROOMGO_DIALOG__ ||
              (typeof showRoomGoDialog === 'function' ? showRoomGoDialog : null);

            let accepted = false;
            if (dialog) {
              accepted = await dialog({
                type: 'confirm',
                tone: 'danger',
                icon: 'cancel',
                kicker: 'ROOMGO · BOOKINGS',
                badge: `🧾 ${id}`,
                title: isZh ? '确认取消这笔预订？' : isMs ? 'Batalkan tempahan ini?' : 'Cancel this booking?',
                message: confirmMsg,
                confirmText: isZh ? '确认取消' : isMs ? 'Ya, Batalkan' : 'Cancel Booking',
                cancelText: isZh ? '保留订单' : isMs ? 'Kekalkan' : 'Keep Booking'
              });
            } else {
              accepted = window.confirm(confirmMsg);
            }

            if (accepted) {
              updateBookingStatus();
            }
          } catch (error) {
            console.error('[RoomGo] Failed to cancel booking:', error);
            if (window.confirm(confirmMsg)) {
              updateBookingStatus();
            }
          } finally {
            btn.dataset.processing = 'false';
          }
        };
      });
    }

    document.querySelectorAll('.rg-filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.rg-filter-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        filterMode = chip.dataset.filter || 'all';
        drawBookings();
      });
    });

    const fName = document.getElementById('profFullName');
    const fEmail = document.getElementById('profEmail');
    const fPhone = document.getElementById('profPhone');
    const fCountry = document.getElementById('profCountry');
    const fRoom = document.getElementById('profRoomPref');
    const fEmerg = document.getElementById('profEmergency');
    const fNotes = document.getElementById('profNotes');

    if (fName) fName.value = profile.fullName;
    if (fEmail) fEmail.value = email;
    if (fPhone) fPhone.value = profile.phone;
    if (fCountry) fCountry.value = profile.country;
    if (fRoom) fRoom.value = profile.roomPref;
    if (fEmerg) fEmerg.value = profile.emergency;
    if (fNotes) fNotes.value = profile.notes;

    document.getElementById('rgProfileForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const lang = getCanonicalRoomGoLang();
      profile.fullName = fName?.value.trim() || fallbackName;
      profile.phone = fPhone?.value.trim() || '';
      profile.country = fCountry?.value.trim() || '';
      profile.roomPref = fRoom?.value || 'King Bed · Non-smoking';
      profile.emergency = fEmerg?.value.trim() || '';
      profile.notes = fNotes?.value.trim() || '';
      writeJSON(PROFILE_KEY, profile);
      updateSummary();
      const msg = document.getElementById('rgProfSaveMsg');
      if (msg) {
        msg.textContent = lang === 'zh-CN' ? '✓ 已保存' : lang === 'ms' ? '✓ Disimpan' : '✓ Saved';
        setTimeout(() => (msg.textContent = ''), 2500);
      }
    });

    const pCurr = document.getElementById('prefCurrency');
    const pInv = document.getElementById('prefInvoiceName');
    const pTax = document.getElementById('prefTaxId');
    const pRem = document.getElementById('prefReminder');

    if (pCurr) pCurr.value = prefs.currency;
    if (pInv) pInv.value = prefs.invoiceName;
    if (pTax) pTax.value = prefs.taxId;
    if (pRem) pRem.value = prefs.reminder;

    document.getElementById('rgPrefForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const lang = getCanonicalRoomGoLang();
      prefs.currency = pCurr?.value || 'MYR (RM)';
      prefs.invoiceName = pInv?.value.trim() || '';
      prefs.taxId = pTax?.value.trim() || '';
      prefs.reminder = pRem?.value || 'Email & On-site Alerts';
      writeJSON(PREF_KEY, prefs);
      const msg = document.getElementById('rgPrefSaveMsg');
      if (msg) {
        msg.textContent =
          lang === 'zh-CN' ? '✓ 偏好设置已保存' : lang === 'ms' ? '✓ Keutamaan disimpan' : '✓ Preferences saved';
        setTimeout(() => (msg.textContent = ''), 2500);
      }
    });

    document.getElementById('rgClearBookingsBtn')?.addEventListener('click', async () => {
      const lang = getCanonicalRoomGoLang();
      const confirmClear =
        lang === 'zh-CN'
          ? '确定要清空“我的预订”中的所有记录吗？'
          : lang === 'ms'
          ? 'Kosongkan semua tempahan dalam Tempahan Saya?'
          : 'Clear all bookings in My Bookings?';
      const accepted = await showRoomGoDialog({
        type: 'confirm',
        title: lang === 'zh-CN' ? '清空所有预订？' : lang === 'ms' ? 'Kosongkan semua tempahan?' : 'Clear all bookings?',
        message: confirmClear
      });
      if (!accepted) return;
      writeJSON(BOOKINGS_KEY, []);
      drawBookings();
      updateSummary();
    });

    document.querySelectorAll('.rg-prof-tab[data-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.tab;
        document.querySelectorAll('.rg-prof-tab[data-tab]').forEach((t) => t.classList.remove('active'));
        document.querySelectorAll('.rg-prof-panel').forEach((p) => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`panel-${key}`)?.classList.add('active');
        if (key === 'saved') {
          updateSummary();
          drawSavedStays();
        }
      });
    });

const signOutBtn = document.getElementById('rgProfSignOutBtn');
    if (signOutBtn && !signOutBtn.dataset.boundSignOut) {
      signOutBtn.dataset.boundSignOut = '1';
      signOutBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (signOutBtn.dataset.signingOut === 'true') return;
        signOutBtn.dataset.signingOut = 'true';

        const lang = getCanonicalRoomGoLang();
        const isZh = lang === 'zh-CN';
        const isMs = lang === 'ms';

        const dialogFn = window.__ROOMGO_DIALOG__;
        let accepted = false;
        if (typeof dialogFn === 'function') {
          accepted = await dialogFn({
            type: 'confirm',
            tone: 'danger',
            kicker: 'ROOMGO · ACCOUNT',
            badge: `👤 ${email}`,
            title: isZh ? '确认退出当前账号？' : isMs ? 'Log keluar daripada akaun?' : 'Sign out of RoomGo?',
            message: isZh
              ? '退出后当前设备将清除登录状态，你的预订记录与收藏夹仍会安全保存在账号中。'
              : isMs
              ? 'Sesi log masuk pada peranti ini akan ditamatkan. Tempahan dan kegemaran anda kekal selamat.'
              : 'Your session on this device will end. Your bookings and saved stays remain safely stored.',
            confirmText: isZh ? '确认退出' : isMs ? 'Log Keluar' : 'Sign Out',
            cancelText: isZh ? '继续浏览' : isMs ? 'Kekal Log Masuk' : 'Stay Signed In'
          });
        } else {
          accepted = window.confirm(isZh ? `确定要退出账号 ${email} 吗？` : `Sign out of ${email}?`);
        }

        if (!accepted) {
          signOutBtn.dataset.signingOut = 'false';
          return;
        }

        // 退出登录：只清除登录态，保留收藏与浏览记录
        setUserEmail('');
        syncTopbarAuthButtons();
        window.location.replace('index.html');
      });
    }

async function handleAccountDeletion() {
      const lang = getCanonicalRoomGoLang();
      const isZh = lang === 'zh-CN';
      const isMs = lang === 'ms';

      const confirmMsg = isZh
        ? `注销后将永久清空当前账号的收藏夹、浏览记录、预订记录与个人资料，确定要注销 ${email} 吗？`
        : isMs
        ? `Menghapus akaun akan memadamkan kegemaran, sejarah, tempahan dan profil secara kekal. Teruskan untuk ${email}?`
        : `Deleting your account will permanently clear saved stays, history, bookings, and profile data. Delete ${email}?`;

      const dialogFn = window.__ROOMGO_DIALOG__;
      let accepted = false;
      if (typeof dialogFn === 'function') {
        accepted = await dialogFn({
          type: 'confirm',
          tone: 'danger',
          icon: 'cancel',
          kicker: 'ROOMGO · DELETE ACCOUNT',
          badge: `⚠️ ${email}`,
          title: isZh ? '确认永久注销账号？' : isMs ? 'Padam akaun secara kekal?' : 'Permanently delete account?',
          message: confirmMsg,
          confirmText: isZh ? '确认注销' : isMs ? 'Ya, Padam Akaun' : 'Delete Account',
          cancelText: isZh ? '取消' : isMs ? 'Batal' : 'Cancel'
        });
      } else {
        accepted = window.confirm(confirmMsg);
      }

      if (!accepted) return;

      setUserEmail('');

      try {
        localStorage.removeItem(FAV_KEY);
        localStorage.removeItem('roomgo_favourites_v1');
        localStorage.removeItem('roomgo_recently_viewed_v1');
        localStorage.removeItem(BOOKINGS_KEY);
        localStorage.removeItem(PROFILE_KEY);
        localStorage.removeItem(PREF_KEY);
        sessionStorage.removeItem('roomgo_pending_fav_v1');
        sessionStorage.removeItem(PENDING_BOOKING_KEY);
      } catch (_) {}

      if (typeof window.__ROOMGO_CLEAR_USER_DATA__ === 'function') {
        window.__ROOMGO_CLEAR_USER_DATA__();
      } else if (typeof window.__ROOMGO_SET_FAVS__ === 'function') {
        window.__ROOMGO_SET_FAVS__([]);
      }

      updateSummary();
      drawBookings();
      drawSavedStays();
      syncTopbarAuthButtons();
      window.location.replace('index.html');
    }

    const deleteAccountBtn =
      document.getElementById('rgDeleteAccountBtn') ||
      document.getElementById('rgProfDeleteAccountBtn') ||
      document.querySelector('[data-action="delete-account"], [data-delete-account]');

    if (!deleteAccountBtn) {
      console.warn('[RoomGo] Delete account button not found on profile page.');
    } else if (!deleteAccountBtn.dataset.boundDelete) {
      deleteAccountBtn.dataset.boundDelete = '1';
      deleteAccountBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        handleAccountDeletion();
      });
    }

    window.addEventListener('storage', (e) => {
      if (e.key === FAV_KEY || e.key === BOOKINGS_KEY || e.key === USER_KEY) {
        if (e.key === FAV_KEY && typeof window.__ROOMGO_SET_FAVS__ === 'function') {
          window.__ROOMGO_SET_FAVS__(readJSON(FAV_KEY, []));
        }
        updateSummary();
        drawBookings();
        drawSavedStays();
        syncTopbarAuthButtons();
      }
    });

    window.addEventListener('roomgo:bookingcreated', () => {
      updateSummary();
      drawBookings();
      drawSavedStays();
    });

    window.addEventListener('roomgo:langchange', () => {
      updateSummary();
      drawBookings();
      drawSavedStays();
    });
    
    updateSummary();
    drawBookings();
    drawSavedStays();
  }

  function boot() {
    consumePendingBooking();
    syncTopbarAuthButtons();
    initSignInPage();
    initProfilePage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  (function setupHotelImageFallback() {
    const FALLBACK_PHOTOS = [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80'
    ];

    document.addEventListener(
      'error',
      (e) => {
        const img = e.target;
        if (!img || img.tagName !== 'IMG') return;
        if (/logo|icon|avatar|profile/i.test(img.src || '')) return;

        const retryCount = Number(img.getAttribute('data-rg-retry') || '0');
        if (retryCount >= FALLBACK_PHOTOS.length) return;

        const nextUrl = FALLBACK_PHOTOS[retryCount % FALLBACK_PHOTOS.length];
        img.setAttribute('data-rg-retry', String(retryCount + 1));
        img.src = nextUrl;
      },
      true
    );
  })();
})();

const forceTextColorStyle = document.createElement('style');
  forceTextColorStyle.id = 'rgForce333B49TextColor';
  forceTextColorStyle.textContent = `
    body,
    body :is(
      h1, h2, h3, h4, h5, h6,
      p, span, a, li, label, strong, b, em, small, div,
      input, textarea, select, option, button
    ) {
      color: #333B49;
    }

    /* 专门覆盖原本写了纯黑 / 极深蓝黑的文字 */
    body :is(
      [style*="color:#000"], [style*="color: #000"],
      [style*="color:#111"], [style*="color: #111"],
      [style*="color:#141744"], [style*="color: #141744"],
      [style*="color:rgb(0, 0, 0)"], [style*="color: rgb(0, 0, 0)"],
      [style*="color:rgb(17, 19, 24)"], [style*="color: rgb(17, 19, 24)"],
      [style*="color:rgb(20, 23, 68)"], [style*="color: rgb(20, 23, 68)"]
    ) {
      color: #333B49 !important;
    }
  `;
  document.head.appendChild(forceTextColorStyle);