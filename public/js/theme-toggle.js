(function () {
  function bindThemeToggle() {
    var buttons = document.querySelectorAll(".theme-toggle");
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      var icon = btn.querySelector("i");
      if (!icon) return;
      btn.addEventListener("click", function () {
        var isMoon = icon.classList.contains("fa-moon");
        icon.classList.toggle("fa-moon", !isMoon);
        icon.classList.toggle("fa-sun", isMoon);
      });
    });
  }

  if (
    document.readyState === "complete" ||
    document.readyState === "interactive"
  ) {
    bindThemeToggle();
  } else {
    document.addEventListener("DOMContentLoaded", bindThemeToggle);
  }
})();
