// 在首帧之前定好主题（默认 Obsidian Dark），同步 color-scheme 与 theme-color 避免闪烁。
(function () {
  try {
    var stored = localStorage.getItem("riob-theme");
    var theme = stored === "light" || stored === "dark" ? stored : "dark";
    document.documentElement.dataset.theme = theme;

    var colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    if (colorSchemeMeta) {
      colorSchemeMeta.setAttribute("content", theme);
    }

    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "light" ? "#f5f4f0" : "#0a0b0d");
    }
  } catch (e) {
    document.documentElement.dataset.theme = "dark";
  }
})();
