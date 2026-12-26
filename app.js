(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll("[role='tab']"));
  var panels = {
    links: document.getElementById("panel-links"),
    menu: document.getElementById("panel-menu"),
  };

  function panelFromHash() {
    var hash = location.hash || "";
    if (hash === "#menu" || hash.indexOf("#sec-") === 0) return "menu";
    return "links";
  }

  function activate(name, options) {
    var updateHash = options && options.updateHash;
    var scrollTop = options && options.scrollTop;

    tabs.forEach(function (tab) {
      var selected = tab.getAttribute("data-panel") === name;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.tabIndex = selected ? 0 : -1;
    });

    Object.keys(panels).forEach(function (key) {
      panels[key].hidden = key !== name;
    });

    if (updateHash) {
      var next = name === "menu" ? "#menu" : "#links";
      if (location.hash !== next) {
        history.replaceState(null, "", next);
      }
    }

    if (scrollTop) {
      window.scrollTo(0, 0);
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activate(tab.getAttribute("data-panel"), { updateHash: true, scrollTop: true });
    });

    tab.addEventListener("keydown", function (event) {
      var index = tabs.indexOf(tab);
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        var next = event.key === "ArrowLeft" ? (index + 1) % tabs.length : (index - 1 + tabs.length) % tabs.length;
        tabs[next].focus();
        activate(tabs[next].getAttribute("data-panel"), { updateHash: true, scrollTop: true });
      }
    });
  });

  window.addEventListener("hashchange", function () {
    var hash = location.hash || "";
    activate(panelFromHash(), { scrollTop: hash === "#menu" || hash === "#links" || hash === "" });
    if (hash.indexOf("#sec-") === 0) {
      var target = document.querySelector(hash);
      if (target) target.scrollIntoView({ block: "start" });
    }
  });

  activate(panelFromHash(), { scrollTop: false });
  if ((location.hash || "").indexOf("#sec-") === 0) {
    var initial = document.querySelector(location.hash);
    if (initial) initial.scrollIntoView({ block: "start" });
  }
})();
