<div align="center">

# Winwer

**境界，再突破。**

<sub>HTML · CSS · JavaScript ｜ 零依赖 ｜ 零构建 ｜ 可直接托管在 GitHub Pages</sub>

</div>

<img src="docs/home.png" width="100%" alt="Winwer 首页">

---

## 这是什么

Winwer 是一个虚构的消费电子品牌。这个仓库把它做成了一套**能真的点、真的下单、真的扣钱**的演示站点——没有后端，所有状态存在浏览器本地，打开就能用。

- 全幅堆叠的首页，与产品图底色无缝融合，滚动时逐段升起
- 顶部是保留原型的**液态玻璃胶囊导航**：毛玻璃、圆角、悬停展开的多列下拉菜单
- 16 款产品，配置化购买页（颜色 / 容量 / 芯片 / 内存 / 硬盘 / 实时总价）
- 4 个账号，姓名 + 密码登录，其中 2 个是管理员，登录直达后台
- 每人自动持有**刘寇国黑金卡**：卡面、卡号、余额、充值、订单物流全都在
- 物流 7 个节点按秒推进，约 11 分钟走完全程，页面每秒重绘

## 页面

| 页面 | 路径 | 说明 |
| --- | --- | --- |
| 首页 | `index.html` | 主视觉、双栏产品卡、深色强调区、黑金卡推广、精选产品 |
| 商店 | `shop.html` | 全部产品网格 + 品类筛选 |
| 分类 | `phone.html` `mac.html` `home.html` | Phone / Mac / 家居三条产品线 |
| 购买 | `buy.html?id=<产品 id>` | 选颜色容量、实时算价、余额校验、下单成功页含物流时间线 |
| 登录 | `login.html` | 玻璃登录卡、错误提示、管理员自动跳后台 |
| 我的账户 | `account.html` | 黑金卡卡面、余额、账户信息、订单与实时物流 |
| 充值 | `recharge.html` | 微信 / 支付宝、金额选择、6 位支付密码弹层、成功动画 |
| 后台 | `admin.html` | 持卡人统计、余额总览、订单展开、一键加款、反馈列表、重置数据 |
| 用户协议 | `agreement.html` | 条款正文 |
| 意见反馈 | `feedback.html` | 提交后进后台反馈列表 |

## 黑金卡规则

| 规则 | 说明 |
| --- | --- |
| 开卡 | 登录即持有「刘寇国黑金卡」，无需申请 |
| 初始余额 | `100,000 + 随机 0~89,000` RMB |
| 卡号 | `6222 8888 6666 0X0`，按名单顺序分配 |
| 扣款 | 下单直接从卡内扣，余额不足会拦截并引导去充值 |
| 充值 | 微信 / 支付宝，任意 6 位数字即通过，带充值成功动画 |
| 物流 | 订单已提交 → 支付成功 → 仓库打包 → 已发货 → 运输中 → 派送中 → 已签收 |

## 账号

| 姓名 | 密码 | 权限 |
| --- | --- | --- |
| 寇梓茗 | 10001 | 管理员 |
| 刘禹辰 | 10002 | 管理员 |
| 张漪轩 | 10003 | 普通用户 |
| 李云朗 | 10004 | 普通用户 |

> 名单写在 `登录名单.txt`，前端读取校验。**这是演示，不是真实鉴权**——密码明文、数据全在浏览器本地，清缓存即重置。

## 截图

**商店**：6 个品类、产品网格随筛选即时重排

<img src="docs/shop.png" width="100%" alt="商店页">

**我的账户**：黑金卡卡面、余额，以及逐秒推进的物流时间线

<img src="docs/account.png" width="100%" alt="账户页">

**购买**：颜色与容量即时改价，底部常驻价格条显示卡内余额与预计送达时间

<img src="docs/buy.png" width="100%" alt="购买页">

**充值**：微信 / 支付宝，任意 6 位密码即到账

<img src="docs/recharge.png" width="100%" alt="充值页">

## 技术

- **纯静态**：没有任何框架、打包器、npm 依赖，改完刷新即生效
- **共享外壳**：`assets/site.js` 统一注入导航与页脚，页面里只留 `<div id="site-header">` 和 `<footer id="site-footer">`，改一次全站生效
- **设计系统**：`assets/site.css` 管字体、色彩、玻璃导航、黑金卡、时间线、弹窗与动画
- **状态**：`localStorage`，键名 `winwer_site_v1`，结构是 `{ current, users, feedback }`
- **字体**：苹方优先 `PingFang SC → 苹方 → 线黑 → 微软雅黑`，装了苹方的设备（macOS / iOS）自动用苹方
- **图片融合**：每个区块底色取自对应产品图的四角像素，图片不加混合模式，靠同色实现无缝

## 本地运行

```bash
# 最简单：直接双击 index.html

# 或者起个本地服务（推荐，摄像头/字体/缓存行为更接近线上）
python -m http.server 8000
# 然后打开 http://localhost:8000
```

## 部署

GitHub Pages 三步：上传站点内容到仓库根目录 → Settings → Pages → `main` + `/(root)` → Save。
细节和几个必踩的坑写在 [部署到GitHub.md](部署到GitHub.md)。

## 目录

```
.
├── index.html            首页
├── shop.html             商店
├── phone.html            Phone 产品线
├── mac.html              Mac 产品线
├── home.html             家居产品线
├── buy.html              购买页
├── login.html            登录
├── account.html          我的账户
├── recharge.html         充值
├── admin.html            后台
├── agreement.html        用户协议
├── feedback.html         意见反馈
├── alpha.html            旧链接跳转壳
├── assets/
│   ├── site.css          设计系统
│   └── site.js           共享逻辑（账号 / 产品 / 余额 / 订单 / 物流 / 充值）
├── Picture/              产品图
└── docs/                 README 截图
```

## 说明

- Winwer 是虚构品牌，与 Apple Inc. 无任何关联；页面文案、价格、物流信息均为演示数据。
- 产品和渲染图为演示素材，仅用于本项目展示。
- 没有后端，所以没有真实的账号安全、并发扣款、服务端库存——这是刻意的取舍。

<div align="center"><sub>Winwer 68 Pro / Pro Max · Winwer α · MacBook Ultra XDR · Winwer Home View · 刘寇国黑金卡</sub></div>
