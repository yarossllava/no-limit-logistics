(function () {
  const script = document.currentScript;
  const entryPage = script && script.dataset.entry === "true";
  const protectedPage = script && script.dataset.protected === "true";

  document.documentElement.classList.add("auth-pending");

  try {
    const authenticated = Boolean(sessionStorage.getItem("nl-current-account"));

    if (entryPage && authenticated) {
      window.location.replace("objednavky.html");
      return;
    }

    if (protectedPage && !authenticated) {
      window.location.replace("moje-no-limit.html");
      return;
    }
  } catch (_error) {
    if (protectedPage) {
      window.location.replace("moje-no-limit.html");
      return;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      document.documentElement.classList.remove("auth-pending");
    }, { once: true });
  } else {
    document.documentElement.classList.remove("auth-pending");
  }
})();
