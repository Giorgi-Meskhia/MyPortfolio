(function () {
  function openDrawer(drawer, overlay, button) {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    overlay.removeAttribute("hidden");
    button.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer(drawer, overlay, button) {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    overlay.setAttribute("hidden", "");
    button.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function bindMobileMenu() {
    var button = document.querySelector(".burger-button");
    var drawer = document.getElementById("mobile-drawer");
    var overlay = document.getElementById("drawer-overlay");
    var closeBtn = drawer ? drawer.querySelector(".drawer-close") : null;
    if (!button || !drawer || !overlay) return;

    button.addEventListener("click", function () {
      var isOpen = drawer.classList.contains("open");
      if (isOpen) {
        closeDrawer(drawer, overlay, button);
      } else {
        openDrawer(drawer, overlay, button);
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        closeDrawer(drawer, overlay, button);
      });
    }

    overlay.addEventListener("click", function () {
      closeDrawer(drawer, overlay, button);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeDrawer(drawer, overlay, button);
      }
    });
  }

  if (
    document.readyState === "complete" ||
    document.readyState === "interactive"
  ) {
    bindMobileMenu();
  } else {
    document.addEventListener("DOMContentLoaded", bindMobileMenu);
  }
})();
