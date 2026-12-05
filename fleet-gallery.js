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
  let galleryImagesReady = false;
  let visible = !("IntersectionObserver" in window);
  let hovered = false;
  let allowWhileHovered = false;
  let timer = 0;
  let animationFrame = 0;
  let wrapTransition = null;
  let togglePointerState = null;

  function updateControls() {
    slides.forEach((slide, index) => slide.setAttribute("aria-hidden", String(index !== currentIndex)));
    dots.forEach((dot, index) => {
      if (index === currentIndex) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    const label = playing ? "Pozastaviť automatické posúvanie" : "Spustiť automatické posúvanie";
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
    toggle.dataset.playing = String(playing);
    track.setAttribute("aria-live", playing ? "off" : "polite");
  }

  function scheduleRotation() {
    if (!galleryImagesReady || !playing || !visible || (hovered && !allowWhileHovered) || document.hidden) {
      window.clearTimeout(timer);
      timer = 0;
      return;
    }
    if (timer) return;
    timer = window.setTimeout(() => {
      timer = 0;
      showSlide(currentIndex + 1);
      scheduleRotation();
    }, 3000);
  }

  function finishWrap(reachedTarget) {
    if (!wrapTransition) return;
    const { slide, backwards, target } = wrapTransition;
    const selected = reachedTarget ? target : backwards
      ? (viewport.scrollLeft < viewport.clientWidth / 2 ? slides.length - 1 : 0)
      : (viewport.scrollLeft >= (slides.length - 1.5) * viewport.clientWidth ? 0 : slides.length - 1);
    if (backwards) track.append(slide);
    else track.prepend(slide);
    wrapTransition = null;
    viewport.scrollLeft = selected * viewport.clientWidth;
    currentIndex = selected;
    updateControls();
  }

  function stopTransition() {
    if (!animationFrame && !wrapTransition) return;
    window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    finishWrap(false);
    viewport.style.scrollSnapType = "";
  }

  function pauseRotation() {
    stopTransition();
    if (!playing) return;
    playing = false;
    updateControls();
    scheduleRotation();
  }

  function showSlide(index) {
    if (!galleryImagesReady) return;
    stopTransition();
    const target = (index + slides.length) % slides.length;
    let end = target * viewport.clientWidth;
    if (reducedMotion.matches) {
      viewport.scrollTo({ left: end, behavior: "instant" });
      currentIndex = target;
      updateControls();
      return;
    }
    const forwardsWrap = currentIndex === slides.length - 1 && target === 0;
    const backwardsWrap = currentIndex === 0 && target === slides.length - 1;
    viewport.style.scrollSnapType = "none";
    if (forwardsWrap || backwardsWrap) {
      const slide = slides[target];
      wrapTransition = { slide, backwards: backwardsWrap, target };
      if (backwardsWrap) {
        track.prepend(slide);
        viewport.scrollLeft = viewport.clientWidth;
        end = 0;
      } else {
        track.append(slide);
        viewport.scrollLeft = (slides.length - 2) * viewport.clientWidth;
        end = (slides.length - 1) * viewport.clientWidth;
      }
    }
    const start = viewport.scrollLeft;
    const startTime = performance.now();
    function animate(now) {
      const progress = Math.max(0, Math.min((now - startTime) / 400, 1));
      const eased = 1 - (1 - progress) ** 3;
      viewport.scrollLeft = start + (end - start) * eased;
      if (progress < 1) animationFrame = window.requestAnimationFrame(animate);
      else {
        animationFrame = 0;
        finishWrap(true);
        viewport.style.scrollSnapType = "";
      }
    }
    animationFrame = window.requestAnimationFrame(animate);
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
    allowWhileHovered = playing && hovered;
    if (!playing) stopTransition();
    updateControls();
    scheduleRotation();
  });

  fleetGallery.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse") return;
    hovered = true;
    stopTransition();
    scheduleRotation();
  });
  fleetGallery.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse") return;
    hovered = false;
    allowWhileHovered = false;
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
    if (wrapTransition) return;
    if (!viewport.clientWidth) return;
    const index = Math.max(0, Math.min(slides.length - 1, Math.round(viewport.scrollLeft / viewport.clientWidth)));
    if (index === currentIndex) return;
    currentIndex = index;
    updateControls();
  }, { passive: true });
  window.addEventListener("resize", () => {
    stopTransition();
    viewport.scrollTo({ left: currentIndex * viewport.clientWidth, behavior: "instant" });
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopTransition();
    scheduleRotation();
  });
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) pauseRotation();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (!visible) stopTransition();
      scheduleRotation();
    }, { threshold: 0.25 }).observe(fleetGallery);
  }
  updateControls();
  Promise.all(slides.map((slide) => {
    const image = slide.querySelector("img");
    return image?.decode().catch(() => undefined);
  })).then(() => {
    galleryImagesReady = true;
    controls.hidden = false;
    updateControls();
    scheduleRotation();
  });
}
