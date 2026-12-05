const fleetGallery = document.querySelector("#fleet-gallery");

if (fleetGallery) {
  const viewport = fleetGallery.querySelector("#fleet-gallery-viewport");
  const track = fleetGallery.querySelector("#fleet-gallery-track");
  const slides = Array.from(fleetGallery.querySelectorAll(".fleet-gallery-slide"));
  const controls = fleetGallery.querySelector("#fleet-gallery-controls");
  const dots = Array.from(fleetGallery.querySelectorAll("[data-gallery-index]"));
  const previous = fleetGallery.querySelector("[data-gallery-prev]");
  const next = fleetGallery.querySelector("[data-gallery-next]");
  const toggle = fleetGallery.querySelector("[data-gallery-toggle]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentIndex = 0;
  let playing = !reducedMotion.matches;
  let visible = !("IntersectionObserver" in window);
  let hovered = false;
  let timer = 0;
  let togglePointerState = null;

  function updateControls() {
    slides.forEach((slide, index) => slide.setAttribute("aria-hidden", String(index !== currentIndex)));
    dots.forEach((dot, index) => {
      if (index === currentIndex) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    toggle.textContent = playing ? "Pozastaviť automatické posúvanie" : "Spustiť automatické posúvanie";
    track.setAttribute("aria-live", playing ? "off" : "polite");
  }

  function scheduleRotation() {
    window.clearTimeout(timer);
    if (!playing || !visible || hovered || document.hidden) return;
    timer = window.setTimeout(() => {
      showSlide(currentIndex + 1);
      scheduleRotation();
    }, 8000);
  }

  function pauseRotation() {
    if (!playing) return;
    playing = false;
    updateControls();
    scheduleRotation();
  }

  function showSlide(index) {
    const target = (index + slides.length) % slides.length;
    viewport.scrollTo({
      left: target * viewport.clientWidth,
      behavior: reducedMotion.matches ? "auto" : "smooth"
    });
  }

  previous.addEventListener("click", () => {
    pauseRotation();
    showSlide(currentIndex - 1);
  });
  next.addEventListener("click", () => {
    pauseRotation();
    showSlide(currentIndex + 1);
  });
  dots.forEach((dot) => dot.addEventListener("click", () => {
    pauseRotation();
    showSlide(Number(dot.dataset.galleryIndex));
  }));
  toggle.addEventListener("pointerdown", () => {
    togglePointerState = playing;
  });
  toggle.addEventListener("pointercancel", () => {
    togglePointerState = null;
  });
  toggle.addEventListener("click", (event) => {
    playing = !(event.detail > 0 && togglePointerState !== null ? togglePointerState : playing);
    togglePointerState = null;
    updateControls();
    scheduleRotation();
  });

  fleetGallery.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse") return;
    hovered = true;
    scheduleRotation();
  });
  fleetGallery.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse") return;
    hovered = false;
    scheduleRotation();
  });
  fleetGallery.addEventListener("pointerdown", (event) => {
    if (!toggle.contains(event.target)) pauseRotation();
  });
  fleetGallery.addEventListener("focusin", pauseRotation);
  viewport.addEventListener("wheel", pauseRotation, { passive: true });
  viewport.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    pauseRotation();
    showSlide(currentIndex + (event.key === "ArrowRight" ? 1 : -1));
  });
  viewport.addEventListener("scroll", () => {
    if (!viewport.clientWidth) return;
    const index = Math.max(0, Math.min(slides.length - 1, Math.round(viewport.scrollLeft / viewport.clientWidth)));
    if (index === currentIndex) return;
    currentIndex = index;
    updateControls();
  }, { passive: true });
  window.addEventListener("resize", () => {
    viewport.scrollTo({ left: currentIndex * viewport.clientWidth, behavior: "instant" });
  });
  document.addEventListener("visibilitychange", scheduleRotation);
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) pauseRotation();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      scheduleRotation();
    }, { threshold: 0.25 }).observe(fleetGallery);
  }
  updateControls();
  controls.hidden = false;
  scheduleRotation();
}
