import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

const navToggler = document.querySelector(".nav-toggler");
const navBags = document.querySelectorAll(".nav-bg");

const linkBlocks = [
  ".nav-socials .line, .nav-legal .line",
  ".nav-primary-links .line",
  ".nav-secondary-links .line",
];

SplitText.create(".nav-items a", {
  type: "lines",
  mask: "lines",
  linesClass: "line",
});

let isMenuOpen = false;
let isAnimating = false;

const t1 = gsap.timeline({
  paused: true,
  onComplete: () => {
    isAnimating = false;
  },
  onReverseComplete: () => {
    gsap.set(linkBlocks.join(", "), { y: "100%" });
    isAnimating = false;
  },
});

navToggler.addEventListener("click", () => {
  if (isAnimating) return;
  isAnimating = true;

  navToggler.classList.toggle("open");

  if (!isMenuOpen) {
    t1.play();
    animateLinksIn();
  } else {
    t1.reverse();
  }

  isMenuOpen = !isMenuOpen;
});

t1.to(navBags, {
  scaleY: 1,
  duration: 0.57,
  stagger: 0.1,
  ease: "power3.inOut",
});

t1.to(
  ".nav-items",
  {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    duration: 0.75,
    ease: "power3.inOut",
  },
  "-=0.6",
);


function animateLinksIn() {
  linkBlocks.forEach((selector) => {
    gsap.fromTo(selector, {
      y: "100%"
    }, {
      y: "0%",
      duration: 0.75,
      ease: "power3.inOut",
      stagger: 0.05,
      delay: 0.85,

    });
  });
}