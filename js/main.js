const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

function watchVisibility(element, onChange) {
  if (!("IntersectionObserver" in window)) {
    onChange(true);
    return;
  }

  const observer = new IntersectionObserver(([entry]) => {
    onChange(entry.isIntersecting);
  }, { threshold: 0.01 });

  observer.observe(element);
}

function updateButton(button, paused, subject) {
  button.dataset.paused = String(paused);
  button.querySelector(".sr-only").textContent = `${paused ? "Play" : "Pause"} ${subject}`;
}

function setupBuild(figure) {
  const button = figure.querySelector("[data-motion='build']");
  const layers = Array.from(figure.querySelectorAll("[data-layer]"));
  const assetPath = new URL("../assets/images/", document.currentScript.src);
  let ready = false;
  let loading;
  let visible = false;
  let userPaused = false;
  let userRequestedMotion = false;

  async function syncMotion() {
    const enabled = userRequestedMotion || (!userPaused && !motionPreference.matches);
    if (enabled && visible && !loading) {
      loading = Promise.all(layers.map((layer) => {
        layer.src = new URL(`build-${layer.dataset.layer}.webp`, assetPath);
        return layer.decode();
      }));
      try {
        await loading;
        ready = true;
      } catch {
        button.hidden = true;
        return;
      }
      syncMotion();
      return;
    }

    if (!ready) return;
    figure.classList.toggle("is-animated", enabled);
    figure.classList.toggle("is-playing", enabled && visible && !document.hidden);
    button.hidden = false;
    updateButton(button, !enabled, "illustration");
  }

  button.addEventListener("click", () => {
    userPaused = figure.classList.contains("is-animated");
    userRequestedMotion = !userPaused;
    syncMotion();
  });

  function updatePreference() {
    userRequestedMotion = false;
    if (motionPreference.matches && !loading) {
      button.hidden = false;
      updateButton(button, true, "illustration");
    }
    syncMotion();
  }

  motionPreference.addEventListener("change", updatePreference);
  document.addEventListener("visibilitychange", syncMotion);
  watchVisibility(figure, (isVisible) => {
    visible = isVisible;
    syncMotion();
  });
  updatePreference();
}

function setupHero(video) {
  if (!video?.dataset.source) return;

  const button = document.querySelector("[data-motion='hero']");
  let userPaused = false;
  let userRequestedMotion = false;
  let visible = false;
  let failed = false;

  function prefersStatic() {
    return (motionPreference.matches || navigator.connection?.saveData) && !userRequestedMotion;
  }

  async function syncMotion() {
    if (failed) return;

    const enabled = !userPaused && !prefersStatic();
    updateButton(button, !enabled, "background video");

    if (!enabled || !visible || document.hidden) {
      video.pause();
      if (prefersStatic()) video.classList.remove("is-ready");
      return;
    }

    if (!video.hasAttribute("src")) {
      video.muted = true;
      video.src = video.dataset.source;
    }

    try {
      await video.play();
    } catch (error) {
      if (error.name === "AbortError" || failed) return;
      userPaused = true;
      updateButton(button, true, "background video");
    }
  }

  video.hidden = false;
  button.hidden = false;
  video.addEventListener("playing", () => {
    if (!prefersStatic() && !video.paused) video.classList.add("is-ready");
  });
  video.addEventListener("error", () => {
    failed = true;
    video.classList.remove("is-ready");
    button.hidden = true;
  });

  button.addEventListener("click", () => {
    userPaused = !video.paused;
    userRequestedMotion = !userPaused;
    syncMotion();
  });

  motionPreference.addEventListener("change", () => {
    userRequestedMotion = false;
    syncMotion();
  });
  document.addEventListener("visibilitychange", syncMotion);
  watchVisibility(video, (isVisible) => {
    visible = isVisible;
    syncMotion();
  });
  syncMotion();
}

document.querySelectorAll("[data-build]").forEach(setupBuild);
setupHero(document.querySelector("#hero-video"));
