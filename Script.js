gsap.registerPlugin(ScrollTrigger);

const title = document.querySelector(".reveal__title");
const mainTitle = document.querySelector(".main-title");
const scrambles = document.querySelectorAll(".scramble");

let played = false;

// EXACT CODEPEN ANIMATION
function startAnimation() {

  gsap.set(".scramble div", { yPercent: -103 });
  gsap.set(".scramble", { autoAlpha: 1 });

  const animation = gsap.timeline();

  scrambles.forEach((heading, i) => {

    animation
      .to(heading.querySelectorAll("div"), {
        duration: 1,
        yPercent: 0,
        stagger: 0.05,
        ease: "expo.inOut"
      }, (i !== 0) ? "<" : 0)

      .to(
        heading.querySelectorAll("div:not([data-char='.'])"),
        {
          duration: 1,
          yPercent: 103,
          stagger: 0.1,
          ease: "expo.inOut"
        }
      );

  });
}

// SCROLL
gsap.timeline({
  scrollTrigger: {
    trigger: ".reveal",
    start: "top top",
    end: "+=100%",
    scrub: true,
    pin: true,
    onUpdate: (self) => {

      // TEXT SIZE
      let size = 2 + self.progress * 2;
      mainTitle.style.fontSize = size + "rem";

      if (self.progress > 0.9) {

        // MOVE LEFT
        gsap.to(title, {
          left: "5%",
          x: 0,
          duration: 0.3
        });

        if (!played) {
          startAnimation();
          played = true;
        }

      } else {

        // RESET CENTER
        gsap.to(title, {
          left: "50%",
          x: "-50%",
          duration: 0.3
        });

        played = false;
      }
    }
  }
})
.to(".reveal__inner", {
  scale: 1,
  ease: "none"
}, 0);