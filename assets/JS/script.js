document.addEventListener("DOMContentLoaded", () => {
  // Counter
  const container = document.querySelector(".container1");
  if (container) {
    const counters = [...container.querySelectorAll(".stats .stat h3")];
    counters.forEach(c => (c.textContent = "0+"));

    const animate = (el, target, duration = 2000) => {
      let val = 0, step = target / (duration / 16);
      return new Promise(res => {
        const tick = () => {
          val += step;
          if (val >= target) { el.textContent = target + "+"; res(); }
          else { el.textContent = Math.floor(val) + "+"; requestAnimationFrame(tick); }
        };
        requestAnimationFrame(tick);
      });
    };

    const run = async () => { 
      for (const c of counters) await animate(c, +c.dataset.target); 
    };
    new IntersectionObserver((entries, obs) => {
      if (entries[0].isIntersecting) { run(); obs.disconnect(); }
    }, { threshold: 0.3 }).observe(container);
  }

  // custom-tabs
  document.querySelectorAll(".custom-tabs button").forEach(tab => {
    tab.addEventListener("click", () => {
      const wrapper = tab.closest(".services-content");
      const contents = wrapper.querySelectorAll(".tab-content");
      wrapper.querySelectorAll("button").forEach(t => t.classList.remove("active"));
      contents.forEach(c => (c.style.display = "none"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.target).style.display = "block";
    });
  });

  // Tabs 
  document.querySelectorAll(".tabs .tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const contents = document.querySelectorAll(".service .tab-content");
      document.querySelectorAll(".tabs .tab").forEach(t => t.classList.remove("active"));
      contents.forEach(c => (c.style.display = "none"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.target).style.display = "block";
    });
  });

  
  

  // Navbar Toggle (fa-bars / fa-times)

  const toggleBtn = document.querySelector(".menu-toggle");
  const toggleIcon = toggleBtn?.querySelector("i");
  const nav = document.querySelector("header nav");

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("active");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));

   
    toggleIcon.classList.toggle("fa-bars", !isOpen);
    toggleIcon.classList.toggle("fa-xmark", isOpen);
  });

//  scroll to top
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"  
    });
  })

});

document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".partner-logos");
  const logos = container.innerHTML;

  // Duplicate logos for infinite scroll
  container.innerHTML += logos;

  let scrollAmount = 0;
  const speed = 0.8; // adjust speed

  function animate() {
    scrollAmount -= speed;
    if (Math.abs(scrollAmount) >= container.scrollWidth / 2) {
      scrollAmount = 0; // reset when half moved
    }
    container.style.transform = `translateX(${scrollAmount}px)`;
    requestAnimationFrame(animate);
  }

  animate();
});

