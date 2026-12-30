(function () {
  const STORAGE_KEY = "tokyo_2027_trip_state_v22";

  const TAG_LABELS = {
    flight: "航班",
    transit: "交通",
    stay: "已訂住宿",
    candidate: "候選住宿",
    event: "大會比賽",
    art: "畫材／美術",
    anime: "動漫／模型",
    shop: "購物",
    food: "餐飲"
  };

  const SPOT_COLORS = {
    event: "#24496c",
    stay: "#5b21b6",
    candidate: "#059669",
    art: "#9d174d",
    anime: "#b45309",
    shop: "#0369a1",
    food: "#c2410c",
    transit: "#153d32"
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn("Could not read saved state:", e);
    }
    return clone(window.DEFAULT_TRIP_DATA);
  }

  let state = loadState();
  let currentTab = "overview";
  let currentDayFilter = "all";
  let currentSpotFilter = "all";
  let mapInstance = null;
  let mapMarkers = {};

  function saveState(message) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Could not save state:", e);
    }
    if (message) showToast(message);
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatHKD(n) {
    return "HK$" + Math.round(n).toLocaleString("en-US");
  }

  function formatJPY(n) {
    return "¥" + Math.round(n).toLocaleString("en-US");
  }

  function toHKD(amount, currency) {
    return currency === "JPY" ? amount * state.meta.exchangeRate : amount;
  }

  // Countdown
  function renderCountdown() {
    const target = new Date(state.meta.eventStartISO);
    const now = new Date();
    const diffDays = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    const numEl = document.getElementById("countdown-days");
    const labelEl = document.getElementById("countdown-label");
    if (diffDays > 0) {
      labelEl.textContent = "距離 2 月 1 日出發";
      numEl.textContent = diffDays;
    } else if (diffDays >= -7) {
      labelEl.textContent = "旅程進行中";
      numEl.textContent = "Day " + (1 - diffDays);
    } else {
      labelEl.textContent = "2027 東京旅程";
      numEl.textContent = "完成";
    }
  }

  // Tabs
  function switchTab(tabId, focusDay) {
    currentTab = tabId;
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabId);
    });
    document.querySelectorAll(".panel").forEach((p) => {
      p.classList.toggle("active", p.id === "panel-" + tabId);
    });
    if (tabId === "map") {
      setTimeout(initOrRefreshMap, 60);
    }
    if (focusDay) {
      currentDayFilter = "all";
      renderItinerary();
      setTimeout(() => {
        const card = document.getElementById("day-" + focusDay);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  }

  // Overview
  function renderOverview() {
    const totalTasks = state.checklists.reduce((s, c) => s + c.items.length, 0);
    const doneTasks = state.checklists.reduce((s, c) => s + c.items.filter((i) => i.done).length, 0);
    const paidHKD = state.expenses
      .filter((e) => e.paid)
      .reduce((s, e) => s + toHKD(e.amount, e.currency), 0);
    const totalHKD = state.expenses.reduce((s, e) => s + toHKD(e.amount, e.currency), 0);
    const bookedHotel = state.hotelCandidates.find((h) => h.status === "booked");

    document.getElementById("overview-kpis").innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">旅程日數</div>
        <div class="kpi-val tabular">8 日 7 夜</div>
        <div class="kpi-sub">比賽 4 日 ＋ 家庭 4 日</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">2/4 – 2/8 家庭住宿</div>
        <div class="kpi-val" style="color:${bookedHotel ? "var(--hero)" : "var(--urgent-ink)"}">
          ${bookedHotel ? "已確認" : "待預訂"}
        </div>
        <div class="kpi-sub">${bookedHotel ? escapeHtml(bookedHotel.area) : "4 晚 · 已整理 " + state.hotelCandidates.length + " 間候選"}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">行前清單進度</div>
        <div class="kpi-val tabular">${doneTasks} / ${totalTasks}</div>
        <div class="kpi-sub">完成 ${totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0}%</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">總預算（已付／預計）</div>
        <div class="kpi-val tabular">${formatHKD(totalHKD)}</div>
        <div class="kpi-sub tabular">已付 ${formatHKD(paidHKD)}</div>
      </div>
    `;

    // Alerts
    const alerts = state.alerts.filter((a) => !(a.id === "alert-hotel" && bookedHotel));
    document.getElementById("overview-alerts").innerHTML = alerts
      .map(
        (a) => `
      <div class="alert-item ${a.level}">
        <div>
          <p class="alert-title">${a.level === "urgent" ? "⚠️ " : a.level === "warn" ? "⏱️ " : "🧳 "}${escapeHtml(a.title)}</p>
          <p class="alert-desc">${escapeHtml(a.detail)}</p>
        </div>
        <button class="btn" data-jump-tab="${a.actionTab}">${escapeHtml(a.actionLabel)} →</button>
      </div>`
      )
      .join("");

    document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.jumpTab));
    });

    // Matrix
    const headers = state.days
      .map(
        (d) => `<th class="tabular">${d.shortDate}<span>星期${d.weekday}</span></th>`
      )
      .join("");

    const rowWilliam = state.days
      .map((d) => {
        if (d.shortDate === "02/01") return `<td><button class="swim-cell-btn pill-flight" data-jump-day="${d.date}">去程 UO848<br>09:20→14:25</button></td>`;
        if (d.shortDate === "02/08") return `<td><button class="swim-cell-btn pill-family" data-jump-day="${d.date}">返程 GK27<br>19:30→23:45</button></td>`;
        return `<td><span style="color:var(--muted);font-size:0.78rem;">在東京</span></td>`;
      })
      .join("");

    const rowFamily = state.days
      .map((d) => {
        if (d.shortDate === "02/05") return `<td><button class="swim-cell-btn pill-flight" data-jump-day="${d.date}">去程 GK28<br>01:10→06:20</button></td>`;
        if (d.shortDate === "02/08") return `<td><button class="swim-cell-btn pill-family" data-jump-day="${d.date}">同機 GK27<br>19:30→23:45</button></td>`;
        if (d.dayNum >= 6 && d.dayNum <= 7) return `<td><span class="pill pill-family">家庭同行</span></td>`;
        return `<td><span style="color:#c5d1cb;">—</span></td>`;
      })
      .join("");

    const rowMain = state.days
      .map((d) => {
        if (d.dayNum <= 4) {
          const label = d.dayNum === 1 ? "大會開幕<br>17:00" : d.dayNum === 4 ? "頒獎禮<br>16:00" : "全日賽事<br>09:00–21:30";
          return `<td><button class="swim-cell-btn pill-solo" data-jump-day="${d.date}">${label}</button></td>`;
        }
        const shortTitles = { 5: "梅花・谷中貓街", 6: "世界堂・澀谷空野", 7: "豐洲展・伊東屋", 8: "秋葉原・2k540" };
        return `<td><button class="swim-cell-btn pill-family" data-jump-day="${d.date}">${shortTitles[d.dayNum] || "家庭自由行"}</button></td>`;
      })
      .join("");

    const rowStay = state.days
      .map((d) => {
        if (d.dayNum <= 3) return `<td><span class="pill pill-stay">Aoi House</span></td>`;
        if (d.dayNum === 4) {
          return `<td><button class="swim-cell-btn ${bookedHotel ? "pill-stay" : "pill-urgent"}" data-jump-tab="bookings">${bookedHotel ? "入住 ICI 酒店" : "退房＋待訂"}</button></td>`;
        }
        if (d.dayNum <= 7) {
          return `<td><button class="swim-cell-btn ${bookedHotel ? "pill-stay" : "pill-urgent"}" data-jump-tab="bookings">${bookedHotel ? "ICI 酒店 (2 房)" : "家庭酒店待訂"}</button></td>`;
        }
        return `<td><span style="color:var(--muted);font-size:0.76rem;">退房返港</span></td>`;
      })
      .join("");

    document.getElementById("overview-matrix").innerHTML = `
      <thead><tr><th>項目</th>${headers}</tr></thead>
      <tbody>
        <tr><td>William</td>${rowWilliam}</tr>
        <tr><td>家人（3位）</td>${rowFamily}</tr>
        <tr><td>重點行程</td>${rowMain}</tr>
        <tr><td>住宿</td>${rowStay}</tr>
      </tbody>
    `;

    document.querySelectorAll("[data-jump-day]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab("itinerary", btn.dataset.jumpDay));
    });
    document.querySelectorAll("#overview-matrix [data-jump-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.jumpTab));
    });
  }

  // Itinerary
  function renderItinerary() {
    document.querySelectorAll("[data-day-filter]").forEach((b) => {
      const active = b.dataset.dayFilter === currentDayFilter;
      b.classList.toggle("btn-primary", active);
    });

    const days = state.days.filter((d) => currentDayFilter === "all" || d.phase === currentDayFilter);
    const container = document.getElementById("itinerary-list");
    container.innerHTML = days
      .map(
        (d) => `
      <article class="day-card" id="day-${d.date}">
        <div class="day-header">
          <div class="day-header-left">
            <div class="day-date-badge tabular">
              <small>Day ${d.dayNum}</small>
              <span>${d.shortDate}</span>
            </div>
            <div>
              <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                <span class="pill pill-${d.phase}">${escapeHtml(d.phaseLabel)}</span>
                <span style="font-size:0.82rem;color:var(--muted);">2027 年 2 月 ${d.dayNum} 日（星期${d.weekday}）</span>
              </div>
              <h3 class="day-title">${escapeHtml(d.title)}</h3>
              <p class="day-summary">${escapeHtml(d.summary)}</p>
            </div>
          </div>
          <button class="btn" data-toggle-add="${d.date}">＋ 新增項目</button>
        </div>

        <div class="day-items">
          ${
            d.items.length === 0
              ? `<p class="card-sub" style="padding:0.75rem 0;">暫無項目，點擊右上角「＋ 新增項目」加入行程。</p>`
              : d.items
                  .map(
                    (item) => `
            <div class="itinerary-row">
              <div class="item-time tabular">${escapeHtml(item.time)}</div>
              <div>
                <div class="item-title-line">
                  <span class="pill pill-${item.tag}">${TAG_LABELS[item.tag] || item.tag}</span>
                  <span class="item-title">${escapeHtml(item.title)}</span>
                  ${item.area ? `<span class="item-area">· ${escapeHtml(item.area)}</span>` : ""}
                </div>
                ${item.notes ? `<p class="item-notes">${escapeHtml(item.notes)}</p>` : ""}
              </div>
              <div class="item-actions">
                ${
                  item.spotId
                    ? `<button class="btn btn-ghost" data-focus-spot="${item.spotId}" title="在地圖上查看">📍 地圖</button>`
                    : ""
                }
                <button class="btn btn-ghost" data-del-item="${d.date}|${item.id}" title="刪除此項目">✕</button>
              </div>
            </div>`
                  )
                  .join("")
          }
        </div>

        <form class="inline-form" id="form-${d.date}" data-add-item-form="${d.date}">
          <div class="form-grid">
            <label class="field">時間
              <input type="time" name="time" value="12:00" required />
            </label>
            <label class="field">類別
              <select name="tag">
                <option value="shop">購物</option>
                <option value="art">畫材／美術</option>
                <option value="anime">動漫／模型</option>
                <option value="food">餐飲</option>
                <option value="event">大會比賽</option>
                <option value="transit">交通</option>
                <option value="stay">住宿</option>
              </select>
            </label>
            <label class="field">地點／區域
              <input type="text" name="area" placeholder="例如：新宿 / 銀座" />
            </label>
            <label class="field">活動標題
              <input type="text" name="title" placeholder="例如：逛紀伊國屋書店" required />
            </label>
          </div>
          <label class="field" style="margin-bottom:0.7rem;">備註
            <input type="text" name="notes" placeholder="營業時間、交通或注意事項" />
          </label>
          <div style="display:flex;gap:0.5rem;">
            <button type="submit" class="btn btn-primary">加入這一天</button>
            <button type="button" class="btn" data-toggle-add="${d.date}">取消</button>
          </div>
        </form>
      </article>`
      )
      .join("");

    // Bind events
    container.querySelectorAll("[data-toggle-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const form = document.getElementById("form-" + btn.dataset.toggleAdd);
        if (form) form.classList.toggle("open");
      });
    });

    container.querySelectorAll("[data-add-item-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const date = form.dataset.addItemForm;
        const fd = new FormData(form);
        const day = state.days.find((d) => d.date === date);
        if (!day) return;
        day.items.push({
          id: "custom-" + Date.now(),
          time: fd.get("time"),
          tag: fd.get("tag"),
          area: fd.get("area").trim(),
          title: fd.get("title").trim(),
          notes: fd.get("notes").trim()
        });
        day.items.sort((a, b) => a.time.localeCompare(b.time));
        saveState("已新增行程項目");
        renderItinerary();
        renderOverview();
      });
    });

    container.querySelectorAll("[data-del-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [date, itemId] = btn.dataset.delItem.split("|");
        const day = state.days.find((d) => d.date === date);
        if (!day) return;
        day.items = day.items.filter((i) => i.id !== itemId);
        saveState("已刪除行程項目");
        renderItinerary();
      });
    });

    container.querySelectorAll("[data-focus-spot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const spotId = btn.dataset.focusSpot;
        switchTab("map");
        setTimeout(() => focusSpotOnMap(spotId), 150);
      });
    });
  }

  // Bookings & Hotels
  function renderBookings() {
    document.getElementById("flights-list").innerHTML = state.flights
      .map(
        (f) => `
      <div class="flight-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
            <span class="pill pill-${f.badgeType}">${escapeHtml(f.badge)}</span>
            <strong>${escapeHtml(f.traveler)}</strong>
          </div>
          <span class="tabular" style="font-size:0.84rem;color:var(--muted);">${escapeHtml(f.date)} · ${escapeHtml(f.bookingRef)}</span>
        </div>
        <div class="flight-route">
          <div class="flight-point tabular">
            <strong>${escapeHtml(f.depTime)}</strong>
            <span>${escapeHtml(f.depAirport)}</span>
          </div>
          <div class="flight-arrow tabular">${escapeHtml(f.airline)} <strong>${escapeHtml(f.flightNo)}</strong> · ${escapeHtml(f.duration)} →</div>
          <div class="flight-point tabular">
            <strong>${escapeHtml(f.arrTime)}</strong>
            <span>${escapeHtml(f.arrAirport)}</span>
          </div>
        </div>
        <div style="font-size:0.84rem;color:var(--muted);">${escapeHtml(f.notes)}</div>
      </div>`
      )
      .join("");

    const s = state.confirmedStay;
    document.getElementById("confirmed-stay-box").innerHTML = `
      <div>
        <h3 style="margin:0 0 0.35rem;font-size:1.05rem;">${escapeHtml(s.name)}</h3>
        <p class="card-sub" style="margin-bottom:0.85rem;">${escapeHtml(s.area)} · 房東：${escapeHtml(s.host)} · ${escapeHtml(s.bookingRef)}</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;margin-bottom:0.85rem;font-size:0.9rem;">
          <div><div style="font-size:0.78rem;color:var(--muted);">入住</div><strong class="tabular">${escapeHtml(s.checkIn)}</strong></div>
          <div><div style="font-size:0.78rem;color:var(--muted);">退房</div><strong class="tabular">${escapeHtml(s.checkOut)}</strong></div>
          <div><div style="font-size:0.78rem;color:var(--muted);">入住人數</div><strong>${escapeHtml(s.guests)}</strong></div>
          <div><div style="font-size:0.78rem;color:var(--muted);">全單費用（已付）</div><strong class="tabular">${formatHKD(s.totalHKD)}（每人約 ${formatHKD(s.totalHKD / 7)}）</strong></div>
        </div>
        <p style="font-size:0.85rem;margin:0 0 0.45rem;"><strong>地址：</strong>${escapeHtml(s.address)}</p>
        <p style="font-size:0.82rem;color:var(--muted);margin:0 0 0.9rem;">${escapeHtml(s.cancellationNote)}</p>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <a class="btn btn-primary" href="https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}" target="_blank" rel="noopener">Google 地圖路線 ↗</a>
          <a class="btn" href="${escapeHtml(s.listingUrl)}" target="_blank" rel="noopener">查看 Airbnb 房源 ↗</a>
        </div>
      </div>
      <div>
        <iframe
          title="Aoi House 地圖"
          src="https://maps.google.com/maps?q=${s.lat},${s.lng}&z=16&output=embed"
          style="width:100%;height:260px;border:1px solid var(--line);border-radius:10px;"
          loading="lazy"
        ></iframe>
      </div>
    `;

    // Hotel Candidates
    document.getElementById("hotel-candidates").innerHTML = state.hotelCandidates
      .map((h) => {
        const isBooked = h.status === "booked";
        const total = h.pricePerNightHKD * h.nights;
        return `
        <div class="hotel-card ${isBooked ? "booked" : ""}">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.45rem;">
              <span class="pill ${isBooked ? "pill-flight" : "pill-family"}">${isBooked ? "✓ 已預訂" : escapeHtml(h.area)}</span>
              <button class="btn btn-ghost" data-del-hotel="${h.id}" title="移除候選">✕</button>
            </div>
            <h3 style="margin:0;font-size:0.98rem;">${escapeHtml(h.name)}</h3>
            <div class="hotel-price tabular" style="margin:0.45rem 0 0.25rem;">
              ${formatHKD(total)} <span style="font-size:0.78rem;font-weight:500;color:var(--muted);">（約 ${formatHKD(h.pricePerNightHKD)} / 晚 × ${h.nights} 晚）</span>
            </div>
            ${h.transit ? `<p class="hotel-meta"><strong>🚃 交通：</strong>${escapeHtml(h.transit)}</p>` : ""}
            ${h.pros ? `<p class="hotel-meta"><strong>👍 優點：</strong>${escapeHtml(h.pros)}</p>` : ""}
            ${h.cons ? `<p class="hotel-meta"><strong>⚠️ 留意：</strong>${escapeHtml(h.cons)}</p>` : ""}
          </div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;padding-top:0.5rem;border-top:1px solid var(--line);">
            <button class="btn ${isBooked ? "" : "btn-primary"}" data-book-hotel="${h.id}">
              ${isBooked ? "取消已預訂" : "標記為已預訂"}
            </button>
            ${h.spotId ? `<button class="btn" data-focus-stay="${h.spotId}">📍 地圖</button>` : ""}
            ${h.url ? `<a class="btn" href="${escapeHtml(h.url)}" target="_blank" rel="noopener">查看房源 ↗</a>` : ""}
          </div>
        </div>`;
      })
      .join("");

    document.querySelectorAll("[data-book-hotel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.bookHotel;
        state.hotelCandidates.forEach((h) => {
          if (h.id === id) {
            h.status = h.status === "booked" ? "considering" : "booked";
          } else {
            h.status = "considering";
          }
        });
        saveState("已更新酒店預訂狀態");
        renderBookings();
        renderOverview();
      });
    });

    document.querySelectorAll("[data-focus-stay]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const spotId = btn.dataset.focusStay;
        switchTab("map");
        setTimeout(() => focusSpotOnMap(spotId), 150);
      });
    });

    document.querySelectorAll("[data-del-hotel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.delHotel;
        state.hotelCandidates = state.hotelCandidates.filter((h) => h.id !== id);
        saveState("已移除候選酒店");
        renderBookings();
        renderOverview();
      });
    });
  }

  // Map
  function getFilteredSpots() {
    if (currentSpotFilter === "all") return state.spots;
    if (currentSpotFilter === "family-stays") {
      return state.spots.filter((s) =>
        ["candidate", "art", "anime", "shop", "food"].includes(s.category) || s.id === "spot-ueno"
      );
    }
    if (currentSpotFilter === "event") {
      return state.spots.filter((s) => s.category === "event" || s.category === "stay");
    }
    return state.spots.filter((s) => s.category === currentSpotFilter);
  }

  const DAY_COLORS = {
    1: "#24496c",
    2: "#24496c",
    3: "#24496c",
    4: "#4a286d",
    5: "#0369a1", // Day 5: Ueno & Akihabara (blue)
    6: "#be185d", // Day 6: Shinjuku, Kichijoji, Harajuku, Shibuya (magenta/rose)
    7: "#d97706", // Day 7: Toyosu Tim Burton, Ginza, Tokyo Station (amber/orange)
    8: "#0f766e"  // Day 8: Yushima Plum Blossoms, Nezu Shrine & Yanaka Cat Town (teal)
  };

  function getSpotDays(spot) {
    const daySet = new Set(Array.isArray(spot.days) ? spot.days : []);
    state.days.forEach((d) => {
      if (d.items.some((item) => item.spotId === spot.id)) {
        daySet.add(d.dayNum);
      }
    });
    return Array.from(daySet).sort((a, b) => a - b);
  }

  function formatDayBadge(days) {
    if (!days.length) return "";
    if (days.length === 1) return "D" + days[0];
    if (days[days.length - 1] - days[0] === days.length - 1) {
      return "D" + days[0] + "-" + days[days.length - 1];
    }
    if (days.length === 2) return "D" + days[0] + "/" + days[1];
    // For multi-day hubs like Ueno (D4, D5, D8), show family days concisely
    const fam = days.filter((n) => n >= 5);
    return fam.length ? "D" + fam.join("/") : "D" + days[0] + "+";
  }

  function renderSpotList() {
    document.querySelectorAll("[data-spot-filter]").forEach((b) => {
      b.classList.toggle("btn-primary", b.dataset.spotFilter === currentSpotFilter);
    });
    const spots = getFilteredSpots();
    document.getElementById("spot-list").innerHTML = spots
      .map((s) => {
        const days = getSpotDays(s);
        const dayText = days.length ? days.map((n) => "Day " + n).join(" · ") : "";
        return `
      <button class="spot-btn" data-spot-id="${s.id}">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;margin-bottom:0.2rem;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:0.3rem;flex-wrap:wrap;">
            ${dayText ? `<span class="pill" style="background:${DAY_COLORS[days[0]] || "#153d32"};color:#fff;">${escapeHtml(dayText)}</span>` : ""}
            <span class="pill pill-${s.category}">${TAG_LABELS[s.category] || s.category}</span>
          </div>
          <span style="font-size:0.75rem;color:var(--muted);">${escapeHtml(s.area)}</span>
        </div>
        <strong>${escapeHtml(s.name)}</strong>
        <span>${escapeHtml(s.note)}</span>
      </button>`;
      })
      .join("");

    document.querySelectorAll(".spot-btn").forEach((btn) => {
      btn.addEventListener("click", () => focusSpotOnMap(btn.dataset.spotId));
    });
  }

  function initOrRefreshMap() {
    renderSpotList();
    const mapEl = document.getElementById("tokyo-map");
    if (typeof L === "undefined") {
      mapEl.innerHTML = `<div style="padding:2rem;text-align:center;color:var(--muted);">離線模式無法載入互動地圖，請點擊左側地點使用 Google 地圖。</div>`;
      return;
    }

    if (!mapInstance) {
      mapInstance = L.map("tokyo-map", { scrollWheelZoom: true }).setView([35.694, 139.755], 12);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19
      }).addTo(mapInstance);
    } else {
      mapInstance.invalidateSize();
    }

    // Clear old markers
    Object.values(mapMarkers).forEach((m) => mapInstance.removeLayer(m));
    mapMarkers = {};

    const spots = getFilteredSpots();
    const bounds = [];

    spots.forEach((s) => {
      const isCandidate = s.category === "candidate";
      const days = getSpotDays(s);
      const dayBadge = formatDayBadge(days);
      const primaryDay = days.find((n) => n >= 5) || days[0];
      const bgColor = isCandidate
        ? "#059669"
        : (primaryDay ? DAY_COLORS[primaryDay] : (SPOT_COLORS[s.category] || "#153d32"));

      let icon;
      if (isCandidate) {
        const label = s.shortPrice ? `🏠 ${s.shortPrice}` : "🏠";
        icon = L.divIcon({
          className: "",
          html: `<div class="map-stay-pin">${escapeHtml(label)}</div>`,
          iconSize: [80, 26],
          iconAnchor: [40, 13]
        });
      } else if (s.category === "stay") {
        const label = s.id === "spot-ici" ? "🏨 ICI 酒店" : "🏠 Aoi House";
        icon = L.divIcon({
          className: "",
          html: `<div class="map-stay-pin" style="background:#5b21b6;border-color:#e9d5ff;">${escapeHtml(label)}</div>`,
          iconSize: [96, 26],
          iconAnchor: [48, 13]
        });
      } else {
        const label = dayBadge || "●";
        icon = L.divIcon({
          className: "",
          html: `<div class="map-day-pin" style="background:${bgColor};">${escapeHtml(label)}</div>`,
          iconSize: [34, 30],
          iconAnchor: [17, 15]
        });
      }

      const marker = L.marker([s.lat, s.lng], {
        icon,
        zIndexOffset: isCandidate ? 100 : 200
      }).addTo(mapInstance);

      const dayLine = days.length
        ? `<span style="display:inline-block;padding:1px 7px;border-radius:999px;background:${bgColor};color:#fff;font-size:0.75rem;font-weight:700;margin-bottom:4px;">${days.map((n) => "Day " + n).join(" / ")}</span><br/>`
        : "";

      marker.bindPopup(`
        <div style="font-family:system-ui,sans-serif;min-width:210px;">
          ${dayLine}
          <strong style="font-size:0.95rem;">${escapeHtml(s.name)}</strong><br/>
          <span style="font-size:0.82rem;color:#4d635b;">${escapeHtml(s.note)}</span><br/>
          <div style="display:flex;gap:10px;margin-top:6px;flex-wrap:wrap;">
            <a href="https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}" target="_blank" rel="noopener" style="font-weight:600;color:#153d32;">Google 地圖路線 ↗</a>
            ${s.url ? `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener" style="font-weight:600;color:#059669;">查看房源 ↗</a>` : ""}
          </div>
        </div>
      `);
      mapMarkers[s.id] = marker;
      if (s.id !== "spot-nrt") bounds.push([s.lat, s.lng]);
    });

    if (bounds.length > 1) {
      mapInstance.fitBounds(bounds, { padding: [32, 32] });
    } else if (spots.length === 1) {
      mapInstance.setView([spots[0].lat, spots[0].lng], 14);
    }
  }

  function focusSpotOnMap(spotId) {
    const spot = state.spots.find((s) => s.id === spotId);
    if (!spot) return;
    if (currentSpotFilter !== "all" && !mapMarkers[spotId]) {
      currentSpotFilter = "all";
      initOrRefreshMap();
    }
    document.querySelectorAll(".spot-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.spotId === spotId);
    });
    if (mapInstance && mapMarkers[spotId]) {
      mapInstance.setView([spot.lat, spot.lng], 15, { animate: true });
      mapMarkers[spotId].openPopup();
    } else {
      window.open(`https://www.google.com/maps/dir/?api=1&destination=${spot.lat},${spot.lng}`, "_blank");
    }
  }

  // Checklists & Budget
  function renderChecklists() {
    document.getElementById("checklists-grid").innerHTML = state.checklists
      .map((cl) => {
        const done = cl.items.filter((i) => i.done).length;
        const pct = cl.items.length ? Math.round((done / cl.items.length) * 100) : 0;
        return `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:baseline;gap:0.5rem;">
            <h3 class="card-title" style="font-size:1rem;">${escapeHtml(cl.title)}</h3>
            <span class="tabular" style="font-size:0.82rem;color:var(--muted);">${done}/${cl.items.length}</span>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div>
            ${cl.items
              .map(
                (item) => `
              <div class="checklist-item">
                <label class="checklist-label ${item.done ? "done" : ""}">
                  <input type="checkbox" ${item.done ? "checked" : ""} data-toggle-cl="${cl.id}|${item.id}" />
                  <span>${escapeHtml(item.text)}</span>
                </label>
                <button class="btn btn-ghost" data-del-cl="${cl.id}|${item.id}" title="刪除">✕</button>
              </div>`
              )
              .join("")}
          </div>
          <form style="display:flex;gap:0.4rem;margin-top:0.8rem;" data-add-cl="${cl.id}">
            <input type="text" name="text" placeholder="新增待辦項目..." required />
            <button type="submit" class="btn">新增</button>
          </form>
        </div>`;
      })
      .join("");

    document.querySelectorAll("[data-toggle-cl]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const [clId, itemId] = cb.dataset.toggleCl.split("|");
        const cl = state.checklists.find((c) => c.id === clId);
        const item = cl && cl.items.find((i) => i.id === itemId);
        if (item) {
          item.done = cb.checked;
          saveState();
          renderChecklists();
          renderOverview();
        }
      });
    });

    document.querySelectorAll("[data-del-cl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [clId, itemId] = btn.dataset.delCl.split("|");
        const cl = state.checklists.find((c) => c.id === clId);
        if (cl) {
          cl.items = cl.items.filter((i) => i.id !== itemId);
          saveState("已刪除清單項目");
          renderChecklists();
          renderOverview();
        }
      });
    });

    document.querySelectorAll("[data-add-cl]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const cl = state.checklists.find((c) => c.id === form.dataset.addCl);
        const text = new FormData(form).get("text").trim();
        if (cl && text) {
          cl.items.push({ id: "ci-" + Date.now(), text, done: false });
          saveState("已新增清單項目");
          renderChecklists();
          renderOverview();
        }
      });
    });
  }

  function renderBudget() {
    const rateInput = document.getElementById("fx-rate-input");
    rateInput.value = (state.meta.exchangeRate * 100).toFixed(2);

    const paidHKD = state.expenses
      .filter((e) => e.paid)
      .reduce((s, e) => s + toHKD(e.amount, e.currency), 0);
    const unpaidHKD = state.expenses
      .filter((e) => !e.paid)
      .reduce((s, e) => s + toHKD(e.amount, e.currency), 0);

    document.getElementById("budget-summary-inline").innerHTML = `
      已付 <strong>${formatHKD(paidHKD)}</strong> ＋ 預計待付 <strong>${formatHKD(unpaidHKD)}</strong> ＝ 總計 <strong style="color:var(--hero);">${formatHKD(paidHKD + unpaidHKD)}</strong>
    `;

    document.getElementById("budget-table").innerHTML = `
      <thead>
        <tr>
          <th>分類</th>
          <th>項目</th>
          <th>狀態</th>
          <th class="num">原幣金額</th>
          <th class="num">折合港幣</th>
          <th class="num">操作</th>
        </tr>
      </thead>
      <tbody>
        ${state.expenses
          .map((e) => {
            const hkd = toHKD(e.amount, e.currency);
            return `
            <tr>
              <td><span class="pill pill-solo">${escapeHtml(e.category)}</span></td>
              <td>
                <strong>${escapeHtml(e.title)}</strong>
                ${e.splitNote ? `<div style="font-size:0.78rem;color:var(--muted);">${escapeHtml(e.splitNote)}</div>` : ""}
              </td>
              <td>
                <button class="btn btn-ghost" data-toggle-paid="${e.id}" style="padding:0.2rem 0.45rem;">
                  <span class="pill ${e.paid ? "pill-flight" : "pill-family"}">${e.paid ? "✓ 已付" : "預算"}</span>
                </button>
              </td>
              <td class="num tabular">${e.currency === "JPY" ? formatJPY(e.amount) : formatHKD(e.amount)}</td>
              <td class="num tabular"><strong>${formatHKD(hkd)}</strong></td>
              <td class="num"><button class="btn btn-ghost" data-del-expense="${e.id}" title="刪除">✕</button></td>
            </tr>`;
          })
          .join("")}
      </tbody>
    `;

    document.querySelectorAll("[data-toggle-paid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ex = state.expenses.find((e) => e.id === btn.dataset.togglePaid);
        if (ex) {
          ex.paid = !ex.paid;
          saveState("已更新付款狀態");
          renderBudget();
          renderOverview();
        }
      });
    });

    document.querySelectorAll("[data-del-expense]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.expenses = state.expenses.filter((e) => e.id !== btn.dataset.delExpense);
        saveState("已刪除開支項目");
        renderBudget();
        renderOverview();
      });
    });
  }

  // Global Listeners
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-day-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentDayFilter = btn.dataset.dayFilter;
      renderItinerary();
    });
  });

  document.querySelectorAll("[data-spot-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSpotFilter = btn.dataset.spotFilter;
      initOrRefreshMap();
    });
  });

  // Hotel form
  const hotelForm = document.getElementById("hotel-form");
  document.getElementById("btn-toggle-hotel-form").addEventListener("click", () => {
    hotelForm.classList.toggle("open");
  });
  document.getElementById("btn-cancel-hotel-form").addEventListener("click", () => {
    hotelForm.classList.remove("open");
  });
  hotelForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(hotelForm);
    state.hotelCandidates.push({
      id: "h-" + Date.now(),
      name: fd.get("name").trim(),
      area: fd.get("area").trim(),
      pricePerNightHKD: Number(fd.get("price")) || 0,
      nights: Number(fd.get("nights")) || 4,
      transit: fd.get("transit").trim(),
      pros: fd.get("pros").trim(),
      cons: fd.get("cons").trim(),
      url: fd.get("url").trim(),
      status: "considering"
    });
    hotelForm.reset();
    hotelForm.classList.remove("open");
    saveState("已新增候選酒店");
    renderBookings();
    renderOverview();
  });

  // Expense form
  const expenseForm = document.getElementById("expense-form");
  document.getElementById("btn-toggle-expense-form").addEventListener("click", () => {
    expenseForm.classList.toggle("open");
  });
  document.getElementById("btn-cancel-expense-form").addEventListener("click", () => {
    expenseForm.classList.remove("open");
  });
  expenseForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(expenseForm);
    state.expenses.push({
      id: "ex-" + Date.now(),
      category: fd.get("category"),
      title: fd.get("title").trim(),
      amount: Number(fd.get("amount")) || 0,
      currency: fd.get("currency"),
      paid: fd.get("paid") === "true",
      splitNote: ""
    });
    expenseForm.reset();
    expenseForm.classList.remove("open");
    saveState("已新增預算項目");
    renderBudget();
    renderOverview();
  });

  // Exchange rate
  document.getElementById("fx-rate-input").addEventListener("change", (e) => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val) && val > 0) {
      state.meta.exchangeRate = val / 100;
      saveState("已更新參考匯率");
      renderBudget();
      renderOverview();
    }
  });

  // Export / Import / Reset
  document.getElementById("btn-export").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tokyo-2027-trip-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("已匯出行程備份檔案");
  });

  const fileInput = document.getElementById("file-import");
  document.getElementById("btn-import").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed.days || !parsed.flights) throw new Error("Invalid format");
        state = parsed;
        saveState("已成功匯入行程資料");
        renderAll();
      } catch (err) {
        showToast("匯入失敗：檔案格式不正確");
      }
    };
    reader.readAsText(file);
    fileInput.value = "";
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    if (confirm("確定要重設為預設行程資料嗎？所有自訂修改將會清除。")) {
      state = clone(window.DEFAULT_TRIP_DATA);
      saveState("已重設為預設資料");
      renderAll();
    }
  });

  function renderAll() {
    renderCountdown();
    renderOverview();
    renderItinerary();
    renderBookings();
    renderChecklists();
    renderBudget();
  }

  renderAll();
})();
