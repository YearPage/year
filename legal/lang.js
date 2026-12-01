(function () {
  var KEY = "yearpage-legal-lang";
  var SITE_KEY = "yearpage-site-lang";

  function apply(lang) {
    var next = lang === "en" ? "en" : "zh-CN";
    document.documentElement.lang = next;
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-set-lang") === (next === "en" ? "en" : "zh"));
    });
    try {
      localStorage.setItem(KEY, next === "en" ? "en" : "zh");
    } catch (_) {}
  }

  function fromQuery() {
    var q = "";
    try {
      q = new URLSearchParams(location.search).get("lang") || "";
    } catch (_) {}
    if (q === "zh" || q === "en") return q;
    return "";
  }

  var saved = "";
  var site = "";
  try {
    saved = localStorage.getItem(KEY) || "";
    site = localStorage.getItem(SITE_KEY) || "";
  } catch (_) {}

  var query = fromQuery();
  if (query) {
    apply(query);
  } else if (saved === "en" || saved === "zh") {
    apply(saved);
  } else if (site === "zh") {
    apply("zh");
  } else if (site === "en" || site === "ja" || site === "ko") {
    apply("en");
  } else if (navigator.language && navigator.language.toLowerCase().indexOf("zh") === 0) {
    apply("zh");
  } else {
    apply("en");
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      apply(btn.getAttribute("data-set-lang"));
    });
  });
})();
