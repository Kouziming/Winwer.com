/* ============================================================
   Winwer 官网 · 共享逻辑
   账号 / 黑金卡 / 余额 / 下单 / 物流 / 充值 / 后台
   ============================================================ */
(function (global) {
  'use strict';

  /* ---------------- 账号名单（姓名 + 密码） ---------------- */
  var ACCOUNTS = [
    { name: '寇梓茗', pwd: '10001', admin: true },
    { name: '刘禹辰', pwd: '10002', admin: true },
    { name: '张漪轩', pwd: '10003', admin: false },
    { name: '李云朗', pwd: '10004', admin: false }
  ];

  /* ---------------- 产品目录 ---------------- */
  var PRODUCTS = [
    {
      id: 'winwer-68', name: 'Winwer 68 Pro', full: 'Winwer 68 Pro & Pro Max',
      tagline: '境界，再突破。', desc: '突破性折叠设计，6.3 / 6.9 英寸',
      price: 13999, cat: 'phone', badge: '全新',
      img: 'Picture/hero_iphone_family__be5jkzxszb1e_small.jpg', zoom: 1.55,
      colors: [{ name: '勃艮第红', hex: '#6d2a34' }, { name: '砂岩金', hex: '#d8c9a3' }],
      storages: [{ size: '256GB', add: 0 }, { size: '512GB', add: 2000 }, { size: '1TB', add: 4000 }, { size: '2TB', add: 7000 }]
    },
    {
      id: 'winwer-alpha', name: 'Winwer α', full: 'Winwer α',
      tagline: '轻巧折叠，随手展开。', desc: '7.6 英寸内屏，一手掌握',
      price: 17999, cat: 'phone', badge: '全新',
      img: 'Picture/hero_startframe__fcol1x2us8i2_small.jpg', zoom: 1.32,
      colors: [{ name: '深空黑色', hex: '#2c2c2e' }, { name: '星光色', hex: '#f2f2f2' }],
      storages: [{ size: '256GB', add: 0 }, { size: '512GB', add: 2000 }, { size: '1TB', add: 4000 }, { size: '2TB', add: 7000 }]
    },
    {
      id: 'winwer-phone-pro', name: 'Winwer Pro', full: 'Winwer Pro',
      tagline: '强得很。', desc: '6.3 英寸超视网膜 XDR，三摄',
      price: 15999, cat: 'phone', badge: '全新',
      img: 'Picture/apple/iphone18pro.jpg', zoom: 1, cover: true,
      colors: [{ name: '深樱桃色', hex: '#5c1f2b' }, { name: '钛金属色', hex: '#8f8b86' }],
      storages: [{ size: '256GB', add: 0 }, { size: '512GB', add: 2000 }, { size: '1TB', add: 4000 }]
    },
    {
      id: 'winwer-phone-air', name: 'Winwer Air', full: 'Winwer Air',
      tagline: '薄，出乎意料。', desc: '5.6 毫米机身，轻盈到底',
      price: 6999, cat: 'phone', badge: '',
      img: 'Picture/apple/iphoneair.jpg', zoom: 1, cover: true,
      colors: [{ name: '天蓝色', hex: '#bcd3e6' }, { name: '银色', hex: '#e6e6e6' }],
      storages: [{ size: '128GB', add: 0 }, { size: '256GB', add: 1000 }, { size: '512GB', add: 3000 }]
    },
    {
      id: 'winwer-macbook', name: 'Winwer Mac book Ultra XDR', full: 'Winwer Mac book Ultra XDR',
      tagline: '超强性能，极致轻薄。', desc: '14 英寸 XDR 屏，Pro 级芯片',
      price: 12999, cat: 'mac', badge: '',
      img: 'Picture/mbp_proled_7351d852b.jpg', zoom: 1.18,
      colors: [{ name: '深空黑色', hex: '#2b2b2d' }, { name: '银色', hex: '#dcdcde' }],
      storages: [{ size: '512GB', add: 0 }, { size: '1TB', add: 1500 }, { size: '2TB', add: 4500 }]
    },
    {
      id: 'winwer-macbook-air', name: 'Winwer Mac book Air', full: 'Winwer Mac book Air',
      tagline: '轻盈，也能干。', desc: '13 / 15 英寸，全天候电池',
      price: 8999, cat: 'mac', badge: '',
      img: 'Picture/apple/macbookair.png', zoom: 1,
      colors: [{ name: '午夜黑', hex: '#2f3133' }, { name: '星光色', hex: '#e8e1d5' }],
      storages: [{ size: '256GB', add: 0 }, { size: '512GB', add: 1500 }, { size: '1TB', add: 3000 }]
    },
    {
      id: 'winwer-imac', name: 'Winwer iMac', full: 'Winwer iMac',
      tagline: '色彩，满屏。', desc: '24 英寸 4.5K 视网膜显示屏',
      price: 9999, cat: 'mac', badge: '',
      img: 'Picture/apple/imac.png', zoom: 1,
      colors: [{ name: '蓝色', hex: '#6d8fc4' }, { name: '银色', hex: '#dfe2e6' }],
      storages: [{ size: '256GB', add: 0 }, { size: '1TB', add: 1500 }]
    },
    {
      id: 'winwer-macmini', name: 'Winwer mini', full: 'Winwer mini',
      tagline: '小身材，大能量。', desc: '桌面级性能，行李箱也能放',
      price: 4499, cat: 'mac', badge: '',
      img: 'Picture/apple/macmini.png', zoom: 1,
      colors: [{ name: '银色', hex: '#dfe2e6' }],
      storages: [{ size: '256GB', add: 0 }, { size: '512GB', add: 1500 }, { size: '1TB', add: 3000 }]
    },
    {
      id: 'winwer-macstudio', name: 'Winwer Studio', full: 'Winwer Studio',
      tagline: '为专业而生。', desc: '顶配算力，静音风道',
      price: 16499, cat: 'mac', badge: '',
      img: 'Picture/apple/macstudio.jpg', zoom: 1,
      colors: [{ name: '银色', hex: '#dfe2e6' }],
      storages: [{ size: '512GB', add: 0 }, { size: '1TB', add: 1500 }, { size: '2TB', add: 4500 }]
    },
    {
      id: 'winwer-pad-pro', name: 'Winwer Pad Pro', full: 'Winwer Pad Pro',
      tagline: '薄得惊人，快得离谱。', desc: '13 英寸超视网膜 XDR',
      price: 8999, cat: 'pad', badge: '全新',
      img: 'Picture/apple/ipadpro.png', zoom: 1,
      colors: [{ name: '深空黑色', hex: '#2c2c2e' }, { name: '银色', hex: '#e3e3e5' }],
      storages: [{ size: '256GB', add: 0 }, { size: '512GB', add: 1500 }, { size: '2TB', add: 4500 }]
    },
    {
      id: 'winwer-pad-air', name: 'Winwer Pad Air', full: 'Winwer Pad Air',
      tagline: '轻装，也能全力。', desc: '11 英寸，随身创作',
      price: 4799, cat: 'pad', badge: '',
      img: 'Picture/apple/ipadair.png', zoom: 1,
      colors: [{ name: '蓝色', hex: '#a9c4dd' }, { name: '紫色', hex: '#c9bcd8' }],
      storages: [{ size: '128GB', add: 0 }, { size: '256GB', add: 1000 }, { size: '512GB', add: 2500 }]
    },
    {
      id: 'winwer-buds-pro', name: 'Winwer Buds Pro', full: 'Winwer Buds Pro',
      tagline: '安静的，只有音乐。', desc: '自适应降噪，空间音频',
      price: 1899, cat: 'audio', badge: '',
      img: 'Picture/apple/airpodspro.jpg', zoom: 1,
      colors: [{ name: '白色', hex: '#f4f4f5' }],
      storages: [{ size: '标准版', add: 0 }]
    },
    {
      id: 'winwer-buds-max', name: 'Winwer Buds Max', full: 'Winwer Buds Max',
      tagline: '头戴式，沉浸式。', desc: '记忆棉耳罩，40 小时续航',
      price: 3999, cat: 'audio', badge: '',
      img: 'Picture/apple/airpodsmax.png', zoom: 1,
      colors: [{ name: '午夜色', hex: '#2a2c31' }, { name: '星光色', hex: '#e6ded1' }, { name: '橙色', hex: '#d9714a' }],
      storages: [{ size: '标准版', add: 0 }]
    },
    {
      id: 'winwer-pod-mini', name: 'Winwer Pod mini', full: 'Winwer Pod mini',
      tagline: '小音箱，大嗓门。', desc: '360 度音场，全屋联动',
      price: 749, cat: 'home', badge: '',
      img: 'Picture/apple/homepodmini.jpg', zoom: 1,
      colors: [{ name: '午夜色', hex: '#2a2c31' }, { name: '白色', hex: '#f1f1f1' }, { name: '橙色', hex: '#e07a4e' }],
      storages: [{ size: '标准版', add: 0 }]
    },
    {
      id: 'winwer-home-view', name: 'Winwer Home View', full: 'Winwer Home View',
      tagline: '智能家庭控制中心。', desc: '会转的屏幕，全屋的遥控',
      price: 2999, cat: 'home', badge: '全新',
      img: 'Picture/homeview-model-select-202610-homeview-standalone.jpg', zoom: 1.5,
      colors: [{ name: '白色', hex: '#f2f2f2' }],
      storages: [{ size: '64GB', add: 0 }, { size: '128GB', add: 500 }]
    }
  ];

  /* ---------------- 物流节点（秒） ---------------- */
  var STAGES = [
    { label: '订单已提交', desc: '我们已收到你的订单', at: 0 },
    { label: '支付成功', desc: '款项已从刘寇国黑金卡扣除', at: 20 },
    { label: '仓库打包中', desc: '北京亦庄仓储中心', at: 60 },
    { label: '已发货', desc: '顺丰速运已揽件', at: 150 },
    { label: '运输中', desc: '已到达北京顺义分拨中心', at: 300 },
    { label: '派送中', desc: '快递员正在派送，请保持电话畅通', at: 480 },
    { label: '已签收', desc: '包裹已送达签收', at: 660 }
  ];

  var KEY = 'winwer_site_v1';

  /* ---------------- 工具 ---------------- */
  function num(n) { return Number(n || 0).toLocaleString('en-US'); }
  function money(n) { return 'RMB ' + num(n); }
  function yuan(n) { return '¥' + num(n); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function fmtTime(ts) {
    var d = new Date(ts);
    return pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function randBalance() {
    return 100000 + Math.floor(Math.random() * 90) * 1000;
  }

  /* ---------------- 状态 ---------------- */
  function seed() {
    var users = {};
    ACCOUNTS.forEach(function (a, i) {
      users[a.name] = {
        balance: randBalance(),
        cardNo: '6222 8888 6666 0' + pad(i + 1) + '0',
        since: '2024-0' + (i + 1) + '-18',
        orders: [],
        recharges: []
      };
    });
    return { v: 1, current: null, users: users, feedback: [] };
  }

  function load() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { raw = null; }
    var s = null;
    if (raw) { try { s = JSON.parse(raw); } catch (e) { s = null; } }
    if (!s || !s.users) { s = seed(); save(s); return s; }
    // 补齐名单里新增的账号
    ACCOUNTS.forEach(function (a, i) {
      if (!s.users[a.name]) {
        s.users[a.name] = {
          balance: randBalance(),
          cardNo: '6222 8888 6666 0' + pad(i + 1) + '0',
          since: '2024-0' + (i + 1) + '-18',
          orders: [], recharges: []
        };
      }
    });
    if (!s.feedback) s.feedback = [];
    return s;
  }
  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { }
  }
  function state() { return load(); }
  function saveState(s) { save(s); }

  /* ---------------- 登录态 ---------------- */
  function account(name) {
    for (var i = 0; i < ACCOUNTS.length; i++) if (ACCOUNTS[i].name === name) return ACCOUNTS[i];
    return null;
  }
  function currentName() {
    var s = load();
    return s.current || null;
  }
  function currentUser() {
    var s = load();
    if (!s.current || !s.users[s.current]) return null;
    var a = account(s.current);
    var u = s.users[s.current];
    return {
      name: s.current, admin: !!(a && a.admin),
      balance: u.balance, cardNo: u.cardNo, since: u.since,
      orders: u.orders || [], recharges: u.recharges || []
    };
  }
  function login(name, pwd) {
    name = (name || '').trim();
    pwd = (pwd || '').trim();
    var a = account(name);
    if (!a) return { ok: false, msg: '名单里没有这个人，请检查姓名' };
    if (a.pwd !== pwd) return { ok: false, msg: '密码不正确' };
    var s = load();
    s.current = name;
    save(s);
    return { ok: true, admin: a.admin, name: name };
  }
  function logout() {
    var s = load();
    s.current = null;
    save(s);
  }

  /* ---------------- 卡 / 余额 ---------------- */
  function tier() { return '刘寇国黑金卡'; }

  /* ---------------- 下单 ---------------- */
  function product(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }

  /* 每个账户累计限购 3 件（不分品类、不分型号） */
  var PURCHASE_LIMIT = 3;
  function purchasedUnits(user) {
    var n = 0;
    (user && user.orders ? user.orders : []).forEach(function (o) { n += (o.qty || 1); });
    return n;
  }
  function quotaLeft(user) {
    return Math.max(0, PURCHASE_LIMIT - purchasedUnits(user));
  }

  function buy(pid, opts) {
    opts = opts || {};
    var s = load();
    if (!s.current) return { ok: false, reason: 'auth' };
    var p = product(pid);
    if (!p) return { ok: false, reason: 'noproduct' };
    var u = s.users[s.current];
    var price = typeof opts.price === 'number' ? opts.price : p.price;
    if (purchasedUnits(u) >= PURCHASE_LIMIT) {
      return { ok: false, reason: 'limit', limit: PURCHASE_LIMIT, bought: purchasedUnits(u) };
    }
    if (u.balance < price) {
      return { ok: false, reason: 'balance', price: price, need: price - u.balance, balance: u.balance };
    }
    u.balance -= price;
    var order = {
      id: 'WW' + String(Date.now()).slice(-8),
      pid: pid,
      name: p.full || p.name,
      subtitle: [opts.color, opts.storage].filter(Boolean).join(' · ') || p.desc,
      price: price,
      qty: 1,
      img: p.img,
      zoom: p.zoom || 1,
      ts: Date.now()
    };
    u.orders = u.orders || [];
    u.orders.unshift(order);
    save(s);
    return { ok: true, order: order, balance: u.balance };
  }

  function recharge(amount, method) {
    amount = Math.round(Number(amount) || 0);
    var s = load();
    if (!s.current) return { ok: false, reason: 'auth' };
    if (amount <= 0) return { ok: false, reason: 'amount' };
    var u = s.users[s.current];
    u.balance += amount;
    u.recharges = u.recharges || [];
    u.recharges.unshift({ amount: amount, method: method || '微信支付', ts: Date.now() });
    save(s);
    return { ok: true, balance: u.balance };
  }

  function grant(name, amount) {
    var s = load();
    if (!s.users[name]) return false;
    s.users[name].balance += Math.round(Number(amount) || 0);
    save(s);
    return true;
  }

  /* ---------------- 物流时间线 ---------------- */
  function timeline(order) {
    var now = Date.now();
    var el = (now - order.ts) / 1000;
    var cur = 0;
    for (var i = 0; i < STAGES.length; i++) if (el >= STAGES[i].at) cur = i;
    return STAGES.map(function (st, i) {
      return {
        label: st.label, desc: st.desc,
        time: order.ts + st.at * 1000,
        done: i <= cur,
        current: i === cur
      };
    });
  }
  function orderStatus(order) {
    var tl = timeline(order);
    var cur = null;
    for (var i = 0; i < tl.length; i++) if (tl[i].current) cur = tl[i];
    if (!cur) cur = tl[tl.length - 1];
    return { label: cur.label, done: cur.label === STAGES[STAGES.length - 1].label };
  }
  function etaTs(order) { return order.ts + STAGES[STAGES.length - 1].at * 1000; }

  function timelineHTML(order) {
    return '<div class="timeline">' + timeline(order).map(function (t, i) {
      var cls = t.current ? 'current' : (t.done ? 'done' : '');
      return '<div class="tl-item ' + cls + '">' +
        '<div class="tl-label">' + esc(t.label) + '</div>' +
        '<div class="tl-desc">' + esc(t.desc) + '</div>' +
        '<div class="tl-time">' + (t.done ? fmtTime(t.time) : '预计 ' + fmtTime(t.time)) + '</div>' +
        '</div>';
    }).join('') + '</div>';
  }

  function statusHTML(order) {
    var st = orderStatus(order);
    return '<span class="order-status' + (st.done ? ' done' : '') + '">' +
      '<svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true"><circle cx="5" cy="5" r="4.2"></circle></svg>' +
      esc(st.label) + '</span>';
  }

  /* ---------------- 头部 / 页脚 ---------------- */
  var LOGO_SVG = '<svg class="logo-svg" viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<rect x="0" y="0" width="40" height="40" rx="1.5"></rect>' +
    '<rect x="48" y="0" width="40" height="40" rx="1.5"></rect>' +
    '<rect x="0" y="48" width="40" height="40" rx="1.5"></rect>' +
    '<rect x="48" y="48" width="40" height="40" rx="1.5"></rect></svg>';

  function headerHTML() {
    var u = currentUser();
    var right = '';
    if (u) {
      var initial = u.name.slice(-2);
      right = '<a class="nav-user" href="account.html" title="我的账户">' +
        '<span class="avatar' + (u.admin ? ' gold' : '') + '">' + esc(initial) + '</span>' +
        esc(u.name) + '</a>';
      if (u.admin) right += '<a class="nav-user" href="admin.html">后台</a>';
    } else {
      right = '<a class="nav-login" href="login.html">登录</a>';
    }
    return '<div class="nav-pill"><nav>' +
      '<a href="index.html" class="logo-link" aria-label="Winwer 首页">' + LOGO_SVG + '<span class="logo-word">Winwer</span></a>' +
      '<div class="nav-links">' +
      '<a href="shop.html" data-menu="menu-store">商店</a>' +
      '<a href="mac.html" data-menu="menu-mac">Winwer Mac</a>' +
      '<a href="phone.html" data-menu="menu-phone">Winwer Phone</a>' +
      '<a href="home.html" data-menu="menu-home">家居</a>' +
      '<a href="agreement.html" data-menu="none">用户协议</a>' +
      '<a href="feedback.html" data-menu="none">意见反馈</a>' +
      '</div>' +
      '<div class="nav-actions">' +
      '<button class="icon-btn" type="button" data-act="search" aria-label="搜索"><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="6.7" cy="6.7" r="4.9"></circle><path d="M10.4 10.4L14 14" stroke-linecap="round"></path></svg></button>' +
      right +
      '<a class="icon-btn" href="' + (u ? 'account.html#orders' : 'login.html') + '" aria-label="购物袋"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><path d="M2.4 5.4h11.2l-.85 9.1H3.25z"></path><path d="M5.6 5.4V4a2.4 2.4 0 0 1 4.8 0v1.4"></path></svg></a>' +
      '</div></nav></div>' + dropdownHTML();
  }

  function dropdownHTML() {
    function large(href, t) { return '<a href="' + href + '" class="large-link">' + t + '</a>'; }
    function small(href, t) { return '<a href="' + href + '" class="small-link">' + t + '</a>'; }

    var store = '<div class="menu-panel" id="menu-store">' +
      '<div class="dropdown-col" style="flex:1.15"><div class="col-title">选购</div>' +
      large('shop.html', '选购全部产品') + large('shop.html#new', '最新产品') +
      large('account.html', '我的黑金卡') + large('recharge.html', '充值余额') +
      '</div>' +
      '<div class="dropdown-col" style="flex:.85"><div class="col-title">快速链接</div>' +
      small('account.html#orders', '订单与物流') +
      small('recharge.html', '微信 / 支付宝充值') +
      small('feedback.html', '意见反馈') +
      small('agreement.html', '用户协议') +
      '</div>' +
      '<div class="dropdown-col" style="flex:1"><div class="col-title">专属商店</div>' +
      small('shop.html', '教育商店') + small('shop.html', '商务选购') +
      small('shop.html', '政府与企业') + small('account.html', '黑金卡权益') +
      '</div></div>';

    var mac = '<div class="menu-panel" id="menu-mac">' +
      '<div class="dropdown-col" style="flex:1.15"><div class="col-title">探索 Mac</div>' +
      large('mac.html', '探索全部 Mac') + large('buy.html?id=winwer-macbook', 'Mac book Ultra XDR') +
      large('buy.html?id=winwer-macbook-air', 'Mac book Air') + large('buy.html?id=winwer-imac', 'iMac') +
      large('buy.html?id=winwer-macmini', 'Winwer mini') + large('buy.html?id=winwer-macstudio', 'Winwer Studio') +
      '</div>' +
      '<div class="dropdown-col" style="flex:.85"><div class="col-title">选购 Mac</div>' +
      small('shop.html', '选购 Mac') + small('shop.html', 'Mac 配件') +
      small('account.html#orders', '订单与物流') + small('recharge.html', '充值余额') +
      '</div>' +
      '<div class="dropdown-col" style="flex:1"><div class="col-title">Mac 相关</div>' +
      small('agreement.html', 'Mac 支持') + small('agreement.html', 'WinwerCare') +
      small('feedback.html', '联系专家') + small('account.html', '黑金卡权益') +
      '</div></div>';

    var phone = '<div class="menu-panel" id="menu-phone">' +
      '<div class="dropdown-col" style="flex:1.15"><div class="col-title">探索 Phone</div>' +
      large('phone.html', '探索全部机型') + large('buy.html?id=winwer-68', 'Winwer 68 Pro') +
      large('buy.html?id=winwer-alpha', 'Winwer α') + large('buy.html?id=winwer-phone-pro', 'Winwer Pro') +
      large('buy.html?id=winwer-phone-air', 'Winwer Air') +
      '</div>' +
      '<div class="dropdown-col" style="flex:.85"><div class="col-title">选购 Phone</div>' +
      small('shop.html', '选购 Phone') + small('shop.html', '手机配件') +
      small('account.html#orders', '订单与物流') + small('recharge.html', '充值余额') +
      '</div>' +
      '<div class="dropdown-col" style="flex:1"><div class="col-title">Phone 相关</div>' +
      small('agreement.html', 'Phone 支持') + small('agreement.html', 'WinwerCare') +
      small('feedback.html', '联系专家') + small('account.html', '黑金卡权益') +
      '</div></div>';

    var home = '<div class="menu-panel" id="menu-home">' +
      '<div class="dropdown-col" style="flex:1.15"><div class="col-title">选购家居设备</div>' +
      large('home.html', '探索智能家居') + large('buy.html?id=winwer-home-view', 'Winwer Home View') +
      large('buy.html?id=winwer-pod-mini', 'Winwer Pod mini') +
      '</div>' +
      '<div class="dropdown-col" style="flex:.85"><div class="col-title">选购</div>' +
      small('shop.html', '全部家居产品') + small('recharge.html', '充值余额') +
      '</div>' +
      '<div class="dropdown-col" style="flex:1"><div class="col-title">家居相关</div>' +
      small('agreement.html', 'Home View 支持') + small('agreement.html', '隐私保护') +
      small('feedback.html', '联系专家') +
      '</div></div>';

    return '<div class="nav-dropdown-container" id="navDropdown"><div class="dropdown-inner">' +
      store + mac + phone + home + '</div></div>';
  }

  function footerHTML() {
    return '<div class="footer-inner">' +
      '<div class="footnote">' +
      '<p>1. 折抵换购服务由 Winwer 的折抵服务合作伙伴提供。折抵金额报价仅为预估价，实际折抵金额可能低于预估价值，具体金额取决于设备的状况、配置、推出年份，以及发售国家或地区。</p>' +
      '<p>2. 本网站为演示项目。产品名称、价格、物流信息均为虚构，与任何真实品牌、公司无关。刘寇国黑金卡为本站虚拟会员卡。</p>' +
      '</div>' +
      '<div class="footer-cols">' +
      '<div><h3>选购及了解</h3><ul><li><a href="shop.html">商店</a></li><li><a href="mac.html">Winwer Mac</a></li><li><a href="phone.html">Winwer Phone</a></li><li><a href="home.html">家居</a></li><li><a href="shop.html#accessories">配件</a></li></ul></div>' +
      '<div><h3>账户与卡</h3><ul><li><a href="login.html">登录账户</a></li><li><a href="account.html">我的黑金卡</a></li><li><a href="recharge.html">充值余额</a></li><li><a href="account.html#orders">订单与物流</a></li></ul></div>' +
      '<div><h3>服务</h3><ul><li><a href="agreement.html">用户协议</a></li><li><a href="feedback.html">意见反馈</a></li><li><a href="agreement.html">WinwerCare</a></li><li><a href="agreement.html">隐私政策</a></li></ul></div>' +
      '<div><h3>Winwer 商店</h3><ul><li><a href="shop.html">选购</a></li><li><a href="account.html#orders">订单状态</a></li><li><a href="recharge.html">分期与充值</a></li><li><a href="feedback.html">联系客服</a></li></ul></div>' +
      '<div><h3>关于 Winwer</h3><ul><li><a href="agreement.html">关于本站</a></li><li><a href="agreement.html">新闻中心</a></li><li><a href="feedback.html">工作机会</a></li><li><a href="feedback.html">联系 Winwer</a></li></ul></div>' +
      '</div>' +
      '<div class="footer-legal">' +
      '<p class="shop-way">更多选购方式：<a href="shop.html">线上选购</a>，或<a href="feedback.html">联系客服</a>。</p>' +
      '<p class="copyright">Copyright © 2026 Winwer Inc. 保留所有权利。</p>' +
      '<p class="legal-links"><a href="agreement.html">隐私政策</a><a href="agreement.html">使用条款</a><a href="agreement.html">销售政策</a><a href="agreement.html">网站地图</a></p>' +
      '</div></div>';
  }

  /* ---------------- 导航交互 ---------------- */
  function bindNav() {
    var navLinks = document.querySelectorAll('.nav-links > a');
    var menuPanels = document.querySelectorAll('.menu-panel');
    var navDropdown = document.getElementById('navDropdown');
    var navPill = document.querySelector('.nav-pill');
    var overlay = document.querySelector('.global-overlay');
    var closeTimeout = null;

    navLinks.forEach(function (link) {
      link.addEventListener('mouseenter', function (e) {
        clearTimeout(closeTimeout);
        var target = e.currentTarget.getAttribute('data-menu');
        menuPanels.forEach(function (p) { p.classList.remove('active'); });
        if (target && target !== 'none') {
          var panel = document.getElementById(target);
          if (panel) {
            panel.classList.add('active');
            navDropdown.classList.add('active');
            if (overlay) overlay.classList.add('active');
          }
        } else {
          navDropdown.classList.remove('active');
          if (overlay) overlay.classList.remove('active');
        }
      });
    });
    function triggerClose() {
      closeTimeout = setTimeout(function () {
        navDropdown.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
      }, 150);
    }
    if (navPill) navPill.addEventListener('mouseleave', triggerClose);
    if (navDropdown) {
      navDropdown.addEventListener('mouseleave', triggerClose);
      navDropdown.addEventListener('mouseenter', function () { clearTimeout(closeTimeout); });
    }
    document.addEventListener('click', function (e) {
      if (!navPill || !navDropdown) return;
      if (!navPill.contains(e.target) && !navDropdown.contains(e.target)) {
        navDropdown.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
      }
    });

    var searchBtn = document.querySelector('[data-act="search"]');
    if (searchBtn) searchBtn.addEventListener('click', function () {
      toast('搜索功能还在打磨中，先去商店看看 ›');
      setTimeout(function () { location.href = 'shop.html'; }, 700);
    });
  }

  /* ---------------- Toast / 弹窗 ---------------- */
  var toastTimer = null;
  function toast(msg) {
    var el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  /* ---------------- 页面守卫 ---------------- */
  function requireLogin(redirectBack) {
    if (currentUser()) return true;
    var back = redirectBack || (location.pathname.split('/').pop() + location.search);
    location.replace('login.html?next=' + encodeURIComponent(back));
    return false;
  }
  function requireAdmin() {
    var u = currentUser();
    if (!u) {
      location.replace('login.html?next=admin.html');
      return false;
    }
    if (!u.admin) {
      location.replace('account.html?denied=1');
      return false;
    }
    return true;
  }

  /* ---------------- 初始化 ---------------- */
  function init() {
    var h = document.getElementById('site-header');
    if (h) h.innerHTML = headerHTML();
    var f = document.getElementById('site-footer');
    if (f) f.innerHTML = footerHTML();
    bindNav();

    // 进场动画由 CSS @keyframes riseIn 驱动（.reveal），此处不再用 JS 隐藏元素，避免出现内容透明不可见
  }

  /* ---------------- 卡片渲染 ---------------- */
  function cardHTML(p) {
    var zoomStyle = p.zoom && p.zoom !== 1 ? ' style="transform:scale(' + p.zoom + ')"' : '';
    var mediaClass = 'p-media' + (p.cover ? ' cover' : '');
    return '<article class="p-card reveal">' +
      '<a class="' + mediaClass + '" href="buy.html?id=' + p.id + '"><img src="' + p.img + '" alt="' + esc(p.name) + '"' + zoomStyle + ' loading="lazy"></a>' +
      '<div class="p-body">' +
      (p.badge ? '<div class="p-tag">' + p.badge + '</div>' : '') +
      '<h3><a href="buy.html?id=' + p.id + '" style="color:inherit">' + esc(p.name) + '</a></h3>' +
      '<div class="p-desc">' + esc(p.desc || p.tagline) + '</div>' +
      '<div class="p-price">' + money(p.price) + ' 起</div>' +
      '<div class="p-buy"><a class="btn" href="buy.html?id=' + p.id + '">购买</a>' +
      '<a class="btn btn--ghost" href="buy.html?id=' + p.id + '">了解更多</a></div>' +
      '</div></article>';
  }

  /* ---------------- 对外 ---------------- */
  global.Winwer = {
    ACCOUNTS: ACCOUNTS, PRODUCTS: PRODUCTS, STAGES: STAGES, KEY: KEY,
    num: num, money: money, yuan: yuan, esc: esc, fmtTime: fmtTime,
    state: state, saveState: saveState,
    currentName: currentName, currentUser: currentUser,
    login: login, logout: logout, tier: tier,
    product: product, buy: buy, recharge: recharge, grant: grant,
    PURCHASE_LIMIT: PURCHASE_LIMIT, purchasedUnits: purchasedUnits, quotaLeft: quotaLeft,
    timeline: timeline, orderStatus: orderStatus, etaTs: etaTs,
    timelineHTML: timelineHTML, statusHTML: statusHTML,
    init: init, toast: toast, cardHTML: cardHTML,
    requireLogin: requireLogin, requireAdmin: requireAdmin
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
