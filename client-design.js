(() => {
  const state = {
    activeTab: 'home',
    activeSubpage: null,
    activeDetailTab: 'specs',
    copyMode: 'yuan', // 'yuan' | 'points'
    searchQuery: '',
    totalYield: 9039.7,
    availableYield: 2860.0,
    pendingYield: 680.0,
    servers: [
      {
        id: 'RJTL-001',
        name: '算力服务器 #1',
        online: true,
        temp: 50,
        vram: 49,
        load: 80,
        power: 181,
        netPeak: 898,
        cuda: '13.0',
        todayTask: '19小时05分',
        yesterdayTask: '1小时50分',
        bindDate: '2026-09-27',
        todayEarn: 4.32,
      },
      {
        id: 'RJTL-002',
        name: '算力服务器 #2',
        online: true,
        temp: 54,
        vram: 45,
        load: 82,
        power: 194,
        netPeak: 862,
        cuda: '13.0',
        todayTask: '18小时42分',
        yesterdayTask: '21小时15分',
        bindDate: '2026-09-27',
        todayEarn: 4.08,
      },
      {
        id: 'RJTL-003',
        name: '算力服务器 #3',
        online: true,
        temp: 59,
        vram: 49,
        load: 89,
        power: 209,
        netPeak: 700,
        cuda: '13.0',
        todayTask: '17小时30分',
        yesterdayTask: '20小时10分',
        bindDate: '2026-10-03',
        todayEarn: 3.76,
      },
      {
        id: 'RJTL-004',
        name: '算力服务器 #4',
        online: true,
        temp: 56,
        vram: 45,
        load: 83,
        power: 171,
        netPeak: 758,
        cuda: '13.0',
        todayTask: '16小时48分',
        yesterdayTask: '19小时35分',
        bindDate: '2026-10-12',
        todayEarn: 3.54,
      },
      {
        id: 'RJTL-005',
        name: '算力服务器 #5',
        online: false,
        temp: 0,
        vram: 0,
        load: 0,
        power: 0,
        netPeak: 0,
        cuda: '13.0',
        todayTask: '0小时00分',
        yesterdayTask: '12小时20分',
        bindDate: '2026-10-18',
        todayEarn: 0,
      },
    ],
    gpus: [
      {
        name: '显卡设备 #1',
        sn: 'SN951278313842',
        temp: 57,
        vram: 48,
        load: 86,
        power: 198,
        netPeak: 742,
        cuda: '13.0',
        region: '连云港***移动',
      },
      {
        name: '显卡设备 #2',
        sn: 'SN356030838418',
        temp: 54,
        vram: 46,
        load: 84,
        power: 185,
        netPeak: 716,
        cuda: '13.0',
        region: '连云港***移动',
      },
      {
        name: '显卡设备 #3',
        sn: 'SN780938248523',
        temp: 59,
        vram: 49,
        load: 89,
        power: 209,
        netPeak: 700,
        cuda: '13.0',
        region: '连云港***移动',
      },
      {
        name: '显卡设备 #4',
        sn: 'SN283060722189',
        temp: 56,
        vram: 45,
        load: 83,
        power: 171,
        netPeak: 758,
        cuda: '13.0',
        region: '连云港***移动',
      },
    ],
    contracts: [
      {
        id: 'c1',
        title: '算力设备采购及托管服务协议',
        no: 'RJTL-HT-20260810-01',
        signDate: '2026-08-10',
        partyA: '客户主体（软江图灵体验账号 C00001005）',
        partyB: '软江图灵算力科技有限公司',
        summary:
          '本协议明确 26 卡 NVIDIA RTX 5090 涡轮算力设备的采购交付、机房恒温托管、电力运维保障及 SLA 在线率承诺（≥ 99.5%）。合约周期 18 期，合同总价 ¥874,120.00，期满支持按 7 折（¥609,700.00）执行设备回收方案。',
      },
      {
        id: 'c2',
        title: '算力资产委托运营及托管协议',
        no: 'RJTL-YY-20260810-02',
        signDate: '2026-08-10',
        partyA: '客户主体（软江图灵体验账号 C00001005）',
        partyB: '软江图灵算力运营中心',
        summary:
          '乙方负责将甲方算力集群接入国内头部 AI 推理与训练调度平台，按实际任务运行与在线时长每日自动核算收益，每月参考收益 ¥29,759.16，18 期累计参考总收益 ¥535,665.00，客户可通过小程序实时查验显卡负载、显存与功耗曲线。',
      },
      {
        id: 'c3',
        title: '采购订单20260810163011083',
        no: '20260810163011083',
        signDate: '2026-08-10',
        partyA: '客户主体（C00001005）',
        partyB: '软江图灵供应链中心',
        summary:
          '货品明细：NVIDIA RTX 5090 涡轮算力卡 × 26 张；单卡结算价 ¥33,620.00；订单合计 ¥874,120.00；部署机房：连云港智算中心（移动专线）；序列号已全部录入软江图灵资产台账并完成上电验收。',
      },
      {
        id: 'c4',
        title: '保单',
        no: 'PICC-RJTL-20260810889',
        signDate: '2026-08-10',
        partyA: '被保险人：软江图灵托管设备所有权人',
        partyB: '财产保险承保机构',
        summary:
          '保障范围覆盖算力服务器与显卡资产在托管机房内的火灾、雷击、电网异常浪涌、水浸及意外损毁风险；保险期限与 18 期托管合约保持一致，出险 48 小时内启动备机顶替与理赔流程。',
      },
    ],
    incomeLedger: [
      { date: '2026-12-06', label: '日结收益 · 26卡运行 19h05m', amount: 991.97, status: '已入账' },
      { date: '2026-12-05', label: '日结收益 · 26卡运行 21h15m', amount: 1018.42, status: '已入账' },
      { date: '2026-12-04', label: '日结收益 · 26卡运行 20h40m', amount: 984.65, status: '已入账' },
      { date: '2026-12-03', label: '日结收益 · 26卡运行 22h10m', amount: 1042.18, status: '已入账' },
      { date: '2026-12-02', label: '日结收益 · 26卡运行 19h52m', amount: 968.30, status: '已入账' },
    ],
  };

  const COPY_DICT = {
    yuan: {
      totalIncomeLabel: '累计收益（元）',
      earnTabTitle: '收益',
      withdrawBtn: '提现',
      incomeStatusTitle: '收益状态',
      withdrawableLabel: '可提现金额',
      pendingLabel: '待释放金额',
      pendingSub: '暂不可提现',
      deviceDetailTitle: '设备收益明细',
      mineTotalLabel: '累计收益',
      mineDetailLabel: '收益明细',
      withdrawTitle: '提现',
      withdrawAmtLabel: '提现金额',
      withdrawConfirm: '确认提现',
    },
    points: {
      totalIncomeLabel: '累计算力积分',
      earnTabTitle: '积分',
      withdrawBtn: '兑换',
      incomeStatusTitle: '积分状态',
      withdrawableLabel: '可兑换积分',
      pendingLabel: '待解锁积分',
      pendingSub: '暂不可兑换',
      deviceDetailTitle: '设备积分明细',
      mineTotalLabel: '累计积分',
      mineDetailLabel: '积分明细',
      withdrawTitle: '积分兑换',
      withdrawAmtLabel: '兑换数量',
      withdrawConfirm: '确认兑换',
    },
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function formatMoney(num) {
    return Number(num).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function formatMetricDisplay(num, withPrefix = true) {
    if (state.copyMode === 'points') {
      const pts = Math.round(num * 100);
      return `${pts.toLocaleString('en-US')} 积分`;
    }
    return withPrefix ? `¥${formatMoney(num)}` : formatMoney(num);
  }

  function updateSummaryNumbers() {
    const total = state.servers.length;
    const online = state.servers.filter((s) => s.online).length;
    const offline = total - online;

    ['#ovTotal', '#dsTotal', '#mineDevCount'].forEach((id) => {
      const el = $(id);
      if (el) el.textContent = String(total);
    });
    ['#ovOnline', '#dsOnline'].forEach((id) => {
      const el = $(id);
      if (el) el.textContent = String(online);
    });
    ['#ovOffline', '#dsOffline'].forEach((id) => {
      const el = $(id);
      if (el) el.textContent = String(offline);
    });

    const heroTotal = state.copyMode === 'points'
      ? Math.round(state.totalYield * 100).toLocaleString('en-US')
      : formatMoney(state.totalYield);

    if ($('#homeTotalYield')) $('#homeTotalYield').textContent = heroTotal;
    if ($('#earnTotalVal')) $('#earnTotalVal').textContent = heroTotal;
    if ($('#earnAvailVal')) $('#earnAvailVal').textContent = formatMetricDisplay(state.availableYield);
    if ($('#earnPendingVal')) $('#earnPendingVal').textContent = formatMetricDisplay(state.pendingYield);
    if ($('#mineYieldVal')) $('#mineYieldVal').textContent = formatMetricDisplay(state.totalYield);
    if ($('.wd-avail')) $('.wd-avail').textContent = formatMetricDisplay(state.availableYield);
  }

  function applyCopyMode() {
    const dict = COPY_DICT[state.copyMode];
    $$('[data-copy-key]').forEach((el) => {
      const key = el.dataset.copyKey;
      if (dict[key]) el.textContent = dict[key];
    });
    const modeBtn = $('#copyModeBtn');
    if (modeBtn) {
      modeBtn.textContent = state.copyMode === 'yuan' ? '收益（元）版' : '积分（合规）版';
    }
    updateSummaryNumbers();
    renderEarningsList();
    if (state.activeSubpage === 'deviceDetail') renderDetailTab();
  }

  function renderDeviceCards() {
    const list = $('#deviceCardList');
    if (!list) return;
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = state.servers.filter(
      (s) => !q || s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)
    );

    if (!filtered.length) {
      list.innerHTML = `<div class="card pad-card" style="text-align:center;color:#94a3b8;font-size:13px">未找到匹配「${q}」的算力设备</div>`;
      return;
    }

    list.innerHTML = filtered
      .map((s) => {
        const tempPct = s.online ? Math.min(100, Math.max(12, Math.round((s.temp / 95) * 100))) : 0;
        const vramPct = s.online ? s.vram : 0;
        const loadPct = s.online ? s.load : 0;
        const pwrPct = s.online ? Math.min(100, Math.max(10, Math.round((s.power / 450) * 100))) : 0;
        const offCls = s.online ? '' : ' off';

        return `
        <article class="srv-card clickable" data-open-detail="${s.id}">
          <div class="srv-head">
            <div class="srv-title-wrap">
              <i class="status-dot ${s.online ? '' : 'offline'}"></i>
              <span class="srv-name">${s.name}</span>
              <span class="srv-code">${s.id}</span>
            </div>
            <span class="status-pill ${s.online ? '' : 'offline'}">${s.online ? '运行中' : '已离线'}</span>
          </div>

          <div class="gauge-grid">
            <div class="gauge-box">
              <div class="g-lbl">温度</div>
              <div class="g-val temp${offCls}" data-metric="${s.id}:temp">${s.online ? `${s.temp}°C` : '--'}</div>
              <div class="g-track"><div class="g-fill temp${offCls}" data-bar="${s.id}:temp" style="width:${tempPct}%"></div></div>
            </div>
            <div class="gauge-box">
              <div class="g-lbl">显存使用率</div>
              <div class="g-val vram${offCls}" data-metric="${s.id}:vram">${s.online ? `${s.vram}%` : '--'}</div>
              <div class="g-track"><div class="g-fill vram${offCls}" data-bar="${s.id}:vram" style="width:${vramPct}%"></div></div>
            </div>
            <div class="gauge-box">
              <div class="g-lbl">核心负载</div>
              <div class="g-val load${offCls}" data-metric="${s.id}:load">${s.online ? `${s.load}%` : '--'}</div>
              <div class="g-track"><div class="g-fill load${offCls}" data-bar="${s.id}:load" style="width:${loadPct}%"></div></div>
            </div>
            <div class="gauge-box">
              <div class="g-lbl">实时功耗</div>
              <div class="g-val power${offCls}" data-metric="${s.id}:power">${s.online ? `${s.power}<small>W</small>` : '--'}</div>
              <div class="g-track"><div class="g-fill power${offCls}" data-bar="${s.id}:power" style="width:${pwrPct}%"></div></div>
            </div>
          </div>

          <div class="kv-list">
            <div class="kv-row"><span>网络峰值</span><span class="kv-val" data-metric="${s.id}:net">${s.online ? `${s.netPeak} MB/s` : '0 MB/s'}</span></div>
            <div class="kv-row"><span>CUDA 版本</span><span class="kv-val">${s.cuda}</span></div>
            <div class="kv-row"><span>今日任务</span><span class="kv-val">${s.todayTask}</span></div>
            <div class="kv-row"><span>昨日任务</span><span class="kv-val">${s.yesterdayTask}</span></div>
            <div class="kv-row"><span>绑定时间</span><span class="kv-val">${s.bindDate}</span></div>
          </div>
        </article>`;
      })
      .join('');

    $$('[data-open-detail]', list).forEach((card) => {
      card.addEventListener('click', () => openSubpage('deviceDetail', 'specs'));
    });
  }

  function renderEarningsList() {
    const el = $('#earnDeviceList');
    if (!el) return;
    el.innerHTML = state.servers
      .map((s) => {
        const hasEarn = s.todayEarn > 0;
        const amtText = state.copyMode === 'points'
          ? (hasEarn ? `+${Math.round(s.todayEarn * 100)} 积分` : '0 积分')
          : (hasEarn ? `+¥${s.todayEarn.toFixed(2)}` : '¥0.00');
        const stText = hasEarn ? '已入账' : (state.copyMode === 'points' ? '暂无积分' : '暂无收益');
        return `
        <div class="inc-row" data-open-inc="${s.id}">
          <div class="inc-left">
            <div class="inc-name">${s.name}</div>
            <div class="inc-code">${s.id}</div>
          </div>
          <div class="inc-right">
            <div class="inc-amt ${hasEarn ? '' : 'zero'}">${amtText}</div>
            <div class="inc-st">${stText}</div>
          </div>
        </div>`;
      })
      .join('');

    $$('[data-open-inc]', el).forEach((row) => {
      row.addEventListener('click', () => openSubpage('deviceDetail', 'income'));
    });
  }

  function renderDetailTab() {
    const container = $('#detailTabContent');
    if (!container) return;

    $$('.dtab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.dtab === state.activeDetailTab);
    });

    if (state.activeDetailTab === 'specs') {
      container.innerHTML = state.gpus
        .map((g, idx) => {
          const tempPct = Math.min(100, Math.round((g.temp / 95) * 100));
          const pwrPct = Math.min(100, Math.round((g.power / 450) * 100));
          return `
          <article class="srv-card">
            <div class="srv-head">
              <div class="srv-title-wrap">
                <i class="status-dot"></i>
                <span class="srv-name">${g.name}</span>
              </div>
              <span class="status-pill">运行中</span>
            </div>

            <div class="gauge-grid">
              <div class="gauge-box">
                <div class="g-lbl">显卡温度</div>
                <div class="g-val temp" data-gpu="${idx}:temp">${g.temp}°C</div>
                <div class="g-track"><div class="g-fill temp" data-gpubar="${idx}:temp" style="width:${tempPct}%"></div></div>
              </div>
              <div class="gauge-box">
                <div class="g-lbl">显存使用率</div>
                <div class="g-val vram" data-gpu="${idx}:vram">${g.vram}%</div>
                <div class="g-track"><div class="g-fill vram" data-gpubar="${idx}:vram" style="width:${g.vram}%"></div></div>
              </div>
              <div class="gauge-box">
                <div class="g-lbl">核心负载</div>
                <div class="g-val load" data-gpu="${idx}:load">${g.load}%</div>
                <div class="g-track"><div class="g-fill load" data-gpubar="${idx}:load" style="width:${g.load}%"></div></div>
              </div>
              <div class="gauge-box">
                <div class="g-lbl">实时功耗</div>
                <div class="g-val power" data-gpu="${idx}:power">${g.power}<small>W</small></div>
                <div class="g-track"><div class="g-fill power" data-gpubar="${idx}:power" style="width:${pwrPct}%"></div></div>
              </div>
            </div>

            <div class="kv-list">
              <div class="kv-row">
                <span>序列号</span>
                <span class="kv-val">
                  ${g.sn}
                  <button class="copy-sn-btn" data-copy="${g.sn}" title="复制序列号" type="button">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                      <rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                    </svg>
                  </button>
                </span>
              </div>
              <div class="kv-row"><span>网络峰值</span><span class="kv-val" data-gpu="${idx}:net">${g.netPeak} MB/s</span></div>
              <div class="kv-row"><span>CUDA版本</span><span class="kv-val">${g.cuda}</span></div>
              <div class="kv-row"><span>所在区域</span><span class="kv-val">${g.region}</span></div>
            </div>
          </article>`;
        })
        .join('');
    } else if (state.activeDetailTab === 'contracts') {
      container.innerHTML = state.contracts
        .map(
          (c) => `
          <button class="pdf-card" data-contract="${c.id}" type="button">
            <span class="pdf-badge">PDF</span>
            <span class="pdf-info">
              <div class="pdf-title">${c.title}</div>
              <div class="pdf-sub">点击查看合同详情</div>
            </span>
            <span class="mm-arr">›</span>
          </button>`
        )
        .join('');

      $$('[data-contract]', container).forEach((btn) => {
        btn.addEventListener('click', () => openPdfModal(btn.dataset.contract));
      });
    } else {
      container.innerHTML = `
        <div class="card income-list-card">
          ${state.incomeLedger
            .map((item) => {
              const val = state.copyMode === 'points'
                ? `+${Math.round(item.amount * 100).toLocaleString('en-US')} 积分`
                : `+¥${item.amount.toFixed(2)}`;
              return `
              <div class="inc-row">
                <div class="inc-left">
                  <div class="inc-name">${item.date}</div>
                  <div class="inc-code">${item.label}</div>
                </div>
                <div class="inc-right">
                  <div class="inc-amt">${val}</div>
                  <div class="inc-st">${item.status}</div>
                </div>
              </div>`;
            })
            .join('')}
        </div>`;
    }

    bindCopyButtons(container);
    syncSidebarHighlight();
  }

  function openPdfModal(contractId) {
    const c = state.contracts.find((item) => item.id === contractId);
    if (!c) return;
    $('#pdfModalTitle').textContent = c.title;
    $('#pdfModalBody').innerHTML = `
      <div class="pdf-meta-line"><span>文件编号</span><b>${c.no}</b></div>
      <div class="pdf-meta-line"><span>签署日期</span><b>${c.signDate}</b></div>
      <div class="pdf-meta-line"><span>甲方</span><b>${c.partyA}</b></div>
      <div class="pdf-meta-line"><span>乙方</span><b>${c.partyB}</b></div>
      <p class="pdf-clause">${c.summary}</p>
      <span class="pdf-seal">电子签章已校验 · 有效存证</span>
    `;
    $('#pdfModal').classList.add('open');
  }

  function closePdfModal() {
    $('#pdfModal').classList.remove('open');
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    closeSubpages();
    $$('.tab-page').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `tab-${tabName}`);
    });
    $$('.ftab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    syncSidebarHighlight();
  }

  function openSubpage(pageName, detailTab) {
    closeSubpages();
    const target = $(`#page-${pageName}`);
    if (!target) return;
    state.activeSubpage = pageName;
    if (pageName === 'deviceDetail' && detailTab) {
      state.activeDetailTab = detailTab;
      renderDetailTab();
    } else if (pageName === 'deviceDetail') {
      renderDetailTab();
    }
    target.classList.add('open');
    syncSidebarHighlight();
  }

  function closeSubpages() {
    state.activeSubpage = null;
    $$('.subpage.open').forEach((p) => p.classList.remove('open'));
    syncSidebarHighlight();
  }

  function syncSidebarHighlight() {
    let key = `tab:${state.activeTab}`;
    if (state.activeSubpage === 'deviceDetail') {
      key = `page:deviceDetail:${state.activeDetailTab}`;
    } else if (state.activeSubpage) {
      key = `page:${state.activeSubpage}`;
    }
    $$('.sb-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.jump === key);
    });
  }

  function bindCopyButtons(root = document) {
    $$('[data-copy]', root).forEach((btn) => {
      if (btn.dataset.copyBound) return;
      btn.dataset.copyBound = '1';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const text = btn.dataset.copy;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(() => {});
        }
        showToast(`已复制：${text}`);
      });
    });
  }

  // Smooth real-time GPU telemetry fluctuation (matching IMG_9841.MP4)
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function tickTelemetry() {
    state.servers.forEach((s) => {
      if (!s.online) return;
      s.temp = clamp(s.temp + Math.round((Math.random() - 0.5) * 2), 46, 65);
      s.vram = clamp(s.vram + Math.round((Math.random() - 0.5) * 4), 38, 68);
      s.load = clamp(s.load + Math.round((Math.random() - 0.5) * 6), 68, 96);
      s.power = clamp(s.power + Math.round((Math.random() - 0.5) * 14), 158, 245);
      s.netPeak = clamp(s.netPeak + Math.round((Math.random() - 0.5) * 36), 620, 960);

      const tEl = $(`[data-metric="${s.id}:temp"]`);
      const vEl = $(`[data-metric="${s.id}:vram"]`);
      const lEl = $(`[data-metric="${s.id}:load"]`);
      const pEl = $(`[data-metric="${s.id}:power"]`);
      const nEl = $(`[data-metric="${s.id}:net"]`);
      if (tEl) tEl.textContent = `${s.temp}°C`;
      if (vEl) vEl.textContent = `${s.vram}%`;
      if (lEl) lEl.textContent = `${s.load}%`;
      if (pEl) pEl.innerHTML = `${s.power}<small>W</small>`;
      if (nEl) nEl.textContent = `${s.netPeak} MB/s`;

      const tBar = $(`[data-bar="${s.id}:temp"]`);
      const vBar = $(`[data-bar="${s.id}:vram"]`);
      const lBar = $(`[data-bar="${s.id}:load"]`);
      const pBar = $(`[data-bar="${s.id}:power"]`);
      if (tBar) tBar.style.width = `${Math.round((s.temp / 95) * 100)}%`;
      if (vBar) vBar.style.width = `${s.vram}%`;
      if (lBar) lBar.style.width = `${s.load}%`;
      if (pBar) pBar.style.width = `${Math.round((s.power / 450) * 100)}%`;
    });

    state.gpus.forEach((g, idx) => {
      g.temp = clamp(g.temp + Math.round((Math.random() - 0.5) * 2), 51, 66);
      g.vram = clamp(g.vram + Math.round((Math.random() - 0.5) * 4), 40, 65);
      g.load = clamp(g.load + Math.round((Math.random() - 0.5) * 6), 74, 96);
      g.power = clamp(g.power + Math.round((Math.random() - 0.5) * 14), 162, 238);
      g.netPeak = clamp(g.netPeak + Math.round((Math.random() - 0.5) * 28), 640, 860);

      const tEl = $(`[data-gpu="${idx}:temp"]`);
      const vEl = $(`[data-gpu="${idx}:vram"]`);
      const lEl = $(`[data-gpu="${idx}:load"]`);
      const pEl = $(`[data-gpu="${idx}:power"]`);
      const nEl = $(`[data-gpu="${idx}:net"]`);
      if (tEl) tEl.textContent = `${g.temp}°C`;
      if (vEl) vEl.textContent = `${g.vram}%`;
      if (lEl) lEl.textContent = `${g.load}%`;
      if (pEl) pEl.innerHTML = `${g.power}<small>W</small>`;
      if (nEl) nEl.textContent = `${g.netPeak} MB/s`;

      const tBar = $(`[data-gpubar="${idx}:temp"]`);
      const vBar = $(`[data-gpubar="${idx}:vram"]`);
      const lBar = $(`[data-gpubar="${idx}:load"]`);
      const pBar = $(`[data-gpubar="${idx}:power"]`);
      if (tBar) tBar.style.width = `${Math.round((g.temp / 95) * 100)}%`;
      if (vBar) vBar.style.width = `${g.vram}%`;
      if (lBar) lBar.style.width = `${g.load}%`;
      if (pBar) pBar.style.width = `${Math.round((g.power / 450) * 100)}%`;
    });
  }

  function initEvents() {
    // Bottom tab bar
    $$('.ftab').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Switch tab triggers inside cards
    $$('[data-switch-tab]').forEach((el) => {
      el.addEventListener('click', () => switchTab(el.dataset.switchTab));
    });

    // Open subpage triggers
    $$('[data-open]').forEach((el) => {
      el.addEventListener('click', () => openSubpage(el.dataset.open, el.dataset.detailTab));
    });

    // Back buttons
    $$('[data-back]').forEach((btn) => {
      btn.addEventListener('click', closeSubpages);
    });

    // Detail 3-tab bar
    $$('.dtab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeDetailTab = btn.dataset.dtab;
        renderDetailTab();
      });
    });

    // Desktop sidebar jumps
    $$('.sb-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const parts = pill.dataset.jump.split(':');
        if (parts[0] === 'tab') {
          switchTab(parts[1]);
        } else if (parts[0] === 'page') {
          openSubpage(parts[1], parts[2]);
        }
      });
    });

    // Copy mode toggle
    $('#copyModeBtn')?.addEventListener('click', () => {
      state.copyMode = state.copyMode === 'yuan' ? 'points' : 'yuan';
      applyCopyMode();
      showToast(state.copyMode === 'yuan' ? '已切换：收益（元）版' : '已切换：积分（合规）版');
    });

    // Home search
    $('#homeSearchInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        state.searchQuery = e.target.value;
        renderDeviceCards();
        switchTab('devices');
      }
    });

    // Add device flow
    const fillDemo = () => {
      const nextIdx = String(state.servers.length + 1).padStart(3, '0');
      $('#bindTokenIn').value = `RJTL-${nextIdx}`;
      showToast(`已识别设备编号 RJTL-${nextIdx}`);
    };
    $('#simScanBtn')?.addEventListener('click', fillDemo);
    $('#fillDemoTokenBtn')?.addEventListener('click', fillDemo);
    $('#confirmBindBtn')?.addEventListener('click', () => {
      const code = ($('#bindTokenIn').value || '').trim().toUpperCase();
      if (!code) {
        showToast('请先扫码或输入设备领取码');
        return;
      }
      const num = state.servers.length + 1;
      state.servers.unshift({
        id: code,
        name: `算力服务器 #${num}`,
        online: true,
        temp: 51,
        vram: 47,
        load: 81,
        power: 186,
        netPeak: 812,
        cuda: '13.0',
        todayTask: '0小时05分',
        yesterdayTask: '0小时00分',
        bindDate: '2026-12-07',
        todayEarn: 0.48,
      });
      $('#bindTokenIn').value = '';
      updateSummaryNumbers();
      renderDeviceCards();
      renderEarningsList();
      showToast(`设备 ${code} 绑定成功，已接入实时监控`);
      setTimeout(() => switchTab('devices'), 550);
    });

    // Withdraw calculator
    const updateWdCalc = () => {
      const val = Math.max(0, Number($('#wdAmountIn').value) || 0);
      const fee = val * 0.005;
      const net = Math.max(0, val - fee);
      $('#wdGross').textContent = `¥${formatMoney(val)}`;
      $('#wdFee').textContent = `-¥${formatMoney(fee)}`;
      $('#wdNet').textContent = `¥${formatMoney(net)}`;
    };
    $('#wdAmountIn')?.addEventListener('input', updateWdCalc);
    $('#wdAllBtn')?.addEventListener('click', () => {
      $('#wdAmountIn').value = state.availableYield.toFixed(2);
      updateWdCalc();
    });
    $('#wdSubmitBtn')?.addEventListener('click', () => {
      const val = Number($('#wdAmountIn').value) || 0;
      if (val <= 0 || val > state.availableYield) {
        showToast('请输入有效金额');
        return;
      }
      state.availableYield = Number((state.availableYield - val).toFixed(2));
      $('#wdAmountIn').value = '';
      updateWdCalc();
      updateSummaryNumbers();
      showToast(state.copyMode === 'points' ? '积分兑换申请已提交' : '提现申请已提交，预计 T+1 到账');
      setTimeout(closeSubpages, 600);
    });

    // Payout form
    $('#savePayBtn')?.addEventListener('click', () => {
      showToast('收款账户信息已保存');
      setTimeout(closeSubpages, 500);
    });

    // Mine / Settings quick feedback
    $('#mineEditBtn')?.addEventListener('click', () => showToast('当前为体验账号，支持修改头像与昵称'));
    $('#exitDemoBtn')?.addEventListener('click', () => showToast('演示模式：已重置体验状态'));
    $('#setSecBtn')?.addEventListener('click', () => showToast('手机号与微信已绑定认证'));
    $('#setCacheBtn')?.addEventListener('click', () => {
      $('#cacheVal').textContent = '0.0MB';
      showToast('缓存已清理');
    });
    $('#setPrivBtn')?.addEventListener('click', () => openPdfModal('c1'));

    // PDF modal
    $('#closePdfModal')?.addEventListener('click', closePdfModal);
    $('#pdfModal')?.addEventListener('click', (e) => {
      if (e.target === $('#pdfModal')) closePdfModal();
    });
    $('#downloadPdfBtn')?.addEventListener('click', () => {
      showToast('合同 PDF 副本已开始下载');
      closePdfModal();
    });

    bindCopyButtons(document);
  }

  // URL hash support for direct screenshot / preview deep links
  function applyInitialRoute() {
    const params = new URLSearchParams(window.location.search);
    const screen = params.get('screen');
    if (screen === 'devices') switchTab('devices');
    else if (screen === 'earnings') switchTab('earnings');
    else if (screen === 'mine') switchTab('mine');
    else if (screen === 'detail-specs') openSubpage('deviceDetail', 'specs');
    else if (screen === 'detail-contracts') openSubpage('deviceDetail', 'contracts');
    else if (screen === 'detail-income') openSubpage('deviceDetail', 'income');
  }

  // Expose helper for programmatic screenshot capture
  window.__rjtlDesign = {
    switchTab,
    openSubpage,
    setCopyMode: (m) => {
      state.copyMode = m;
      applyCopyMode();
    },
  };

  updateSummaryNumbers();
  renderDeviceCards();
  renderEarningsList();
  renderDetailTab();
  initEvents();
  applyInitialRoute();

  // Live telemetry loop (unless ?static=1 is passed for deterministic captures)
  if (!new URLSearchParams(window.location.search).has('static')) {
    setInterval(tickTelemetry, 2200);
  }
})();
