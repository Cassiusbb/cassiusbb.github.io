/*
  JavaScript & Animation — Worksheet Examples (1–6)

  IMPORTANT:
  - Normally run ONE example at a time.
  - Examples 5 and 6 can run together because they animate different images.
  - Make sure Examples 2–4 remain commented out (they animate the same element).
*/
gsap.registerPlugin(ScrollTrigger);
document.addEventListener("DOMContentLoaded", () => {

  var swiper = new Swiper(".mySwiper", {
      effect: "flip",
      grabCursor: true,
      pagination: {
        el: ".swiper-pagination",
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });

  /* --------------------------------------------------
     Footer year
  -------------------------------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* --------------------------------------------------
     Shared element references
  -------------------------------------------------- */
  const images = document.querySelectorAll(".hero-image");

  /* ==================================================
     Example 1 — Fade and Slide (CSS + JS)
     (Currently DISABLED)
  ================================================== */
  /*
  setTimeout(() => {
    if (heroImage) heroImage.classList.add("fade-in");
    if (description) description.classList.add("fade-in");
  }, 300);
  */


  /* ==================================================
     Example 2 — Movement with setInterval()
     (DISABLED)
  ================================================== */
  /*
  let position = 0;
  const speed = 2;
  const maxPosition = 200;

  if (heroImage) {
    const intervalId = setInterval(() => {
      position += speed;
      heroImage.style.transform = `translateX(${position}px)`;

      if (position >= maxPosition) {
        clearInterval(intervalId);
      }
    }, 20);
  }
  */


  /* ==================================================
     Example 3 — Bounce
     (DISABLED)
  ================================================== */
  /*
  if (heroImage) {
    let position = 0;
    let speed = 3;

    const maxPosition = 200;
    const minPosition = 0;

    setInterval(() => {
      position += speed;

      if (position >= maxPosition || position <= minPosition) {
        speed *= -1;
      }

      heroImage.style.transform = `translateX(${position}px)`;
    }, 20);
  }
  */


  /* ==================================================
     Example 4 — Acceleration
     (DISABLED)
  ================================================== */
  /*
  let position = 0;
  let velocity = 0;
  const acceleration = 0.2;

  if (heroImage) {
    const intervalId = setInterval(() => {
      velocity += acceleration;
      position += velocity;

      heroImage.style.transform = `translateX(${position}px)`;

      if (position >= 400) {
        clearInterval(intervalId);
      }
    }, 20);
  }
  */


  // /* ==================================================
  //    Example 5 — First GSAP Animation (Menu image)
  //    (ENABLED)
  // ================================================== */
  //   if (typeof gsap === "undefined") {
  //   console.warn("GSAP is not loaded. Check the GSAP <script> tag order.");
  // } else if (heroImage) {
  //   gsap.from(heroImage, {
  //     y: 100,
  //     opacity: 0,
  //     duration: 1.5,
  //     ease: "power2.out"
  //   });
  // }

  // if (typeof gsap === "undefined") {
  //   console.warn("GSAP is not loaded. Check the GSAP <script> tag order.");
  // } else if (menuImage) {
  //   gsap.from(menuImage, {
  //     y: 100,
  //     opacity: 0,
  //     duration: 1.5,
  //     ease: "power2.out"
  //   });
  // }


  /* ==================================================
     Example 6 — Second GSAP Animation (Cocktails image)
     (ENABLED)
  ================================================== */
  //   if (typeof gsap === "undefined") {
  //     console.warn("GSAP is not loaded. Check the GSAP <script> tag order.");
  //   } else if (cocktailImage) {
  //     gsap.from(cocktailImage, {
  //       x: -150,
  //       opacity: 0,
  //       duration: 6,
  //       ease: "power3.out",
  //       delay: 0.3
  //     });
  //   }

  // });

  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".hero-image").forEach((img) => {
    gsap.from(img, {
      opacity: 0,
      y: 60, // subtle movement 
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: img,
        start: "top 85%",
        end: "top 60%",
        scrub: true,
      },
    });
  });

  gsap.utils.toArray(".hero-image").forEach((img) => {
    gsap.to(img, {
      y: -80,
      ease: "none",
      scrollTrigger: {
        trigger: img,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  gsap.from(".reveal-text", {
    opacity: 0,
    y: 65,
    duration: 1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".reveal-text",
      start: "top 65%",
    },
  });
});