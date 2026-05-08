const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const progressBar = document.getElementById("progressBar");
const skillFilters = document.querySelectorAll(".skill-filter");
const skillTags = document.querySelectorAll(".skill-tag");
const tiltCards = document.querySelectorAll(".tilt-card");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");

      if (entry.target.querySelector(".counter") || entry.target.classList.contains("counter")) {
        animateCounters();
      }

      revealObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.16,
  }
);

revealItems.forEach((item) => {
  revealObserver.observe(item);
});

function animateCounters() {
  counters.forEach((counter) => {
    if (counter.dataset.animated === "true") {
      return;
    }

    counter.dataset.animated = "true";
    const target = Number(counter.dataset.target);
    const duration = 1400;
    const startTime = performance.now();

    const updateValue = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(target * eased);
      counter.textContent = String(currentValue);

      if (progress < 1) {
        requestAnimationFrame(updateValue);
      }
    };

    requestAnimationFrame(updateValue);
  });
}

window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const width = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  progressBar.style.width = `${width}%`;
});

skillFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    skillFilters.forEach((button) => {
      button.classList.remove("is-active");
      button.setAttribute("aria-pressed", "false");
    });

    filter.classList.add("is-active");
    filter.setAttribute("aria-pressed", "true");
    const group = filter.dataset.filter;

    skillTags.forEach((tag) => {
      const shouldShow = group === "all" || tag.dataset.group === group;
      tag.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

tiltCards.forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((y / rect.height) - 0.5) * -10;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});
