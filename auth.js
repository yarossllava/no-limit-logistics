(function () {
  const script = document.currentScript;
  const entryPage = script && script.dataset.entry === "true";
  const protectedPage = script && script.dataset.protected === "true";

  document.documentElement.classList.add("auth-pending");

  try {
    const stored = sessionStorage.getItem("nl-current-account");
    const account = stored ? JSON.parse(stored) : null;
    const authenticated = Boolean(account && typeof account.login === "string");
    const personal = account?.type === "personal";

    if (entryPage && authenticated) {
      window.location.replace(personal ? "osobny-ucet.html" : "objednavky.html");
      return;
    }

    if (protectedPage && !authenticated) {
      window.location.replace("moje-no-limit.html");
      return;
    }
    if (protectedPage && personal !== (script.dataset.personal === "true")) {
      window.location.replace(personal ? "osobny-ucet.html" : "objednavky.html");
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
