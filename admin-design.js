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
      { id: 'c1', title: '算力设备采购及托管服务协议', no: 'RJTL-HT-20260810-01', signDate: '2026-08-10', file: 'RJTL-HT-20260810-01.pdf', uploaded: true, summary: '明确 26 卡 NVIDIA RTX 5090 涡轮采购交付、机房恒温托管、电力运维保障及 SLA 在线率承诺，期满支持按 7 折执行回收方案。' },
      { id: 'c2', title: '算力资产委托运营及托管协议', no: 'RJTL-YY-20260810-02', signDate: '2026-08-10', file: 'RJTL-YY-20260810-02.pdf', uploaded: true, summary: '按实际任务运行与在线时长每日自动核算收益（元），每月参考收益 ¥29,759.16，18 期累计参考总收益 ¥535,665.00。' },
      { id: 'c3', title: '采购订单20260810163011083', no: '20260810163011083', signDate: '2026-08-10', file: 'PO-20260810163011083.pdf', uploaded: true, summary: 'NVIDIA RTX 5090 涡轮算力卡 × 26 张，订单合计 ¥874,120.00，部署于连云港智算中心（移动专线）。' },
      { id: 'c4', title: '保单', no: 'PICC-RJTL-20260810889', signDate: '2026-08-10', file: 'PICC-RJTL-20260810889.pdf', uploaded: true, summary: '覆盖火灾、雷击、电网异常浪涌、水浸及意外损毁风险，保险期限与 18 期托管合约一致。' },
    ],
  };

  function loadCms() {
    try {
      const raw = localStorage.getItem(CMS_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_CMS));
      const p = JSON.parse(raw);
      return {
        tutorialTitle: p.tutorialTitle || DEFAULT_CMS.tutorialTitle,
        tutorials: Array.isArray(p.tutorials) && p.tutorials.length ? p.tutorials : DEFAULT_CMS.tutorials,
        platformAgreement: p.platformAgreement || DEFAULT_CMS.platformAgreement,
        contracts: Array.isArray(p.contracts) && p.contracts.length ? p.contracts : DEFAULT_CMS.contracts,
      };
    } catch {
      return JSON.parse(JSON.stringify(DEFAULT_CMS));
    }
  }

  function persistCms() {
    try {
      localStorage.setItem(CMS_KEY, JSON.stringify(state.cms));
    } catch {
      // ignore storage quota errors
    }
  }

  const state = {
    view: 'dashboard',
    role: 'all',
    trendMode: 'sales',
    opsViewMode: 'cards',
    opsFilter: 'all',
    invFilter: 'all',
    finFilter: 'all',
    selectedCustomerId: 'C00001005',
    reportKind: 'daily',
    cms: loadCms(),
    orders: [
      {
        orderNo: '20260810163011083',
        customerName: '软江图灵体验账号',
        customerId: 'C00001005',
        phone: '13800138005',
        model: 'NVIDIA RTX 5090涡轮',
        qty: 26,
        periods: 18,
        totalPrice: 874120,
        monthlyEarn: 29759.16,
        totalEarn: 535665,
        buyback: 609700,
        depr: '7折',
        status: '运行中',
        bindDate: '2026-09-27',
        pdfs: [
          { id: 'c1', name: '算力设备采购及托管服务协议', file: 'RJTL-HT-20260810-01.pdf', uploaded: true, time: '2026-08-10 16:35' },
          { id: 'c2', name: '算力资产委托运营及托管协议', file: 'RJTL-YY-20260810-02.pdf', uploaded: true, time: '2026-08-10 16:36' },
          { id: 'c3', name: '采购订单20260810163011083', file: 'PO-20260810163011083.pdf', uploaded: true, time: '2026-08-10 16:38' },
          { id: 'c4', name: '保单', file: 'PICC-RJTL-20260810889.pdf', uploaded: true, time: '2026-08-11 09:20' },
        ],
      },
      {
        orderNo: '20261128142009512',
        customerName: '陈先生（江苏智算）',
        customerId: 'C00001018',
        phone: '13951208819',
        model: 'NVIDIA RTX 5090涡轮',
        qty: 8,
        periods: 18,
        totalPrice: 268960,
        monthlyEarn: 9156.6,
        totalEarn: 164818,
        buyback: 188272,
        depr: '7折',
        status: '待传保单',
        bindDate: '2026-11-29',
        pdfs: [
          { id: 'p1', name: '算力设备采购及托管服务协议', file: 'RJTL-HT-20261128-01.pdf', uploaded: true, time: '2026-11-28 15:10' },
          { id: 'p2', name: '算力资产委托运营及托管协议', file: 'RJTL-YY-20261128-02.pdf', uploaded: true, time: '2026-11-28 15:12' },
          { id: 'p3', name: '采购订单20261128142009512', file: 'PO-20261128142009512.pdf', uploaded: true, time: '2026-11-28 15:15' },
          { id: 'p4', name: '保单', file: '', uploaded: false, time: '' },
        ],
      },
    ],
    inventory: [
      { id: 'RJTL-001', sn: 'SN951278313842', model: 'NVIDIA RTX 5090涡轮', region: '连云港***移动', state: 'bound', owner: 'C00001005' },
      { id: 'RJTL-002', sn: 'SN356030838418', model: 'NVIDIA RTX 5090涡轮', region: '连云港***移动', state: 'bound', owner: 'C00001005' },
      { id: 'RJTL-003', sn: 'SN780938248523', model: 'NVIDIA RTX 5090涡轮', region: '连云港***移动', state: 'bound', owner: 'C00001005' },
      { id: 'RJTL-004', sn: 'SN283060722189', model: 'NVIDIA RTX 5090涡轮', region: '连云港***移动', state: 'bound', owner: 'C00001005' },
      { id: 'RJTL-005', sn: 'SN664901239412', model: 'NVIDIA RTX 5090涡轮', region: '连云港***移动', state: 'bound', owner: 'C00001005' },
      { id: 'RJTL-006', sn: 'SN802194857301', model: 'NVIDIA RTX 5090涡轮', region: '连云港***移动', state: 'available', owner: '-' },
      { id: 'RJTL-007', sn: 'SN802194857302', model: 'NVIDIA RTX 5090涡轮', region: '连云港***移动', state: 'sold_pending_claim', owner: 'C00001018' },
    ],
    devices: [
      { id: 'RJTL-001', name: '算力服务器 #1', sn: 'SN951278313842', owner: 'C00001005', online: true, temp: 50, vram: 49, load: 80, power: 181, netPeak: 898, cuda: '13.0', region: '连云港***移动', todayTask: '19小时05分', yesterdayTask: '1小时50分', bindDate: '2026-09-27' },
      { id: 'RJTL-002', name: '算力服务器 #2', sn: 'SN356030838418', owner: 'C00001005', online: true, temp: 54, vram: 45, load: 82, power: 194, netPeak: 862, cuda: '13.0', region: '连云港***移动', todayTask: '18小时42分', yesterdayTask: '21小时15分', bindDate: '2026-09-27' },
      { id: 'RJTL-003', name: '算力服务器 #3', sn: 'SN780938248523', owner: 'C00001005', online: true, temp: 59, vram: 49, load: 89, power: 209, netPeak: 700, cuda: '13.0', region: '连云港***移动', todayTask: '17小时30分', yesterdayTask: '20小时10分', bindDate: '2026-10-03' },
      { id: 'RJTL-004', name: '算力服务器 #4', sn: 'SN283060722189', owner: 'C00001005', online: true, temp: 56, vram: 45, load: 83, power: 171, netPeak: 758, cuda: '13.0', region: '连云港***移动', todayTask: '16小时48分', yesterdayTask: '19小时35分', bindDate: '2026-10-12' },
      { id: 'RJTL-005', name: '算力服务器 #5', sn: 'SN664901239412', owner: 'C00001005', online: false, temp: 0, vram: 0, load: 0, power: 0, netPeak: 0, cuda: '13.0', region: '连云港***移动', todayTask: '0小时00分', yesterdayTask: '12小时20分', bindDate: '2026-10-18' },
    ],
    incidents: [
      { id: 'INC-20261206-01', deviceId: 'RJTL-005', window: '2026-12-06 14:10 ~ 16:40', reason: '连云港机房 B 区交换机端口闪断', ref: 'IDC-WO-88291', status: 'pending' },
      { id: 'INC-20261129-02', deviceId: 'RJTL-002', window: '2026-11-29 03:00 ~ 04:15', reason: '采集网关证书轮换重启', ref: 'OPS-CHG-1042', status: 'resolved' },
    ],
    redemptions: [
      { id: 'WD-20261207-001', customer: '软江图灵体验账号', uid: 'C00001005', amount: 1860.0, status: 'frozen', channel: '银行储蓄卡', maskedAcc: '招商银行 6225 **** **** 8842', fullAcc: '招商银行深圳科技园支行 · 6225 8812 9044 8842 · 张三', time: '2026-12-07 14:22' },
      { id: 'WD-20261207-002', customer: '陈先生（江苏智算）', uid: 'C00001018', amount: 1000.0, status: 'awaiting_payment', channel: '企业对公账户', maskedAcc: '工商银行 1102 **** **** 3391', fullAcc: '工商银行南京鼓楼支行 · 1102 0123 0900 3391 · 江苏智算科技', time: '2026-12-07 11:05' },
      { id: 'WD-20261206-014', customer: '林女士', uid: 'C00001024', amount: 680.0, status: 'reconciling', channel: '银行储蓄卡', maskedAcc: '建设银行 6217 **** **** 1029', fullAcc: '建设银行杭州滨江支行 · 6217 0015 4000 1029 · 林晓梅', time: '2026-12-06 17:48' },
      { id: 'WD-20261205-009', customer: '软江图灵体验账号', uid: 'C00001005', amount: 2400.0, status: 'paid', channel: '银行储蓄卡', maskedAcc: '招商银行 6225 **** **** 8842', fullAcc: '招商银行深圳科技园支行 · 6225 8812 9044 8842 · 张三', time: '2026-12-05 16:12' },
    ],
    payoutAccounts: [
      { id: 'PA-901', customer: '陈先生（江苏智算）', uid: 'C00001018', type: '企业对公账户', bank: '工商银行南京鼓楼支行', masked: '1102 **** **** 3391', status: 'pending', updatedAt: '2026-12-07 10:18' },
      { id: 'PA-882', customer: '软江图灵体验账号', uid: 'C00001005', type: '银行储蓄卡', bank: '招商银行深圳科技园支行', masked: '6225 **** **** 8842', status: 'approved', updatedAt: '2026-10-02 15:40' },
    ],
    customers: [
      { id: 'C00001005', name: '软江图灵体验账号', phone: '13800138005', wechatLinked: true, level: '区代理', referrer: '直属总代（100001）', teamCount: 12, totalYuan: 9039.7, staticYuan: 7859.7, dynamicYuan: 1180.0, availYuan: 2860.0, pendingYuan: 680.0, devicesCount: 5, ordersCount: 1 },
      { id: 'C00001018', name: '陈先生（江苏智算）', phone: '13951208819', wechatLinked: true, level: '普通客户（晋升区代待审）', referrer: 'C00001005', teamCount: 6, totalYuan: 3420.5, staticYuan: 3120.5, dynamicYuan: 300.0, availYuan: 1200.0, pendingYuan: 420.5, devicesCount: 2, ordersCount: 1 },
      { id: 'C00001024', name: '林女士', phone: '13770192284', wechatLinked: false, level: '普通客户', referrer: 'C00001005', teamCount: 2, totalYuan: 1580.0, staticYuan: 1580.0, dynamicYuan: 0.0, availYuan: 680.0, pendingYuan: 120.0, devicesCount: 1, ordersCount: 1 },
    ],
    promotions: [
      { id: 'PR-20261207-01', customer: '陈先生（江苏智算）', uid: 'C00001018', targetLevel: '区代理', directSales: '¥268,960', teamDevices: '8 卡（已达标）', status: 'pending' },
      { id: 'PR-20261119-02', customer: '软江图灵体验账号', uid: 'C00001005', targetLevel: '区代理', directSales: '¥874,120', teamDevices: '26 卡（已达标）', status: 'approved' },
    ],
    entitlements: [
      { id: 'ENT-001', customer: 'C00001005', rule: 'v2026.10.01 · 静态 1.6x / 540天', remain: '剩余 468 天', status: '执行中' },
      { id: 'ENT-002', customer: 'C00001018', rule: 'v2026.10.01 · 静态 1.6x / 540天', remain: '剩余 531 天', status: '执行中' },
    ],
    pendingRewards: [
      { saleId: '20261128142009512', buyer: 'C00001018', amount: '¥268,960', snapshot: '推荐人 C00001005（直推+区代动态收益）', status: '待核对补批' },
    ],
    auditLogs: [
      { time: '2026-12-07 16:40:12', actor: '张经理（超管）', action: '更新并同步订单 PDF 协议', target: '订单 20260810163011083（4 份）' },
      { time: '2026-12-07 14:28:05', actor: '李会计（财务）', action: '查阅收款脱敏明细（已审计）', target: 'WD-20261207-001 · C00001005' },
      { time: '2026-12-07 11:12:49', actor: '王工（运维）', action: '下发远程诊断命令 diagnose', target: 'RJTL-005（等待回执）' },
      { time: '2026-12-06 18:05:31', actor: '周顾问（销售）', action: '核实线下付款并签发领取二维码', target: '订单 20261128142009512 · RJTL-007' },
    ],
  };

  const ROLE_META = {
    all: { name: '张经理', desc: '超级管理员 · 全部权限' },
    sales: { name: '周顾问', desc: '销售顾问 · 售机 / 合同 / 教程' },
    finance: { name: '李会计', desc: '财务专员 · 打款审核 / 报表' },
    ops: { name: '王工', desc: '运维工程师 · GPU 监控 / 故障' },
  };

  const STATUS_MAP = {
    frozen: { text: '待审核', cls: 'amber' },
    awaiting_payment: { text: '待打款', cls: 'blue' },
    reconciling: { text: '付款待确认', cls: 'rose' },
    paid: { text: '已完成', cls: 'teal' },
    rejected: { text: '已驳回', cls: 'gray' },
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function addAudit(action, target) {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const ts = `2026-12-07 ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const actor = `${ROLE_META[state.role].name}（${state.role === 'all' ? '超管' : state.role}）`;
    state.auditLogs.unshift({ time: ts, actor, action, target });
    renderAuditLogs();
  }

  function switchView(viewName, subtabName) {
    state.view = viewName;
    $$('.view-section').forEach((s) => s.classList.toggle('active', s.id === `view-${viewName}`));
    $$('.nav-item').forEach((b) => b.classList.toggle('active', b.dataset.view === viewName));
    if (subtabName) activateSubtab(viewName, subtabName);
    $('#sidebar')?.classList.remove('mobile-open');
  }

  function activateSubtab(group, subtab) {
    const bar = $(`[data-subtab-group="${group}"]`);
    if (!bar) return;
    $$('.subtab', bar).forEach((b) => b.classList.toggle('active', b.dataset.subtab === subtab));
    $$(`#view-${group} .subpanel`).forEach((p) => p.classList.toggle('active', p.id === `sub-${group}-${subtab}`));
  }

  function applyRole(role) {
    state.role = role;
    $('#opName').textContent = ROLE_META[role].name;
    $('#opRoleDesc').textContent = ROLE_META[role].desc;
    let currentAllowed = false;
    $$('.nav-item').forEach((item) => {
      const roles = (item.dataset.roles || '').split(',');
      const ok = roles.includes(role);
      item.classList.toggle('hidden-role', !ok);
      if (ok && item.dataset.view === state.view) currentAllowed = true;
    });
    if (!currentAllowed) switchView('dashboard');
    showToast(`已切换为「${ROLE_META[role].desc}」视角`);
  }

  function renderTrendChart() {
    const dataSales = [
      { day: '12-01', val: 168000, label: '16.8万' },
      { day: '12-02', val: 0, label: '0' },
      { day: '12-03', val: 268960, label: '26.9万' },
      { day: '12-04', val: 336200, label: '33.6万' },
      { day: '12-05', val: 134480, label: '13.4万' },
      { day: '12-06', val: 268960, label: '26.9万' },
      { day: '12-07', val: 874120, label: '87.4万' },
    ];
    const dataEarnings = [
      { day: '12-01', val: 942.0, label: '¥942' },
      { day: '12-02', val: 968.3, label: '¥968' },
      { day: '12-03', val: 1042.2, label: '¥1,042' },
      { day: '12-04', val: 984.7, label: '¥985' },
      { day: '12-05', val: 1018.4, label: '¥1,018' },
      { day: '12-06', val: 992.0, label: '¥992' },
      { day: '12-07', val: 1024.8, label: '¥1,025' },
    ];
    const rows = state.trendMode === 'sales' ? dataSales : dataEarnings;
    const max = Math.max(...rows.map((r) => r.val), 1);
    const barCls = state.trendMode === 'earnings' ? ' teal' : '';

    $('#trendChart').innerHTML = rows
      .map((r) => {
        const pct = Math.max(6, Math.round((r.val / max) * 100));
        return `
        <div class="bar-col">
          <span class="bar-val">${r.label}</span>
          <div class="bar-track"><div class="bar-fill${barCls}" style="height:${pct}%"></div></div>
          <span class="bar-day">${r.day}</span>
        </div>`;
      })
      .join('');
  }

  function renderDashboardTodos() {
    const pendingRed = state.redemptions.filter((r) => ['frozen', 'awaiting_payment', 'reconciling'].includes(r.status)).length;
    const pendingPayout = state.payoutAccounts.filter((p) => p.status === 'pending').length;
    const missingPdf = state.orders.filter((o) => o.pdfs.some((p) => !p.uploaded)).length;
    const offlineCnt = state.devices.filter((d) => !d.online).length;
    const pendingPromos = state.promotions.filter((p) => p.status === 'pending').length;

    $('#badgeFinance').textContent = String(pendingRed);
    $('#badgeTodos').textContent = String(pendingRed + pendingPayout + missingPdf + offlineCnt + pendingPromos);

    const todos = [
      { title: `${pendingRed} 笔客户提现待财务审核 / 打款`, sub: '纯人民币结算，含待审核、待打款及付款待确认工单', btn: '去财务打款', view: 'finance', subtab: 'redemptions' },
      { title: `${pendingPayout} 份客户收款账户资料待核验`, sub: '核验通过后客户可直接提现到账', btn: '去核验', view: 'finance', subtab: 'payouts' },
      { title: `${missingPdf} 笔订单待补充 PDF 协议附件`, sub: '支持自定义协议名称、正文与上传 PDF 盖章件', btn: '管理合同', view: 'sales', subtab: 'orders' },
      { title: `${offlineCnt} 台算力服务器当前离线（RJTL-005）`, sub: '可远程诊断或核对平台采集故障窗口', btn: '查看运维', view: 'devices', subtab: 'monitor' },
      { title: `${pendingPromos} 位客户区代理晋升待人工审核`, sub: '审核通过后享推荐动态团队收益', btn: '去审批', view: 'customers', subtab: 'promotions' },
    ];

    $('#dashTodoList').innerHTML = todos
      .map(
        (t) => `
      <div class="todo-item">
        <div><strong>${t.title}</strong><span>${t.sub}</span></div>
        <button class="btn-soft-blue sm" data-jump-view="${t.view}" data-jump-sub="${t.subtab}">${t.btn}</button>
      </div>`
      )
      .join('');

    $$('[data-jump-view]', $('#dashTodoList')).forEach((b) => {
      b.addEventListener('click', () => switchView(b.dataset.jumpView, b.dataset.jumpSub));
    });

    $('#dashRecentOrders').innerHTML = `
      <table>
        <thead><tr><th>客户</th><th>申请提现金额</th><th>状态</th><th>操作</th></tr></thead>
        <tbody>
          ${state.redemptions
            .slice(0, 4)
            .map((r) => {
              const st = STATUS_MAP[r.status];
              return `<tr>
                <td><span class="td-strong">${r.customer}</span><span class="td-sub">${r.id}</span></td>
                <td class="td-blue">¥${r.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                <td><span class="pill-soft ${st.cls}">${st.text}</span></td>
                <td><button class="link-btn" data-review-red="${r.id}">处理</button></td>
              </tr>`;
            })
            .join('')}
        </tbody>
      </table>`;

    $$('[data-review-red]', $('#dashRecentOrders')).forEach((b) => {
      b.addEventListener('click', () => openFinanceDrawer(b.dataset.reviewRed));
    });
  }

  function renderOrdersTable() {
    $('#ordersTableWrap').innerHTML = `
      <table>
        <thead>
          <tr>
            <th>订单编号 / 客户</th>
            <th>硬件与合约周期</th>
            <th>合计金额</th>
            <th>前端展示收益参数</th>
            <th>PDF 协议存证</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          ${state.orders
            .map((o) => {
              const done = o.pdfs.filter((p) => p.uploaded).length;
              const pillCls = done === o.pdfs.length ? 'teal' : 'amber';
              return `<tr>
                <td><span class="td-strong">${o.orderNo}</span><span class="td-sub">${o.customerName} · ${o.phone}</span></td>
                <td><span class="td-strong">${o.model}</span><span class="td-sub">数量：${o.qty}卡 · 合约周期：${o.periods}期</span></td>
                <td class="td-price">¥${o.totalPrice.toLocaleString('en-US')}</td>
                <td><span>月收益 ¥${o.monthlyEarn.toLocaleString('en-US')} / 总收益 ¥${o.totalEarn.toLocaleString('en-US')}</span><span class="td-sub">回收金额 ¥${o.buyback.toLocaleString('en-US')} · 折旧率 ${o.depr}</span></td>
                <td><span class="pill-soft ${pillCls}">已上传 ${done} / ${o.pdfs.length} 份</span></td>
                <td class="td-actions">
                  <button class="btn-soft-blue sm" data-manage-pdf="${o.orderNo}">编辑 / 上传协议</button>
                  <button class="btn-ghost sm" data-show-qr="${o.orderNo}">领取码</button>
                </td>
              </tr>`;
            })
            .join('')}
        </tbody>
      </table>`;

    $$('[data-manage-pdf]').forEach((b) => b.addEventListener('click', () => openPdfDrawer(b.dataset.managePdf)));
    $$('[data-show-qr]').forEach((b) => {
      b.addEventListener('click', () => {
        $('#qrOrderMeta').textContent = `销售单号：${b.dataset.showQr} · 已生成有效领取码`;
        activateSubtab('sales', 'wizard');
        showToast(`已定位订单 ${b.dataset.showQr} 的领取二维码`);
      });
    });
  }

  function renderInventoryTable() {
    const list = state.inventory.filter((d) => state.invFilter === 'all' || d.state === state.invFilter);
    const labelMap = {
      available: { text: '可售库存', cls: 'blue' },
      sold_pending_claim: { text: '已售待领取', cls: 'amber' },
      bound: { text: '已绑定运行', cls: 'teal' },
    };
    $('#inventoryTableWrap').innerHTML = `
      <table>
        <thead><tr><th>设备编号</th><th>硬件序列号 (SN)</th><th>型号与机房区域</th><th>状态</th><th>归属客户</th></tr></thead>
        <tbody>${list
          .map((d) => {
            const st = labelMap[d.state];
            return `<tr>
              <td class="td-strong">${d.id}</td>
              <td><code>${d.sn}</code></td>
              <td><span>${d.model}</span><span class="td-sub">${d.region}</span></td>
              <td><span class="pill-soft ${st.cls}">${st.text}</span></td>
              <td>${d.owner}</td>
            </tr>`;
          })
          .join('')}</tbody>
      </table>`;
  }

  function renderOpsMonitor() {
    const list = state.devices.filter((d) => (state.opsFilter === 'online' ? d.online : state.opsFilter === 'offline' ? !d.online : true));
    $('#opsTot').textContent = String(state.devices.length);
    $('#opsOn').textContent = String(state.devices.filter((d) => d.online).length);
    $('#opsOff').textContent = String(state.devices.filter((d) => !d.online).length);

    const host = $('#opsMonitorHost');
    if (state.opsViewMode === 'cards') {
      host.innerHTML = `<div class="gpu-cards-grid">${list
        .map((d) => {
          const tPct = d.online ? Math.round((d.temp / 95) * 100) : 0;
          const pPct = d.online ? Math.round((d.power / 450) * 100) : 0;
          const off = d.online ? '' : ' off';
          return `
          <article class="gpu-card">
            <div class="gc-head">
              <div class="gc-title"><i class="gc-dot${off}"></i><span class="gc-name">${d.name}</span><span class="gc-id">${d.id} · ${d.sn}</span></div>
              <span class="pill-soft ${d.online ? 'teal' : 'gray'}">${d.online ? '运行中' : '已离线'}</span>
            </div>
            <div class="gauge-grid-4">
              <div class="g-tile"><div class="g-lbl">显卡温度</div><div class="g-val temp${off}" data-adm="${d.id}:temp">${d.online ? `${d.temp}°C` : '--'}</div><div class="g-track"><div class="g-fill temp${off}" data-admbar="${d.id}:temp" style="width:${tPct}%"></div></div></div>
              <div class="g-tile"><div class="g-lbl">显存使用率</div><div class="g-val vram${off}" data-adm="${d.id}:vram">${d.online ? `${d.vram}%` : '--'}</div><div class="g-track"><div class="g-fill vram${off}" data-admbar="${d.id}:vram" style="width:${d.online ? d.vram : 0}%"></div></div></div>
              <div class="g-tile"><div class="g-lbl">核心负载</div><div class="g-val load${off}" data-adm="${d.id}:load">${d.online ? `${d.load}%` : '--'}</div><div class="g-track"><div class="g-fill load${off}" data-admbar="${d.id}:load" style="width:${d.online ? d.load : 0}%"></div></div></div>
              <div class="g-tile"><div class="g-lbl">实时功耗</div><div class="g-val power${off}" data-adm="${d.id}:power">${d.online ? `${d.power}<small>W</small>` : '--'}</div><div class="g-track"><div class="g-fill power${off}" data-admbar="${d.id}:power" style="width:${pPct}%"></div></div></div>
            </div>
            <div class="gc-meta-row">
              <span>网络峰值 <b data-adm="${d.id}:net">${d.online ? `${d.netPeak} MB/s` : '0 MB/s'}</b></span>
              <span>CUDA <b>${d.cuda}</b></span>
              <span>今日任务 <b>${d.todayTask}</b></span>
              <span>区域 <b>${d.region}</b></span>
            </div>
            <div class="gc-foot">
              <span class="card-sub" style="margin:0">归属客户：${d.owner} · 绑定 ${d.bindDate}</span>
              <div class="td-actions"><button class="btn-soft-blue sm" data-ops-drawer="${d.id}">远程命令 / 日志 / 区间核对</button></div>
            </div>
          </article>`;
        })
        .join('')}</div>`;
    } else {
      host.innerHTML = `<div class="card"><div class="table-wrap"><table>
        <thead><tr><th>设备 / 序列号</th><th>状态</th><th>温度 / 显存 / 负载 / 功耗</th><th>网络 / CUDA</th><th>任务时长 / 区域</th><th>运维操作</th></tr></thead>
        <tbody>${list
          .map(
            (d) => `<tr>
            <td><span class="td-strong">${d.name} (${d.id})</span><span class="td-sub">${d.sn}</span></td>
            <td><span class="pill-soft ${d.online ? 'teal' : 'gray'}">${d.online ? '运行中' : '已离线'}</span></td>
            <td>${d.online ? `${d.temp}°C · ${d.vram}% · ${d.load}% · ${d.power}W` : '--'}</td>
            <td>${d.online ? `${d.netPeak} MB/s` : '0'} / CUDA ${d.cuda}</td>
            <td><span>今日 ${d.todayTask}</span><span class="td-sub">${d.region}</span></td>
            <td><button class="btn-soft-blue sm" data-ops-drawer="${d.id}">诊断 / 命令</button></td>
          </tr>`
          )
          .join('')}</tbody>
      </table></div></div>`;
    }

    $$('[data-ops-drawer]', host).forEach((b) => b.addEventListener('click', () => openDeviceOpsDrawer(b.dataset.opsDrawer)));
  }

  function renderIncidents() {
    $('#incidentTableWrap').innerHTML = `
      <table>
        <thead><tr><th>故障单号 / 设备</th><th>故障窗口（北京时间）</th><th>原因与证据</th><th>状态</th><th>操作</th></tr></thead>
        <tbody>${state.incidents
          .map(
            (inc) => `<tr>
            <td><span class="td-strong">${inc.id}</span><span class="td-sub">${inc.deviceId}</span></td>
            <td>${inc.window}</td>
            <td><span>${inc.reason}</span><span class="td-sub">证据：${inc.ref}</span></td>
            <td><span class="pill-soft ${inc.status === 'resolved' ? 'teal' : 'amber'}">${inc.status === 'resolved' ? '已核对' : '待核对'}</span></td>
            <td>${inc.status === 'pending' ? `<button class="btn-soft-blue sm" data-resolve-inc="${inc.id}">核对在线证据</button>` : '<span class="card-sub">已归档</span>'}</td>
          </tr>`
          )
          .join('')}</tbody>
      </table>`;

    $$('[data-resolve-inc]').forEach((b) => {
      b.addEventListener('click', () => {
        const target = state.incidents.find((x) => x.id === b.dataset.resolveInc);
        if (target) {
          target.status = 'resolved';
          addAudit('核对采集故障窗口并补录有效在线区间', target.id);
          renderIncidents();
          showToast(`故障窗口 ${target.id} 已核对完成，相关分日收益自动重算`);
        }
      });
    });
  }

  function renderFinanceTables() {
    const list = state.redemptions.filter((r) => state.finFilter === 'all' || r.status === state.finFilter);
    $('#financeRedemptionsTable').innerHTML = `
      <table>
        <thead><tr><th>提现单号 / 客户</th><th>申请提现金额（元）</th><th>脱敏收款方式</th><th>状态</th><th>提交时间</th><th>处理</th></tr></thead>
        <tbody>${list
          .map((r) => {
            const st = STATUS_MAP[r.status];
            return `<tr>
              <td><span class="td-strong">${r.id}</span><span class="td-sub">${r.customer} (${r.uid})</span></td>
              <td class="td-blue">¥${r.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
              <td><span>${r.channel}</span><span class="td-sub">${r.maskedAcc}</span></td>
              <td><span class="pill-soft ${st.cls}">${st.text}</span></td>
              <td>${r.time}</td>
              <td><button class="btn-soft-blue sm" data-open-fin="${r.id}">${r.status === 'paid' ? '查看回单' : '审核 / 打款'}</button></td>
            </tr>`;
          })
          .join('')}</tbody>
      </table>`;

    $$('[data-open-fin]').forEach((b) => b.addEventListener('click', () => openFinanceDrawer(b.dataset.openFin)));

    $('#financePayoutsTable').innerHTML = `
      <table>
        <thead><tr><th>客户</th><th>收款类型 / 开户行</th><th>账号（脱敏）</th><th>审核状态</th><th>操作</th></tr></thead>
        <tbody>${state.payoutAccounts
          .map(
            (p) => `<tr>
            <td><span class="td-strong">${p.customer}</span><span class="td-sub">${p.uid} · ${p.updatedAt}</span></td>
            <td><span>${p.type}</span><span class="td-sub">${p.bank}</span></td>
            <td><code>${p.masked}</code></td>
            <td><span class="pill-soft ${p.status === 'approved' ? 'teal' : 'amber'}">${p.status === 'approved' ? '已认证' : '待核验'}</span></td>
            <td class="td-actions">
              ${p.status === 'pending'
                ? `<button class="btn-primary sm" data-pa-approve="${p.id}">核验通过</button><button class="btn-danger-soft" data-pa-reject="${p.id}">驳回补正</button>`
                : '<span class="card-sub">客户端已显示「已认证」</span>'}
            </td>
          </tr>`
          )
          .join('')}</tbody>
      </table>`;

    $$('[data-pa-approve]').forEach((b) => {
      b.addEventListener('click', () => {
        const p = state.payoutAccounts.find((x) => x.id === b.dataset.paApprove);
        if (p) {
          p.status = 'approved';
          addAudit('核验通过客户收款账户资料', `${p.customer} (${p.uid})`);
          renderFinanceTables();
          renderDashboardTodos();
          showToast(`已核验通过 ${p.customer} 的收款账户`);
        }
      });
    });
    $$('[data-pa-reject]').forEach((b) => b.addEventListener('click', () => showToast('已发送公开补正说明并通知客户重新提交')));
  }

  function renderCustomers() {
    $('#customerDirectoryList').innerHTML = state.customers
      .map(
        (c) => `
      <button class="cust-item ${c.id === state.selectedCustomerId ? 'active' : ''}" data-sel-cust="${c.id}">
        <div><strong>${c.name}</strong><span>${c.phone} · ${c.id}</span></div>
        <span class="pill-soft blue">${c.devicesCount} 台</span>
      </button>`
      )
      .join('');

    $$('[data-sel-cust]').forEach((b) => {
      b.addEventListener('click', () => {
        state.selectedCustomerId = b.dataset.selCust;
        renderCustomers();
      });
    });

    const cur = state.customers.find((c) => c.id === state.selectedCustomerId) || state.customers[0];
    $('#customerDetailPane').innerHTML = `
      <div class="card-head">
        <div>
          <h2>${cur.name}（${cur.id}）</h2>
          <span class="card-sub">手机号：${cur.phone} · ${cur.wechatLinked ? '已关联微信小程序' : '未关联微信'} · 身份：${cur.level} · 推荐人：${cur.referrer}</span>
        </div>
        <button class="btn-soft-blue sm" id="quickMsgCustBtn">发站内消息</button>
      </div>

      <div class="ledger-3">
        <div class="ledger-box"><span>累计收益（元）</span><strong>¥${cur.totalYuan.toLocaleString('en-US', { minimumFractionDigits: 2 })}</strong></div>
        <div class="ledger-box"><span>设备静态收益（元）</span><strong>¥${cur.staticYuan.toLocaleString('en-US', { minimumFractionDigits: 2 })}</strong></div>
        <div class="ledger-box"><span>推荐动态收益（元）</span><strong>¥${cur.dynamicYuan.toLocaleString('en-US', { minimumFractionDigits: 2 })}</strong></div>
      </div>

      <div class="form-grid-2">
        <div class="rule-box">
          <div class="rb-head"><strong>账户余额状态</strong><span class="pill-soft teal">正常</span></div>
          <div class="fs-item"><span>可提现金额</span><strong>¥${cur.availYuan.toLocaleString('en-US', { minimumFractionDigits: 2 })}</strong></div>
          <div class="fs-item"><span>待释放金额</span><strong>¥${cur.pendingYuan.toLocaleString('en-US', { minimumFractionDigits: 2 })}</strong></div>
          <div class="fs-item"><span>推荐团队人数</span><strong>${cur.teamCount} 人</strong></div>
        </div>
        <div class="rule-box">
          <div class="rb-head"><strong>设备与订单联动</strong><span class="pill-soft blue">${cur.devicesCount} 台</span></div>
          <div class="fs-item"><span>本人购机订单</span><strong>${cur.ordersCount} 笔</strong></div>
          <div class="fs-item"><span>已绑定算力设备</span><strong>${cur.devicesCount} 台</strong></div>
          <div class="fs-item"><span>快速操作</span><button class="link-btn" id="jumpCustOrders">查看订单合同 ›</button></div>
        </div>
      </div>`;

    $('#quickMsgCustBtn')?.addEventListener('click', () => {
      $('#msgUid').value = cur.id;
      switchView('governance', 'messages');
    });
    $('#jumpCustOrders')?.addEventListener('click', () => switchView('sales', 'orders'));

    $('#promotionsTableWrap').innerHTML = `
      <table>
        <thead><tr><th>候选客户</th><th>目标级别</th><th>直推业绩</th><th>团队达标情况</th><th>状态</th><th>人工审核</th></tr></thead>
        <tbody>${state.promotions
          .map(
            (pr) => `<tr>
            <td><span class="td-strong">${pr.customer}</span><span class="td-sub">${pr.uid}</span></td>
            <td><span class="pill-soft blue">${pr.targetLevel}</span></td>
            <td class="td-strong">${pr.directSales}</td>
            <td>${pr.teamDevices}</td>
            <td><span class="pill-soft ${pr.status === 'approved' ? 'teal' : 'amber'}">${pr.status === 'approved' ? '已批准' : '待人工审核'}</span></td>
            <td class="td-actions">
              ${pr.status === 'pending'
                ? `<button class="btn-primary sm" data-promo-ok="${pr.id}">批准晋升</button><button class="btn-danger-soft" data-promo-no="${pr.id}">驳回</button>`
                : '<span class="card-sub">已生效</span>'}
            </td>
          </tr>`
          )
          .join('')}</tbody>
      </table>`;

    $$('[data-promo-ok]').forEach((b) => {
      b.addEventListener('click', () => {
        const pr = state.promotions.find((x) => x.id === b.dataset.promoOk);
        if (pr) {
          pr.status = 'approved';
          addAudit('批准代理晋升资格', `${pr.customer} -> ${pr.targetLevel}`);
          renderCustomers();
          renderDashboardTodos();
          showToast(`已批准 ${pr.customer} 晋升为 ${pr.targetLevel}`);
        }
      });
    });
    $$('[data-promo-no]').forEach((b) => b.addEventListener('click', () => showToast('已记录驳回理由与公开补正说明')));
  }

  /* ==================== CMS: TUTORIALS & AGREEMENTS ==================== */
  function renderCmsEditors() {
    $('#cmsTutTitle').value = state.cms.tutorialTitle || '新人教程';
    $('#cmsTutList').innerHTML = state.cms.tutorials
      .map(
        (t, idx) => `
      <div class="rule-box" data-tut-idx="${idx}">
        <div class="rb-head">
          <strong>步骤 ${String(idx + 1).padStart(2, '0')}</strong>
          <button class="btn-danger-soft" data-del-tut="${idx}" type="button">删除此步</button>
        </div>
        <div class="field"><label>步骤标题名称</label><input type="text" class="cms-tut-t" value="${t.title}" /></div>
        <div class="field"><label>步骤详细内容</label><textarea class="cms-tut-c" rows="2">${t.content}</textarea></div>
      </div>`
      )
      .join('');

    $$('[data-del-tut]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.cms.tutorials.length <= 1) return showToast('至少保留 1 条新人教程');
        state.cms.tutorials.splice(Number(btn.dataset.delTut), 1);
        renderCmsEditors();
      });
    });

    const a = state.cms.platformAgreement;
    $('#cmsAgrTitle').value = a.title;
    $('#cmsAgrNo').value = a.no || '';
    $('#cmsAgrBody').value = a.content || '';

    $('#cmsContractList').innerHTML = state.cms.contracts
      .map(
        (c, idx) => `
      <div class="rule-box" data-con-idx="${idx}">
        <div class="rb-head">
          <strong>协议 #${idx + 1}</strong>
          <div class="inline-row">
            <button class="btn-soft-blue sm" data-up-con="${idx}" type="button">${c.file ? '替换 PDF' : '上传 PDF'}</button>
            <button class="btn-danger-soft" data-del-con="${idx}" type="button">删除</button>
          </div>
        </div>
        <div class="field"><label>协议显示名称（客户端卡片标题）</label><input type="text" class="cms-con-t" value="${c.title}" /></div>
        <div class="field"><label>协议正文摘要 / 补充说明</label><textarea class="cms-con-s" rows="2">${c.summary || ''}</textarea></div>
        <span class="card-sub">当前附件：${c.file || '未上传 PDF，点击上方按钮上传'}</span>
      </div>`
      )
      .join('');

    $$('[data-del-con]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cms.contracts.splice(Number(btn.dataset.delCon), 1);
        renderCmsEditors();
      });
    });

    $$('[data-up-con]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.upCon);
        const item = state.cms.contracts[i];
        item.file = `CUSTOM-CONTRACT-${i + 1}-SIGNED.pdf`;
        item.uploaded = true;
        persistCms();
        renderCmsEditors();
        showToast(`已为「${item.title}」上传盖章 PDF 附件`);
      });
    });
  }

  function renderGovernanceExtras() {
    $('#entitlementsTable').innerHTML = `
      <table>
        <thead><tr><th>权益号 / 客户</th><th>生效规则</th><th>周期</th><th>操作</th></tr></thead>
        <tbody>${state.entitlements
          .map(
            (e) => `<tr>
            <td><span class="td-strong">${e.id}</span><span class="td-sub">${e.customer}</span></td>
            <td>${e.rule}</td>
            <td>${e.remain}</td>
            <td><button class="btn-soft-blue sm" data-ent-sim="${e.id}">试算调整</button></td>
          </tr>`
          )
          .join('')}</tbody>
      </table>`;

    $$('[data-ent-sim]').forEach((b) => b.addEventListener('click', () => showToast(`已生成 ${b.dataset.entSim} 未来收益影响试算报告`)));

    $('#pendingRewardsTable').innerHTML = `
      <table>
        <thead><tr><th>原销售单号</th><th>成交额与推荐快照</th><th>操作</th></tr></thead>
        <tbody>${state.pendingRewards
          .map(
            (pr) => `<tr>
            <td><span class="td-strong">${pr.saleId}</span><span class="td-sub">买方 ${pr.buyer}</span></td>
            <td><span>${pr.amount}</span><span class="td-sub">${pr.snapshot}</span></td>
            <td><button class="btn-primary sm" data-pr-ok="${pr.saleId}">试算并补批</button></td>
          </tr>`
          )
          .join('')}</tbody>
      </table>`;

    $$('[data-pr-ok]').forEach((b) => {
      b.addEventListener('click', () => {
        addAudit('完成成交待配置动态收益补批', b.dataset.prOk);
        showToast(`订单 ${b.dataset.prOk} 推荐动态收益补批已通过`);
      });
    });

    renderReportTable();
    renderAuditLogs();
  }

  function renderReportTable() {
    const tables = {
      daily: {
        head: ['业务日', '在线算力机', '设备静态收益（元）', '推荐动态收益（元）', '当日总发放（元）'],
        rows: [
          ['2026-12-07', '4 台', '¥901.82', '¥122.98', '¥1,024.80'],
          ['2026-12-06', '4 台', '¥868.99', '¥122.98', '¥991.97'],
          ['2026-12-05', '5 台', '¥896.20', '¥122.22', '¥1,018.42'],
        ],
      },
      sales: {
        head: ['订单编号', '客户', '配置', '成交总额', '状态'],
        rows: state.orders.map((o) => [o.orderNo, o.customerName, `${o.model} × ${o.qty}卡`, `¥${o.totalPrice.toLocaleString('en-US')}`, o.status]),
      },
      rewards: {
        head: ['日期', '受益人', '动态收益类型', '发放金额（元）', '状态'],
        rows: [
          ['2026-12-07', 'C00001005', '直推奖励', '¥78.40', '已入账'],
          ['2026-12-07', 'C00001005', '区代团队奖励', '¥44.58', '已入账'],
        ],
      },
      redemptions: {
        head: ['提现单号', '客户', '提现金额（元）', '状态', '提交时间'],
        rows: state.redemptions.map((r) => [r.id, r.customer, `¥${r.amount.toFixed(2)}`, STATUS_MAP[r.status].text, r.time]),
      },
    };
    const cur = tables[state.reportKind] || tables.daily;
    $('#reportTableWrap').innerHTML = `<table>
      <thead><tr>${cur.head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${cur.rows.map((row) => `<tr>${row.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>`;
  }

  function renderAuditLogs() {
    $('#auditLogTable').innerHTML = `<table>
      <thead><tr><th>操作时间（北京时间）</th><th>操作人</th><th>动作</th><th>关联对象</th></tr></thead>
      <tbody>${state.auditLogs
        .slice(0, 8)
        .map((a) => `<tr><td>${a.time}</td><td class="td-strong">${a.actor}</td><td>${a.action}</td><td>${a.target}</td></tr>`)
        .join('')}</tbody>
    </table>`;
  }

  /* ==================== DRAWERS ==================== */
  function openDrawer(title, sub, html) {
    $('#drawerTitle').textContent = title;
    $('#drawerSub').textContent = sub;
    $('#drawerBody').innerHTML = html;
    $('#drawerMask').classList.add('open');
  }

  function closeDrawer() {
    $('#drawerMask').classList.remove('open');
  }

  function openPdfDrawer(orderNo) {
    const o = state.orders.find((x) => x.orderNo === orderNo);
    if (!o) return;
    const html = `
      <div class="sim-output" style="margin-top:0">
        支持客户<b>自定义每一份协议的名称、新增协议项、上传替换 PDF</b>，保存后实时同步到客户端「设备详情 → 合同协议」。
      </div>
      <div id="drawerPdfList" class="form-stack">
        ${o.pdfs
          .map(
            (p, idx) => `
          <div class="pdf-slot" style="flex-direction:column;align-items:stretch;gap:8px">
            <div class="inline-row">
              <span class="pdf-ico">PDF</span>
              <div class="field" style="flex:1">
                <label>自定义协议名称</label>
                <input type="text" class="drw-pdf-name" data-idx="${idx}" value="${p.name}" />
              </div>
              <button class="btn-soft-blue sm" data-upload-pdf="${o.orderNo}:${idx}">${p.uploaded ? '替换 PDF' : '上传 PDF'}</button>
            </div>
            <span class="card-sub">${p.uploaded ? `已上传：${p.file}（${p.time}）` : '尚未上传 PDF 合同文件'}</span>
          </div>`
          )
          .join('')}
      </div>
      <div class="inline-row">
        <button class="btn-soft-blue" id="drawerAddPdfBtn" type="button">+ 新增自定义协议</button>
        <button class="btn-primary" id="drawerSavePdfBtn" type="button" style="flex:1">保存协议名称并同步客户端</button>
      </div>
      <a class="btn-ghost" style="text-align:center" href="./client-design.html?screen=detail-contracts" target="_blank" rel="noopener">打开客户端合同页预览效果 ↗</a>
    `;
    openDrawer(`订单协议与 PDF 管理 · ${o.orderNo}`, `${o.customerName} · ${o.model} × ${o.qty}卡（${o.periods}期）`, html);

    $$('[data-upload-pdf]', $('#drawerBody')).forEach((btn) => {
      btn.addEventListener('click', () => {
        const [ord, idxStr] = btn.dataset.uploadPdf.split(':');
        const targetOrder = state.orders.find((x) => x.orderNo === ord);
        const pdf = targetOrder?.pdfs[Number(idxStr)];
        if (pdf) {
          pdf.uploaded = true;
          pdf.file = `${ord}-DOC${Number(idxStr) + 1}-SIGNED.pdf`;
          pdf.time = '2026-12-07 17:58';
          addAudit('上传并同步订单 PDF 协议', `${ord} · ${pdf.name}`);
          renderOrdersTable();
          openPdfDrawer(ord);
          showToast(`已上传《${pdf.name}》`);
        }
      });
    });

    $('#drawerAddPdfBtn')?.addEventListener('click', () => {
      o.pdfs.push({ id: `custom_${Date.now()}`, name: '补充托管协议（可改名）', file: '', uploaded: false, time: '' });
      openPdfDrawer(o.orderNo);
    });

    $('#drawerSavePdfBtn')?.addEventListener('click', () => {
      $$('.drw-pdf-name', $('#drawerBody')).forEach((inp) => {
        const idx = Number(inp.dataset.idx);
        if (o.pdfs[idx]) o.pdfs[idx].name = inp.value.trim() || o.pdfs[idx].name;
      });
      if (o.orderNo === '20260810163011083') {
        state.cms.contracts = o.pdfs.map((p, i) => ({
          id: p.id || `c${i + 1}`,
          title: p.name,
          no: `${o.orderNo}-${i + 1}`,
          signDate: o.bindDate,
          file: p.file,
          uploaded: p.uploaded,
          summary: state.cms.contracts[i]?.summary || `订单 ${o.orderNo} 专属电子协议附件（后台自定义名称与 PDF）。`,
        }));
        persistCms();
        renderCmsEditors();
      }
      addAudit('修改订单协议名称并同步客户端', o.orderNo);
      renderOrdersTable();
      showToast('协议名称与附件已保存，客户端实时同步');
    });
  }

  function openDeviceOpsDrawer(devId) {
    const d = state.devices.find((x) => x.id === devId);
    if (!d) return;
    const html = `
      <div class="rule-box">
        <div class="rb-head"><strong>有效在线区间与分日核对（近 24 小时）</strong><span class="pill-soft teal">心跳连续</span></div>
        <div class="fs-item"><span>今日计息在线区间</span><strong>00:00:00 ~ 19:05:18（${d.todayTask}）</strong></div>
        <div class="fs-item"><span>昨日计息在线区间</span><strong>22:10:00 ~ 23:59:59（${d.yesterdayTask}）</strong></div>
      </div>
      <div class="rule-box">
        <div class="rb-head"><strong>远程下发运维命令</strong><span class="card-sub" style="margin:0">安全签名下发至 device-agent</span></div>
        <div class="field"><label>命令类型</label><select id="cmdKind"><option value="diagnose">诊断（diagnose · 采集显卡与网络状态）</option><option value="restart_agent">重启采集代理（restart_agent）</option><option value="update_agent">升级采集代理（update_agent）</option></select></div>
        <div class="field"><label>命令到期时间（北京时间）</label><input type="datetime-local" value="2026-12-07T20:00" /></div>
        <button class="btn-primary" id="dispatchCmdBtn" type="button">确认下发远程命令</button>
      </div>
      <div class="rule-box">
        <div class="rb-head"><strong>设备最近遥测与回执日志</strong></div>
        <pre class="log-pre">[17:55:10] heartbeat ok | gpu_temp=${d.temp}C vram=${d.vram}% load=${d.load}% pwr=${d.power}W
[17:54:40] nvidia-smi telemetry pushed -> net_peak=${d.netPeak}MB/s cuda=${d.cuda}
[17:20:02] command receipt #CMD-402 (diagnose) -> status=SUCCESS exit=0</pre>
      </div>`;

    openDrawer(`设备运维控制台 · ${d.name} (${d.id})`, `序列号 ${d.sn} · 机房 ${d.region}`, html);
    $('#dispatchCmdBtn')?.addEventListener('click', () => {
      const cmd = $('#cmdKind').value;
      addAudit(`下发远程运维命令 ${cmd}`, `${d.id} (${d.sn})`);
      showToast(`已向 ${d.id} 下发命令 ${cmd}，等待 Agent 回执`);
    });
  }

  function openFinanceDrawer(redId) {
    const r = state.redemptions.find((x) => x.id === redId);
    if (!r) return;
    const st = STATUS_MAP[r.status];
    const html = `
      <div class="rule-box">
        <div class="rb-head"><strong>提现申请单概览</strong><span class="pill-soft ${st.cls}">${st.text}</span></div>
        <div class="fs-item"><span>申请客户</span><strong>${r.customer} (${r.uid})</strong></div>
        <div class="fs-item"><span>申请提现金额</span><strong class="td-blue">¥${r.amount.toFixed(2)}</strong></div>
        <div class="fs-item"><span>收款方式（脱敏）</span><strong>${r.maskedAcc}</strong></div>
        <div id="sensitiveRevealBox" style="display:none;padding:10px;border-radius:8px;background:#fff7ed;border:1px solid #fed7aa;font-size:12.5px">
          <b>完整敏感收款资料（已自动记入审计日志）：</b><br/>${r.fullAcc}
        </div>
        <button class="btn-soft-blue sm" id="revealSensitiveBtn" type="button">查阅完整收款资料（记录审计）</button>
      </div>
      <form id="finDecisionForm" class="form-stack">
        <div class="field">
          <label>处理动作</label>
          <select id="finAction">
            <option value="awaiting_payment">审核通过 → 进入待打款</option>
            <option value="paid">登记线下打款完成（填写凭证）</option>
            <option value="reconciling">标记付款待确认（领取核对）</option>
            <option value="rejected">驳回申请并退回余额</option>
          </select>
        </div>
        <div class="form-grid-2">
          <div class="field"><label>实际付款金额（元）</label><input type="number" step="0.01" id="finPaidAmt" value="${r.amount.toFixed(2)}" /></div>
          <div class="field"><label>人工付款凭证 / 银行回单号</label><input type="text" id="finRef" placeholder="如：CMB-20261207-77412" /></div>
        </div>
        <div class="field"><label>内部处理理由（仅后台可见）</label><textarea id="finReason" rows="2" placeholder="如：已核对银行回单金额与收款人一致" required></textarea></div>
        <div class="field"><label>公开补正说明（驳回时申请人可见）</label><textarea id="finPublic" rows="2" placeholder="仅驳回时填写，提示客户下一步补正动作"></textarea></div>
        <button class="btn-primary" type="submit">登记财务处理结果</button>
      </form>`;

    openDrawer(`财务审核与打款 · ${r.id}`, `${r.customer} · 提交于 ${r.time}`, html);
    $('#revealSensitiveBtn')?.addEventListener('click', () => {
      $('#sensitiveRevealBox').style.display = 'block';
      addAudit('查阅完整敏感收款账户资料', `${r.id} · ${r.uid}`);
      showToast('已展开完整收款信息，并写入财务审计日志');
    });
    $('#finDecisionForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const nextSt = $('#finAction').value;
      r.status = nextSt;
      addAudit(`财务处理状态变更为「${STATUS_MAP[nextSt].text}」`, `${r.id} · ¥${r.amount.toFixed(2)}`);
      renderFinanceTables();
      renderDashboardTodos();
      closeDrawer();
      showToast(`提现单 ${r.id} 已更新为「${STATUS_MAP[nextSt].text}」`);
    });
  }

  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  function tickAdminTelemetry() {
    let tSum = 0, lSum = 0, cnt = 0;
    state.devices.forEach((d) => {
      if (!d.online) return;
      d.temp = clamp(d.temp + Math.round((Math.random() - 0.5) * 2), 46, 65);
      d.vram = clamp(d.vram + Math.round((Math.random() - 0.5) * 4), 38, 68);
      d.load = clamp(d.load + Math.round((Math.random() - 0.5) * 6), 70, 95);
      d.power = clamp(d.power + Math.round((Math.random() - 0.5) * 14), 160, 240);
      d.netPeak = clamp(d.netPeak + Math.round((Math.random() - 0.5) * 32), 640, 950);
      tSum += d.temp; lSum += d.load; cnt += 1;

      const setText = (k, val) => { const el = $(`[data-adm="${d.id}:${k}"]`); if (el) el.textContent = val; };
      setText('temp', `${d.temp}°C`); setText('vram', `${d.vram}%`); setText('load', `${d.load}%`); setText('net', `${d.netPeak} MB/s`);
      const pEl = $(`[data-adm="${d.id}:power"]`);
      if (pEl) pEl.innerHTML = `${d.power}<small>W</small>`;
      const setW = (k, pct) => { const el = $(`[data-admbar="${d.id}:${k}"]`); if (el) el.style.width = `${pct}%`; };
      setW('temp', Math.round((d.temp / 95) * 100)); setW('vram', d.vram); setW('load', d.load); setW('power', Math.round((d.power / 450) * 100));
    });
    if (cnt && $('#dashAvgTemp')) {
      $('#dashAvgTemp').textContent = `${(tSum / cnt).toFixed(1)}°C`;
      $('#dashAvgLoad').textContent = `${(lSum / cnt).toFixed(1)}%`;
    }
  }

  function initEvents() {
    $$('.nav-item').forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.view)));
    $$('[data-goto]').forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.goto)));
    $$('.subtabs').forEach((bar) => {
      const group = bar.dataset.subtabGroup;
      $$('.subtab', bar).forEach((b) => b.addEventListener('click', () => activateSubtab(group, b.dataset.subtab)));
    });

    $('#roleSwitcher')?.addEventListener('change', (e) => applyRole(e.target.value));
    $('#mobileMenuBtn')?.addEventListener('click', () => $('#sidebar').classList.toggle('mobile-open'));
    $('#quickSaleBtn')?.addEventListener('click', () => switchView('sales', 'wizard'));
    $('#openNewOrderBtn')?.addEventListener('click', () => activateSubtab('sales', 'wizard'));
    $('#refreshDashBtn')?.addEventListener('click', () => showToast('经营数据与 GPU 实时遥测已刷新'));

    $('#globalSearchBtn')?.addEventListener('click', () => {
      const kind = $('#globalSearchKind').value;
      const val = ($('#globalSearchInput').value || '').trim();
      if (kind === 'device') switchView('devices', 'monitor');
      else if (kind === 'order') switchView('sales', 'orders');
      else switchView('customers', 'directory');
      showToast(val ? `已为您定位「${val}」关联记录` : '已切换至对应模块');
    });

    $$('#trendToggle .seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        $$('#trendToggle .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
        state.trendMode = b.dataset.trend;
        renderTrendChart();
      });
    });

    $('#wizLookupBtn')?.addEventListener('click', () => {
      const p = ($('#wizPhone').value || '').trim();
      $('#wizBuyerResult').textContent = `已核实：手机号 ${p || '13800138005'} 对应客户 C00001005（已通过实名与手机校验）`;
      showToast('买方账号核实成功');
    });

    $('#saleWizardForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const orderNo = `20261207${Math.floor(100000000 + Math.random() * 899999999)}`;
      const devId = $('#wizDeviceSelect').value;
      state.orders.unshift({
        orderNo, customerName: '软江图灵体验账号', customerId: 'C00001005', phone: $('#wizPhone').value,
        model: $('#wizModel').value, qty: Number($('#wizQty').value) || 26, periods: Number($('#wizPeriods').value) || 18,
        totalPrice: Number($('#wizAmount').value) || 874120, monthlyEarn: Number($('#wizMonthly').value) || 29759.16,
        totalEarn: Number($('#wizTotalRev').value) || 535665, buyback: Number($('#wizBuyback').value) || 609700,
        depr: $('#wizDepr').value || '7折', status: '待传合同', bindDate: '2026-12-07',
        pdfs: state.cms.contracts.map((c, idx) => ({ id: `n${idx}`, name: c.title, file: '', uploaded: false, time: '' })),
      });
      $('#qrOrderMeta').textContent = `销售单号：${orderNo} · ${devId}`;
      $('#qrClaimToken').textContent = `CLAIM-${devId}-${orderNo.slice(-4)}`;
      addAudit('核实成交并生成设备领取二维码', `${orderNo} · ${devId}`);
      renderOrdersTable();
      renderDashboardTodos();
      showToast(`订单 ${orderNo} 成交确认，右侧已刷新专属领取二维码`);
    });

    $('#copyQrBtn')?.addEventListener('click', () => showToast(`已复制领取口令：${$('#qrClaimToken').textContent}`));
    $('#saveQrBtn')?.addEventListener('click', () => showToast('领取二维码图片已保存，可直接微信转发给客户扫码绑定'));

    $('#registerDevForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#regCode').value.trim().toUpperCase();
      state.inventory.unshift({ id, sn: $('#regSn').value.trim().toUpperCase(), model: $('#regModel').value.trim(), region: $('#regRegion').value.trim(), state: 'available', owner: '-' });
      addAudit('登记新算力设备入库', id);
      $('#regCode').value = ''; $('#regSn').value = '';
      renderInventoryTable();
      showToast(`设备 ${id} 已入库`);
    });

    $('#invStateFilter')?.addEventListener('change', (e) => { state.invFilter = e.target.value; renderInventoryTable(); });
    $('#opsFilterState')?.addEventListener('change', (e) => { state.opsFilter = e.target.value; renderOpsMonitor(); });
    $$('#opsViewToggle .seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        $$('#opsViewToggle .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
        state.opsViewMode = b.dataset.mode;
        renderOpsMonitor();
      });
    });

    $('#incidentForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = `INC-20261207-0${state.incidents.length + 1}`;
      state.incidents.unshift({ id, deviceId: $('#incDev').value.trim(), window: `${$('#incStart').value.replace('T', ' ')} ~ ${$('#incEnd').value.replace('T', ' ')}`, reason: $('#incReason').value.trim() || '平台采集心跳中断', ref: $('#incRef').value.trim(), status: 'pending' });
      addAudit('登记平台采集故障窗口', `${id} · ${$('#incDev').value.trim()}`);
      renderIncidents();
      showToast(`已登记故障窗口 ${id}`);
    });

    $$('#finStatusFilter .seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        $$('#finStatusFilter .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
        state.finFilter = b.dataset.st;
        renderFinanceTables();
      });
    });

    // CMS Tutorial & Agreement handlers
    $('#addTutStepBtn')?.addEventListener('click', () => {
      state.cms.tutorials.push({ id: `t_${Date.now()}`, title: '新教程步骤（点击编辑标题）', content: '请在此输入引导客户的详细步骤内容...' });
      renderCmsEditors();
    });
    $('#saveTutBtn')?.addEventListener('click', () => {
      state.cms.tutorialTitle = $('#cmsTutTitle').value.trim() || '新人教程';
      const boxes = $$('#cmsTutList [data-tut-idx]');
      state.cms.tutorials = boxes.map((box, idx) => ({
        id: `t_${idx}`,
        title: $('.cms-tut-t', box).value.trim() || `步骤 ${idx + 1}`,
        content: $('.cms-tut-c', box).value.trim() || '',
      }));
      persistCms();
      addAudit('更新客户端新人教程内容', state.cms.tutorialTitle);
      showToast('新人教程已保存，客户端刷新即同步生效');
    });

    $('#savePlatformAgrBtn')?.addEventListener('click', () => {
      state.cms.platformAgreement = {
        title: $('#cmsAgrTitle').value.trim() || '用户服务协议与隐私政策',
        no: $('#cmsAgrNo').value.trim(),
        updatedAt: '2026-12-07',
        content: $('#cmsAgrBody').value.trim(),
      };
      persistCms();
      addAudit('更新平台通用协议名称与正文', state.cms.platformAgreement.title);
      showToast('平台协议已保存，客户端「设置」页同步更新');
    });
    $('#uploadPlatformPdfBtn')?.addEventListener('click', () => {
      $('#platformPdfHint').textContent = '已上传盖章 PDF：RJTL-PLATFORM-AGREEMENT-2026.pdf';
      showToast('平台协议 PDF 盖章件上传成功');
    });

    $('#addContractTplBtn')?.addEventListener('click', () => {
      state.cms.contracts.push({ id: `c_${Date.now()}`, title: '新增自定义托管协议（可改名）', no: 'RJTL-NEW-01', signDate: '2026-12-07', file: '', uploaded: false, summary: '在此填写协议摘要或上传 PDF 附件。' });
      renderCmsEditors();
    });
    $('#saveContractsBtn')?.addEventListener('click', () => {
      const boxes = $$('#cmsContractList [data-con-idx]');
      state.cms.contracts = boxes.map((box, idx) => ({
        ...state.cms.contracts[idx],
        title: $('.cms-con-t', box).value.trim() || `协议 #${idx + 1}`,
        summary: $('.cms-con-s', box).value.trim(),
      }));
      if (state.orders[0]) {
        state.orders[0].pdfs = state.cms.contracts.map((c) => ({ id: c.id, name: c.title, file: c.file || '已归档.pdf', uploaded: true, time: '2026-12-07 18:00' }));
      }
      persistCms();
      renderOrdersTable();
      addAudit('保存自定义订单协议名称与正文', `${state.cms.contracts.length} 份协议`);
      showToast('协议名称与内容已保存，客户端「合同协议」同步生效');
    });

    $('#runRuleSimBtn')?.addEventListener('click', () => {
      const price = Number($('#simPrice').value) || 874120;
      const mul = Number($('#rStaticMul').value) || 1.6;
      const dr = Number($('#rDirectRate').value) || 8;
      const dist = Number($('#rDistRate').value) || 4;
      $('#ruleSimOutput').innerHTML = `试算结果（纯金额）：按成交价 <b>¥${price.toLocaleString('en-US')}</b>，设备静态收益总额 <b>¥${Math.round(price * mul).toLocaleString('en-US')}</b>、直推动态收益 <b>¥${((price * dr) / 100).toLocaleString('en-US', { minimumFractionDigits: 2 })}</b>、区代动态收益 <b>¥${((price * dist) / 100).toLocaleString('en-US', { minimumFractionDigits: 2 })}</b>。`;
      showToast('逐人试算完成，可确认定时发布');
    });
    $('#publishRuleBtn')?.addEventListener('click', () => {
      addAudit('定时发布收益分配规则版本', 'v2026.12.10');
      showToast('新收益规则 v2026.12.10 已加入定时发布队列');
    });

    $('#adminMsgForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      addAudit('发送站内消息', `${$('#msgUid').value} · ${$('#msgTitle').value}`);
      $('#msgTitle').value = ''; $('#msgBody').value = '';
      showToast('站内消息已发送至客户账号');
    });

    $('#reportKindSelect')?.addEventListener('change', (e) => { state.reportKind = e.target.value; renderReportTable(); });
    $('#exportCsvBtn')?.addEventListener('click', () => { addAudit('导出业务报表 CSV', state.reportKind); showToast('CSV 报表已生成并开始下载'); });

    $('#drawerClose')?.addEventListener('click', closeDrawer);
    $('#drawerMask')?.addEventListener('click', (e) => { if (e.target === $('#drawerMask')) closeDrawer(); });
  }

  window.__rjtlAdminDesign = { switchView, activateSubtab, openPdfDrawer, openFinanceDrawer, openDeviceOpsDrawer, applyRole };

  renderTrendChart();
  renderDashboardTodos();
  renderOrdersTable();
  renderInventoryTable();
  renderOpsMonitor();
  renderIncidents();
  renderFinanceTables();
  renderCustomers();
  renderCmsEditors();
  renderGovernanceExtras();
  initEvents();

  if (!new URLSearchParams(window.location.search).has('static')) {
    setInterval(tickAdminTelemetry, 2200);
  }
})();
