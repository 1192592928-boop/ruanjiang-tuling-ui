(function () {
  const state = {
    tab: "home",
    stack: [],
    demoMode: true,
    chartMetric: "yield",
    homeRankType: "user",
    detailRankType: "user",
    detailRankPeriod: "all",
    devFilter: "all",
    mallCat: "all",
    msgCat: "all",
    totalPoints: 12846.5,
    globalPflops: 184.62,
    globalBw: 42.85,
    globalTok: 24890,
    globalLat: 11.4,
    payout: { personal: null, corporate: null },
    devices: [
      { id: "RJTL-RH1288-01", name: "华为 FusionServer RH1288 V3", source: "platform", line: "软江图灵线路1", tflops: 186.4, gpu: 89, vram: 68.4, vramMax: 80, bw: 740, temp: 61, today: 182.4 },
      { id: "RJTL-GXX99-02", name: "云主机 GX-X99-1", source: "platform", line: "软江图灵线路1", tflops: 124.2, gpu: 84, vram: 41.2, vramMax: 48, bw: 620, temp: 58, today: 136.8 },
      { id: "RJTL-OWN-8821", name: "自有智算节点 PRO-X99", source: "own", line: "软江图灵线路2", tflops: 102.2, gpu: 86, vram: 38.6, vramMax: 48, bw: 500, temp: 63, today: 109.4 },
    ],
  };

  const HARDWARE = [
    { id: "huawei", cat: "server", badge: "热销", name: "华为FusionServer RH1288", spec: "186 TFLOPS · 1U智算", price: "¥9,800", roi: "≈¥165/天", model: "rack" },
    { id: "gx99", cat: "cloud", badge: "优选", name: "云主机 GX-X99-1", spec: "124 TFLOPS · 静音四盘", price: "¥5,800", roi: "≈¥118/天", model: "tower" },
    { id: "gx99pro", cat: "cloud", badge: "进阶", name: "主机PRO GX-X99-2", spec: "260 TFLOPS · 万兆并发", price: "¥12,800", roi: "≈¥238/天", model: "rack" },
    { id: "turingbox", cat: "gpu", badge: "AI旗舰", name: "图灵 AI-Box 4090D", spec: "660 TFLOPS · 液冷推理", price: "¥28,800", roi: "≈¥520/天", model: "tower" },
  ];

  const USER_RANKS = [
    { rank: 1, name: "176****2840", sub: "28 台在线 · 4.62 PFLOPS", val: "¥386,000" },
    { rank: 2, name: "152****9175", sub: "22 台在线 · 3.84 PFLOPS", val: "¥312,000" },
    { rank: 3, name: "139****4602", sub: "19 台在线 · 3.15 PFLOPS", val: "¥258,000" },
    { rank: 4, name: "139****3377", sub: "18 台在线 · 2.98 PFLOPS", val: "¥252,000" },
    { rank: 5, name: "159****3232", sub: "17 台在线 · 2.89 PFLOPS", val: "¥250,000" },
  ];

  const DEV_RANKS = [
    { rank: 1, name: "华为 RH1288 V3 1U", sub: "在线率 99.98% · 186.4 TFLOPS", val: "¥358,200" },
    { rank: 2, name: "主机 GX-X99-1", sub: "在线率 99.94% · 124.2 TFLOPS", val: "¥186,400" },
    { rank: 3, name: "主机PRO GX-X99-2", sub: "在线率 99.91% · 260.0 TFLOPS", val: "¥82,400" },
  ];

  const MESSAGES = [
    { cat: "sys", title: "Turing Engine v4.2 升级完成", time: "16:30", body: "您的节点已升级至软江图灵 v4.2 调度引擎，FP16 吞吐提升 34%。" },
    { cat: "earn", title: "算力收益阶段结算到账", time: "12:00", body: "3 台在线节点完成阶段自动结算，入账 +¥214.30 积分。" },
    { cat: "dev", title: "RH1288-01 运行健康报告", time: "09:00", body: "24H 在线率 100%，平均温度 61°C，网络延迟 9.4ms。" },
    { cat: "sys", title: "新用户活动赠送 100 积分", time: "08:15", body: "系统已发放 100 活动积分至账户，可在积分明细查看。" },
  ];

  const STREAM_TPL = [
    { cls: "ai", tag: "LLM", title: "DeepSeek-R1 70B 推理切片", line: "软江图灵线路1", r: [0.9, 2.4] },
    { cls: "gpu", tag: "FP16", title: "多模态视觉矩阵并发调度", line: "华东智算中心", r: [1.3, 3.6] },
    { cls: "bw", tag: "CDN", title: "4K 边缘流媒体缓存命中", line: "深圳前海节点", r: [0.5, 1.5] },
    { cls: "ai", tag: "TOK", title: "Qwen-Max 并发 Token 分发", line: "软江图灵线路2", r: [0.8, 2.1] },
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const fmt = (n) => n.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#mpToast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
  }

  // ==================== NAVIGATION ====================
  function syncSidebar() {
    const key = state.stack.length ? `page:${state.stack[state.stack.length - 1]}` : `tab:${state.tab}`;
    $$(".sb-pill").forEach((p) => p.classList.toggle("active", p.dataset.jump === key));
  }

  function switchTab(tab) {
    while (state.stack.length) {
      const top = state.stack.pop();
      $(`#page-${top}`)?.classList.remove("open");
    }
    state.tab = tab;
    $$(".tab-view").forEach((v) => v.classList.toggle("active", v.id === `tab-${tab}`));
    $$(".ftab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    syncSidebar();
  }

  function openPage(name) {
    const el = $(`#page-${name}`);
    if (!el) return;
    if (!state.stack.includes(name)) state.stack.push(name);
    el.style.zIndex = String(30 + state.stack.length);
    requestAnimationFrame(() => el.classList.add("open"));
    if (name === "poster") renderPoster();
    if (name === "ranking") renderDetailRank();
    if (name === "redeem") updateRedeemHint();
    syncSidebar();
  }

  function goBack() {
    if (!state.stack.length) return;
    const top = state.stack.pop();
    $(`#page-${top}`)?.classList.remove("open");
    syncSidebar();
  }

  // ==================== 3D MINI NEURAL GLOBE ====================
  function initMiniGlobe() {
    const canvas = $("#miniGlobeCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const pts = [];
    const N = 64;
    const ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = ga * i;
      pts.push({ x: Math.cos(th) * r, y, z: Math.sin(th) * r, hub: i % 13 === 2 });
    }
    let rot = 0;
    function loop(t) {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2, R = 64;
      rot += 0.008;
      const cY = Math.cos(rot), sY = Math.sin(rot);

      const aura = ctx.createRadialGradient(cx, cy, 8, cx, cy, R * 1.25);
      aura.addColorStop(0, "rgba(234,185,73,0.22)");
      aura.addColorStop(0.6, "rgba(56,189,248,0.1)");
      aura.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(234,185,73,0.28)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 1.15, R * 0.34, -0.3, 0, Math.PI * 2);
      ctx.stroke();

      const proj = pts.map((p) => {
        const x1 = p.x * cY - p.z * sY;
        const z1 = p.x * sY + p.z * cY;
        const sc = 3 / (3 - z1 * 0.85);
        return { sx: cx + x1 * R * sc, sy: cy + p.y * R * sc, z: z1, sc, hub: p.hub };
      });

      const hubs = proj.filter((p) => p.hub);
      const u = (t * 0.0014) % 1;
      for (let i = 0; i < hubs.length; i++) {
        const a = hubs[i], b = hubs[(i + 1) % hubs.length];
        ctx.strokeStyle = "rgba(234,185,73,0.42)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.quadraticCurveTo(cx, cy - 20, b.sx, b.sy);
        ctx.stroke();
        const px = (1 - u) * (1 - u) * a.sx + 2 * (1 - u) * u * cx + u * u * b.sx;
        const py = (1 - u) * (1 - u) * a.sy + 2 * (1 - u) * u * (cy - 20) + u * u * b.sy;
        ctx.fillStyle = "#fff0b8";
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      proj.sort((a, b) => a.z - b.z).forEach((p) => {
        const d = (p.z + 1) / 2;
        ctx.fillStyle = p.hub ? `rgba(248,212,119,${0.5 + d * 0.5})` : `rgba(56,189,248,${0.25 + d * 0.65})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, (p.hub ? 3.5 : 1.7) * p.sc, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  // ==================== SPARKLINES & TREND CHART ====================
  const sparks = {
    sp1: { c: "#38bdf8", v: [179, 181, 180, 182, 183, 182.5, 184, 183.8, 185, 184.6] },
    sp2: { c: "#eab949", v: [40.1, 41.2, 40.9, 41.8, 42.1, 41.9, 42.5, 42.3, 42.9, 42.85] },
    sp3: { c: "#7dd3fc", v: [22800, 23200, 23500, 23400, 23900, 24200, 24100, 24600, 24800, 24890] },
    sp4: { c: "#10b981", v: [12.4, 12.1, 11.9, 12.0, 11.7, 11.6, 11.8, 11.5, 11.3, 11.4] },
  };

  function drawSparks() {
    Object.keys(sparks).forEach((id) => {
      const c = $(`#${id}`);
      if (!c) return;
      const ctx = c.getContext("2d");
      const { c: col, v } = sparks[id];
      const W = c.width, H = c.height;
      ctx.clearRect(0, 0, W, H);
      const min = Math.min(...v) * 0.99, max = Math.max(...v) * 1.01, sp = max - min || 1;
      const pts = v.map((val, i) => ({ x: 4 + (i * (W - 10)) / (v.length - 1), y: H - 4 - ((val - min) / sp) * (H - 10) }));
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, col + "44");
      g.addColorStop(1, col + "00");
      ctx.beginPath();
      ctx.moveTo(pts[0].x, H);
      pts.forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.lineTo(pts[pts.length - 1].x, H);
      ctx.closePath();
      ctx.fillStyle = g;
      ctx.fill();
      ctx.beginPath();
      pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.stroke();
      const last = pts[pts.length - 1];
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(last.x, last.y, 2.8, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  const trendSeries = {
    yield: { c: "#eab949", lbl: "当前：¥20.60 / 5min", v: [16.4, 17.0, 17.5, 17.2, 18.1, 18.8, 18.4, 19.3, 19.7, 20.1, 20.6] },
    tflops: { c: "#38bdf8", lbl: "当前：412.8 TFLOPS", v: [384, 392, 398, 395, 404, 409, 406, 412, 415, 410, 412.8] },
    bw: { c: "#10b981", lbl: "当前：1,860 Mbps", v: [1610, 1680, 1730, 1705, 1790, 1830, 1810, 1875, 1895, 1840, 1860] },
  };

  function drawTrend() {
    const c = $("#mpTrendCanvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = c.clientWidth || 334, ch = 142;
    if (c.width !== Math.floor(cw * dpr) || c.height !== Math.floor(ch * dpr)) {
      c.width = Math.floor(cw * dpr);
      c.height = Math.floor(ch * dpr);
    }
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, cw, ch);

    const s = trendSeries[state.chartMetric];
    const vals = state.demoMode ? s.v : s.v.map(() => 0);
    $("#chartFocusVal").textContent = state.demoMode ? s.lbl : "当前：0（初始空态）";

    const pL = 8, pR = 10, pT = 12, pB = 22;
    const pW = cw - pL - pR, pH = ch - pT - pB;
    const max = Math.max(...vals, 10) * 1.1, min = state.demoMode ? Math.min(...vals) * 0.9 : 0;
    const span = max - min || 1;

    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    for (let i = 0; i <= 3; i++) {
      const y = pT + (pH / 3) * i;
      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.moveTo(pL, y);
      ctx.lineTo(cw - pR, y);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    const pts = vals.map((v, i) => ({ x: pL + (pW * i) / (vals.length - 1), y: pT + pH - ((v - min) / span) * pH }));
    const trace = () => {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 0; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
    };

    const g = ctx.createLinearGradient(0, pT, 0, pT + pH);
    g.addColorStop(0, s.c + "45");
    g.addColorStop(1, s.c + "00");
    trace();
    ctx.lineTo(pts[pts.length - 1].x, pT + pH);
    ctx.lineTo(pts[0].x, pT + pH);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();

    trace();
    ctx.strokeStyle = s.c;
    ctx.lineWidth = 2.4;
    ctx.shadowColor = s.c;
    ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.shadowBlur = 0;

    const last = pts[pts.length - 1];
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(last.x, last.y, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#64738d";
    ctx.font = '10px "SF Mono", monospace';
    ["18:10", "18:25", "18:40", "18:55", "当前"].forEach((t, idx) => {
      const x = pL + (pW * idx) / 4;
      ctx.textAlign = idx === 0 ? "left" : idx === 4 ? "right" : "center";
      ctx.fillText(t, x, ch - 4);
    });
    ctx.restore();
  }

  // ==================== STREAM & LIST RENDERERS ====================
  function pushStream() {
    const box = $("#mpStreamList");
    if (!box) return;
    const tpl = STREAM_TPL[Math.floor(Math.random() * STREAM_TPL.length)];
    const reward = (tpl.r[0] + Math.random() * (tpl.r[1] - tpl.r[0])).toFixed(2);
    const lat = (7.4 + Math.random() * 5.8).toFixed(1);
    const ts = new Date().toTimeString().slice(0, 8);
    const row = document.createElement("div");
    row.className = "st-row";
    row.innerHTML = `
      <div>
        <div><span class="st-tag ${tpl.cls}">${tpl.tag}</span><b>${tpl.title}</b></div>
        <div class="st-meta mono">${tpl.line} · ${ts}</div>
      </div>
      <div style="text-align:right" class="mono">
        <div class="gold" style="font-weight:800">+¥${reward}</div>
        <div class="green" style="font-size:10px">${lat}ms</div>
      </div>
    `;
    box.prepend(row);
    while (box.children.length > 3) box.removeChild(box.lastElementChild);
  }

  function hwArt(model) {
    if (model === "rack") {
      return `<div class="rack-sm"><div class="rack-sm-dots"><i></i><i class="g"></i><i></i></div><div class="rack-sm-bays"><span></span><span></span><span></span><span></span><span></span><span></span></div></div>`;
    }
    return `<div class="tower-sm"><div><i></i></div><div><i></i></div><div><i></i></div><div><i></i></div></div>`;
  }

  function renderHomeHardware() {
    $("#mpHomeStarGrid").innerHTML = HARDWARE.slice(0, 4)
      .map(
        (h) => `
        <div class="glass-card star-hw" data-go-mall>
          <div class="shw-art"><span class="shw-badge">${h.badge}</span>${hwArt(h.model)}</div>
          <div class="shw-name">${h.name}</div>
          <div class="shw-spec mono">${h.spec}</div>
          <div class="shw-foot mono"><span class="shw-price">${h.price}</span><span class="shw-roi">${h.roi}</span></div>
        </div>
      `
      )
      .join("");
    $$("[data-go-mall]").forEach((c) => c.addEventListener("click", () => switchTab("mall")));
  }

  function renderMall(kw = "") {
    const q = kw.trim().toLowerCase();
    const list = HARDWARE.filter(
      (h) => (state.mallCat === "all" || h.cat === state.mallCat) && (!q || h.name.toLowerCase().includes(q) || h.spec.toLowerCase().includes(q))
    );
    $("#mpMallList").innerHTML = list.length
      ? list
          .map(
            (h) => `
          <div class="glass-card mall-card">
            <div class="shw-art mall-art-sq"><span class="shw-badge">${h.badge}</span>${hwArt(h.model)}</div>
            <div style="flex:1;min-width:0">
              <div class="shw-name">${h.name}</div>
              <div class="shw-spec mono">${h.spec} · ${h.roi}</div>
              <div class="shw-foot" style="margin-top:10px">
                <span class="shw-price mono">${h.price}</span>
                <button class="btn-gold-xs" data-order="${h.name}">立即选购</button>
              </div>
            </div>
          </div>
        `
          )
          .join("")
      : `<div class="glass-card empty-box">未找到匹配机型</div>`;
    $$("[data-order]").forEach((b) =>
      b.addEventListener("click", () => showToast(`已选择「${b.dataset.order}」，软江图灵顾问将联系您`))
    );
  }

  function renderRankList(sel, type, period = "all") {
    const el = $(sel);
    if (!el) return;
    if (period !== "all") {
      el.innerHTML = `<div class="empty-box" style="padding:32px 0">本周期实时汇算中，完整数据请查看「总榜」</div>`;
      return;
    }
    const items = type === "user" ? USER_RANKS : DEV_RANKS;
    el.innerHTML = items
      .map(
        (r) => `
        <div class="rk-row">
          <div class="rk-medal ${r.rank <= 3 ? "r" + r.rank : ""}">${r.rank}</div>
          <div class="rk-info">
            <div class="rk-name mono">${r.name}</div>
            <div class="rk-sub mono">${r.sub}</div>
          </div>
          <div class="rk-val mono">${r.val}</div>
        </div>
      `
      )
      .join("");
  }

  function renderDetailRank() {
    renderRankList("#detailRankList", state.detailRankType, state.detailRankPeriod);
  }

  function renderDynamicViews() {
    const devs = state.demoMode ? state.devices : [];
    const total = devs.length;
    const plat = devs.filter((d) => d.source === "platform").length;
    const own = devs.filter((d) => d.source === "own").length;
    const sumT = devs.reduce((s, d) => s + d.tflops, 0);
    const sumBw = devs.reduce((s, d) => s + d.bw, 0) / 1000;
    const sumToday = devs.reduce((s, d) => s + d.today, 0);
    const pts = state.demoMode ? state.totalPoints : 100;
    const avail = state.demoMode ? Math.max(0, pts - 100) : 0;

    $("#heroPoints").textContent = fmt(pts);
    $("#heroTodayDelta").textContent = state.demoMode ? `+¥${fmt(sumToday)} 今日` : "活动赠送 ¥100";
    $("#heroSpeed").textContent = state.demoMode ? "+¥0.0052/s" : "¥0.0000/s";
    $("#heroNodes").textContent = `${total} / ${total}`;
    $("#heroTflops").textContent = `${sumT.toFixed(1)} T`;
    $("#heroBw").textContent = `${sumBw.toFixed(2)} Gbps`;
    $("#modeToggleLabel").textContent = state.demoMode ? "实时数据" : "初始空态";

    $("#devTotalNum").textContent = total;
    $("#devRunNum").textContent = total;
    $("#devPlatNum").textContent = plat;
    $("#devOwnNum").textContent = own;
    $("#devSumTflops").textContent = `${sumT.toFixed(1)} T`;
    $("#devTodaySum").textContent = `¥${fmt(sumToday)}`;

    $("#earnAvailNum").textContent = fmt(avail);
    $("#rdAvail").textContent = fmt(avail);
    $("#pdAvail").textContent = fmt(avail);
    $("#pdDev").textContent = `¥${fmt(avail)}`;
    $("#stAvail").textContent = Math.floor(avail).toLocaleString();
    $("#stRedeemed").textContent = state.demoMode ? "24,600" : "0";
    $("#pdRedeemed").textContent = state.demoMode ? "¥24,600.00" : "¥0.00";
    $("#mineDevCount").textContent = total;
    $("#minePtsCount").textContent = fmt(pts);

    const filtered = devs.filter((d) => state.devFilter === "all" || d.source === state.devFilter);
    $("#mpDeviceList").innerHTML = filtered.length
      ? filtered
          .map((d) => {
            const vp = Math.round((d.vram / d.vramMax) * 100);
            return `
              <div class="glass-card node-card">
                <div class="nc-head">
                  <div>
                    <div class="nc-name">${d.name}</div>
                    <div class="nc-id mono">${d.id} · ${d.line}</div>
                  </div>
                  <span class="pill-green"><i class="pulse-dot"></i> 运行中</span>
                </div>
                <div class="nc-bars mono">
                  <div>
                    <div class="nc-bar-lbl"><span>GPU 负载</span><b class="cyan">${d.gpu.toFixed(0)}%</b></div>
                    <div class="nc-track"><div class="nc-fill cyan" style="width:${d.gpu}%"></div></div>
                  </div>
                  <div>
                    <div class="nc-bar-lbl"><span>显存 VRAM</span><b class="gold">${d.vram.toFixed(1)} / ${d.vramMax} GB</b></div>
                    <div class="nc-track"><div class="nc-fill gold" style="width:${vp}%"></div></div>
                  </div>
                </div>
                <div class="nc-chips mono">
                  <div><span>算力</span><b class="cyan">${d.tflops.toFixed(0)}T</b></div>
                  <div><span>带宽</span><b>${d.bw}M</b></div>
                  <div><span>温度</span><b class="green">${d.temp}°C</b></div>
                  <div><span>今日</span><b class="gold">+¥${d.today.toFixed(1)}</b></div>
                </div>
              </div>
            `;
          })
          .join("")
      : `<div class="glass-card empty-box">暂无相关设备 · 点击上方「自有设备 +」快速绑定</div>`;

    const ledgerRows = state.demoMode
      ? [
          { t: "边缘算力结算 (RH1288-V3)", d: "2026-12-02 18:00", v: "+¥182.40", tag: "可兑换", c: "green" },
          { t: "AI Token 调度分成 (GX-X99)", d: "2026-12-02 15:00", v: "+¥136.80", tag: "可兑换", c: "green" },
          { t: "系统赠送活动积分", d: "2026-12-02 08:15", v: "+¥100.00", tag: "不可兑换", c: "gold" },
        ]
      : [{ t: "系统赠送积分", d: "2026-12-02", v: "+¥100.00", tag: "不可兑换", c: "gold" }];

    const ledgerHtml = ledgerRows
      .map(
        (r) => `
        <div class="glass-card ledger-row">
          <div>
            <div style="font-size:13px;font-weight:600">${r.t}</div>
            <div class="mono muted" style="font-size:10.5px;margin-top:2px">${r.d}</div>
          </div>
          <div style="text-align:right">
            <div class="mono ${r.c}" style="font-size:14px;font-weight:800">${r.v}</div>
            <div class="muted" style="font-size:10px;margin-top:2px">${r.tag}</div>
          </div>
        </div>
      `
      )
      .join("");
    $("#mpEarnLedger").innerHTML = ledgerHtml;
    $("#pdLedgerList").innerHTML = ledgerHtml;
  }

  function renderMessages() {
    const list = MESSAGES.filter((m) => state.msgCat === "all" || m.cat === state.msgCat);
    $("#mpMsgList").innerHTML = list
      .map(
        (m) => `
        <div class="glass-card msg-card">
          <div class="msg-head"><span>${m.title}</span><span class="mono muted" style="font-size:11px">${m.time}</span></div>
          <div class="msg-body">${m.body}</div>
        </div>
      `
      )
      .join("");
  }

  // ==================== SHARE POSTER CANVAS ====================
  const pLogo = new Image();
  pLogo.src = "./assets/logo.png";

  function drawQR(ctx, x, y, size) {
    const N = 21, cell = size / N;
    ctx.fillStyle = "#0b1020";
    const f = (gx, gy) => {
      for (let r = 0; r < 7; r++)
        for (let c = 0; c < 7; c++)
          if (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4))
            ctx.fillRect(x + (gx + c) * cell, y + (gy + r) * cell, Math.ceil(cell), Math.ceil(cell));
    };
    f(0, 0); f(N - 7, 0); f(0, N - 7);
    for (let r = 0; r < N; r++)
      for (let c = 0; c < N; c++) {
        if ((r < 8 && c < 8) || (r < 8 && c >= N - 8) || (r >= N - 8 && c < 8)) continue;
        let h = ((r * 73856093) ^ (c * 19349663) ^ 100128) >>> 0;
        h = Math.imul(h ^ (h >>> 16), 0x45d9f3b) >>> 0;
        if (((h ^ (h >>> 16)) & 1) === 0) ctx.fillRect(x + c * cell, y + r * cell, Math.ceil(cell), Math.ceil(cell));
      }
  }

  function renderPoster() {
    const canvas = $("#mpPosterCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const paint = () => {
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#050916");
      bg.addColorStop(0.5, "#0b1833");
      bg.addColorStop(1, "#040710");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const g1 = ctx.createRadialGradient(W * 0.5, 190, 20, W * 0.5, 190, 340);
      g1.addColorStop(0, "rgba(234,185,73,0.34)");
      g1.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(W * 0.5, H * 0.51);
        ctx.bezierCurveTo(W * (0.42 - i * 0.03), H * 0.57, W * 0.16, H * (0.64 + i * 0.014), -20, H * (0.7 + i * 0.02));
        ctx.strokeStyle = `rgba(56,189,248,${0.7 - i * 0.1})`;
        ctx.lineWidth = 3 - i * 0.35;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(W * 0.5, H * 0.51);
        ctx.bezierCurveTo(W * (0.58 + i * 0.03), H * 0.57, W * 0.84, H * (0.64 + i * 0.014), W + 20, H * (0.7 + i * 0.02));
        ctx.strokeStyle = `rgba(234,185,73,${0.78 - i * 0.1})`;
        ctx.lineWidth = 3 - i * 0.35;
        ctx.stroke();
      }

      const bGlow = ctx.createRadialGradient(W * 0.5, H * 0.51, 4, W * 0.5, H * 0.51, 96);
      bGlow.addColorStop(0, "rgba(248,212,119,0.85)");
      bGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bGlow;
      ctx.fillRect(W * 0.5 - 96, H * 0.51 - 96, 192, 192);
      ctx.fillStyle = "#fff0b8";
      ctx.beginPath();
      ctx.roundRect(W * 0.5 - 10, H * 0.51 - 10, 20, 20, 5);
      ctx.fill();

      if (pLogo.complete && pLogo.naturalWidth) {
        ctx.save();
        ctx.shadowColor = "rgba(234,185,73,0.65)";
        ctx.shadowBlur = 30;
        ctx.drawImage(pLogo, (W - 148) / 2, 74, 148, 148);
        ctx.restore();
      }

      ctx.save();
      ctx.textAlign = "center";
      ctx.font = '900 100px "PingFang SC", sans-serif';
      const tg = ctx.createLinearGradient(0, 245, 0, 345);
      tg.addColorStop(0, "#ffffff");
      tg.addColorStop(0.5, "#fde68a");
      tg.addColorStop(1, "#d99a26");
      ctx.fillStyle = tg;
      ctx.fillText("软江图灵", W / 2, 336);
      ctx.font = '600 22px -apple-system, sans-serif';
      ctx.fillStyle = "rgba(253,230,138,0.85)";
      ctx.fillText("RUANJIANG TURING · AI 边缘智算平台", W / 2, 380);
      ctx.restore();

      ctx.fillStyle = "rgba(10,20,44,0.84)";
      ctx.strokeStyle = "rgba(234,185,73,0.55)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(56, 678, W - 112, 152, 20);
      ctx.fill();
      ctx.stroke();
      ["边缘计算", "共享带宽", "被动收益"].forEach((lbl, idx) => {
        const cx = 56 + ((W - 112) / 3) * idx + (W - 112) / 6;
        ctx.fillStyle = idx === 2 ? "#eab949" : "#38bdf8";
        ctx.font = '800 32px "SF Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText(idx === 0 ? "184P" : idx === 1 ? "42T" : "24H", cx, 742);
        ctx.fillStyle = "#f8fafc";
        ctx.font = '600 26px "PingFang SC", sans-serif';
        ctx.fillText(lbl, cx, 796);
      });

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(W - 236, H - 264, 192, 224, 14);
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = '700 21px "PingFang SC", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText("邀请码:100128", W - 140, H - 230);
      drawQR(ctx, W - 216, H - 216, 152);
    };
    if (pLogo.complete && pLogo.naturalWidth) paint();
    else { pLogo.onload = paint; paint(); }
  }

  // ==================== TELEMETRY TICK ====================
  function updateClock() {
    $("#mpClock").textContent = `${new Date().toTimeString().slice(0, 8)} CST`;
  }

  function tick() {
    state.globalPflops = +(184.2 + (Math.random() - 0.48) * 1.3).toFixed(2);
    state.globalBw = +(42.6 + (Math.random() - 0.45) * 0.9).toFixed(2);
    state.globalTok = Math.floor(24500 + Math.random() * 960);
    state.globalLat = +(10.6 + Math.random() * 1.6).toFixed(1);

    $("#kPflops").innerHTML = `${state.globalPflops.toFixed(2)} <small>P</small>`;
    $("#kBw").innerHTML = `${state.globalBw.toFixed(2)} <small>Tbps</small>`;
    $("#kTok").innerHTML = `${state.globalTok.toLocaleString()} <small>/s</small>`;
    $("#kLat").innerHTML = `${state.globalLat.toFixed(1)} <small>ms</small>`;

    sparks.sp1.v.push(state.globalPflops); sparks.sp1.v.shift();
    sparks.sp2.v.push(state.globalBw); sparks.sp2.v.shift();
    sparks.sp3.v.push(state.globalTok); sparks.sp3.v.shift();
    sparks.sp4.v.push(state.globalLat); sparks.sp4.v.shift();
    drawSparks();

    if (state.demoMode) {
      state.totalPoints = +(state.totalPoints + 0.01).toFixed(2);
      state.devices.forEach((d) => {
        d.gpu = Math.max(72, Math.min(97, d.gpu + (Math.random() - 0.5) * 4));
        d.bw = Math.max(400, Math.min(950, Math.round(d.bw + (Math.random() - 0.5) * 28)));
        d.temp = Math.max(55, Math.min(67, Math.round(d.temp + (Math.random() - 0.5) * 2)));
        d.today = +(d.today + 0.01).toFixed(2);
      });
      renderDynamicViews();
    }
  }

  // ==================== REDEEM & ROI ====================
  function updateRedeemCalc() {
    const val = Math.max(0, Number($("#rdAmountInput").value) || 0);
    const fee = val * 0.005;
    $("#rdGross").textContent = `¥${fmt(val)}`;
    $("#rdFee").textContent = `-¥${fmt(fee)}`;
    $("#rdNet").textContent = `¥${fmt(val - fee)}`;
  }

  function updateRedeemHint() {
    const t = $("#rdAccType").value;
    const saved = state.payout[t];
    $("#rdPayoutHint").textContent = saved
      ? `已绑定：${saved.bank}（${saved.acc.slice(-4)}） · 点击修改 ›`
      : t === "personal"
      ? "尚未绑定个人收款账户，点击设置 ›"
      : "尚未绑定公户收款账户，点击设置 ›";
  }

  function updateRoi() {
    const q = Number($("#mRoiSlider").value) || 1;
    $("#mRoiQty").textContent = `${q} 台`;
    $("#mRoiMonth").textContent = `¥${(q * 3960).toLocaleString()}`;
    $("#mRoiPower").textContent = `${q * 140} T`;
    $("#mRoiBack").textContent = `${(2.5 - Math.min(0.6, q * 0.025)).toFixed(1)} 月`;
  }

  // ==================== EVENTS ====================
  function bind() {
    $$(".ftab").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
    $$("[data-switch-tab]").forEach((el) => el.addEventListener("click", () => switchTab(el.dataset.switchTab)));
    $$("[data-open]").forEach((el) => el.addEventListener("click", () => openPage(el.dataset.open)));
    $$("[data-back]").forEach((b) => b.addEventListener("click", goBack));

    $$(".sb-pill").forEach((p) => {
      p.addEventListener("click", () => {
        const [k, v] = p.dataset.jump.split(":");
        if (k === "tab") switchTab(v);
        else openPage(v);
      });
    });

    $("#homeSearchInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        switchTab("mall");
        renderMall(e.target.value);
        showToast(`已检索「${e.target.value || "全部机型"}」`);
      }
    });

    $("#modeToggleBtn").addEventListener("click", () => {
      state.demoMode = !state.demoMode;
      renderDynamicViews();
      drawTrend();
      showToast(state.demoMode ? "已切换至实时 AI 遥测模式" : "已切换至初始空态模式");
    });

    $$("#mpChartSeg button").forEach((b) => {
      b.addEventListener("click", () => {
        $$("#mpChartSeg button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state.chartMetric = b.dataset.m;
        drawTrend();
      });
    });

    $$("#mpHomeRankTabs button").forEach((b) => {
      b.addEventListener("click", () => {
        $$("#mpHomeRankTabs button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state.homeRankType = b.dataset.rtype;
        renderRankList("#mpHomeRankList", state.homeRankType);
      });
    });

    $$("#detailRankType button").forEach((b) => {
      b.addEventListener("click", () => {
        $$("#detailRankType button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state.detailRankType = b.dataset.rtype;
        renderDetailRank();
      });
    });

    $$("#detailRankPeriod button").forEach((b) => {
      b.addEventListener("click", () => {
        $$("#detailRankPeriod button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state.detailRankPeriod = b.dataset.p;
        renderDetailRank();
      });
    });

    $$("#mpDevFilterTabs button").forEach((b) => {
      b.addEventListener("click", () => {
        $$("#mpDevFilterTabs button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state.devFilter = b.dataset.f;
        renderDynamicViews();
      });
    });

    $$("#mpMallCatPills button").forEach((b) => {
      b.addEventListener("click", () => {
        $$("#mpMallCatPills button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state.mallCat = b.dataset.cat;
        renderMall();
      });
    });
    $("#mRoiSlider").addEventListener("input", updateRoi);

    $$("[data-copy]").forEach((b) => {
      b.addEventListener("click", () => {
        if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).catch(() => {});
        showToast("已复制到剪贴板");
      });
    });

    $("#mpSavePosterBtn").addEventListener("click", () => {
      const a = document.createElement("a");
      a.download = "软江图灵-AI旗舰分享海报.png";
      a.href = $("#mpPosterCanvas").toDataURL("image/png");
      a.click();
      showToast("高清分享海报已保存到相册");
    });

    const genId = () => {
      const id = "RJTL-" + Math.floor(100000 + Math.random() * 900000);
      $("#mpNodeInput").value = id;
      showToast(`已识别节点ID：${id}`);
    };
    $("#mpScanZone").addEventListener("click", genId);
    $("#mpGenNodeBtn").addEventListener("click", genId);
    $("#mpConfirmBindBtn").addEventListener("click", () => {
      const id = $("#mpNodeInput").value.trim();
      const line = $("#mpLineSelect").value;
      if (!id) return showToast("请先扫码或输入节点ID");
      state.demoMode = true;
      state.devices.unshift({
        id,
        name: `自有智算节点 (${id.slice(-4)})`,
        source: "own",
        line,
        tflops: 138.6,
        gpu: 83,
        vram: 36.2,
        vramMax: 48,
        bw: 590,
        temp: 59,
        today: 0.15,
      });
      $("#mpNodeInput").value = "";
      renderDynamicViews();
      switchTab("devices");
      showToast(`节点 ${id} 绑定上线成功`);
    });

    $("#rdAmountInput").addEventListener("input", updateRedeemCalc);
    $$(".rd-chips .chip").forEach((c) => {
      c.addEventListener("click", () => {
        $("#rdAmountInput").value = c.dataset.amt;
        updateRedeemCalc();
      });
    });
    $("#rdAllBtn").addEventListener("click", () => {
      const avail = state.demoMode ? Math.floor(state.totalPoints - 100) : 0;
      $("#rdAmountInput").value = avail;
      updateRedeemCalc();
    });
    $("#rdAccType").addEventListener("change", updateRedeemHint);
    $("#rdSubmitBtn").addEventListener("click", () => {
      const val = Number($("#rdAmountInput").value) || 0;
      const avail = state.demoMode ? state.totalPoints - 100 : 0;
      if (val < 100) return showToast("最低兑换金额为 ¥100");
      if (val > avail) return showToast("可用兑换积分余额不足");
      state.totalPoints = +(state.totalPoints - val).toFixed(2);
      $("#rdAmountInput").value = "";
      updateRedeemCalc();
      renderDynamicViews();
      showToast(`已提交 ¥${fmt(val)} 兑换申请`);
    });

    $("#mpSavePayoutBtn").addEventListener("click", () => {
      const pB = $("#pBankIn").value.trim(), pA = $("#pAccIn").value.trim(), pN = $("#pNameIn").value.trim();
      const cB = $("#cBankIn").value.trim(), cA = $("#cAccIn").value.trim(), cC = $("#cCompIn").value.trim();
      if (pB && pA && pN) state.payout.personal = { bank: pB, acc: pA, name: pN };
      if (cB && cA && cC) state.payout.corporate = { bank: cB, acc: cA, comp: cC };
      if (!state.payout.personal && !state.payout.corporate) return showToast("请完整填写至少一组收款账户");
      updateRedeemHint();
      showToast("收款账户已保存");
      setTimeout(goBack, 450);
    });

    $$("#mpMsgTabs button").forEach((b) => {
      b.addEventListener("click", () => {
        $$("#mpMsgTabs button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state.msgCat = b.dataset.c;
        renderMessages();
      });
    });

    $("#mpNewsMoreBtn").addEventListener("click", () => showToast("已是最新智算资讯"));
    $("#mpEditProfileBtn").addEventListener("click", () => showToast("个人资料编辑开发中"));
    $("#mpSecRow").addEventListener("click", () => showToast("账号安全 (开发中)"));
    $("#mpCacheRow").addEventListener("click", () => {
      $("#mpCacheVal").textContent = "0KB";
      showToast("本地缓存已清除");
    });
    $("#mpLogoutBtn").addEventListener("click", () => showToast("已退出软江图灵账号（演示）"));
    $("#mpSetLogoutBtn").addEventListener("click", () => showToast("已退出软江图灵账号（演示）"));
  }

  // ==================== INIT ====================
  renderHomeHardware();
  renderMall();
  renderRankList("#mpHomeRankList", "user");
  renderDynamicViews();
  renderMessages();
  updateRoi();
  updateRedeemHint();
  bind();
  initMiniGlobe();
  drawSparks();
  drawTrend();
  for (let i = 0; i < 3; i++) pushStream();
  updateClock();
  setInterval(updateClock, 1000);
  setInterval(tick, 1800);
  setInterval(pushStream, 2800);
})();
