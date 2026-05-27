const icon = (name) =>
  `<i class="hgi hgi-stroke hgi-${name}" aria-hidden="true"></i>`;

const statusBar = () => `
  <div class="status-bar">
    <strong>9:41</strong>
    <div class="signals" aria-hidden="true">
      ${icon("signal-full-01")}${icon("wifi-01")}${icon("battery-full")}
    </div>
  </div>`;

const iconButton = (name, label, modifier = "") =>
  `<button class="icon-button ${modifier}" type="button" aria-label="${label}" data-action="${label}">
    ${icon(name)}
  </button>`;

const bottomNav = (selected) => {
  const items = [
    ["home-03", "首页", "home"],
    ["game-controller-03", "游戏", "games"],
    ["compass", "发现", "discover"],
    ["message-02", "消息", "messages"],
    ["user", "我的", "profile"],
  ];
  return `
    <nav class="bottom-nav" aria-label="主导航">
      ${items
        .map(
          ([glyph, label, key]) => `
          <button class="nav-item ${key === selected ? "selected" : ""}" type="button"
            data-nav="${key}" aria-current="${key === selected ? "page" : "false"}">
            ${icon(glyph)}<span>${label}</span>
          </button>`,
        )
        .join("")}
    </nav>`;
};

const friend = (name, state, online = true) => `
  <button class="friend ${online ? "" : "is-disabled"}" type="button" ${
    online ? "" : "disabled"
  } aria-label="${name} ${state}">
    <span class="friend-face"><img src="./assets/mascot-hero.webp" alt="" /></span>
    <span class="friend-name">${name}</span>
    <small class="${online ? (state === "游戏中" ? "busy" : "") : "muted"}">${state}</small>
  </button>`;

const HomePhone = () => `
  <article class="phone phone-home" data-screen="home" aria-label="首页">
    ${statusBar()}
    <header class="app-header">
      <h2><b>DCAR</b> 桌游</h2>
      <button class="membership" data-action="会员中心">${icon("crown")}会员中心</button>
      <span class="header-spacer"></span>
      ${iconButton("notification-02", "通知")}
      ${iconButton("more-horizontal-circle-01", "更多")}
    </header>
    <section class="hero home-hero">
      <p class="greeting">下午好， <strong>DCAR玩家</strong> <span class="spark">✦</span></p>
      <p class="subline">和朋友一起，开启桌游时光吧！</p>
      <p class="watermark">DCAR</p>
      <img class="hero-standing" src="./assets/mascot-hero.webp" alt="持牌的虎形太空吉祥物" />
    </section>
    <section class="glass mode-grid" aria-label="游戏入口">
      ${[
        ["cards-02", "斗地主", "purple"],
        ["dice-faces-05", "飞行棋", "orange"],
        ["knight-shield", "五子棋", "mint"],
        ["cards-02", "更多游戏", "sky"],
      ]
        .map(
          ([glyph, title, tint]) => `
          <button class="mode" type="button" data-action="${title}" ${title === "斗地主" ? 'data-route="games"' : ""}>
            <span class="mode-icon ${tint}">${icon(glyph)}</span><span>${title}</span>
          </button>`,
        )
        .join("")}
    </section>
    <button class="promo glass" type="button" data-action="新手礼包">
      <span>
        <strong>新手专属礼包</strong>
        <small>登录即送豪华礼包</small>
        <em>立即领取</em>
      </span>
      <img class="gift" src="./assets/gift-box.webp" alt="" aria-hidden="true" />
    </button>
    <section class="glass friend-panel" aria-label="好友在线">
      <div class="panel-title"><strong>好友在线</strong><button type="button" data-action="好友列表">${icon("arrow-right-01")}</button></div>
      <div class="friends">
        ${friend("小明同学", "在线")}
        ${friend("桌游达人", "在线")}
        ${friend("阿福", "游戏中")}
        ${friend("星星呀", "离线", false)}
        ${friend("奶茶不加糖", "离线", false)}
      </div>
    </section>
    ${bottomNav("home")}
    <p class="screen-name">首页</p>
  </article>`;

const GamePhone = () => `
  <article class="phone phone-game" data-screen="games" aria-label="斗地主游戏主页">
    ${statusBar()}
    <header class="game-header">
      ${iconButton("arrow-left-01", "返回", "bare")}
      <h2>斗地主</h2>
      <span class="header-spacer"></span>
      <button class="header-pill" type="button" data-action="游戏规则">${icon("book-02")}规则</button>
      <button class="rank" type="button" data-action="排行榜">${icon("chart-column")}<span>排行榜</span></button>
    </header>
    <section class="hero game-hero">
      <img class="hero-game" src="./assets/mascot-game.webp" alt="在牌桌前持牌的虎形太空吉祥物" />
      <div class="game-title" aria-hidden="true">
        <strong>欢乐<br /><b>斗地主</b></strong>
        <small>经典三人局，开心赢豆豆</small>
      </div>
    </section>
    <section class="game-modes glass" aria-label="游戏模式">
      <button class="feature classic" type="button" data-action="经典模式" data-route="games">
        <strong>经典模式</strong><span>三人对战</span>
        <span class="playing-cards">A ♠ <b>A ♠</b></span><em>快速开始</em>
      </button>
      <button class="feature casual" type="button" data-action="癞子模式">
        <strong>癞子模式</strong><span>玩法升级</span><i>🂡</i>
      </button>
      <button class="feature arena" type="button" data-action="比赛场">
        <strong>比赛场</strong><span>赢取丰厚奖励</span>
        <img class="tile-trophy" src="./assets/trophy.webp" alt="" aria-hidden="true" />
      </button>
    </section>
    <section class="glass tools-row" aria-label="功能入口">
      ${[
        ["user-multiple-02", "好友房", "orange"],
        ["award-02", "残局挑战", "gold"],
        ["task-done-01", "任务中心", "purple"],
        ["shopping-bag-02", "豆豆商城", "mint"],
      ]
        .map(
          ([glyph, label, tone]) =>
            `<button class="${tone}" type="button" data-action="${label}">${icon(glyph)}<span>${label}</span></button>`,
        )
        .join("")}
    </section>
    <button class="checkin glass" type="button" data-action="签到领取豆豆">
      <span><strong>每日签到领豆豆</strong><small>连续签到奖励更丰厚</small></span>
      <img class="calendar-decoration" src="./assets/calendar.webp" alt="" aria-hidden="true" /><em>去签到</em>
    </button>
    ${bottomNav("games")}
    <p class="screen-name">斗地主游戏主页</p>
  </article>`;

const ProfilePhone = () => `
  <article class="phone phone-profile" data-screen="profile" aria-label="个人主页">
    ${statusBar()}
    <header class="profile-header">
      ${iconButton("arrow-left-01", "返回", "bare")}
      <span class="header-spacer"></span>
      ${iconButton("settings-02", "设置")}
      ${iconButton("more-horizontal-circle-01", "更多")}
    </header>
    <section class="identity">
      <span class="avatar"><img src="./assets/mascot-hero.webp" alt="DCAR玩家头像" /></span>
      <div class="profile-text">
        <h2>DCAR玩家 <small>Lv.18</small></h2>
        <span class="progress"><i></i></span>
        <p>ID: 12345678　 加入DCAR　2023.05.20</p>
      </div>
    </section>
    <section class="stats" aria-label="玩家数据">
      ${[
        ["362", "游戏场次"],
        ["68%", "胜率"],
        ["128", "好友"],
        ["9", "关注"],
      ]
        .map(([number, label]) => `<button type="button" data-action="${label}"><b>${number}</b><span>${label}</span></button>`)
        .join("")}
    </section>
    <button class="vip-card" type="button" data-action="开通会员">
      <span class="vip-crown">${icon("crown")}</span>
      <strong>DCAR 会员<small>尊享专属特权和每日礼包</small></strong>
      <em>去开通</em>
    </button>
    <section class="glass achievement-row" aria-label="个人成就">
      ${[
        ["champion", "我的战绩"],
        ["star", "我的收藏"],
        ["book-bookmark-02", "我的卡牌"],
        ["champion", "成就墙"],
      ]
        .map(([glyph, label]) => `<button type="button" data-action="${label}">${icon(glyph)}<span>${label}</span></button>`)
        .join("")}
    </section>
    <section class="glass recent">
      <div class="panel-title"><strong>最近玩过</strong><button type="button" data-action="最近游戏">${icon("arrow-right-01")}</button></div>
      <div class="recents">
        <button type="button" data-action="最近斗地主" data-route="games"><img src="./assets/mascot-hero.webp" alt="" /><strong>斗地主</strong><small>362次</small></button>
        <button type="button" data-action="飞行棋"><span class="tile plane">🎲</span><strong>飞行棋</strong><small>128次</small></button>
        <button type="button" data-action="五子棋"><span class="tile chess">● ○</span><strong>五子棋</strong><small>95次</small></button>
        <button type="button" data-action="谁是卧底"><span class="tile spy">♟</span><strong>谁是卧底</strong><small>76次</small></button>
      </div>
    </section>
    ${bottomNav("profile")}
    <p class="screen-name">个人主页</p>
  </article>`;

document.querySelector("#phones").innerHTML =
  HomePhone() + GamePhone() + ProfilePhone();

const toast = document.querySelector("#toast");
const phones = document.querySelector("#phones");
const stateControls = document.querySelector(".state-demo");
const screenTargets = Object.fromEntries(
  [...document.querySelectorAll(".phone")].map((screen) => [
    screen.dataset.screen,
    screen,
  ]),
);
let toastTimer;
function announce(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 1500);
}

function showScreen(screenKey) {
  const target = screenTargets[screenKey];
  if (!target) return;
  document.querySelectorAll(".phone").forEach((phone) => {
    phone.classList.toggle("destination", phone === target);
  });
  if (window.matchMedia("(max-width: 1160px)").matches) {
    target.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }
  window.setTimeout(() => target.classList.remove("destination"), 900);
}

stateControls.addEventListener("click", (event) => {
  const button = event.target.closest(".state-chip");
  if (!button) return;
  stateControls.querySelectorAll(".state-chip").forEach((chip) => {
    chip.classList.toggle("selected", chip === button);
  });
  phones.dataset.preview = button.dataset.state;
  phones.querySelectorAll("button:not(:disabled)").forEach((control) => {
    if (button.dataset.state === "disabled") {
      control.setAttribute("aria-disabled", "true");
    } else {
      control.removeAttribute("aria-disabled");
    }
  });
  announce(`组件预览：${button.textContent.trim()}态`);
});

phones.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target || target.disabled) return;
  if (phones.dataset.preview === "disabled") {
    announce("当前为禁用态预览");
    return;
  }

  if (target.matches(".nav-item")) {
    const key = target.dataset.nav;
    showScreen(key);
    announce(`进入「${target.textContent.trim()}」`);
    return;
  }

  if (target.matches(".promo")) {
    target.classList.add("claimed");
    target.querySelector("em").textContent = "已领取";
    target.disabled = true;
    announce("新手礼包领取成功");
    return;
  }

  if (target.matches(".checkin")) {
    target.classList.add("claimed");
    target.querySelector("em").textContent = "已签到";
    target.disabled = true;
    announce("已领取今日豆豆");
    return;
  }

  if (target.dataset.action === "返回") {
    showScreen("home");
    announce("返回首页");
    return;
  }

  if (target.dataset.route) {
    showScreen(target.dataset.route);
  }

  if (target.matches(".feature, .mode")) {
    target.parentElement
      .querySelectorAll(".selected-card")
      .forEach((card) => card.classList.remove("selected-card"));
    target.classList.add("selected-card");
  }

  announce(`${target.dataset.action || "操作"} · 已点击`);
});
