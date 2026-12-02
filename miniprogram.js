(function () {
  // ==================== STATE ====================
  const state = {
    currentTab: "home",
    pageStack: [],
    homeRankType: "user",
    detailRankType: "user",
    detailRankPeriod: "all",
    deviceFilter: "all",
    mallCategory: "all",
    devices: [],
    payout: {
      personal: null,
      corporate: null,
    },
    cacheSize: "1MB",
  };

  // ==================== DATA ====================
  const USER_RANKINGS = [
    { rank: 1, tag: "1", name: "176****2840", value: "¥386,000" },
    { rank: 2, tag: "1", name: "152****9175", value: "¥312,000" },
    { rank: 3, tag: "1", name: "139****4602", value: "¥258,000" },
    { rank: 4, tag: "1", name: "139****3377", value: "¥252,000" },
    { rank: 5, tag: "1", name: "159****3232", value: "¥250,000" },
  ];

  const DEVICE_RANKINGS = [
    { rank: 1, tag: "华", name: "华为 RH1288 V3 1U", value: "¥358,200" },
    { rank: 2, tag: "主", name: "主机 GX-X99-1", value: "¥186,400" },
    { rank: 3, tag: "主", name: "主机PRO GX-X99-2", value: "¥82,400" },
  ];

  const MALL_PRODUCTS = [
    {
      id: "huawei",
      cat: "server",
      badge: "热销推荐",
      name: "华为FusionServer RH1288 V3 1U",
      spec: "双路至强 · 企业级边缘智算节点 · 高稳定性",
      price: "¥9,800",
      thumbClass: "server-rack-thumb",
    },
    {
      id: "gx99",
      cat: "cloud",
      badge: "热销推荐",
      name: "云主机 GX-X99-1",
      spec: "四盘位边缘加速节点 · 低功耗静音部署",
      price: "¥5,800",
      thumbClass: "cloud-box-thumb",
    },
    {
      id: "gx99pro",
      cat: "cloud",
      badge: "高收益款",
      name: "主机PRO GX-X99-2",
      spec: "多核高并发AI算力主机 · 万兆网口接入",
      price: "¥12,800",
      thumbClass: "server-rack-thumb",
    },
  ];

  // ==================== HELPERS ====================
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg, duration = 1800) {
    const el = $("#mpToast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), duration);
  }

  function showModal(title, body, onConfirm) {
    const mask = $("#mpModalMask");
    $("#mpModalTitle").textContent = title;
    $("#mpModalBody").textContent = body;
    mask.classList.add("show");

    const close = () => mask.classList.remove("show");
    $("#mpModalCancel").onclick = close;
    $("#mpModalConfirm").onclick = () => {
      close();
      if (onConfirm) onConfirm();
    };
  }

  function syncSidebarPills() {
    const activeKey =
      state.pageStack.length > 0
        ? `page:${state.pageStack[state.pageStack.length - 1]}`
        : `tab:${state.currentTab}`;
    $$(".nav-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.jump === activeKey);
    });
  }

  // ==================== NAVIGATION ====================
  function switchTab(tabName) {
    // Close any open subpages
    while (state.pageStack.length > 0) {
      const top = state.pageStack.pop();
      const pageEl = $(`#page-${top}`);
      if (pageEl) pageEl.classList.remove("open");
    }

    state.currentTab = tabName;
    $$(".tab-view").forEach((view) => {
      view.classList.toggle("active", view.id === `tab-${tabName}`);
    });
    $$(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    syncSidebarPills();
  }

  function openPage(pageName) {
    const pageEl = $(`#page-${pageName}`);
    if (!pageEl) return;

    if (!state.pageStack.includes(pageName)) {
      state.pageStack.push(pageName);
    }
    pageEl.style.zIndex = String(30 + state.pageStack.length);
    requestAnimationFrame(() => pageEl.classList.add("open"));

    if (pageName === "poster") {
      renderPosterCanvas();
    } else if (pageName === "ranking") {
      renderDetailRanking();
    } else if (pageName === "redeem") {
      updateRedeemAccountHint();
    }
    syncSidebarPills();
  }

  function goBack() {
    if (state.pageStack.length === 0) return;
    const top = state.pageStack.pop();
    const pageEl = $(`#page-${top}`);
    if (pageEl) pageEl.classList.remove("open");
    syncSidebarPills();
  }

  // ==================== RENDERERS ====================
  const CROWN_SVG = `
    <svg class="crown-svg" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 18h18v2H3v-2zm0-2L2 7l5.5 4L12 5l4.5 6L22 7l-1 9H3z"/>
    </svg>
  `;

  function renderHomeRanking() {
    const listEl = $("#homeRankList");
    const items = state.homeRankType === "user" ? USER_RANKINGS : DEVICE_RANKINGS;
    listEl.innerHTML = items
      .map(
        (item) => `
        <div class="rank-row">
          <div class="rank-pos">${item.rank === 1 ? CROWN_SVG : item.rank}</div>
          <div class="rank-avatar-pill">${item.tag}</div>
          <div class="rank-name">${item.name}</div>
          <div class="rank-val">${item.value}</div>
        </div>
      `
      )
      .join("");
  }

  function renderDetailRanking() {
    const container = $("#rankingDetailList");
    if (state.detailRankPeriod !== "all") {
      container.innerHTML = `<div class="empty-state-center" style="padding: 46px 0;">暂无本周期榜单数据</div>`;
      return;
    }

    const items = state.detailRankType === "user" ? USER_RANKINGS : DEVICE_RANKINGS;
    container.innerHTML = items
      .map((item) => {
        const topCls =
          item.rank === 1 ? "top1" : item.rank === 2 ? "top2" : item.rank === 3 ? "top3" : "";
        return `
          <div class="rank-row">
            <div class="rank-num-badge ${topCls}">${item.rank}</div>
            <div class="rank-name">${item.name}</div>
            <div class="rank-val-blue">${item.value}</div>
          </div>
        `;
      })
      .join("");
  }

  function renderDevices() {
    const total = state.devices.length;
    const platformCount = state.devices.filter((d) => d.source === "platform").length;
    const ownCount = state.devices.filter((d) => d.source === "own").length;

    $("#homeDeviceTotal").textContent = total;
    $("#homeDeviceRunning").textContent = total;
    $("#homeSectionDeviceCount").textContent = total;
    $("#devicesTotalNum").textContent = total;
    $("#devicesRunNum").textContent = total;
    $("#devicesPlatformNum").textContent = platformCount;
    $("#devicesOwnNum").textContent = ownCount;
    $("#mineDeviceCount").textContent = total;

    const area = $("#deviceListArea");
    const filtered = state.devices.filter((d) =>
      state.deviceFilter === "all" ? true : d.source === state.deviceFilter
    );

    if (filtered.length === 0) {
      area.innerHTML = `<div class="empty-state-center">暂无相关设备</div>`;
      return;
    }

    area.innerHTML = filtered
      .map(
        (d) => `
        <div class="card bound-device-card">
          <div>
            <div class="bound-device-title">${d.name}</div>
            <div class="bound-device-meta">节点ID: ${d.id} · ${d.line}</div>
          </div>
          <span class="running-pill"><i class="green-dot"></i> 运行中</span>
        </div>
      `
      )
      .join("");
  }

  function renderMall(keyword = "") {
    const listEl = $("#mallList");
    const kw = keyword.trim().toLowerCase();
    const filtered = MALL_PRODUCTS.filter((p) => {
      const catOk = state.mallCategory === "all" || p.cat === state.mallCategory;
      const kwOk = !kw || p.name.toLowerCase().includes(kw) || p.spec.toLowerCase().includes(kw);
      return catOk && kwOk;
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-state-center">未找到匹配设备</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((p) => {
        const thumbInner =
          p.thumbClass === "server-rack-thumb"
            ? `<div class="rack-face"><div class="rack-leds"><i></i><i></i><i class="g"></i></div><div class="rack-bays"><span></span><span></span><span></span><span></span><span></span><span></span></div><div class="rack-vents"></div></div>`
            : `<div class="tower-face"><div class="tower-blade"><i></i></div><div class="tower-blade"><i></i></div><div class="tower-blade"><i></i></div><div class="tower-blade"><i></i></div></div>`;

        return `
          <div class="card mall-item-card">
            <div class="star-thumb mall-thumb-lg ${p.thumbClass}">${thumbInner}</div>
            <div class="mall-item-body">
              <span class="hot-badge">${p.badge}</span>
              <div class="mall-item-title">${p.name}</div>
              <div class="mall-item-spec">${p.spec}</div>
              <div class="mall-item-foot">
                <span class="star-price" style="margin-top:0">${p.price}</span>
                <button class="mall-buy-btn" data-consult="${p.name}">立即选购</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    $$("[data-consult]", listEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        showToast(`已选择「${btn.dataset.consult}」，请联系软江图灵客服下单`);
      });
    });
  }

  // ==================== SHARE POSTER CANVAS (软江图灵) ====================
  const logoImage = new Image();
  logoImage.src = "./assets/logo.png";

  function drawDeterministicQR(ctx, x, y, size) {
    const cells = 21;
    const cell = size / cells;
    ctx.fillStyle = "#111827";

    const drawFinder = (gx, gy) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const border = r === 0 || r === 6 || c === 0 || c === 6;
          const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          if (border || inner) {
            ctx.fillRect(x + (gx + c) * cell, y + (gy + r) * cell, Math.ceil(cell), Math.ceil(cell));
          }
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(cells - 7, 0);
    drawFinder(0, cells - 7);

    // Deterministic well-distributed modules for code 100128
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const inFinder =
          (r < 8 && c < 8) || (r < 8 && c >= cells - 8) || (r >= cells - 8 && c < 8);
        if (inFinder) continue;
        let h = ((r * 73856093) ^ (c * 19349663) ^ 100128) >>> 0;
        h = Math.imul(h ^ (h >>> 16), 0x45d9f3b) >>> 0;
        h = (h ^ (h >>> 16)) >>> 0;
        if ((h & 1) === 0) {
          ctx.fillRect(x + c * cell, y + r * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }
    }
  }

  function renderPosterCanvas() {
    const canvas = $("#posterCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    const paint = () => {
      // 1. Deep cosmic space background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, "#050b1c");
      bgGrad.addColorStop(0.42, "#0a1c3f");
      bgGrad.addColorStop(0.75, "#07142e");
      bgGrad.addColorStop(1, "#030712");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // 2. Cosmic nebula glows
      const glow1 = ctx.createRadialGradient(W * 0.78, H * 0.14, 10, W * 0.78, H * 0.14, 290);
      glow1.addColorStop(0, "rgba(245, 178, 66, 0.32)");
      glow1.addColorStop(0.5, "rgba(59, 130, 246, 0.14)");
      glow1.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow1;
      ctx.fillRect(0, 0, W, H);

      const glow2 = ctx.createRadialGradient(W * 0.28, H * 0.56, 20, W * 0.28, H * 0.56, 360);
      glow2.addColorStop(0, "rgba(56, 189, 248, 0.35)");
      glow2.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, W, H);

      // 3. Stars
      let s = 4291;
      for (let i = 0; i < 140; i++) {
        s = (s * 48271) % 2147483647;
        const sx = (s / 2147483647) * W;
        s = (s * 48271) % 2147483647;
        const sy = (s / 2147483647) * (H * 0.78);
        const r = (i % 4 === 0 ? 2.1 : 1.1);
        ctx.fillStyle = i % 5 === 0 ? "rgba(255, 224, 150, 0.75)" : "rgba(191, 219, 254, 0.65)";
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Curved illuminated planet horizon
      ctx.save();
      ctx.beginPath();
      ctx.arc(W * 0.5, H * 1.15, W * 0.92, Math.PI * 1.18, Math.PI * 1.82);
      ctx.strokeStyle = "rgba(96, 165, 250, 0.65)";
      ctx.lineWidth = 4;
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 24;
      ctx.stroke();
      ctx.restore();

      // 5. Blue & Golden glowing data highways + glowing horizon node beacon
      const beaconGlow = ctx.createRadialGradient(W * 0.5, H * 0.50, 4, W * 0.5, H * 0.50, 120);
      beaconGlow.addColorStop(0, "rgba(125, 211, 252, 0.85)");
      beaconGlow.addColorStop(0.35, "rgba(56, 189, 248, 0.35)");
      beaconGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = beaconGlow;
      ctx.fillRect(W * 0.5 - 120, H * 0.50 - 120, 240, 240);

      const drawStream = (cp1x, cp1y, cp2x, cp2y, ex, ey, color, width) => {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(W * 0.5, H * 0.50);
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, ex, ey);
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.shadowColor = color;
        ctx.shadowBlur = 18;
        ctx.stroke();
        ctx.restore();
      };

      for (let i = 0; i < 6; i++) {
        drawStream(
          W * (0.44 - i * 0.025),
          H * (0.56 + i * 0.009),
          W * (0.20 - i * 0.02),
          H * (0.63 + i * 0.014),
          -20,
          H * (0.68 + i * 0.02),
          `rgba(56, 189, 248, ${0.72 - i * 0.08})`,
          3.2 - i * 0.35
        );
        drawStream(
          W * (0.56 + i * 0.025),
          H * (0.57 + i * 0.011),
          W * (0.80 + i * 0.02),
          H * (0.65 + i * 0.014),
          W + 20,
          H * (0.71 + i * 0.022),
          `rgba(251, 168, 60, ${0.76 - i * 0.09})`,
          3.2 - i * 0.35
        );
      }

      // Central glowing edge node cube on horizon
      ctx.save();
      ctx.fillStyle = "rgba(186, 230, 253, 0.92)";
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 22;
      ctx.beginPath();
      ctx.roundRect(W * 0.5 - 12, H * 0.50 - 16, 24, 24, 5);
      ctx.fill();
      ctx.restore();

      // 6. Bottom polygonal network mesh
      const nodes = [
        [80, 910], [190, 960], [115, 1050], [270, 1020],
        [360, 940], [220, 1110], [420, 1080], [65, 1130],
      ];
      ctx.strokeStyle = "rgba(56, 189, 248, 0.24)";
      ctx.lineWidth = 1.6;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dist = Math.hypot(nodes[i][0] - nodes[j][0], nodes[i][1] - nodes[j][1]);
          if (dist < 190) {
            ctx.beginPath();
            ctx.moveTo(nodes[i][0], nodes[i][1]);
            ctx.lineTo(nodes[j][0], nodes[j][1]);
            ctx.stroke();
          }
        }
      }
      nodes.forEach(([nx, ny], idx) => {
        ctx.beginPath();
        ctx.arc(nx, ny, idx % 3 === 0 ? 5.5 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = idx % 3 === 0 ? "#fb923c" : "#38bdf8";
        ctx.fill();
      });

      // 7. Brand Logo (软江图灵 golden Ai emblem)
      if (logoImage.complete && logoImage.naturalWidth > 0) {
        const logoSize = 138;
        ctx.save();
        ctx.shadowColor = "rgba(250, 204, 21, 0.55)";
        ctx.shadowBlur = 32;
        ctx.drawImage(logoImage, (W - logoSize) / 2, 74, logoSize, logoSize);
        ctx.restore();
      }

      // 8. Giant 3D Metallic Brand Name: 软江图灵 (replacing 全犀云)
      ctx.save();
      ctx.textAlign = "center";
      ctx.font = '900 102px "PingFang SC", "Microsoft YaHei", sans-serif';
      const titleGrad = ctx.createLinearGradient(0, 235, 0, 345);
      titleGrad.addColorStop(0, "#ffffff");
      titleGrad.addColorStop(0.45, "#fde68a");
      titleGrad.addColorStop(1, "#e5a934");
      ctx.shadowColor = "rgba(245, 180, 50, 0.55)";
      ctx.shadowBlur = 28;
      ctx.fillStyle = titleGrad;
      ctx.fillText("软江图灵", W / 2, 326);

      ctx.shadowBlur = 0;
      ctx.font = '600 22px -apple-system, sans-serif';
      ctx.fillStyle = "rgba(253, 230, 138, 0.85)";
      ctx.fillText("RUANJIANG TURING · AI 边缘智算平台", W / 2, 368);
      ctx.restore();

      // 9. Sci-fi HUD Feature Box (边缘计算 · 共享带宽 · 被动收益)
      const boxX = 58, boxY = 690, boxW = W - 116, boxH = 166;
      ctx.save();
      ctx.fillStyle = "rgba(9, 23, 52, 0.78)";
      ctx.strokeStyle = "rgba(96, 165, 250, 0.72)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 20);
      ctx.fill();
      ctx.stroke();

      const feats = [
        { label: "边缘计算", icon: "cpu", color: "#38bdf8" },
        { label: "共享带宽", icon: "net", color: "#60a5fa" },
        { label: "被动收益", icon: "coin", color: "#fb923c" },
      ];
      feats.forEach((f, idx) => {
        const cx = boxX + (boxW / 3) * idx + boxW / 6;
        const cy = boxY + 62;
        ctx.save();
        ctx.strokeStyle = f.color;
        ctx.fillStyle = f.color;
        ctx.shadowColor = f.color;
        ctx.shadowBlur = 14;
        ctx.lineWidth = 3;
        if (f.icon === "cpu") {
          ctx.strokeRect(cx - 22, cy - 20, 44, 40);
          ctx.fillRect(cx - 10, cy - 8, 20, 16);
        } else if (f.icon === "net") {
          ctx.beginPath();
          ctx.arc(cx, cy, 22, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(cx, cy, 10, 22, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(cx - 22, cy);
          ctx.lineTo(cx + 22, cy);
          ctx.stroke();
        } else {
          ctx.fillRect(cx - 24, cy + 8, 12, 14);
          ctx.fillRect(cx - 6, cy - 2, 12, 24);
          ctx.fillRect(cx + 12, cy - 14, 12, 36);
        }
        ctx.restore();

        ctx.fillStyle = "#f8fafc";
        ctx.font = '600 26px "PingFang SC", sans-serif';
        ctx.textAlign = "center";
        ctx.fillText(f.label, cx, boxY + 132);

        if (idx < 2) {
          ctx.fillStyle = "rgba(148, 163, 184, 0.55)";
          ctx.beginPath();
          ctx.arc(boxX + (boxW / 3) * (idx + 1), boxY + 124, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.restore();

      // 10. Bottom-right QR Code Card
      const qrBoxW = 192, qrBoxH = 224;
      const qrBoxX = W - qrBoxW - 44, qrBoxY = H - qrBoxH - 44;
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(qrBoxX, qrBoxY, qrBoxW, qrBoxH, 14);
      ctx.fill();

      ctx.fillStyle = "#334155";
      ctx.font = '600 22px "PingFang SC", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText("邀请码:100128", qrBoxX + qrBoxW / 2, qrBoxY + 34);

      drawDeterministicQR(ctx, qrBoxX + 20, qrBoxY + 48, 152);
      ctx.restore();
    };

    if (logoImage.complete && logoImage.naturalWidth > 0) {
      paint();
    } else {
      logoImage.onload = paint;
      paint();
    }
  }

  // ==================== REDEEM CALCULATION ====================
  function updateRedeemCalc() {
    const val = Math.max(0, Number($("#redeemAmountInput").value) || 0);
    const fee = +(val * 0.005).toFixed(2);
    const net = +(val - fee).toFixed(2);
    $("#calcGross").textContent = `¥${val}`;
    $("#calcFee").textContent = `-¥${fee}`;
    $("#calcNet").textContent = `¥${net}`;
    $("#confirmRedeemBtn").classList.toggle("ready", val >= 100);
  }

  function updateRedeemAccountHint() {
    const type = $("#redeemAccountType").value;
    const btn = $("#redeemPayoutStatusBtn");
    const data = state.payout[type];
    if (data) {
      btn.textContent = `已绑定：${data.bank}（${data.account.slice(-4)}） · 点击修改 ›`;
    } else {
      btn.textContent =
        type === "personal"
          ? "尚未绑定个人收款账户，点击设置 ›"
          : "尚未绑定公户收款账户，点击设置 ›";
    }
  }

  // ==================== EVENT WIRING ====================
  function bindEvents() {
    // Bottom tab bar
    $$(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Quick switch tab triggers
    $$("[data-switch-tab]").forEach((el) => {
      el.addEventListener("click", () => switchTab(el.dataset.switchTab));
    });

    // Open subpage triggers
    $$("[data-open]").forEach((el) => {
      el.addEventListener("click", () => openPage(el.dataset.open));
    });

    // Back buttons
    $$("[data-back]").forEach((btn) => {
      btn.addEventListener("click", goBack);
    });

    // Desktop sidebar quick jump
    $$(".nav-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const [kind, target] = pill.dataset.jump.split(":");
        if (kind === "tab") {
          switchTab(target);
        } else {
          openPage(target);
        }
      });
    });

    // Home search input -> jump to Mall with filter on Enter
    $("#homeSearchInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const kw = e.target.value;
        switchTab("mall");
        renderMall(kw);
        showToast(`搜索「${kw || "全部设备"}」`);
      }
    });

    // Star devices click -> Mall
    $$(".star-item").forEach((card) => {
      card.addEventListener("click", () => switchTab("mall"));
    });

    // Home ranking tabs
    $$("#homeRankTabs .inner-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        $$("#homeRankTabs .inner-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        state.homeRankType = tab.dataset.rankType;
        renderHomeRanking();
      });
    });

    // News more button
    $("#newsMoreBtn").addEventListener("click", () => showToast("暂无更多行业资讯"));

    // Detail ranking primary tabs
    $$("#rankingPrimaryTabs .sub-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        $$("#rankingPrimaryTabs .sub-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        state.detailRankType = tab.dataset.rtype;
        renderDetailRanking();
      });
    });

    // Detail ranking period pills
    $$("#rankingPeriodPills .pill-btn").forEach((pill) => {
      pill.addEventListener("click", () => {
        $$("#rankingPeriodPills .pill-btn").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        state.detailRankPeriod = pill.dataset.period;
        renderDetailRanking();
      });
    });

    // Devices filter tabs
    $$("#deviceFilterTabs .dtab").forEach((tab) => {
      tab.addEventListener("click", () => {
        $$("#deviceFilterTabs .dtab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        state.deviceFilter = tab.dataset.filter;
        renderDevices();
      });
    });

    // Mall filter pills
    $$("#mallFilterPills .pill-btn").forEach((pill) => {
      pill.addEventListener("click", () => {
        $$("#mallFilterPills .pill-btn").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        state.mallCategory = pill.dataset.cat;
        renderMall();
      });
    });

    // Copy buttons in Invite
    $$("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.dataset.copy;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(() => {});
        }
        showToast("已复制到剪贴板");
      });
    });

    // Save poster button
    $("#savePosterBtn").addEventListener("click", () => {
      const canvas = $("#posterCanvas");
      try {
        const a = document.createElement("a");
        a.download = "软江图灵-分享海报.png";
        a.href = canvas.toDataURL("image/png");
        a.click();
        showToast("海报已保存到相册");
      } catch (err) {
        showToast("海报已生成并保存");
      }
    });

    // Bind Node ID interactions
    const simulateScan = () => {
      const fakeId = "RJTL-" + Math.floor(100000 + Math.random() * 900000);
      $("#manualNodeInput").value = fakeId;
      showToast(`已识别节点ID：${fakeId}`);
    };
    $("#scanQrZone").addEventListener("click", simulateScan);
    $("#manualFillBtn").addEventListener("click", simulateScan);

    $("#bindNextBtn").addEventListener("click", () => {
      const nodeId = $("#manualNodeInput").value.trim();
      const line = $("#nodeLineSelect").value;
      if (!nodeId) {
        showToast("请先扫码或输入节点ID");
        return;
      }
      state.devices.unshift({
        id: nodeId,
        name: `自有边缘节点 (${nodeId.slice(-4)})`,
        line,
        source: "own",
      });
      renderDevices();
      $("#manualNodeInput").value = "";
      showToast(`节点 ${nodeId} 绑定成功`);
      setTimeout(() => switchTab("devices"), 500);
    });

    // Redeem interactions
    $("#redeemAmountInput").addEventListener("input", updateRedeemCalc);
    $$(".amt-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        $("#redeemAmountInput").value = chip.dataset.amt;
        updateRedeemCalc();
      });
    });
    $("#redeemAllTopBtn").addEventListener("click", () => {
      $("#redeemAmountInput").value = 0;
      updateRedeemCalc();
      showToast("当前可兑换积分为 ¥0");
    });
    $("#redeemAccountType").addEventListener("change", updateRedeemAccountHint);
    $("#confirmRedeemBtn").addEventListener("click", () => {
      const val = Number($("#redeemAmountInput").value) || 0;
      if (val < 100) {
        showToast("最低兑换金额为 ¥100");
        return;
      }
      showToast("可兑换积分余额不足");
    });

    // Payout save
    $("#savePayoutBtn").addEventListener("click", () => {
      const pBank = $("#pBank").value.trim();
      const pAccount = $("#pAccount").value.trim();
      const pName = $("#pName").value.trim();
      const cBank = $("#cBank").value.trim();
      const cAccount = $("#cAccount").value.trim();
      const cCompany = $("#cCompany").value.trim();

      if (pBank && pAccount && pName) {
        state.payout.personal = { bank: pBank, account: pAccount, name: pName };
      }
      if (cBank && cAccount && cCompany) {
        state.payout.corporate = { bank: cBank, account: cAccount, company: cCompany };
      }

      if (!state.payout.personal && !state.payout.corporate) {
        showToast("请完整填写至少一组收款账户信息");
        return;
      }

      updateRedeemAccountHint();
      showToast("收款账户已保存");
      setTimeout(goBack, 550);
    });

    // Settings actions
    $("#accountSecurityRow").addEventListener("click", () => {
      showToast("账号安全 (开发中)");
    });
    $("#clearCacheRow").addEventListener("click", () => {
      state.cacheSize = "0KB";
      $("#cacheSizeText").textContent = state.cacheSize;
      showToast("缓存已清除");
    });

    // Messages tabs
    $$("#messageTabs .msg-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        $$("#messageTabs .msg-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
      });
    });

    // Edit profile button
    $("#editProfileBtn").addEventListener("click", () => {
      showToast("个人资料编辑功能开发中");
    });

    // Logout buttons
    const handleLogout = () => {
      showModal("退出登录", "确定要退出当前软江图灵账号吗？", () => {
        showToast("已退出登录");
      });
    };
    $("#mineLogoutBtn").addEventListener("click", handleLogout);
    $("#settingsLogoutBtn").addEventListener("click", handleLogout);
  }

  // ==================== INIT ====================
  renderHomeRanking();
  renderDevices();
  renderMall();
  bindEvents();
  syncSidebarPills();
})();
