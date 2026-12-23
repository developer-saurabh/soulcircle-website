/* SoulCircle interactions.
   Replace empty data-video attributes with approved MP4 URLs or embed URLs when supplied. */
(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");

  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav.classList.toggle("open", !isOpen);
  });

  nav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");
      menuButton?.setAttribute("aria-label", "Open navigation");
    });
  });

  function wireCarousel(trackSelector, prevSelector, nextSelector) {
    const track = document.querySelector(trackSelector);
    const prev = document.querySelector(prevSelector);
    const next = document.querySelector(nextSelector);
    if (!track) return;

    const distance = () => {
      const item = track.querySelector(":scope > *");
      return item ? item.getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap || 0) : track.clientWidth * .8;
    };
    prev?.addEventListener("click", () => track.scrollBy({ left: -distance(), behavior: "smooth" }));
    next?.addEventListener("click", () => track.scrollBy({ left: distance(), behavior: "smooth" }));
  }

  wireCarousel(".event-track", ".event-prev", ".event-next");
  wireCarousel(".testimonial-track", ".testimonial-prev", ".testimonial-next");

  // Keep desktop event pagination dots in sync with the horizontal track.
  const eventTrack = document.querySelector(".event-track");
  const dots = [...document.querySelectorAll(".event-dots i")];
  eventTrack?.addEventListener("scroll", () => {
    if (!dots.length) return;
    const max = eventTrack.scrollWidth - eventTrack.clientWidth;
    const progress = max > 0 ? eventTrack.scrollLeft / max : 0;
    const active = Math.min(dots.length - 1, Math.round(progress * (dots.length - 1)));
    dots.forEach((dot, i) => dot.classList.toggle("selected", i === active));
  }, { passive: true });

  const dialog = document.querySelector(".video-dialog");
  const closeDialog = document.querySelector(".dialog-close");
  const dialogName = document.querySelector(".dialog-name");
  const dialogCaption = document.querySelector(".dialog-caption");
  const placeholder = document.querySelector(".dialog-placeholder");

  document.querySelectorAll(".video-card").forEach(card => {
    card.addEventListener("click", () => {
      const name = card.dataset.name || "Dancer testimonial";
      const caption = card.dataset.caption || "";
      const videoUrl = card.dataset.video || "";
      dialogName.textContent = name;
      dialogCaption.textContent = caption;
      placeholder.innerHTML = videoUrl
        ? `<video controls autoplay playsinline style="width:100%;max-height:60vh;background:#000"><source src="${videoUrl}" type="video/mp4">Your browser does not support video playback.</video>`
        : `<span>▶</span><p>Add the real testimonial video URL in <code>script.js</code>.</p>`;
      dialog.showModal();
    });
  });
  closeDialog?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
})();
