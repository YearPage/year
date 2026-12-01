(function () {
  var KEY = "yearpage-site-lang";
  var APP_STORE = "https://apps.apple.com/app/id6831899448";

  var COPY = {
    zh: {
      htmlLang: "zh-CN",
      title: "YearPage — 一年一册，翻页见光阴",
      desc: "YearPage 把手机里的照片整理成可以翻阅的年鉴。相册在本地生成，照片不会上传到云端。",
      langLabel: "语言",
      line1: "一年一册，",
      line2: "翻页见光阴。",
      lead: "YearPage 把手机里的照片整理成可以翻阅的年鉴。相册在本地生成，照片不会上传到云端。",
      appleSmall: "下载",
      playSmall: "获取",
      soon: "即将上线，敬请期待",
      foot: "照片只在这台手机里处理，不会上传。",
      privacy: "隐私协议",
      terms: "用户协议",
      shotsLabel: "应用界面",
      prefix: "cn",
      fan: [1, 2, 3, 4, 5],
      alts: {
        1: "足迹成画，照片落在拍摄的地方",
        2: "把照片做成翻页书",
        3: "年鉴书架，一年一本",
        4: "单张、田字格、九宫格海报",
        5: "分享到微信，或投到电视"
      }
    },
    en: {
      htmlLang: "en",
      title: "YearPage — One year. One flipbook.",
      desc: "YearPage turns the photos on your phone into a yearbook you can flip through. Albums are built on your device. We never upload your photos.",
      langLabel: "Language",
      line1: "One year.",
      line2: "One flipbook.",
      lead: "YearPage turns the photos on your phone into a yearbook you can flip through. Albums are built on your device. We never upload your photos.",
      appleSmall: "Download on the",
      playSmall: "Get it on",
      soon: "Coming soon",
      foot: "Photos stay on your phone. Nothing is uploaded.",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      shotsLabel: "App screens",
      prefix: "en",
      fan: [2, 3, 1, 4, 5],
      alts: {
        1: "A shelf of your lifetimes. One book per year.",
        2: "Group any photos into a personal flipbook.",
        3: "Every photo pinned to the place it was taken.",
        4: "Posters in one, four, or nine photos.",
        5: "Share to X, Facebook, or AirPlay."
      }
    },
    ja: {
      htmlLang: "ja",
      title: "YearPage — 一年一冊、めくるたびに思い出",
      desc: "YearPage は端末内の写真を、めくれるイヤーブックにまとめます。アルバムは端末上で作成され、写真をクラウドへアップロードすることはありません。",
      langLabel: "言語",
      slogan: "一年一冊、めくるたびに思い出。",
      lead: "YearPage は端末内の写真を、めくれるイヤーブックにまとめます。アルバムは端末上で作成され、写真をクラウドへアップロードすることはありません。",
      appleSmall: "ダウンロード",
      playSmall: "入手",
      soon: "近日公開、お楽しみに",
      foot: "写真はこの端末の中だけで処理され、アップロードしません。",
      privacy: "プライバシーポリシー",
      terms: "利用規約",
      shotsLabel: "画面",
      prefix: "en",
      fan: [2, 3, 1, 4, 5],
      alts: {
        1: "一年一冊の本棚",
        2: "写真を自分のめくり本に",
        3: "撮った場所に写真が残る",
        4: "1枚、4枚、9枚のポスター",
        5: "共有と、テレビへ映す"
      }
    },
    ko: {
      htmlLang: "ko",
      title: "YearPage — 일 년 한 권, 넘길수록 추억",
      desc: "YearPage는 휴대폰 속 사진을 넘겨 볼 수 있는 연감으로 만듭니다. 앨범은 기기에서 만들어지며, 사진은 클라우드에 올라가지 않습니다.",
      langLabel: "언어",
      slogan: "일 년 한 권, 넘길수록 추억.",
      lead: "YearPage는 휴대폰 속 사진을 넘겨 볼 수 있는 연감으로 만듭니다. 앨범은 기기에서 만들어지며, 사진은 클라우드에 올라가지 않습니다.",
      appleSmall: "다운로드",
      playSmall: "받기",
      soon: "곧 출시됩니다. 기대해 주세요",
      foot: "사진은 이 휴대폰 안에서만 처리되며 업로드되지 않습니다.",
      privacy: "개인정보 처리방침",
      terms: "이용 약관",
      shotsLabel: "화면",
      prefix: "en",
      fan: [2, 3, 1, 4, 5],
      alts: {
        1: "한 해에 한 권, 책장에 쌓이는 연감",
        2: "사진을 모아 나만의 플립북으로",
        3: "찍힌 자리에 남는 사진",
        4: "한 장, 네 장, 아홉 장 포스터",
        5: "공유하고, 텔레비전으로 띄우기"
      }
    }
  };

  var playBtn = document.getElementById("play");
  var pop = document.getElementById("pop");
  var fan = document.getElementById("fan");
  var hideTimer = 0;
  var current = "zh";

  function detect() {
    var saved = "";
    try {
      saved = localStorage.getItem(KEY) || "";
    } catch (e) {}
    if (COPY[saved]) return saved;
    var n = (navigator.language || "zh").toLowerCase();
    if (n.indexOf("zh") === 0) return "zh";
    if (n.indexOf("ja") === 0) return "ja";
    if (n.indexOf("ko") === 0) return "ko";
    return "en";
  }

  function shotSrc(t, n) {
    return "static/images/web/" + t.prefix + "_img_" + n + ".jpg";
  }

  function hidePop() {
    window.clearTimeout(hideTimer);
    pop.hidden = true;
    playBtn.setAttribute("aria-expanded", "false");
  }

  function placePop() {
    var margin = 12;
    pop.hidden = false;
    pop.style.left = "0px";
    pop.style.top = "0px";
    var btn = playBtn.getBoundingClientRect();
    var w = pop.offsetWidth;
    var h = pop.offsetHeight;
    var x = btn.left + btn.width / 2 - w / 2;
    x = Math.max(margin, Math.min(x, window.innerWidth - w - margin));
    var y = btn.top - 10 - h;
    var below = y < margin;
    if (below) y = btn.bottom + 10;
    pop.style.left = x + "px";
    pop.style.top = y + "px";
    pop.classList.toggle("below", below);
    pop.style.setProperty("--arrow", (btn.left + btn.width / 2 - x) + "px");
  }

  function showPop() {
    pop.textContent = COPY[current].soon;
    placePop();
    playBtn.setAttribute("aria-expanded", "true");
    window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(hidePop, 2600);
  }

  function renderShots(t) {
    var next = t.fan.map(function (n) {
      return shotSrc(t, n);
    });
    var cards = fan.querySelectorAll(".card");
    var same = cards.length === next.length;
    for (var i = 0; same && i < next.length; i++) {
      var existing = cards[i].querySelector("img");
      if (!existing || existing.getAttribute("src") !== next[i]) same = false;
    }
    if (!same) {
      fan.replaceChildren();
      t.fan.forEach(function (n) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "card";
        var img = document.createElement("img");
        img.src = shotSrc(t, n);
        img.alt = t.alts[n];
        img.width = 900;
        img.height = 1951;
        img.decoding = "async";
        img.draggable = false;
        btn.appendChild(img);
        fan.appendChild(btn);
      });
    } else {
      t.fan.forEach(function (n, i) {
        cards[i].querySelector("img").alt = t.alts[n];
      });
    }
    fan.setAttribute("aria-label", t.shotsLabel);
  }

  function frontCard(card) {
    fan.querySelectorAll(".card").forEach(function (item) {
      item.classList.toggle("is-front", item === card);
    });
  }

  function apply(lang) {
    var t = COPY[lang] || COPY.zh;
    current = COPY[lang] ? lang : "zh";
    document.documentElement.lang = t.htmlLang;
    document.title = t.title;
    document.getElementById("meta-desc").setAttribute("content", t.desc);
    document.getElementById("langs").setAttribute("aria-label", t.langLabel);
    var slogan = document.getElementById("slogan");
    slogan.replaceChildren();
    if (t.line1) {
      slogan.append(document.createTextNode(t.line1), document.createElement("br"), document.createTextNode(t.line2));
    } else {
      slogan.textContent = t.slogan;
    }
    document.getElementById("lead").textContent = t.lead;
    document.getElementById("apple-small").textContent = t.appleSmall;
    document.getElementById("play-small").textContent = t.playSmall;
    document.getElementById("foot").textContent = t.foot;
    var docLang = current === "zh" ? "zh" : "en";
    var privacyLink = document.getElementById("privacy-link");
    var termsLink = document.getElementById("terms-link");
    privacyLink.textContent = t.privacy;
    termsLink.textContent = t.terms;
    privacyLink.href = "legal/privacy.html?lang=" + docLang;
    termsLink.href = "legal/terms.html?lang=" + docLang;
    pop.textContent = t.soon;
    document.querySelectorAll(".langs button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === current ? "true" : "false");
    });
    renderShots(t);
    document.getElementById("appstore").href = APP_STORE;
    try {
      localStorage.setItem(KEY, current);
    } catch (e) {}
    if (!pop.hidden) placePop();
  }

  document.getElementById("langs").addEventListener("click", function (event) {
    var btn = event.target.closest("button");
    if (!btn) return;
    apply(btn.getAttribute("data-lang"));
  });

  playBtn.addEventListener("click", function (event) {
    event.preventDefault();
    showPop();
  });

  fan.addEventListener("pointerover", function (event) {
    var card = event.target.closest(".card");
    if (!card || !fan.contains(card)) return;
    frontCard(card);
  });

  fan.addEventListener("pointerleave", function (event) {
    if (event.pointerType === "touch") return;
    frontCard(null);
  });

  fan.addEventListener("focusin", function (event) {
    var card = event.target.closest(".card");
    if (card) frontCard(card);
  });

  window.addEventListener("scroll", hidePop, { passive: true });
  window.addEventListener("resize", function () {
    if (!pop.hidden) placePop();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") hidePop();
  });

  apply(detect());
  document.documentElement.classList.remove("booting");
})();
