(() => {
  "use strict";

  const root = document.documentElement;
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const darkModeQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const themeButtons = [...document.querySelectorAll("[data-theme-toggle]")];
  const motionButtons = [...document.querySelectorAll("[data-motion-toggle]")];
  const mediaBlocks = [...document.querySelectorAll("[data-background-media]")];
  const videos = mediaBlocks.map((block) => block.querySelector("[data-background-video]")).filter(Boolean);
  let mediaReady = false;

  const readPreference = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };

  const writePreference = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      // The page remains fully usable when storage is unavailable.
    }
  };

  const preferredTheme = () => {
    const stored = readPreference("jawad-theme");
    if (stored === "light" || stored === "dark") return stored;
    return darkModeQuery.matches ? "dark" : "light";
  };

  const prefersReducedMotion = () => {
    const stored = readPreference("jawad-motion");
    if (stored === "reduced") return true;
    if (stored === "full") return false;
    return reducedMotionQuery.matches || Boolean(connection && connection.saveData);
  };

  const updateTheme = (theme) => {
    root.dataset.theme = theme;
    themeButtons.forEach((button) => button.setAttribute("aria-pressed", String(theme === "dark")));
  };

  const isHydrated = (video) => Boolean(video && video.dataset.hydrated === "true");

  const hydrateVideo = (video) => {
    if (!video || !mediaReady || isHydrated(video) || prefersReducedMotion()) return;
    const source = video.querySelector("source[data-src]");
    if (!source || !source.dataset.src) return;
    source.src = source.dataset.src;
    video.dataset.hydrated = "true";
    video.load();
  };

  const pauseVideo = (video) => {
    if (!video) return;
    if (!video.paused) video.pause();
  };

  const unloadVideo = (video) => {
    if (!video) return;
    pauseVideo(video);
    const source = video.querySelector("source[data-src]");
    if (source) source.removeAttribute("src");
    delete video.dataset.hydrated;
    video.load();
  };

  let visibleVideos = new Map();

  const refreshVisibleVideos = () => {
    visibleVideos = new Map();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    mediaBlocks.forEach((block) => {
      const video = block.querySelector("[data-background-video]");
      const rect = block.getBoundingClientRect();
      const visibleHeight = Math.max(0, Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0));
      if (video && visibleHeight > 0) visibleVideos.set(video, visibleHeight / Math.max(rect.height, 1));
    });
  };

  const playMostVisibleVideo = () => {
    if (!mediaReady || document.hidden || prefersReducedMotion()) {
      videos.forEach(pauseVideo);
      return;
    }

    const active = [...visibleVideos.entries()]
      .sort((first, second) => second[1] - first[1])[0]?.[0];

    videos.forEach((video) => {
      if (video !== active) {
        pauseVideo(video);
        return;
      }
      hydrateVideo(video);
      const promise = video.play();
      if (promise) promise.catch(() => {});
    });
  };

  const updateMotion = () => {
    const reduced = prefersReducedMotion();
    root.dataset.motion = reduced ? "reduced" : "full";
    motionButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(reduced));
      button.setAttribute("aria-label", reduced ? button.dataset.labelRestore : button.dataset.labelReduce);
    });

    if (reduced) {
      visibleVideos = new Map();
      videos.forEach(unloadVideo);
    } else if (mediaReady) {
      mediaBlocks
        .filter((block) => block.dataset.eager === "true")
        .forEach((block) => hydrateVideo(block.querySelector("[data-background-video]")));
      refreshVisibleVideos();
      playMostVisibleVideo();
    }
  };

  updateTheme(preferredTheme());
  updateMotion();

  const activateBackgroundMedia = () => {
    mediaReady = true;
    if (!prefersReducedMotion()) {
      playMostVisibleVideo();
      if (!visibleVideos.size) {
        window.requestAnimationFrame(() => {
          if (!visibleVideos.size) refreshVisibleVideos();
          playMostVisibleVideo();
        });
      }
    }
  };

  const scheduleBackgroundMedia = () => {
    window.setTimeout(() => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(activateBackgroundMedia, { timeout: 800 });
      } else {
        activateBackgroundMedia();
      }
    }, 1400);
  };

  if (document.readyState === "complete") scheduleBackgroundMedia();
  else window.addEventListener("load", scheduleBackgroundMedia, { once: true });

  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      writePreference("jawad-theme", next);
      updateTheme(next);
    });
  });

  motionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      writePreference("jawad-motion", root.dataset.motion === "reduced" ? "full" : "reduced");
      updateMotion();
    });
  });

  darkModeQuery.addEventListener("change", () => {
    if (!readPreference("jawad-theme")) updateTheme(preferredTheme());
  });
  reducedMotionQuery.addEventListener("change", () => {
    if (!readPreference("jawad-motion")) updateMotion();
  });

  if ("IntersectionObserver" in window) {
    const preloadObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || !mediaReady || prefersReducedMotion()) return;
        const video = entry.target.querySelector("[data-background-video]");
        if (video) hydrateVideo(video);
        preloadObserver.unobserve(entry.target);
      });
    }, { rootMargin: "420px 0px" });

    const playbackObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target.querySelector("[data-background-video]");
        if (!video) return;
        if (entry.isIntersecting) visibleVideos.set(video, entry.intersectionRatio);
        else visibleVideos.delete(video);
      });
      playMostVisibleVideo();
    }, { threshold: [0, 0.15, 0.35, 0.6, 0.85] });

    mediaBlocks.forEach((block) => {
      preloadObserver.observe(block);
      playbackObserver.observe(block);
    });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8%", threshold: 0.08 });

    document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));
  } else {
    document.querySelectorAll("[data-reveal]").forEach((element) => element.classList.add("is-visible"));
    mediaBlocks.forEach((block) => {
      const video = block.querySelector("[data-background-video]");
      if (video) hydrateVideo(video);
    });
  }

  document.addEventListener("visibilitychange", playMostVisibleVideo);

  const header = document.querySelector("[data-site-header]");
  const updateHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 24);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  document.querySelectorAll("[data-mobile-menu]").forEach((menu) => {
    const summary = menu.querySelector("summary");
    const updateMenuLabel = () => {
      if (!summary) return;
      summary.setAttribute("aria-label", menu.open ? summary.dataset.labelClose : summary.dataset.labelOpen);
    };
    menu.addEventListener("toggle", updateMenuLabel);
    menu.querySelectorAll("[data-menu-link]").forEach((link) => {
      link.addEventListener("click", () => {
        menu.open = false;
        updateMenuLabel();
      });
    });
  });
})();
