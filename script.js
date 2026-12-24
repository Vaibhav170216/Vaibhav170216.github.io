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

  function onThemeChange(event) {
    var select = event.currentTarget;
    applyPreference(select.value);
    savePreference(select.value);
  }

  applyPreference(readPreference());

  document.addEventListener("DOMContentLoaded", function () {
    var select = document.getElementById("theme-select");
    if (!select) {
      return;
    }

    select.value = preference;
    select.addEventListener("change", onThemeChange);
  });

  function onSystemThemeChange() {
    if (preference === "system") {
      applyPreference("system");
    }
  }

  if (typeof systemTheme.addEventListener === "function") {
    systemTheme.addEventListener("change", onSystemThemeChange);
  } else {
    systemTheme.addListener(onSystemThemeChange);
  }
})();
