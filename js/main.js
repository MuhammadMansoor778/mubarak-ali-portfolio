/* ==========================================================================
   Mubarak Ali — Portfolio
   main.js
   ========================================================================== */

/* --------------------------------------------------------------------------
   PROJECTS — edit this array to update the "Selected Work" grid.

   - title:     shown on the card
   - category:  "video" | "motion" | "design"  (used by the filter buttons)
   - thumb:     1-8, picks one of the placeholder gradient looks in styles.css
                (swap for a real image later — see README.md)
   - videoId:   a YouTube video ID (the part after "v=" in a YouTube URL),
                or null if there's no video yet. When set, clicking the card
                opens a lightbox and plays it.
   -------------------------------------------------------------------------- */
const PROJECTS = [
  { title: "YouTube Long-Form Edit",        category: "video",  thumb: 1, videoId: null },
  { title: "Faceless Channel — Episode 12", category: "video",  thumb: 2, videoId: null },
  { title: "Motion Graphics Intro",         category: "motion", thumb: 3, videoId: null },
  { title: "CashCow Channel Compilation",   category: "video",  thumb: 4, videoId: null },
  { title: "Brand Promo Edit",              category: "video",  thumb: 5, videoId: null },
  { title: "YouTube Thumbnail Design",      category: "design", thumb: 6, videoId: null },
  { title: "Channel Branding Kit",          category: "design", thumb: 7, videoId: null },
  { title: "Motion Titles & Lower Thirds",  category: "motion", thumb: 8, videoId: null },
];

const CATEGORY_LABEL = {
  video: "Video Editing",
  motion: "Motion Graphics",
  design: "Graphic Design",
};

/* --------------------------------------------------------------------------
   Render work grid
   -------------------------------------------------------------------------- */
const workGrid = document.getElementById("workGrid");

function playIconSVG() {
  return `<svg viewBox="0 0 24 24" width="20" height="20"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`;
}

function renderProjects() {
  workGrid.innerHTML = PROJECTS.map((p, i) => `
    <div class="work-card reveal in-view" data-category="${p.category}" data-index="${i}">
      <div class="work-thumb thumb-${p.thumb}"></div>
      <div class="work-play">${playIconSVG()}</div>
      <div class="work-overlay">
        <span class="work-category">${CATEGORY_LABEL[p.category]}</span>
        <span class="work-title">${p.title}</span>
        ${p.videoId ? "" : `<span class="work-pending">Video coming soon</span>`}
      </div>
    </div>
  `).join("");

  workGrid.querySelectorAll(".work-card").forEach((card) => {
    card.addEventListener("click", () => openLightbox(PROJECTS[card.dataset.index]));
  });
}
renderProjects();

/* --------------------------------------------------------------------------
   Filter buttons
   -------------------------------------------------------------------------- */
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    document.querySelectorAll(".work-card").forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});

/* --------------------------------------------------------------------------
   Lightbox
   -------------------------------------------------------------------------- */
const lightbox = document.getElementById("lightbox");
const lightboxFrame = document.getElementById("lightboxFrame");
const lightboxClose = document.getElementById("lightboxClose");

function openLightbox(project) {
  if (project.videoId) {
    lightboxFrame.innerHTML = `<iframe src="https://www.youtube.com/embed/${project.videoId}?autoplay=1&rel=0" title="${project.title}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  } else {
    lightboxFrame.innerHTML = `
      <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#9a9db0;text-align:center;padding:24px;">
        <div style="font-size:2rem;">🎬</div>
        <p style="max-width:340px;">"${project.title}" doesn't have a video linked yet.<br>Add a YouTube ID in <code>js/main.js</code> → PROJECTS.</p>
      </div>`;
  }
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightboxFrame.innerHTML = "";
  document.body.style.overflow = "";
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

/* --------------------------------------------------------------------------
   Rotating role text in hero
   -------------------------------------------------------------------------- */
const roles = ["Video Editor", "Motion Graphics Designer", "Graphic Designer", "Storyteller"];
const roleEl = document.getElementById("roleText");
let roleIndex = 0;

function cycleRole() {
  roleEl.style.opacity = 0;
  setTimeout(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleEl.textContent = roles[roleIndex];
    roleEl.style.opacity = 1;
  }, 300);
}
roleEl.style.transition = "opacity 0.3s ease";
setInterval(cycleRole, 2400);

/* --------------------------------------------------------------------------
   Header shadow / blur on scroll
   -------------------------------------------------------------------------- */
const header = document.getElementById("siteHeader");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
}, { passive: true });

/* --------------------------------------------------------------------------
   Mobile nav toggle
   -------------------------------------------------------------------------- */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", open);
  // Force a style recalc so the slide-in transition always picks up the
  // new state immediately (defensive — avoids a stale-transform edge case).
  void navLinks.offsetHeight;
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", false);
  });
});

/* --------------------------------------------------------------------------
   Scroll reveal animations
   -------------------------------------------------------------------------- */
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach((el) => observer.observe(el));

/* --------------------------------------------------------------------------
   Contact form -> opens the visitor's email client via mailto:
   (No backend / third-party service — nothing is sent from this page itself.)
   -------------------------------------------------------------------------- */
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent(`Project inquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:mobiali960@gmail.com?subject=${subject}&body=${body}`;
});

/* --------------------------------------------------------------------------
   Footer year
   -------------------------------------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();
