(function () {
  // ==================== STATE ====================
  const state = {
    view: "home",
    minePane: "invite",
    demoMode: true, // true = 实时数据演示模式, false = 初始空态 (0台设备 / 100活动积分)
    chartMetric: "yield",
    chartRange: "1H",
    homeRankType: "user",
    fullRankType: "user",
    fullRankPeriod: "all",
    deviceFilter: "all",
    mallCategory: "all",
    msgCategory: "all",
    totalPoints: 12846.5,
    todayYield: 428.6,
    globalPflops: 184.62,
    globalBw: 42.85,
    globalTokens: 24890,
    globalNodes: 12847,
    globalPayout: 1286420,
    payout: { personal: null, corporate: null },
    devices: [
      {
        id: "RJTL-RH1288-01",
        name: "华为 FusionServer RH1288 V3",
        source: "platform",
        line: "软江图灵线路1",
        tflops: 186.4,
        gpuUtil: 89,
        vramUsed: 68.4,
        vramTotal: 80,
        bwMbps: 740,
        temp: 61,
        todayYield: 182.4,
      },
      {
        id: "RJTL-GXX99-02",
        name: "云主机 GX-X99-1",
        source: "platform",
        line: "软江图灵线路1",
        tflops: 124.2,
        gpuUtil: 84,
        vramUsed: 41.2,
        vramTotal: 48,
        bwMbps: 620,
        temp: 58,
        todayYield: 136.8,
      },
      {
        id: "RJTL-OWN-8821",
        name: "自有智算节点 PRO-X99",
        source: "own",
        line: "软江图灵线路2",
        tflops: 102.2,
        gpuUtil: 86,
        vramUsed: 38.6,
        vramTotal: 48,
        bwMbps: 500,
        temp: 63,
        todayYield: 109.4,
      },
    ],
  };

  // ==================== STATIC CATALOGS ====================
  const HARDWARE_LIST = [
    {
      id: "huawei",
      cat: "server",
      badge: "旗舰热销",
      name: "华为FusionServer RH1288 V3",
      sub: "1U 企业级双路边缘智算服务器",
      price: "¥9,800",
      tflops: "186 TFLOPS",
      daily: "≈ ¥165 / 天",
      power: "420W 能效比优",
      roi: "≈ 2.1 个月",
      model: "rack",
      accent: "cyan",
    },
    {
      id: "gx99",
      cat: "cloud",
      badge: "高性价比",
      name: "云主机 GX-X99-1",
      sub: "四盘位静音边缘加速与算力节点",
      price: "¥5,800",
      tflops: "124 TFLOPS",
      daily: "≈ ¥118 / 天",
      power: "260W 低功耗",
      roi: "≈ 1.8 个月",
      model: "tower",
      accent: "cyan",
    },
    {
      id: "gx99pro",
      cat: "cloud",
      badge: "专业推荐",
      name: "主机PRO GX-X99-2",
      sub: "多核高并发 AI Token 调度主机",
      price: "¥12,800",
      tflops: "260 TFLOPS",
      daily: "≈ ¥238 / 天",
      power: "510W 万兆口",
      roi: "≈ 2.0 个月",
      model: "rack",
      accent: "gold",
    },
    {
      id: "turingbox",
      cat: "gpu",
      badge: "AI 旗舰",
      name: "图灵 AI-Box Ultra 4090D",
      sub: "软江图灵定制 FP16 推理集群节点",
      price: "¥28,800",
      tflops: "660 TFLOPS",
      daily: "≈ ¥520 / 天",
      power: "680W 液冷",
      roi: "≈ 1.9 个月",
      model: "tower",
      accent: "gold",
    },
  ];

  const USER_RANKINGS = [
    { rank: 1, name: "176****2840", nodes: "28 台在线", power: "4.62 PFLOPS", value: "¥386,000" },
    { rank: 2, name: "152****9175", nodes: "22 台在线", power: "3.84 PFLOPS", value: "¥312,000" },
    { rank: 3, name: "139****4602", nodes: "19 台在线", power: "3.15 PFLOPS", value: "¥258,000" },
    { rank: 4, name: "139****3377", nodes: "18 台在线", power: "2.98 PFLOPS", value: "¥252,000" },
    { rank: 5, name: "159****3232", nodes: "17 台在线", power: "2.89 PFLOPS", value: "¥250,000" },
  ];

  const DEVICE_RANKINGS = [
    { rank: 1, name: "华为 RH1288 V3 1U", nodes: "在线率 99.98%", power: "186.4 TFLOPS", value: "¥358,200" },
    { rank: 2, name: "主机 GX-X99-1", nodes: "在线率 99.94%", power: "124.2 TFLOPS", value: "¥186,400" },
    { rank: 3, name: "主机PRO GX-X99-2", nodes: "在线率 99.91%", power: "260.0 TFLOPS", value: "¥82,400" },
  ];

  const MESSAGES = [
    { cat: "sys", title: "软江图灵调度引擎 v4.2 升级完成", time: "2026-12-02 16:30", body: "您的节点已自动无缝切换至 Turing Engine v4.2，FP16 推理响应速度提升 34%。" },
    { cat: "earn", title: "今日算力收益阶段结算通知", time: "2026-12-02 12:00", body: "您的 3 台在线节点已完成上午时段自动结算，累计入账 +¥214.30 积分。" },
    { cat: "dev", title: "节点 RJTL-RH1288-01 运行健康报告", time: "2026-12-02 09:00", body: "近 24 小时在线率 100%，平均 GPU 温度 61°C，网络平均延迟 9.4ms。" },
    { cat: "act", title: "新用户活动赠送 100 积分已到账", time: "2026-12-02 08:15", body: "系统赠送 100 活动积分已发放至您的账户，可在收益中心查看积分明细。" },
  ];

  const TASK_TEMPLATES = [
    { type: "ai", tag: "LLM 推理", title: "DeepSeek-R1 70B 切片调度", line: "软江图灵线路1", minR: 0.85, maxR: 2.6 },
    { type: "gpu", tag: "FP16 算力", title: "多模态视觉生成并发矩阵", line: "华东智算中心", minR: 1.2, maxR: 3.8 },
    { type: "bw", tag: "边缘加速", title: "4K 流媒体边缘缓存命中", line: "深圳前海节点", minR: 0.45, maxR: 1.5 },
    { type: "ai", tag: "Token 分发", title: "Qwen-Max 高并发问答路由", line: "软江图灵线路2", minR: 0.72, maxR: 2.1 },
    { type: "gpu", tag: "向量检索", title: "RAG 百万级向量索引加速", line: "杭州未来科技城", minR: 0.95, maxR: 2.9 },
  ];

  // ==================== HELPERS ====================
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#aiToast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  function formatMoney(num) {
    return num.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  // ==================== VIEW ROUTING ====================
  function switchView(viewName, subPane = null) {
    state.view = viewName;
    $$(".view-section").forEach((s) => s.classList.toggle("active", s.id === `view-${viewName}`));
    $$("[data-nav]").forEach((btn) => {
      if (btn.classList.contains("nav-link") || btn.classList.contains("mnav-btn")) {
        btn.classList.toggle("active", btn.dataset.nav === viewName);
      }
    });

    if (viewName === "mine" && subPane) {
      switchMinePane(subPane);
    }
    if (viewName === "mine" && state.minePane === "invite") {
      renderAiPoster();
    }
    if (viewName === "home") {
      requestAnimationFrame(() => drawMainChart());
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchMinePane(paneName) {
    state.minePane = paneName;
    $$("#mineSubNav .mine-tab").forEach((t) => t.classList.toggle("active", t.dataset.sub === paneName));
    $$(".mine-pane").forEach((p) => p.classList.toggle("active", p.id === `pane-${paneName}`));
    if (paneName === "invite") {
      renderAiPoster();
    }
  }

  // ==================== 3D NEURAL COMPUTE GLOBE (CANVAS) ====================
  function initNeuralGlobe() {
    const canvas = $("#neuralGlobeCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // Generate Fibonacci sphere points
    const points = [];
    const N = 130;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        isHub: i % 21 === 3,
      });
    }

    const hubs = points.filter((p) => p.isHub);
    let rotY = 0;
    let rotX = 0.25;
    let targetRotX = 0.25;

    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotX = 0.25 + ny * 0.65;
    });

    function frame(t) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.clientWidth || 520;
      const ch = canvas.clientHeight || 390;
      if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, cw, ch);

      const cx = cw / 2;
      const cy = ch / 2;
      const R = Math.min(cw, ch) * 0.37;

      rotY += 0.0042;
      rotX += (targetRotX - rotX) * 0.06;

      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      // Ambient sphere aura
      const aura = ctx.createRadialGradient(cx, cy, R * 0.15, cx, cy, R * 1.3);
      aura.addColorStop(0, "rgba(234, 185, 73, 0.12)");
      aura.addColorStop(0.55, "rgba(56, 189, 248, 0.08)");
      aura.addColorStop(1, "rgba(5, 8, 17, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.3, 0, Math.PI * 2);
      ctx.fill();

      // Subtle orbital rings
      ctx.strokeStyle = "rgba(234, 185, 73, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 1.18, R * 0.34, -0.22, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 1.06, R * 0.42, 0.35, 0, Math.PI * 2);
      ctx.stroke();

      // Project points
      const proj = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const scale = 3.2 / (3.2 - z2 * 0.9);
        return {
          sx: cx + x1 * R * scale,
          sy: cy + y2 * R * scale,
          z: z2,
          scale,
          isHub: p.isHub,
        };
      });

      // Draw neural connections between nearby front points
      for (let i = 0; i < proj.length; i++) {
        if (proj[i].z < -0.25) continue;
        for (let j = i + 1; j < proj.length; j++) {
          if (proj[j].z < -0.25) continue;
          const d = Math.hypot(proj[i].sx - proj[j].sx, proj[i].sy - proj[j].sy);
          if (d < R * 0.36) {
            const alpha = (1 - d / (R * 0.36)) * 0.22 * ((proj[i].z + 1.2) / 2.2);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(proj[i].sx, proj[i].sy);
            ctx.lineTo(proj[j].sx, proj[j].sy);
            ctx.stroke();
          }
        }
      }

      // Draw animated golden data arcs between hubs
      const hubProj = proj.filter((p) => p.isHub);
      const pulsePhase = (t * 0.0012) % 1;
      for (let i = 0; i < hubProj.length; i++) {
        const a = hubProj[i];
        const b = hubProj[(i + 2) % hubProj.length];
        if (a.z < -0.1 && b.z < -0.1) continue;
        const mx = (a.sx + b.sx) / 2 + (cy - (a.sy + b.sy) / 2) * 0.16;
        const my = (a.sy + b.sy) / 2 - 22;

        ctx.strokeStyle = "rgba(234, 185, 73, 0.36)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.quadraticCurveTo(mx, my, b.sx, b.sy);
        ctx.stroke();

        // Moving energy packet along Bezier arc
        const u = (pulsePhase + i * 0.19) % 1;
        const px = (1 - u) * (1 - u) * a.sx + 2 * (1 - u) * u * mx + u * u * b.sx;
        const py = (1 - u) * (1 - u) * a.sy + 2 * (1 - u) * u * my + u * u * b.sy;
        ctx.fillStyle = "#fff0b8";
        ctx.shadowColor = "#eab949";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(px, py, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Draw nodes sorted back-to-front
      proj
        .slice()
        .sort((a, b) => a.z - b.z)
        .forEach((p) => {
          const depth = (p.z + 1) / 2; // 0..1
          if (p.isHub) {
            ctx.fillStyle = `rgba(248, 212, 119, ${0.4 + depth * 0.6})`;
            ctx.shadowColor = "#eab949";
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, 3.8 * p.scale, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          } else {
            ctx.fillStyle = `rgba(56, 189, 248, ${0.18 + depth * 0.65})`;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, (1.3 + depth * 1.2) * p.scale, 0, Math.PI * 2);
            ctx.fill();
          }
        });

      ctx.restore();
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // ==================== SPARKLINES ====================
  const sparkData = {
    spark1: { color: "#38bdf8", vals: [176, 178, 177, 180, 181, 179, 183, 182, 185, 184, 186, 184.6] },
    spark2: { color: "#eab949", vals: [39, 40.2, 41.1, 40.5, 42.0, 41.6, 42.3, 43.1, 42.5, 43.0, 42.7, 42.85] },
    spark3: { color: "#10b981", vals: [1.62, 1.68, 1.71, 1.75, 1.74, 1.80, 1.83, 1.86, 1.88, 1.91, 1.93, 1.94] },
    spark4: { color: "#f8d477", vals: [112, 114, 116, 117, 119, 121, 122, 124, 125, 126, 127.5, 128.6] },
  };

  function drawSparkline(id) {
    const canvas = $(`#${id}`);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const { color, vals } = sparkData[id];
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const min = Math.min(...vals) * 0.985;
    const max = Math.max(...vals) * 1.015;
    const span = max - min || 1;
    const stepX = (W - 12) / (vals.length - 1);

    const pts = vals.map((v, i) => ({
      x: 4 + i * stepX,
      y: H - 6 - ((v - min) / span) * (H - 14),
    }));

    // Gradient fill
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, color + "44");
    grad.addColorStop(1, color + "00");

    ctx.beginPath();
    ctx.moveTo(pts[0].x, H);
    pts.forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.lineTo(pts[pts.length - 1].x, H);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Line
    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Glowing tip
    const last = pts[pts.length - 1];
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(last.x, last.y, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  // ==================== INTERACTIVE MAIN TELEMETRY CHART ====================
  const chartSeries = {
    yield: {
      unit: "¥",
      color: "#eab949",
      "1H": [16.2, 16.9, 17.4, 17.1, 18.0, 18.6, 18.2, 19.1, 19.5, 19.2, 20.1, 20.6],
      "24H": [310, 325, 342, 338, 356, 372, 389, 395, 408, 416, 422, 428.6],
      "7D": [2480, 2610, 2740, 2690, 2890, 3040, 3190, 3280, 3410, 3520, 3680, 3820],
    },
    tflops: {
      unit: " TFLOPS",
      color: "#38bdf8",
      "1H": [388, 395, 402, 398, 408, 412, 406, 415, 419, 411, 416, 412.8],
      "24H": [365, 378, 392, 401, 410, 418, 414, 420, 416, 409, 415, 412.8],
      "7D": [320, 345, 360, 372, 385, 390, 398, 404, 408, 410, 412, 412.8],
    },
    bandwidth: {
      unit: " Mbps",
      color: "#10b981",
      "1H": [1620, 1690, 1740, 1710, 1790, 1840, 1810, 1880, 1910, 1850, 1890, 1860],
      "24H": [1480, 1540, 1630, 1710, 1790, 1850, 1890, 1840, 1880, 1920, 1870, 1860],
      "7D": [1320, 1410, 1520, 1580, 1660, 1720, 1750, 1790, 1810, 1840, 1850, 1860],
    },
  };

  let hoverIdx = -1;

  function getChartLabels(range) {
    if (range === "1H") return ["17:30", "17:35", "17:40", "17:45", "17:50", "17:55", "18:00", "18:05", "18:10", "18:15", "18:20", "18:25"];
    if (range === "24H") return ["00:00", "02:00", "04:00", "06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "当前"];
    return ["11/21", "11/22", "11/23", "11/24", "11/25", "11/26", "11/27", "11/28", "11/29", "11/30", "12/01", "12/02"];
  }

  function drawMainChart() {
    const canvas = $("#mainTelemetryChart");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = canvas.clientWidth || 720;
    const ch = canvas.clientHeight || 270;
    if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, cw, ch);

    const cfg = chartSeries[state.chartMetric];
    const rawVals = cfg[state.chartRange];
    const vals = state.demoMode ? rawVals : rawVals.map(() => 0);
    const labels = getChartLabels(state.chartRange);

    const padL = 54, padR = 18, padT = 18, padB = 30;
    const plotW = cw - padL - padR;
    const plotH = ch - padT - padB;

    const maxV = Math.max(...vals, 10) * 1.12;
    const minV = state.demoMode ? Math.min(...vals) * 0.88 : 0;
    const span = maxV - minV || 1;

    // Grid lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
    ctx.fillStyle = "#64738d";
    ctx.font = '11px "SF Mono", monospace';
    ctx.textAlign = "right";

    for (let g = 0; g <= 4; g++) {
      const y = padT + (plotH / 4) * g;
      const v = maxV - (span / 4) * g;
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.moveTo(padL, y);
      ctx.lineTo(cw - padR, y);
      ctx.stroke();
      ctx.setLineDash([]);
      const txt = state.chartMetric === "yield" ? `¥${v.toFixed(0)}` : v.toFixed(0);
      ctx.fillText(txt, padL - 8, y + 4);
    }

    // Points
    const pts = vals.map((v, i) => ({
      x: padL + (plotW / (vals.length - 1)) * i,
      y: padT + plotH - ((v - minV) / span) * plotH,
      v,
      label: labels[i],
    }));

    // X-axis labels
    ctx.textAlign = "center";
    pts.forEach((p, i) => {
      if (i % 2 === 0 || i === pts.length - 1) {
        ctx.fillText(p.label, p.x, ch - 8);
      }
    });

    // Smooth curve helper
    const tracePath = () => {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 0; i < pts.length - 1; i++) {
        const xc = (pts[i].x + pts[i + 1].x) / 2;
        const yc = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, xc, yc);
      }
      ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
    };

    // Area gradient
    const areaGrad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
    areaGrad.addColorStop(0, cfg.color + "45");
    areaGrad.addColorStop(1, cfg.color + "00");
    tracePath();
    ctx.lineTo(pts[pts.length - 1].x, padT + plotH);
    ctx.lineTo(pts[0].x, padT + plotH);
    ctx.closePath();
    ctx.fillStyle = areaGrad;
    ctx.fill();

    // Glowing Stroke
    tracePath();
    ctx.strokeStyle = cfg.color;
    ctx.lineWidth = 2.6;
    ctx.shadowColor = cfg.color;
    ctx.shadowBlur = 12;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Hover crosshair
    if (hoverIdx >= 0 && hoverIdx < pts.length) {
      const hp = pts[hoverIdx];
      ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(hp.x, padT);
      ctx.lineTo(hp.x, padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = cfg.color;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(hp.x, hp.y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      const tip = $("#chartTooltip");
      const formatted =
        state.chartMetric === "yield"
          ? `¥${hp.v.toFixed(2)}`
          : `${hp.v.toFixed(1)}${cfg.unit}`;
      tip.innerHTML = `<div class="mono" style="color:#9aa7bd;font-size:11px">${hp.label}</div><div class="mono" style="color:${cfg.color};font-weight:800;font-size:14px;margin-top:2px">${formatted}</div>`;
      tip.style.opacity = "1";
      tip.style.left = `${Math.min(hp.x + 12, cw - 130)}px`;
      tip.style.top = `${Math.max(hp.y - 44, 8)}px`;
    }

    ctx.restore();
  }

  function initMainChartHover() {
    const canvas = $("#mainTelemetryChart");
    if (!canvas) return;
    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const padL = 54, padR = 18;
      const relX = e.clientX - rect.left - padL;
      const plotW = rect.width - padL - padR;
      const idx = Math.round((relX / plotW) * 11);
      hoverIdx = Math.max(0, Math.min(11, idx));
      drawMainChart();
    });
    canvas.addEventListener("mouseleave", () => {
      hoverIdx = -1;
      $("#chartTooltip").style.opacity = "0";
      drawMainChart();
    });
  }

  // ==================== TASK STREAM ====================
  function pushStreamEvent() {
    const list = $("#taskStreamList");
    if (!list) return;
    const tpl = TASK_TEMPLATES[Math.floor(Math.random() * TASK_TEMPLATES.length)];
    const reward = (tpl.minR + Math.random() * (tpl.maxR - tpl.minR)).toFixed(2);
    const lat = (7.2 + Math.random() * 6.8).toFixed(1);
    const now = new Date();
    const ts = now.toTimeString().slice(0, 8);

    const el = document.createElement("div");
    el.className = "stream-item";
    el.innerHTML = `
      <div class="stream-left">
        <div class="stream-tag-row">
          <span class="s-badge ${tpl.type}">${tpl.tag}</span>
          <span>${tpl.title}</span>
        </div>
        <div class="stream-meta mono">${tpl.line} · ${ts}</div>
      </div>
      <div class="stream-right mono">
        <div class="stream-reward">+¥${reward}</div>
        <div class="stream-lat">${lat} ms</div>
      </div>
    `;
    list.prepend(el);
    while (list.children.length > 5) {
      list.removeChild(list.lastElementChild);
    }
  }

  // ==================== HARDWARE & RANKING RENDERERS ====================
  function buildHardwareVisual(hw) {
    if (hw.model === "rack") {
      const ledCls = hw.accent === "gold" ? "gold-led" : "";
      return `
        <div class="rack-model">
          <div class="rack-top-leds">
            <div class="rack-dots"><i class="${ledCls}"></i><i class="g"></i><i></i></div>
            <span class="mono" style="font-size:8px;color:#64738d">RJTL-1U</span>
          </div>
          <div class="rack-bays-row"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
        </div>
      `;
    }
    const unitCls = hw.accent === "gold" ? "gold-unit" : "";
    return `
      <div class="tower-model">
        <div class="tower-unit ${unitCls}"><i></i></div>
        <div class="tower-unit ${unitCls}"><i></i></div>
        <div class="tower-unit ${unitCls}"><i></i></div>
        <div class="tower-unit ${unitCls}"><i></i></div>
      </div>
    `;
  }

  function renderHardwareCards(containerSel, items) {
    const el = $(containerSel);
    if (!el) return;
    el.innerHTML = items
      .map(
        (hw) => `
        <div class="glass-panel hw-card">
          <div>
            <div class="hw-visual-box">
              <span class="hw-badge">${hw.badge}</span>
              ${buildHardwareVisual(hw)}
            </div>
            <div class="hw-name" style="margin-top:12px">${hw.name}</div>
            <div class="hw-sub">${hw.sub}</div>
          </div>

          <div class="hw-spec-grid mono">
            <div class="hw-spec-pill"><span>峰值算力</span><b class="cyan">${hw.tflops}</b></div>
            <div class="hw-spec-pill"><span>日均预估</span><b class="green">${hw.daily}</b></div>
            <div class="hw-spec-pill"><span>功耗配置</span><b>${hw.power}</b></div>
            <div class="hw-spec-pill"><span>参考回本</span><b class="gold">${hw.roi}</b></div>
          </div>

          <div class="hw-foot">
            <span class="hw-price mono">${hw.price}</span>
            <button class="btn-glass-sm" data-buy="${hw.name}">立即部署</button>
          </div>
        </div>
      `
      )
      .join("");

    $$("[data-buy]", el).forEach((btn) => {
      btn.addEventListener("click", () => {
        showToast(`已预约「${btn.dataset.buy}」，软江图灵专属算力顾问将联系您`);
      });
    });
  }

  function renderRankTable(targetSel, type, period = "all") {
    const el = $(targetSel);
    if (!el) return;
    if (period !== "all") {
      el.innerHTML = `<div class="empty-subtle">本周期实时统计汇算中，完整历史数据请切换「总榜」查看</div>`;
      return;
    }
    const list = type === "user" ? USER_RANKINGS : DEVICE_RANKINGS;
    el.innerHTML = list
      .map((item) => {
        const cls = item.rank <= 3 ? `r${item.rank}` : "";
        return `
          <div class="rank-row-item">
            <div class="rank-medal ${cls}">${item.rank}</div>
            <div>
              <div class="rank-main-name mono">${item.name}</div>
              <div class="rank-sub-meta">${item.nodes}</div>
            </div>
            <div class="rank-power mono">${item.power}</div>
            <div class="rank-yield mono">${item.value}</div>
          </div>
        `;
      })
      .join("");
  }

  function renderFullRankingView() {
    const podium = $("#podiumGrid");
    const list = state.fullRankType === "user" ? USER_RANKINGS : DEVICE_RANKINGS;
    if (state.fullRankPeriod === "all") {
      podium.style.display = "grid";
      podium.innerHTML = list
        .slice(0, 3)
        .map(
          (item, i) => `
          <div class="glass-panel podium-card ${i === 0 ? "first" : ""}">
            <span class="podium-rank">TOP ${item.rank}</span>
            <div class="podium-name mono">${item.name}</div>
            <div class="podium-val mono">${item.value}</div>
            <div class="podium-sub mono">${item.nodes} · ${item.power}</div>
          </div>
        `
        )
        .join("");
    } else {
      podium.style.display = "none";
    }
    renderRankTable("#fullRankTable", state.fullRankType, state.fullRankPeriod);
  }

  // ==================== DEVICES, EARNINGS & MESSAGES ====================
  function renderAllTelemetryViews() {
    const activeDevices = state.demoMode ? state.devices : [];
    const total = activeDevices.length;
    const platformCount = activeDevices.filter((d) => d.source === "platform").length;
    const ownCount = activeDevices.filter((d) => d.source === "own").length;
    const sumTflops = activeDevices.reduce((s, d) => s + d.tflops, 0);
    const sumBwGbps = activeDevices.reduce((s, d) => s + d.bwMbps, 0) / 1000;
    const sumToday = activeDevices.reduce((s, d) => s + d.todayYield, 0);
    const avgGpu = total ? activeDevices.reduce((s, d) => s + d.gpuUtil, 0) / total : 0;

    // Hero & Mine summary
    const pts = state.demoMode ? state.totalPoints : 100;
    const availPts = state.demoMode ? Math.max(0, state.totalPoints - 100) : 0;

    $("#heroTotalPoints").textContent = formatMoney(pts);
    $("#heroYieldDelta").textContent = state.demoMode ? `+¥${formatMoney(sumToday)} 今日` : "活动赠送 ¥100";
    $("#heroYieldSpeed").textContent = state.demoMode ? "+¥0.0052/s" : "¥0.0000/s";
    $("#heroOnlineNodes").textContent = total;
    $("#heroTotalNodes").textContent = total;
    $("#heroUserTflops").textContent = `${sumTflops.toFixed(1)} TFLOPS`;
    $("#heroUserBw").textContent = `${sumBwGbps.toFixed(2)} Gbps`;
    $("#demoStateLabel").textContent = state.demoMode ? "实时数据模式" : "初始空态模式";

    // Devices summary
    $("#devTotalCount").textContent = total;
    $("#devRunCount").textContent = total;
    $("#devPlatformCount").textContent = platformCount;
    $("#devOwnCount").textContent = ownCount;
    $("#devTotalTflops").innerHTML = `${sumTflops.toFixed(1)} <small>TFLOPS</small>`;
    $("#devAvgGpu").textContent = `${avgGpu.toFixed(1)}%`;
    $("#devTotalBw").innerHTML = `${sumBwGbps.toFixed(2)} <small>Gbps</small>`;
    $("#devTodayYield").textContent = `¥${formatMoney(sumToday)}`;

    // Earnings summary
    $("#earnAvailAmount").textContent = formatMoney(availPts);
    $("#earnDevicePts").textContent = `¥${formatMoney(availPts)}`;
    $("#earnRedeemedPts").textContent = state.demoMode ? "¥24,600.00" : "¥0.00";
    $("#mineStatDevices").textContent = total;
    $("#mineStatPoints").textContent = formatMoney(pts);

    // Device Monitor Cards
    const filtered = activeDevices.filter((d) =>
      state.deviceFilter === "all" ? true : d.source === state.deviceFilter
    );
    const grid = $("#deviceMonitorGrid");
    if (filtered.length === 0) {
      grid.innerHTML = `<div class="glass-panel empty-subtle" style="grid-column:1/-1;padding:56px">暂无相关设备 · 点击右上角「录入自有节点ID」快速接入软江图灵算力网络</div>`;
    } else {
      grid.innerHTML = filtered
        .map((d) => {
          const vramPct = Math.round((d.vramUsed / d.vramTotal) * 100);
          return `
            <div class="glass-panel dev-card">
              <div class="dev-top">
                <div>
                  <div class="dev-name">${d.name}</div>
                  <div class="dev-id mono">${d.id} · ${d.line}</div>
                </div>
                <span class="status-online-pill"><i class="pulse-dot"></i> 运行中</span>
              </div>

              <div class="tele-bars mono">
                <div class="tele-bar-row">
                  <div class="tele-bar-label"><span>GPU 算力负载</span><b class="cyan">${d.gpuUtil.toFixed(0)}%</b></div>
                  <div class="bar-track"><div class="bar-fill cyan" style="width:${d.gpuUtil}%"></div></div>
                </div>
                <div class="tele-bar-row">
                  <div class="tele-bar-label"><span>显存占用 (VRAM)</span><b class="gold">${d.vramUsed.toFixed(1)} / ${d.vramTotal} GB</b></div>
                  <div class="bar-track"><div class="bar-fill gold" style="width:${vramPct}%"></div></div>
                </div>
              </div>

              <div class="dev-param-chips mono">
                <div class="dev-chip"><span>算力峰值</span><b class="cyan">${d.tflops.toFixed(1)} T</b></div>
                <div class="dev-chip"><span>上行带宽</span><b>${d.bwMbps} Mbps</b></div>
                <div class="dev-chip"><span>核心温度</span><b class="green">${d.temp}°C</b></div>
              </div>

              <div class="hw-foot" style="padding-top:10px">
                <span class="muted" style="font-size:12px">今日产出</span>
                <b class="mono gold" style="font-size:16px">+¥${d.todayYield.toFixed(2)}</b>
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Ledger list
    const ledger = $("#ledgerList");
    const rows = state.demoMode
      ? [
          { title: "边缘算力自动结算（RH1288-V3）", date: "2026-12-02 18:00", val: "+¥182.40", tag: "可兑换", cls: "green" },
          { title: "AI Token 调度分成（GX-X99-1）", date: "2026-12-02 15:00", val: "+¥136.80", tag: "可兑换", cls: "green" },
          { title: "自有节点带宽加速收益", date: "2026-12-02 12:00", val: "+¥109.40", tag: "可兑换", cls: "green" },
          { title: "系统赠送活动积分", date: "2026-12-02 08:15", val: "+¥100.00", tag: "不可兑换", cls: "gold" },
        ]
      : [{ title: "系统赠送积分", date: "2026-12-02", val: "+¥100.00", tag: "不可兑换", cls: "gold" }];

    ledger.innerHTML = rows
      .map(
        (r) => `
        <div class="ledger-item">
          <div>
            <div style="font-size:14px;font-weight:600">${r.title}</div>
            <div class="mono muted" style="font-size:11.5px;margin-top:3px">${r.date}</div>
          </div>
          <div style="text-align:right">
            <div class="mono ${r.cls}" style="font-size:15px;font-weight:800">${r.val}</div>
            <div class="muted" style="font-size:11px;margin-top:2px">${r.tag}</div>
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderMessages() {
    const list = $("#msgList");
    const filtered = MESSAGES.filter((m) => state.msgCategory === "all" || m.cat === state.msgCategory);
    list.innerHTML = filtered
      .map(
        (m) => `
        <div class="msg-item-dark">
          <div class="msg-item-head">
            <span>${m.title}</span>
            <span class="mono muted" style="font-size:11px">${m.time}</span>
          </div>
          <div class="msg-item-body">${m.body}</div>
        </div>
      `
      )
      .join("");
  }

  // ==================== AI SHARE POSTER CANVAS ====================
  const posterLogo = new Image();
  posterLogo.src = "./assets/logo.png";

  function drawQR(ctx, x, y, size) {
    const cells = 21;
    const cell = size / cells;
    ctx.fillStyle = "#0b1020";
    const finder = (gx, gy) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          if (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)) {
            ctx.fillRect(x + (gx + c) * cell, y + (gy + r) * cell, Math.ceil(cell), Math.ceil(cell));
          }
        }
      }
    };
    finder(0, 0);
    finder(cells - 7, 0);
    finder(0, cells - 7);
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        if ((r < 8 && c < 8) || (r < 8 && c >= cells - 8) || (r >= cells - 8 && c < 8)) continue;
        let h = ((r * 73856093) ^ (c * 19349663) ^ 100128) >>> 0;
        h = Math.imul(h ^ (h >>> 16), 0x45d9f3b) >>> 0;
        if (((h ^ (h >>> 16)) & 1) === 0) {
          ctx.fillRect(x + c * cell, y + r * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }
    }
  }

  function renderAiPoster() {
    const canvas = $("#aiPosterCanvas");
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
      g1.addColorStop(0, "rgba(234, 185, 73, 0.32)");
      g1.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, W, H);

      // Horizon & dual golden/cyan highways
      ctx.save();
      ctx.beginPath();
      ctx.arc(W * 0.5, H * 1.15, W * 0.9, Math.PI * 1.18, Math.PI * 1.82);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.6)";
      ctx.lineWidth = 3.5;
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 22;
      ctx.stroke();
      ctx.restore();

      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(W * 0.5, H * 0.51);
        ctx.bezierCurveTo(W * (0.42 - i * 0.03), H * 0.57, W * 0.16, H * (0.64 + i * 0.014), -20, H * (0.7 + i * 0.02));
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.7 - i * 0.1})`;
        ctx.lineWidth = 3 - i * 0.35;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(W * 0.5, H * 0.51);
        ctx.bezierCurveTo(W * (0.58 + i * 0.03), H * 0.57, W * 0.84, H * (0.64 + i * 0.014), W + 20, H * (0.7 + i * 0.02));
        ctx.strokeStyle = `rgba(234, 185, 73, ${0.78 - i * 0.1})`;
        ctx.lineWidth = 3 - i * 0.35;
        ctx.stroke();
        ctx.restore();
      }

      // Central beacon glow at highway convergence
      const bGlow = ctx.createRadialGradient(W * 0.5, H * 0.51, 4, W * 0.5, H * 0.51, 105);
      bGlow.addColorStop(0, "rgba(248, 212, 119, 0.85)");
      bGlow.addColorStop(0.4, "rgba(56, 189, 248, 0.3)");
      bGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bGlow;
      ctx.fillRect(W * 0.5 - 105, H * 0.51 - 105, 210, 210);
      ctx.save();
      ctx.fillStyle = "#fff0b8";
      ctx.shadowColor = "#eab949";
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.roundRect(W * 0.5 - 11, H * 0.51 - 11, 22, 22, 5);
      ctx.fill();
      ctx.restore();

      if (posterLogo.complete && posterLogo.naturalWidth > 0) {
        ctx.save();
        ctx.shadowColor = "rgba(234, 185, 73, 0.65)";
        ctx.shadowBlur = 32;
        ctx.drawImage(posterLogo, (W - 148) / 2, 74, 148, 148);
        ctx.restore();
      }

      ctx.save();
      ctx.textAlign = "center";
      ctx.font = '900 100px "PingFang SC", sans-serif';
      const tGrad = ctx.createLinearGradient(0, 245, 0, 345);
      tGrad.addColorStop(0, "#ffffff");
      tGrad.addColorStop(0.5, "#fde68a");
      tGrad.addColorStop(1, "#d99a26");
      ctx.fillStyle = tGrad;
      ctx.shadowColor = "rgba(234, 185, 73, 0.5)";
      ctx.shadowBlur = 24;
      ctx.fillText("软江图灵", W / 2, 336);
      ctx.shadowBlur = 0;
      ctx.font = '600 22px -apple-system, sans-serif';
      ctx.fillStyle = "rgba(253, 230, 138, 0.85)";
      ctx.fillText("RUANJIANG TURING · AI 边缘智算基础设施", W / 2, 380);
      ctx.restore();

      // HUD Box
      ctx.save();
      ctx.fillStyle = "rgba(10, 20, 44, 0.82)";
      ctx.strokeStyle = "rgba(234, 185, 73, 0.55)";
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
      ctx.restore();

      // QR Card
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

    if (posterLogo.complete && posterLogo.naturalWidth > 0) paint();
    else {
      posterLogo.onload = paint;
      paint();
    }
  }

  // ==================== LIVE TELEMETRY HEARTBEAT ====================
  function tickTelemetry() {
    // Clock
    const now = new Date();
    const clockEl = $("#hudClock");
    if (clockEl) clockEl.textContent = `${now.toTimeString().slice(0, 8)} CST`;

    // Global network micro-fluctuations
    state.globalPflops = +(184.2 + (Math.random() - 0.48) * 1.4).toFixed(2);
    state.globalBw = +(42.6 + (Math.random() - 0.45) * 0.9).toFixed(2);
    state.globalTokens = Math.floor(24500 + Math.random() * 980);
    state.globalPayout += Math.floor(12 + Math.random() * 28);
    const lat = (10.6 + Math.random() * 1.7).toFixed(1);
    const gpuU = (86.1 + Math.random() * 2.8).toFixed(1);

    $("#hudGlobalPflops").textContent = `${state.globalPflops.toFixed(2)} PFLOPS`;
    $("#hudTokensSec").textContent = `${state.globalTokens.toLocaleString()} tok/s`;
    $("#hudLatency").textContent = `${lat} ms`;
    $("#hudGlobalNodes").textContent = `${state.globalNodes.toLocaleString()} 台`;

    $("#kpiPflops").innerHTML = `${state.globalPflops.toFixed(2)} <small>PFLOPS</small>`;
    $("#kpiGpuUtil").textContent = `${gpuU}%`;
    $("#kpiBandwidth").innerHTML = `${state.globalBw.toFixed(2)} <small>Tbps</small>`;
    $("#kpiPayout").textContent = `¥${state.globalPayout.toLocaleString()}`;

    // Roll sparklines
    sparkData.spark1.vals.push(state.globalPflops);
    sparkData.spark1.vals.shift();
    sparkData.spark2.vals.push(state.globalBw);
    sparkData.spark2.vals.shift();
    sparkData.spark4.vals.push(state.globalPayout / 10000);
    sparkData.spark4.vals.shift();
    ["spark1", "spark2", "spark3", "spark4"].forEach(drawSparkline);

    // Per-device live jitter + user yield tick
    if (state.demoMode) {
      state.totalPoints = +(state.totalPoints + 0.01).toFixed(2);
      state.devices.forEach((d) => {
        d.gpuUtil = Math.max(72, Math.min(97, d.gpuUtil + (Math.random() - 0.5) * 4));
        d.bwMbps = Math.max(380, Math.min(960, Math.round(d.bwMbps + (Math.random() - 0.5) * 32)));
        d.temp = Math.max(54, Math.min(68, Math.round(d.temp + (Math.random() - 0.5) * 2)));
        d.todayYield = +(d.todayYield + 0.01).toFixed(2);
      });
      renderAllTelemetryViews();
    }
  }

  // ==================== REDEEM & ROI CALCULATORS ====================
  function updateRedeemCalc() {
    const val = Math.max(0, Number($("#redeemInput").value) || 0);
    const fee = val * 0.005;
    const net = val - fee;
    $("#cGross").textContent = `¥${formatMoney(val)}`;
    $("#cFee").textContent = `-¥${formatMoney(fee)}`;
    $("#cNet").textContent = `¥${formatMoney(net)}`;
  }

  function updatePayoutHint() {
    const type = $("#redeemAccSelect").value;
    const saved = state.payout[type];
    const btn = $("#redeemBindHint");
    if (saved) {
      btn.textContent = `已绑定：${saved.bank}（尾号 ${saved.acc.slice(-4)}） · 点击修改 →`;
    } else {
      btn.textContent =
        type === "personal"
          ? "尚未绑定个人收款账户，点击前往设置 →"
          : "尚未绑定公户收款账户，点击前往设置 →";
    }
  }

  function updateRoiCalc() {
    const qty = Number($("#roiQtyRange").value) || 1;
    $("#roiQtyVal").textContent = `${qty} 台`;
    $("#roiMonthVal").textContent = `¥${(qty * 3960).toLocaleString()}`;
    $("#roiTflopsVal").textContent = `${qty * 140} TFLOPS`;
    $("#roiMonthsVal").textContent = `${(2.5 - Math.min(0.6, qty * 0.025)).toFixed(1)} 个月`;
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    // Primary view switching
    $$("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.nav));
    });

    // Global search
    $("#globalSearchInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const kw = e.target.value.trim().toLowerCase();
        switchView("mall");
        const filtered = HARDWARE_LIST.filter(
          (h) => !kw || h.name.toLowerCase().includes(kw) || h.sub.toLowerCase().includes(kw)
        );
        renderHardwareCards("#mallHardwareGrid", filtered.length ? filtered : HARDWARE_LIST);
        showToast(kw ? `已检索「${kw}」相关算力机型` : "已显示全部算力机型");
      }
    });

    // Demo data mode toggle
    $("#demoStateToggle").addEventListener("click", () => {
      state.demoMode = !state.demoMode;
      renderAllTelemetryViews();
      drawMainChart();
      showToast(state.demoMode ? "已切换至实时 AI 遥测数据模式" : "已切换至初始空态（0台设备 / 100积分）");
    });

    // Hero Invite button
    $("#heroInviteBtn").addEventListener("click", () => switchView("mine", "invite"));
    $("#gotoPayoutFromEarn").addEventListener("click", () => switchView("mine", "payout"));
    $("#redeemBindHint").addEventListener("click", () => switchView("mine", "payout"));

    // Chart controls
    $$("#chartMetricGroup .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#chartMetricGroup .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.chartMetric = btn.dataset.metric;
        drawMainChart();
      });
    });
    $$("#chartRangeGroup .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#chartRangeGroup .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.chartRange = btn.dataset.range;
        drawMainChart();
      });
    });

    // Home Ranking switch
    $$("#homeRankSwitch .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#homeRankSwitch .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.homeRankType = btn.dataset.rtype;
        renderRankTable("#homeRankTable", state.homeRankType);
      });
    });

    // Full Ranking switches
    $$("#fullRankType .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#fullRankType .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.fullRankType = btn.dataset.rtype;
        renderFullRankingView();
      });
    });
    $$("#fullRankPeriod .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#fullRankPeriod .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.fullRankPeriod = btn.dataset.period;
        renderFullRankingView();
      });
    });

    // Device filter
    $$("#deviceFilterGroup .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#deviceFilterGroup .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.deviceFilter = btn.dataset.filter;
        renderAllTelemetryViews();
      });
    });

    // Mall category filter & ROI slider
    $$("#mallCatGroup .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#mallCatGroup .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.mallCategory = btn.dataset.cat;
        const items = HARDWARE_LIST.filter(
          (h) => state.mallCategory === "all" || h.cat === state.mallCategory
        );
        renderHardwareCards("#mallHardwareGrid", items);
      });
    });
    $("#roiQtyRange").addEventListener("input", updateRoiCalc);

    // Redeem interactions
    $("#redeemInput").addEventListener("input", updateRedeemCalc);
    $$(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("#redeemInput").value = btn.dataset.amt;
        updateRedeemCalc();
      });
    });
    $("#redeemFillAll").addEventListener("click", () => {
      const avail = state.demoMode ? Math.floor(state.totalPoints - 100) : 0;
      $("#redeemInput").value = avail;
      updateRedeemCalc();
    });
    $("#redeemAccSelect").addEventListener("change", updatePayoutHint);
    $("#submitRedeemBtn").addEventListener("click", () => {
      const val = Number($("#redeemInput").value) || 0;
      const avail = state.demoMode ? state.totalPoints - 100 : 0;
      if (val < 100) return showToast("最低兑换金额为 ¥100");
      if (val > avail) return showToast("可用兑换积分余额不足");
      state.totalPoints = +(state.totalPoints - val).toFixed(2);
      $("#redeemInput").value = "";
      updateRedeemCalc();
      renderAllTelemetryViews();
      showToast(`已提交 ¥${formatMoney(val)} 兑换申请，预计 T+1 到账`);
    });

    // Mine sub-tabs
    $$("#mineSubNav .mine-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchMinePane(tab.dataset.sub));
    });

    // Copy buttons
    $$("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (navigator.clipboard) navigator.clipboard.writeText(btn.dataset.copy).catch(() => {});
        showToast("已复制到剪贴板");
      });
    });

    // Download poster
    $("#downloadPosterBtn").addEventListener("click", () => {
      const a = document.createElement("a");
      a.download = "软江图灵-AI智算分享海报.png";
      a.href = $("#aiPosterCanvas").toDataURL("image/png");
      a.click();
      showToast("高清分享海报已保存");
    });

    // Payout save
    $("#savePayoutFormBtn").addEventListener("click", () => {
      const pBank = $("#inPBank").value.trim();
      const pAcc = $("#inPAcc").value.trim();
      const pName = $("#inPName").value.trim();
      const cBank = $("#inCBank").value.trim();
      const cAcc = $("#inCAcc").value.trim();
      const cComp = $("#inCComp").value.trim();
      if (pBank && pAcc && pName) state.payout.personal = { bank: pBank, acc: pAcc, name: pName };
      if (cBank && cAcc && cComp) state.payout.corporate = { bank: cBank, acc: cAcc, comp: cComp };
      if (!state.payout.personal && !state.payout.corporate) {
        return showToast("请完整填写至少一组收款账户信息");
      }
      updatePayoutHint();
      showToast("收款账户配置已保存");
    });

    // Messages filter
    $$("#msgFilterGroup .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#msgFilterGroup .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.msgCategory = btn.dataset.mcat;
        renderMessages();
      });
    });

    // Settings
    $("#btnSecurity").addEventListener("click", () => showToast("账号安全中心（微信安全保护已启用）"));
    $("#btnClearCache").addEventListener("click", () => {
      $("#setCacheVal").textContent = "0 KB ›";
      showToast("本地遥测缓存已清理");
    });
    $("#btnLogout").addEventListener("click", () => showToast("当前为演示会话，可随时重新登录"));

    // Bind Node Modal
    const openBind = () => $("#bindNodeModal").classList.add("open");
    const closeBind = () => $("#bindNodeModal").classList.remove("open");
    $("#navBindBtn").addEventListener("click", openBind);
    $("#heroBindBtn").addEventListener("click", openBind);
    $("#devicesBindBtn").addEventListener("click", openBind);
    $("#closeBindModal").addEventListener("click", closeBind);
    $("#cancelBindModal").addEventListener("click", closeBind);

    const fillDemoNodeId = () => {
      const id = "RJTL-" + Math.floor(100000 + Math.random() * 900000);
      $("#modalNodeInput").value = id;
      showToast(`扫码识别成功：${id}`);
    };
    $("#modalScanBtn").addEventListener("click", fillDemoNodeId);
    $("#modalGenIdBtn").addEventListener("click", fillDemoNodeId);

    $("#confirmBindModal").addEventListener("click", () => {
      const nodeId = $("#modalNodeInput").value.trim();
      const line = $("#modalLineSelect").value;
      if (!nodeId) return showToast("请先扫码或输入节点 ID");
      state.demoMode = true;
      state.devices.unshift({
        id: nodeId,
        name: `自有边缘智算节点 (${nodeId.slice(-4)})`,
        source: "own",
        line,
        tflops: 138.6,
        gpuUtil: 82,
        vramUsed: 36.4,
        vramTotal: 48,
        bwMbps: 580,
        temp: 59,
        todayYield: 0.12,
      });
      $("#modalNodeInput").value = "";
      closeBind();
      renderAllTelemetryViews();
      switchView("devices");
      showToast(`节点 ${nodeId} 已成功接入 ${line}`);
    });

    window.addEventListener("resize", () => {
      drawMainChart();
    });
  }

  // ==================== BOOTSTRAP ====================
  renderHardwareCards("#homeHardwareGrid", HARDWARE_LIST);
  renderHardwareCards("#mallHardwareGrid", HARDWARE_LIST);
  renderRankTable("#homeRankTable", "user");
  renderFullRankingView();
  renderAllTelemetryViews();
  renderMessages();
  updateRoiCalc();
  updatePayoutHint();
  bindEvents();
  initNeuralGlobe();
  initMainChartHover();
  drawMainChart();

  for (let i = 0; i < 4; i++) pushStreamEvent();
  ["spark1", "spark2", "spark3", "spark4"].forEach(drawSparkline);

  const updateClock = () => {
    const clockEl = $("#hudClock");
    if (clockEl) clockEl.textContent = `${new Date().toTimeString().slice(0, 8)} CST`;
  };
  updateClock();
  setInterval(updateClock, 1000);
  setInterval(tickTelemetry, 1800);
  setInterval(pushStreamEvent, 2800);
})();
