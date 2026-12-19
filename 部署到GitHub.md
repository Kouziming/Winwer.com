# 部署到 GitHub Pages

**结论：不是「把整个文件夹拖进去」就行。** 下面 5 条是最容易翻车的地方，照做就行。

## 一、先看这几个坑

1. **别把外层文件夹一起传。**
   上传时进到 `E:\Winwer网站` **里面**，选中里面的文件上传。如果生成的是 `仓库/Winwer网站/index.html`，打开首页会 404，必须是 `仓库/index.html`。

2. **`登录名单.txt` 不要传。**
   里面是四个人的姓名加密码，仓库是公开的，等于把密码贴网上。本地留着就好。

3. **大小写要一致。**
   GitHub 区分大小写，Windows 不区分。代码里图片是 `Picture/xxx.jpg`（大写 P），文件夹也必须叫 `Picture`，别改成 `picture`。

4. **`.nojekyll` 必须传。**
   已经放在站点根目录了（一个空文件）。没有它，GitHub 会拿 Jekyll 处理站点，带下划线开头的文件会被丢掉。

5. **仓库要开 Pages 才会变成网站。**
   只上传文件不点开关，访问 `用户名.github.io/仓库名` 还是 404。

## 二、操作步骤

1. 登录 GitHub → 右上角 `+` → **New repository**
2. 名字填 `winwer`（随便，英文小写），选 **Public**，直接 Create
3. 进入仓库 → **Add file → Upload files**
4. 打开 `E:\Winwer网站`，按 Ctrl+A 全选**里面的内容**（`index.html`、`assets`、`Picture`、其它 html、`.nojekyll`），拖到上传框
5. 底部 **Commit changes**
6. 仓库 → **Settings → Pages** → Source 选 **Deploy from a branch** → Branch 选 **main** + **/(root)** → **Save**
7. 等 1～2 分钟，刷新 Pages 页面，会显示网址：`https://你的用户名.github.io/winwer/`

## 三、注意

- 免费账号的 Pages 只支持 **Public** 仓库。
- 单文件不能超过 100 MB，整站 7.3 MB，没问题。
- 以后改完网站，重复第 3～5 步覆盖同名文件即可，不用重新开 Pages。
- 站点是纯前端，所有数据（登录态、余额、订单）存在各自浏览器的 localStorage 里，换电脑/换浏览器数据不互通，这是设计如此，不是 bug。
- 本地双击 `index.html` 也能跑，但用 http 打开更稳（截图、字体、缓存行为一致）。

## 四、文件清单（要上传的）

```
index.html  shop.html  phone.html  mac.html  home.html
buy.html    login.html account.html recharge.html
admin.html  agreement.html feedback.html  alpha.html
.nojekyll
assets/site.css   assets/site.js
Picture/*.jpg  Picture/apple/*.png|jpg
```

`登录名单.txt`、部署说明类文件不用传。
