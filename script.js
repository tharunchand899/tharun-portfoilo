gsap.registerPlugin(ScrollTrigger);

function initScrollAnimations() {
  const isMobile = window.innerWidth <= 768;
  const main = document.querySelector("#main");

  if (!isMobile) {
    const locoScroll = new LocomotiveScroll({
      el: main,
      smooth: true,
    });

    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(main, {
      scrollTop(value) {
        return arguments.length
          ? locoScroll.scrollTo(value, 0, 0)
          : locoScroll.scroll.instance.scroll.y;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      pinType: main.style.transform ? "transform" : "fixed",
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

    setTimeout(() => {
      locoScroll.update();
      ScrollTrigger.refresh();
    }, 800);
  } else {
    // ✅ Full reset for native scroll
    ScrollTrigger.scrollerProxy("#main", {
      scrollTop(value) {
        if (arguments.length) {
          window.scrollTo(0, value);
        } else {
          return window.scrollY;
        }
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      pinType: "fixed",
    });

    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 800);
  }


  // ✅ Run GSAP Animations
  ScrollTrigger.clearMatchMedia();
  runScrollAnimations(isMobile);
}

window.addEventListener("load", initScrollAnimations);


// CURSOR
const cursor = document.getElementById("cursor");

document.addEventListener("mousemove", (e) => {
  const cursorX = e.pageX + -10; // Add a little distance from the mouse pointer (left)
  const cursorY = e.pageY + -10; // Add a little distance from the mouse pointer (top)

  // Update the position of the custom cursor
  cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
});

// NAV BAR HIDDEN MENU
let menuiconinnavbar = document.querySelector("#menuiconinnavbar");
let closeiconinnavbarhiddenmenu = document.querySelector(
  "#closeiconinnavbarhiddenmenu"
);
let navbarhiddenmenu = document.querySelector(".navbarhiddenmenu");

menuiconinnavbar.addEventListener("click", () => {
  // navbarhiddenmenu.style.display = "block"
  // navbarhiddenmenu.style.transform = "translateY(0%)";
  navbarhiddenmenu.style.bottom = "0";
  navbarhiddenmenuinnercontainer.timeScale(1.2).play();
});

closeiconinnavbarhiddenmenu.addEventListener("click", () => {
  // navbarhiddenmenu.style.display = "none";
  // navbarhiddenmenu.style.transform = "translateY(100%)";
  navbarhiddenmenu.style.bottom = "-120%";
  navbarhiddenmenuinnercontainer.timeScale(5).reverse();
});

// NAV BAR HIDDEN MENU INNER CONTAINER ANIMATION
var navbarhiddenmenuinnercontainer = gsap.timeline();

navbarhiddenmenuinnercontainer.from(
  ".navbarhiddenmenuinnercontaineratag span",
  {
    y: -160,
    duration: 2,
    stagger: 0.3,
  }
);

navbarhiddenmenuinnercontainer.from("#navbarhiddenelem", {
  opacity: 0,
  duration: 2,
  ease: "power1.inOut",
});

navbarhiddenmenuinnercontainer.to(".navbarhiddenmenuinnercontaineratag", {
  borderBottom: "1px solid rgb(117, 117, 117)",
  borderWidth: "1px",
  duration: 0.5,
  stagger: 0.5,
  ease: "power1.inOut",
});

navbarhiddenmenuinnercontainer.pause();

// HOME SECTION-1
var homesection1titletl = gsap.timeline();

homesection1titletl.from(".homesection1titlecontainer span h2", {
  y: 150,
  duration: 1,
  stagger: 0.5,
});

homesection1titletl.from(".homesection1contactcontainer a", {
  x: -280,
  duration: 1,
});

homesection1titletl.from(".homesection1scrolldown", {
  display: "none",
  duration: 3,
});

// HOME SECTION-2

function runScrollAnimations(isMobile) {
  // const scroller = !isMobile ? "#main" : undefined;
  const scroller = isMobile ? undefined : "#main";

  // HOME SECTION-2
  ScrollTrigger.matchMedia({
    // Desktop (Locomotive)
    "(min-width: 769px)": function () {
      gsap.from("#main .homesection2elem", {
        opacity: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: "#main .homesection2container",
          scroller: scroller,
          // scroller: window.innerWidth > 425 ? "#main" : undefined,
          start: "top 50%",
          end: "top 30%",
          scrub: 2,
          // markers: true,
        },
      });
    },

    // Mobile (Native scroll)
    "(max-width: 768px)": function () {
      console.log("Locomotive + GSAP running");
      gsap.from("#main .homesection2elem", {
        opacity: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: "#main .homesection2container",
          scroller: scroller,
          // scroller: scrollerElement,
          //  scroller: "#main",
          // scroller: window.innerWidth > 425 ? "#main" : undefined,
          start: "top 50%",
          end: "top 30%",
          scrub: 2,
          // markers: true,
        },
      });
    },
  });

  ScrollTrigger.matchMedia({
    // Desktop (Locomotive)
    "(min-width: 769px)": function () {
      gsap.from(
        ".homesection2container h5, .homesection2container h3, .homesection2container p, .homesection2container span, .homesection2container a",
        {
          opacity: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: "#main .homesection2container",
            scroller: scroller,
            // scroller: "#main",
            // scroller: window.innerWidth > 425 ? "#main" : undefined,
            start: "top 30%",
            end: "top 10%",
            scrub: 2,
            // markers: true,
          },
        }
      );
    },

    // Mobile (Native scroll)
    "(max-width: 768px)": function () {
      gsap.from(
        ".homesection2container h5, .homesection2container h3, .homesection2container p, .homesection2container span, .homesection2container a",
        {
          opacity: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: "#main .homesection2container",
            scroller: scroller,
            // scroller: scrollerElement,
            // scroller: "#main",
            // scroller: window.innerWidth > 425 ? "#main" : undefined,
            start: "top 30%",
            end: "top 10%",
            scrub: 2,
            // markers: true,
          },
        }
      );
    },
  });

  // HOME SECTION-3
  gsap.from(".homesection3elem", {
    opacity: 0,
    duration: 1.2,
    scrollTrigger: {
      trigger: "#main .homesection3container",
      scroller: scroller,
      // scroller: "#main",
      // scroller: window.innerWidth > 425 ? "#main" : undefined,
      start: "top 30%",
      end: "top 10%",
      scrub: 2,
      // markers: true,
    },
  });

  // HOME SECTION-4

  gsap.to(".homesection4innercontainer", {
    opacity: 0,
    // display:"none",

    duration: 2,
    scrollTrigger: {
      trigger: ".homesection4container",
      scroller: scroller,
      // scroller: "#main",
      // markers: true,
      start: "top 0%",
      end: "top -25%",
      scrub: 2,
    },
  });

  gsap.to(".homesection4innercontainer", {
    transform: "scale(25)",
    x: 150,
    duration: 5,
    delay: 1,
    scrollTrigger: {
      trigger: ".homesection4container",
      scroller: scroller,
      // scroller: "#main",
      // markers: true,
      start: "top 0%",
      end: "top -25%",
      scrub: 2,
      pin: true,
    },
  });

  gsap.from("#homesection4part2", {
    opacity: 0,
    duration: 5,
    delay: 1,
    scrollTrigger: {
      trigger: ".homesection5container",
      scroller: scroller,
      // scroller: "#main",
      // markers: true,
      start: "top -10%",
      end: "top -30%",
      scrub: 2,
    },
  });

  // HOME SECTION-6
  let homesection6 = gsap.timeline();

  homesection6.from(".homesection6container h5", {
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".homesection6container",
      scroller: scroller,
      // scroller: "#main",
      // markers: true,
      start: "top 20%",
      end: "top 0%",
      scrub: 2,
    },
  });

  homesection6.from(".homesection6innercontainerbox", {
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".homesection6container",
      scroller: scroller,
      // scroller: "#main",
      // markers: true,
      start: "top 60%",
      end: "top 30%",
      scrub: 2,
    },
  });

  // HOME SECTION-7

  ScrollTrigger.matchMedia({
    // Desktop (min-width: 768px)
    "(min-width: 769px)": function () {
      gsap.to(".homesection7title", {
        top: "13%",
        duration: 3,
        scrollTrigger: {
          trigger: ".homesection7container",
          scroller: scroller,
          // scroller: "#main",
          start: "top 80%",
          end: "top 20%",
          scrub: 2,
          // markers: true,
        },
      });
    },

    // Mobile (max-width: 767px) – Optional if you want different behavior
    "(max-width: 768px)": function () {
      gsap.to(".homesection7title", {
        top: "6%",
        duration: 3,
        scrollTrigger: {
          trigger: ".homesection7container",
          scroller: scroller,
          // scroller: "#main",
          // markers: true,
          start: "top 70%",
          end: "top 20%",
          scrub: 2,
        },
      });
    },

   
  });

  // FOOTER

  ScrollTrigger.matchMedia({
    // Desktop (min-width: 769px)
    "(min-width: 769px)": function () {
      gsap.from(".footerelem", {
        opacity: 0,
        duration: 3,
        scrollTrigger: {
          trigger: "footer",
          scroller: scroller,
          // scroller: "#main",
          // markers: true,
          start: "top 70%",
          end: "top 55%",
          scrub: 2,
        },
      });
    },

    // Mobile (max-width: 768px) – Optional if you want different behavior
    "(max-width: 768px)": function () {
      gsap.from(".footerelem", {
        opacity: 0,
        duration: 3,
        scrollTrigger: {
          trigger: "footer",
          scroller: scroller,
          // scroller: "#main",
          // markers: true,
          start: "top 30%",
          end: "top 15%",
          scrub: 2,
        },
      });
    },
  });
}

const particles = document.querySelectorAll(".homesection3imgpattern1");

particles.forEach((p) => {
  // Random floating motion
  gsap.to(p, {
    x: () => Math.random() * 300 - 150,
    y: () => Math.random() * 300 - 150,

    duration: 8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  // Continuous rotation
  gsap.to(p, {
    rotation: 360,
    duration: 10 + Math.random() * 5,
    repeat: -1,
    ease: "sine.inOut",
  });
});

const htmlcss = document.querySelector("#htmlcss");
const js = document.querySelector("#js");
const react = document.querySelector("#react");
const gsapspan = document.querySelector("#gsap");
const tailwind = document.querySelector("#tailwind");
const python = document.querySelector("#python");
const Sql = document.querySelector("#sql");
// const mongoDB = document.querySelector("#mongoDB");

const arrhomesection3span = [
  htmlcss,
  js,
  react,
  gsapspan,
  tailwind,
  python,
  Sql,
  // mongoDB,
];

const homesection3imgpattern1 = document.querySelectorAll(
  ".homesection3imgpattern1"
);
const homesection3img2 = document.querySelector("#homesection3img2");
const homesection3img4 = document.querySelector("#homesection3img4");
const homesection3img6 = document.querySelector("#homesection3img6");
const homesection3img8 = document.querySelector("#homesection3img8");
const homesection3img10 = document.querySelector("#homesection3img10");
const arrhomesectionimg = [
  homesection3img2,
  homesection3img4,
  homesection3img6,
  homesection3img8,
  homesection3img10,
];

htmlcss.addEventListener("mouseenter", () => {
  homesection3imgpattern1.forEach((img) => {
    img.setAttribute("src", "Images/html.png");
    img.style.display = "block";
  });

  arrhomesectionimg.forEach((img) => {
    img.setAttribute("src", "Images/css.png");
  });
});

js.addEventListener("mouseenter", () => {
  homesection3imgpattern1.forEach((img) => {
    img.setAttribute("src", "Images/js.png");
    img.style.display = "block";
  });
});

react.addEventListener("mouseenter", () => {
  homesection3imgpattern1.forEach((img) => {
    img.setAttribute("src", "Images/react.png");
    img.style.display = "block";
  });
});

gsapspan.addEventListener("mouseenter", () => {
  homesection3imgpattern1.forEach((img) => {
    img.setAttribute("src", "Images/gsap.png");
    img.style.display = "block";
  });
});

tailwind.addEventListener("mouseenter", () => {
  homesection3imgpattern1.forEach((img) => {
    img.setAttribute("src", "Images/tailwind.png");
    img.style.display = "block";
    img.style.width = "80px";
    img.style.borderRadius = "50%";
  });
});
python.addEventListener("mouseenter", () => {
  homesection3imgpattern1.forEach((img) => {
    img.setAttribute("src", "Images/python.png");
    img.style.display = "block";
  });
});
Sql.addEventListener("mouseenter", () => {
  homesection3imgpattern1.forEach((img) => {
    img.setAttribute("src", "Images/sql-database.png");
    img.style.display = "block";
  });
});

// mongoDB.addEventListener("mouseenter", () => {
//   homesection3imgpattern1.forEach((img) => {
//     img.setAttribute("src", "Images/mongoDB.png");
//     img.style.display = "block";
//   });
// });

// HOME SECTION-8
const homesection8transparentline = document.querySelectorAll(
  ".homesection8transparentline"
);

window.addEventListener("mousemove", (e) => {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  // Use the center of the element instead of the screen center
  homesection8transparentline.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = mouseX - centerX;
    const deltaY = mouseY - centerY;

    const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);

    const finalangle = angle - 180;

    item.style.transform = `rotate(${finalangle}deg)`;
  });
});
