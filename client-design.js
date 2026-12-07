(() => {
  const CMS_KEY = 'rjtl_cms_v1';

  const DEFAULT_CMS = {
    tutorialTitle: '新人教程',
    tutorials: [
      { id: 't1', title: '选购并签署算力托管协议', content: '联系软江图灵销售完成算力设备采购与托管协议签署，获取专属订单号与设备领取码。' },
      { id: 't2', title: '扫码绑定算力设备', content: '点击首页「扫码」或「添加设备」，扫描二维码（支持相册选图或手输领取码）完成归属绑定。' },
      { id: 't3', title: '实时监控硬件与任务运行', content: '在「设备」页随时查看显卡温度、显存使用率、核心负载、实时功耗、网络峰值与每日任务时长。' },
      { id: 't4', title: '每日自动结算收益与提现', content: '设备静态收益与推荐动态收益均按人民币（元）每日自动结算入账，绑定收款账户后即可申请提现。' },
    ],
    platformAgreement: {
      title: '用户服务协议与隐私政策',
      no: 'RJTL-XY-2026-V2',
      updatedAt: '2026-12-07',
      content: '本协议由软江图灵算力科技有限公司与使用本平台服务的客户共同缔结，明确账号安全、算力设备托管展示、收益结算规则（含设备静态收益与推荐动态收益，均以人民币元核算）、隐私保护及争议解决条款。管理员可在后台随时修订协议名称、正文内容或上传最新盖章 PDF 文件。',
    },
    contracts: [
      {
        id: 'c1',
        title: '算力设备采购及托管服务协议',
        no: 'RJTL-HT-20260810-01',
        signDate: '2026-08-10',
        partyA: '客户主体（软江图灵体验账号 C00001005）',
        partyB: '软江图灵算力科技有限公司',
        summary: '本协议明确 26 卡 NVIDIA RTX 5090 涡轮算力设备的采购交付、机房恒温托管、电力运维保障及 SLA 在线率承诺（≥ 99.5%）。合约周期 18 期，合同总价 ¥874,120.00，期满支持按 7 折（¥609,700.00）执行设备回收方案。',
      },
      {
        id: 'c2',
        title: '算力资产委托运营及托管协议',
        no: 'RJTL-YY-20260810-02',
        signDate: '2026-08-10',
        partyA: '客户主体（软江图灵体验账号 C00001005）',
        partyB: '软江图灵算力运营中心',
        summary: '乙方负责将甲方算力集群接入国内头部 AI 推理与训练调度平台，按实际任务运行与在线时长每日自动核算收益（元），每月参考收益 ¥29,759.16，18 期累计参考总收益 ¥535,665.00。',
      },
      {
        id: 'c3',
        title: '采购订单20260810163011083',
        no: '20260810163011083',
        signDate: '2026-08-10',
        partyA: '客户主体（C00001005）',
        partyB: '软江图灵供应链中心',
        summary: '货品明细：NVIDIA RTX 5090 涡轮算力卡 × 26 张；单卡结算价 ¥33,620.00；订单合计 ¥874,120.00；部署机房：连云港智算中心（移动专线）；序列号已全部录入软江图灵资产台账。',
      },
      {
        id: 'c4',
        title: '保单',
        no: 'PICC-RJTL-20260810889',
        signDate: '2026-08-10',
        partyA: '被保险人：软江图灵托管设备所有权人',
        partyB: '财产保险承保机构',
        summary: '保障范围覆盖算力服务器与显卡资产在托管机房内的火灾、雷击、电网异常浪涌、水浸及意外损毁风险；保险期限与 18 期托管合约保持一致。',
      },
    ],
  };

  function loadCms() {
    try {
      const raw = localStorage.getItem(CMS_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_CMS));
      const parsed = JSON.parse(raw);
      return {
        tutorialTitle: parsed.tutorialTitle || DEFAULT_CMS.tutorialTitle,
        tutorials: Array.isArray(parsed.tutorials) && parsed.tutorials.length ? parsed.tutorials : DEFAULT_CMS.tutorials,
        platformAgreement: parsed.platformAgreement || DEFAULT_CMS.platformAgreement,
        contracts: Array.isArray(parsed.contracts) && parsed.contracts.length ? parsed.contracts : DEFAULT_CMS.contracts,
      };
    } catch {
      return JSON.parse(JSON.stringify(DEFAULT_CMS));
    }
  }

  const state = {
    activeTab: 'home',
    activeSubpage: null,
    activeDetailTab: 'specs',
    searchQuery: '',
    totalYield: 9039.7,
    staticYield: 7859.7,
    dynamicYield: 1180.0,
    availableYield: 2860.0,
    pendingYield: 680.0,
    cms: loadCms(),
    servers: [
      { id: 'RJTL-001', name: '算力服务器 #1', online: true, temp: 50, vram: 49, load: 80, power: 181, netPeak: 898, cuda: '13.0', todayTask: '19小时05分', yesterdayTask: '1小时50分', bindDate: '2026-09-27', todayEarn: 4.32 },
      { id: 'RJTL-002', name: '算力服务器 #2', online: true, temp: 54, vram: 45, load: 82, power: 194, netPeak: 862, cuda: '13.0', todayTask: '18小时42分', yesterdayTask: '21小时15分', bindDate: '2026-09-27', todayEarn: 4.08 },
      { id: 'RJTL-003', name: '算力服务器 #3', online: true, temp: 59, vram: 49, load: 89, power: 209, netPeak: 700, cuda: '13.0', todayTask: '17小时30分', yesterdayTask: '20小时10分', bindDate: '2026-10-03', todayEarn: 3.76 },
      { id: 'RJTL-004', name: '算力服务器 #4', online: true, temp: 56, vram: 45, load: 83, power: 171, netPeak: 758, cuda: '13.0', todayTask: '16小时48分', yesterdayTask: '19小时35分', bindDate: '2026-10-12', todayEarn: 3.54 },
      { id: 'RJTL-005', name: '算力服务器 #5', online: false, temp: 0, vram: 0, load: 0, power: 0, netPeak: 0, cuda: '13.0', todayTask: '0小时00分', yesterdayTask: '12小时20分', bindDate: '2026-10-18', todayEarn: 0 },
    ],
    dynamicDailyRows: [
      { title: '推荐动态收益 · 直推奖励', sub: '受邀客户 C00001018 订单日释放', amount: 78.40, status: '已入账' },
      { title: '推荐动态收益 · 团队领导奖励', sub: '区代理团队业绩日释放', amount: 44.58, status: '已入账' },
    ],
    gpus: [
      { name: '显卡设备 #1', sn: 'SN951278313842', temp: 57, vram: 48, load: 86, power: 198, netPeak: 742, cuda: '13.0', region: '连云港***移动' },
      { name: '显卡设备 #2', sn: 'SN356030838418', temp: 54, vram: 46, load: 84, power: 185, netPeak: 716, cuda: '13.0', region: '连云港***移动' },
      { name: '显卡设备 #3', sn: 'SN780938248523', temp: 59, vram: 49, load: 89, power: 209, netPeak: 700, cuda: '13.0', region: '连云港***移动' },
      { name: '显卡设备 #4', sn: 'SN283060722189', temp: 56, vram: 45, load: 83, power: 171, netPeak: 758, cuda: '13.0', region: '连云港***移动' },
    ],
    incomeLedger: [
      { date: '2026-12-06', type: 'static', label: '设备静态收益 · 26卡运行 19h05m', amount: 868.99, status: '已入账' },
      { date: '2026-12-06', type: 'dynamic', label: '推荐动态收益 · 直推与团队奖励', amount: 122.98, status: '已入账' },
      { date: '2026-12-05', type: 'static', label: '设备静态收益 · 26卡运行 21h15m', amount: 896.20, status: '已入账' },
      { date: '2026-12-05', type: 'dynamic', label: '推荐动态收益 · 直推与团队奖励', amount: 122.22, status: '已入账' },
      { date: '2026-12-04', type: 'static', label: '设备静态收益 · 26卡运行 20h40m', amount: 864.15, status: '已入账' },
    ],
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

    if ($('#homeTotalYield')) $('#homeTotalYield').textContent = formatMoney(state.totalYield);
    if ($('#earnTotalVal')) $('#earnTotalVal').textContent = formatMoney(state.totalYield);
    if ($('#earnStaticVal')) $('#earnStaticVal').textContent = `¥${formatMoney(state.staticYield)}`;
    if ($('#earnDynamicVal')) $('#earnDynamicVal').textContent = `¥${formatMoney(state.dynamicYield)}`;
    if ($('#earnAvailVal')) $('#earnAvailVal').textContent = `¥${formatMoney(state.availableYield)}`;
    if ($('#earnPendingVal')) $('#earnPendingVal').textContent = `¥${formatMoney(state.pendingYield)}`;
    if ($('#mineYieldVal')) $('#mineYieldVal').textContent = `¥${formatMoney(state.totalYield)}`;
    if ($('.wd-avail')) $('.wd-avail').textContent = `¥${formatMoney(state.availableYield)}`;
  }

  function renderTutorials() {
    const host = $('#tutorialListHost');
    if (!host) return;
    const titleEl = $('#page-tutorial .wx-nav-title');
    if (titleEl) titleEl.textContent = state.cms.tutorialTitle || '新人教程';
    const privEl = $('#setPrivTitle');
    if (privEl) privEl.textContent = state.cms.platformAgreement?.title || '用户服务协议与隐私政策';

    host.innerHTML = state.cms.tutorials
      .map(
        (t, idx) => `
      <div class="card tut-card">
        <span class="tut-num">${String(idx + 1).padStart(2, '0')}</span>
        <div><strong>${t.title}</strong><p>${t.content}</p></div>
      </div>`
      )
      .join('');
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

    const dynHtml = state.dynamicDailyRows
      .map(
        (d) => `
      <div class="inc-row" data-open-inc="dynamic">
        <div class="inc-left">
          <div class="inc-name">${d.title}<span class="inc-tag dynamic">动态</span></div>
          <div class="inc-code">${d.sub}</div>
        </div>
        <div class="inc-right">
          <div class="inc-amt">+¥${d.amount.toFixed(2)}</div>
          <div class="inc-st">${d.status}</div>
        </div>
      </div>`
      )
      .join('');

    const staticHtml = state.servers
      .map((s) => {
        const hasEarn = s.todayEarn > 0;
        return `
        <div class="inc-row" data-open-inc="${s.id}">
          <div class="inc-left">
            <div class="inc-name">${s.name}<span class="inc-tag static">静态</span></div>
            <div class="inc-code">${s.id}</div>
          </div>
          <div class="inc-right">
            <div class="inc-amt ${hasEarn ? '' : 'zero'}">${hasEarn ? `+¥${s.todayEarn.toFixed(2)}` : '¥0.00'}</div>
            <div class="inc-st">${hasEarn ? '已入账' : '暂无收益'}</div>
          </div>
        </div>`;
      })
      .join('');

    el.innerHTML = staticHtml + dynHtml;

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
      container.innerHTML = state.cms.contracts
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
            .map(
              (item) => `
              <div class="inc-row">
                <div class="inc-left">
                  <div class="inc-name">${item.date}<span class="inc-tag ${item.type}">${item.type === 'static' ? '静态收益' : '推荐动态'}</span></div>
                  <div class="inc-code">${item.label}</div>
                </div>
                <div class="inc-right">
                  <div class="inc-amt">+¥${item.amount.toFixed(2)}</div>
                  <div class="inc-st">${item.status}</div>
                </div>
              </div>`
            )
            .join('')}
        </div>`;
    }

    bindCopyButtons(container);
    syncSidebarHighlight();
  }

  function openPdfModal(contractId) {
    if (contractId === '__platform__') {
      const a = state.cms.platformAgreement;
      $('#pdfModalTitle').textContent = a.title;
      $('#pdfModalBody').innerHTML = `
        <div class="pdf-meta-line"><span>协议编号</span><b>${a.no || 'RJTL-XY-2026'}</b></div>
        <div class="pdf-meta-line"><span>更新时间</span><b>${a.updatedAt || '2026-12-07'}</b></div>
        <p class="pdf-clause">${a.content}</p>
        <span class="pdf-seal">后台可随时自定义名称与内容</span>
      `;
      $('#pdfModal').classList.add('open');
      return;
    }

    const c = state.cms.contracts.find((item) => item.id === contractId);
    if (!c) return;
    $('#pdfModalTitle').textContent = c.title;
    $('#pdfModalBody').innerHTML = `
      <div class="pdf-meta-line"><span>文件编号</span><b>${c.no || '已归档'}</b></div>
      <div class="pdf-meta-line"><span>签署日期</span><b>${c.signDate || '2026-08-10'}</b></div>
      <div class="pdf-meta-line"><span>甲方</span><b>${c.partyA || '客户主体'}</b></div>
      <div class="pdf-meta-line"><span>乙方</span><b>${c.partyB || '软江图灵算力科技有限公司'}</b></div>
      <p class="pdf-clause">${c.summary || 'PDF 电子合同正文已存证，支持在后台随时修改协议名称、正文或替换 PDF 附件。'}</p>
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
    } else if (pageName === 'tutorial') {
      state.cms = loadCms();
      renderTutorials();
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
    $$('.ftab').forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
    $$('[data-switch-tab]').forEach((el) => el.addEventListener('click', () => switchTab(el.dataset.switchTab)));
    $$('[data-open]').forEach((el) => el.addEventListener('click', () => openSubpage(el.dataset.open, el.dataset.detailTab)));
    $$('[data-back]').forEach((btn) => btn.addEventListener('click', closeSubpages));

    $$('.dtab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeDetailTab = btn.dataset.dtab;
        renderDetailTab();
      });
    });

    $$('.sb-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const parts = pill.dataset.jump.split(':');
        if (parts[0] === 'tab') switchTab(parts[1]);
        else if (parts[0] === 'page') openSubpage(parts[1], parts[2]);
      });
    });

    $('#homeSearchInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        state.searchQuery = e.target.value;
        renderDeviceCards();
        switchTab('devices');
      }
    });

    const fillDemo = () => {
      const nextIdx = String(state.servers.length + 1).padStart(3, '0');
      $('#bindTokenIn').value = `RJTL-${nextIdx}`;
      showToast(`已识别设备编号 RJTL-${nextIdx}`);
    };
    $('#simScanBtn')?.addEventListener('click', fillDemo);
    $('#fillDemoTokenBtn')?.addEventListener('click', fillDemo);
    $('#confirmBindBtn')?.addEventListener('click', () => {
      const code = ($('#bindTokenIn').value || '').trim().toUpperCase();
      if (!code) return showToast('请先扫码或输入设备领取码');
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
      if (val <= 0 || val > state.availableYield) return showToast('请输入有效提现金额');
      state.availableYield = Number((state.availableYield - val).toFixed(2));
      $('#wdAmountIn').value = '';
      updateWdCalc();
      updateSummaryNumbers();
      showToast('提现申请已提交，预计 T+1 到账');
      setTimeout(closeSubpages, 600);
    });

    $('#savePayBtn')?.addEventListener('click', () => {
      showToast('收款账户信息已保存');
      setTimeout(closeSubpages, 500);
    });

    $('#mineEditBtn')?.addEventListener('click', () => showToast('支持修改头像与昵称'));
    $('#exitDemoBtn')?.addEventListener('click', () => showToast('已重置体验状态'));
    $('#setSecBtn')?.addEventListener('click', () => showToast('手机号与微信已绑定认证'));
    $('#setCacheBtn')?.addEventListener('click', () => {
      $('#cacheVal').textContent = '0.0MB';
      showToast('缓存已清理');
    });
    $('#setPrivBtn')?.addEventListener('click', () => openPdfModal('__platform__'));

    $('#closePdfModal')?.addEventListener('click', closePdfModal);
    $('#pdfModal')?.addEventListener('click', (e) => {
      if (e.target === $('#pdfModal')) closePdfModal();
    });
    $('#downloadPdfBtn')?.addEventListener('click', () => {
      showToast('合同 PDF 副本已开始下载');
      closePdfModal();
    });

    // Listen for live updates from admin-design.html in another tab!
    window.addEventListener('storage', (e) => {
      if (e.key === CMS_KEY) {
        state.cms = loadCms();
        renderTutorials();
        if (state.activeSubpage === 'deviceDetail') renderDetailTab();
      }
    });

    bindCopyButtons(document);
  }

  function applyInitialRoute() {
    const params = new URLSearchParams(window.location.search);
    const screen = params.get('screen');
    if (screen === 'devices') switchTab('devices');
    else if (screen === 'earnings') switchTab('earnings');
    else if (screen === 'mine') switchTab('mine');
    else if (screen === 'tutorial') openSubpage('tutorial');
    else if (screen === 'detail-specs') openSubpage('deviceDetail', 'specs');
    else if (screen === 'detail-contracts') openSubpage('deviceDetail', 'contracts');
    else if (screen === 'detail-income') openSubpage('deviceDetail', 'income');
  }

  window.__rjtlDesign = { switchTab, openSubpage };

  updateSummaryNumbers();
  renderTutorials();
  renderDeviceCards();
  renderEarningsList();
  renderDetailTab();
  initEvents();
  applyInitialRoute();

  if (!new URLSearchParams(window.location.search).has('static')) {
    setInterval(tickTelemetry, 2200);
  }
})();
