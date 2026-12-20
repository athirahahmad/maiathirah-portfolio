/* ==========================================
   MA. CYBERSECURITY E-PORTFOLIO
   JavaScript Interactions
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.classList.toggle("active", isOpen);
        });

        // Close menu after selecting a page
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        // Close menu when clicking outside
        document.addEventListener("click", event => {
            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {
                navLinks.classList.remove("open");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }


    // SCROLL REVEAL ANIMATIONS
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("show");
        });
    }


    // CURRENT PAGE NAVIGATION
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }

    });


    // FOOTER YEAR
    const yearElement = document.querySelector("[data-current-year]");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});

// Animated contour-wave background: flowing linework instead of star particles.
document.addEventListener("DOMContentLoaded", () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.createElement("canvas");
  canvas.id = "ambient-waves";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let w = 0, h = 0, dpr = 1, raf = 0, phase = 0;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr);
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
  };
  const drawWaveGroup = (originX, originY, direction, tint, time) => {
    for (let line=0; line<23; line++) {
      ctx.beginPath();
      const spread = line * 13;
      for (let step=0; step<=90; step++) {
        const t = step/90;
        const x = direction === "left" ? originX + t*w*.46 : originX - t*w*.46;
        const y = originY + directionSign(direction)*t*h*.42 + spread + Math.sin(t*7.2 + time + line*.11)*12;
        if (step===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.strokeStyle = tint.replace("ALPHA", String(.12 - line*.0035));
      ctx.lineWidth = .8;
      ctx.stroke();
    }
  };
  const directionSign = d => d === "left" ? 1 : -1;
  const render = () => {
    ctx.clearRect(0,0,w,h);
    phase += .004;
    drawWaveGroup(0, 0, "left", "rgba(40,205,220,ALPHA)", phase);
    drawWaveGroup(w, h, "right", "rgba(139,113,255,ALPHA)", phase*.82);
    raf = requestAnimationFrame(render);
  };
  resize(); render();
  window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",()=>{if(document.hidden) cancelAnimationFrame(raf); else render();});
});
