document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("js-ready");

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  const normalizedFile = currentFile === "" ? "index.html" : currentFile;

  document.querySelectorAll("[data-nav-link]").forEach((link) => {
    if (link.getAttribute("href") === normalizedFile) {
      link.setAttribute("aria-current", "page");
    }
  });

  const apkFile = "tpcasinos-v2.0001-271 (6).apk";

  document.querySelectorAll("[data-download-link]").forEach((link) => {
    const label = link.querySelector("[data-download-label]");
    const meta = link.querySelector("[data-download-meta]");

    link.setAttribute("href", encodeURI(apkFile));
    link.setAttribute("download", "TPCasino.apk");

    link.addEventListener("click", () => {
      link.classList.add("is-starting");

      if (label) {
        label.textContent = "Download starting...";
      }

      if (meta) {
        meta.textContent = "If it does not start, tap once more.";
      }

      window.setTimeout(() => {
        link.classList.remove("is-starting");

        if (label) {
          label.textContent = link.classList.contains("download-button--compact") ? "Download APK" : "Download TPCasino App";
        }

        if (meta) {
          meta.textContent = link.classList.contains("download-button--compact") ? "Official TPCasino file" : "Single tap APK download";
        }
      }, 2400);
    });
  });

  const revealItems = document.querySelectorAll("[data-reveal]");

  if (!revealItems.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => {
      item.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealItems.forEach((item, index) => {
    item.style.setProperty("--delay", `${Math.min(index * 70, 280)}ms`);
    observer.observe(item);
  });
});
