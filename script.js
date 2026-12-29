const intro = document.getElementById("intro");
const introVideo = document.getElementById("introVideo");
const site = document.getElementById("site");
const skipButton = document.getElementById("skipIntro");
const progress = document.getElementById("introProgress");
let introOpened = false;

function openBirthdaySite() {
  if (introOpened) return;
  introOpened = true;
  intro.classList.add("done");
  site.classList.add("visible");
  site.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "";
  setTimeout(() => { intro.style.display = "none"; }, 1100);
}

document.body.style.overflow = "hidden";
skipButton.addEventListener("click", openBirthdaySite);
introVideo.addEventListener("ended", openBirthdaySite);
introVideo.addEventListener("timeupdate", () => {
  if (introVideo.duration && Number.isFinite(introVideo.duration)) {
    progress.style.width = `${Math.min(100, (introVideo.currentTime / introVideo.duration) * 100)}%`;
  }
});

// If the intro file is missing or cannot autoplay, don't leave the page stuck.
introVideo.addEventListener("error", () => {
  setTimeout(openBirthdaySite, 900);
});
const introSource = introVideo.querySelector("source");
introSource.addEventListener("error", () => setTimeout(openBirthdaySite, 900));

// A safety fallback for browsers that refuse autoplay or a video with no usable duration.
setTimeout(() => {
  if (!introOpened && introVideo.readyState === 0) openBirthdaySite();
}, 9000);

window.addEventListener("load", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
  } else {
    items.forEach((item) => item.classList.add("in-view"));
  }
});

// Try autoplaying the intro. It is muted so mobile browsers are more likely to allow it.
introVideo.play().catch(() => {
  // The 9-second fallback and Skip button keep the site usable if autoplay is blocked.
});
