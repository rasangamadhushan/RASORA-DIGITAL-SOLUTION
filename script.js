/* ==================================================
   AD VERA ADVERTISING
   PREMIUM PORTFOLIO JAVASCRIPT
================================================== */


/* ==================================================
   ELEMENTS
================================================== */

const menuBtn =
  document.getElementById("menuBtn");

const navLinks =
  document.getElementById("navLinks");

const header =
  document.getElementById("header");

const navItems =
  document.querySelectorAll(".nav-links a");

const sections =
  document.querySelectorAll("section[id]");

const revealElements =
  document.querySelectorAll(".reveal");

const scrollProgress =
  document.getElementById("scrollProgress");

const backTop =
  document.getElementById("backTop");

const rotatingText =
  document.getElementById("rotatingText");

const cursorGlow =
  document.getElementById("cursorGlow");

const heroCard =
  document.getElementById("heroCard");

const spotlightCards =
  document.querySelectorAll(".spotlight-card");



/* ==================================================
   MOBILE MENU
================================================== */

const closeMenu = () => {

  if (!menuBtn || !navLinks) {
    return;
  }


  navLinks.classList.remove("active");

  menuBtn.classList.remove("active");

  menuBtn.setAttribute(
    "aria-expanded",
    "false"
  );

};



if (menuBtn && navLinks) {

  menuBtn.addEventListener(
    "click",
    () => {

      const isOpen =
        navLinks.classList.toggle(
          "active"
        );


      menuBtn.classList.toggle(
        "active",
        isOpen
      );


      menuBtn.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    }
  );

}



/* Close menu after clicking */

navItems.forEach(
  (link) => {

    link.addEventListener(
      "click",
      closeMenu
    );

  }
);



/* Close with Escape */

document.addEventListener(
  "keydown",
  (event) => {

    if (event.key === "Escape") {

      closeMenu();

    }

  }
);



/* Reset menu on desktop */

window.addEventListener(
  "resize",
  () => {

    if (window.innerWidth > 720) {

      closeMenu();

    }

  }
);



/* ==================================================
   HEADER SCROLL EFFECT
================================================== */

const updateHeader = () => {

  if (!header) {
    return;
  }


  header.classList.toggle(
    "scrolled",
    window.scrollY > 35
  );

};



/* ==================================================
   SCROLL PROGRESS
================================================== */

const updateScrollProgress = () => {

  if (!scrollProgress) {
    return;
  }


  const scrollTop =
    window.scrollY;


  const totalHeight =

    document.documentElement.scrollHeight
    -
    window.innerHeight;


  const progress =

    totalHeight > 0

      ? (scrollTop / totalHeight) * 100

      : 0;


  scrollProgress.style.width =
    `${progress}%`;

};



/* ==================================================
   BACK TO TOP
================================================== */

const updateBackTop = () => {

  if (!backTop) {
    return;
  }


  backTop.classList.toggle(
    "show",
    window.scrollY > 650
  );

};



if (backTop) {

  backTop.addEventListener(
    "click",
    () => {

      window.scrollTo({

        top: 0,

        behavior: "smooth"

      });

    }
  );

}



/* ==================================================
   GLOBAL SCROLL LISTENER
================================================== */

window.addEventListener(
  "scroll",
  () => {

    updateHeader();

    updateScrollProgress();

    updateBackTop();

  },
  {
    passive: true
  }
);



window.addEventListener(
  "load",
  () => {

    updateHeader();

    updateScrollProgress();

    updateBackTop();

  }
);



/* ==================================================
   REVEAL ANIMATION
================================================== */

if ("IntersectionObserver" in window) {


  const revealObserver =
    new IntersectionObserver(

      (entries, observer) => {

        entries.forEach(
          (entry) => {

            if (
              entry.isIntersecting
            ) {

              entry.target
                .classList
                .add("active");


              observer.unobserve(
                entry.target
              );

            }

          }
        );

      },

      {

        threshold: 0.12,

        rootMargin:
          "0px 0px -45px 0px"

      }

    );



  revealElements.forEach(
    (element, index) => {

      element.style.transitionDelay =
        `${Math.min(index % 5, 4) * 70}ms`;


      revealObserver.observe(
        element
      );

    }
  );


} else {


  revealElements.forEach(
    (element) => {

      element.classList.add(
        "active"
      );

    }
  );

}



/* ==================================================
   ACTIVE NAVBAR LINK
================================================== */

if (
  "IntersectionObserver" in window
  &&
  sections.length
) {


  const sectionObserver =
    new IntersectionObserver(

      (entries) => {

        entries.forEach(
          (entry) => {

            if (
              !entry.isIntersecting
            ) {
              return;
            }


            const sectionId =
              entry.target.id;


            navItems.forEach(
              (link) => {

                const href =
                  link.getAttribute(
                    "href"
                  );


                link.classList.toggle(

                  "active",

                  href ===
                  `#${sectionId}`

                );

              }
            );

          }
        );

      },

      {

        rootMargin:
          "-35% 0px -55% 0px",

        threshold:
          0

      }

    );


  sections.forEach(
    (section) => {

      sectionObserver.observe(
        section
      );

    }
  );

}



/* ==================================================
   ROTATING HERO TEXT
================================================== */

const rotatingWords = [

  "Advertising Videos",

  "Social Media Creatives",

  "Podcast Edits",

  "Facebook Promotions",

  "Professional Designs"

];


let rotatingIndex = 0;



const changeRotatingText = () => {

  if (!rotatingText) {
    return;
  }


  rotatingText.classList.add(
    "hide"
  );


  setTimeout(
    () => {

      rotatingIndex =

        (
          rotatingIndex + 1
        )
        %
        rotatingWords.length;


      rotatingText.textContent =
        rotatingWords[
          rotatingIndex
        ];


      rotatingText.classList.remove(
        "hide"
      );

    },
    250
  );

};



if (
  rotatingText
  &&
  !window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches
) {

  setInterval(
    changeRotatingText,
    2600
  );

}



/* ==================================================
   CARD SPOTLIGHT EFFECT
================================================== */

spotlightCards.forEach(
  (card) => {

    card.addEventListener(
      "mousemove",
      (event) => {

        const rect =
          card.getBoundingClientRect();


        const x =
          event.clientX
          -
          rect.left;


        const y =
          event.clientY
          -
          rect.top;


        card.style.setProperty(
          "--mx",
          `${x}px`
        );


        card.style.setProperty(
          "--my",
          `${y}px`
        );

      }
    );

  }
);



/* ==================================================
   HERO CARD 3D TILT
================================================== */

if (
  heroCard
  &&
  window.innerWidth > 900
  &&
  !window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches
) {


  heroCard.addEventListener(
    "mousemove",
    (event) => {

      const rect =
        heroCard.getBoundingClientRect();


      const x =
        event.clientX
        -
        rect.left;


      const y =
        event.clientY
        -
        rect.top;


      const centerX =
        rect.width / 2;


      const centerY =
        rect.height / 2;


      const rotateY =

        (
          x - centerX
        )
        /
        centerX
        *
        4;


      const rotateX =

        (
          centerY - y
        )
        /
        centerY
        *
        4;


      heroCard.style.transform =

        `perspective(1000px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         translateY(-5px)`;

    }
  );



  heroCard.addEventListener(
    "mouseleave",
    () => {

      heroCard.style.transform =
        "";

    }
  );

}



/* ==================================================
   CURSOR GLOW
================================================== */

if (
  cursorGlow
  &&
  window.innerWidth > 900
  &&
  !window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches
) {


  document.addEventListener(
    "mousemove",
    (event) => {

      cursorGlow.style.left =
        `${event.clientX}px`;


      cursorGlow.style.top =
        `${event.clientY}px`;


      cursorGlow.style.opacity =
        "1";

    }
  );



  document.addEventListener(
    "mouseleave",
    () => {

      cursorGlow.style.opacity =
        "0";

    }
  );

}