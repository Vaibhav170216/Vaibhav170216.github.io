(function () {
  "use strict";

  var root = document.documentElement;
  var systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  var preference = "system";

  function readPreference() {
    try {
      var saved = window.localStorage.getItem("theme-preference");
      return ["light", "dark", "system"].indexOf(saved) !== -1 ? saved : "system";
    } catch (error) {
      console.warn("Theme preference could not be read from local storage.", error);
      return "system";
    }
  }

  function resolvedTheme(value) {
    if (value === "system") {
      return systemTheme.matches ? "dark" : "light";
    }
    return value;
  }

  function applyPreference(value) {
    preference = value;
    root.dataset.themePreference = value;
    root.dataset.theme = resolvedTheme(value);
  }

  function savePreference(value) {
    try {
      window.localStorage.setItem("theme-preference", value);
    } catch (error) {
      console.warn("Theme preference could not be saved to local storage.", error);
    }
  }

  applyPreference(readPreference());

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("theme-toggle");
    if (!toggle) {
      return;
    }

    function updateToggle() {
      var dark = root.dataset.theme === "dark";
      var label = dark ? "Switch to light theme" : "Switch to dark theme";
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);
      toggle.innerHTML = '<i class="fa ' + (dark ? "fa-sun-o" : "fa-moon-o") + '" aria-hidden="true"></i>';
    }

    updateToggle();
    toggle.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      applyPreference(next);
      savePreference(next);
      updateToggle();
    });
  });

  function onSystemThemeChange() {
    if (preference === "system") {
      applyPreference("system");
      var toggle = document.getElementById("theme-toggle");
      if (toggle) {
        toggle.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
        toggle.setAttribute("title", root.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
        toggle.innerHTML = '<i class="fa ' + (root.dataset.theme === "dark" ? "fa-sun-o" : "fa-moon-o") + '" aria-hidden="true"></i>';
      }
    }
  }

  if (typeof systemTheme.addEventListener === "function") {
    systemTheme.addEventListener("change", onSystemThemeChange);
  } else {
    systemTheme.addListener(onSystemThemeChange);
  }
})();
