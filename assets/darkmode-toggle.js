// Dark mode toggle script
(function () {
  const toggleBtn = document.createElement("button");
  toggleBtn.setAttribute("aria-label", "Toggle dark mode");
  toggleBtn.id = "darkmode-toggle";
  toggleBtn.type = "button";
  toggleBtn.style.marginLeft = "1em";
  toggleBtn.innerHTML = '<span class="toggle-thumb"></span>';

  function setDarkMode(on) {
    if (on) {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
      toggleBtn.classList.add("dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
      toggleBtn.classList.remove("dark");
    }
  }

  // Initial state
  const saved = localStorage.getItem("theme");
  if (
    saved === "dark" ||
    (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    setDarkMode(true);
  } else {
    setDarkMode(false);
  }

  toggleBtn.onclick = function () {
    setDarkMode(document.documentElement.getAttribute("data-theme") !== "dark");
  };

  // Insert toggle into nav
  window.addEventListener("DOMContentLoaded", function () {
    var nav = document.querySelector("nav ul");
    if (nav) {
      var li = document.createElement("li");
      var label = document.createElement("span");
      label.textContent = "Dark Mode";
      label.className = "toggle-label";
      li.appendChild(label);
      li.appendChild(toggleBtn);
      li.className = "toggle-nav-item";
      nav.appendChild(li);
    }
  });
})();
