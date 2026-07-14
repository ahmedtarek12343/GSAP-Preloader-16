import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import CustomEase from "gsap/src/CustomEase";
import SplitText from "gsap/src/SplitText";
import ScrollTrigger from "gsap/src/ScrollTrigger";
import { SlowMo } from "gsap/all";
import { RoughEase } from "gsap/all";
gsap.registerPlugin(SplitText, CustomEase, ScrollTrigger, SlowMo, RoughEase);

CustomEase.create("hop", "0.9,0,0.1,1");
CustomEase.create("glide", "0.8,0,0.2,1");
const App = () => {
  useGSAP(() => {
    const split = new SplitText(".main-text", {
      type: "chars",
      mask: "chars",
    });
    const bottomSplit = new SplitText(".bottom-text", {
      type: "lines",
      chars: "lines",
    });
    const centerX = window.innerWidth / 2;
    const initCharRect = split.masks[0].getBoundingClientRect();
    const lastCharRect =
      split.masks[split.masks.length - 1].getBoundingClientRect();
    gsap.set(split.chars, {
      yPercent: gsap.utils.wrap([-100, 100]),
    });
    const sliced = split.chars.slice(1, -1);

    const tween = gsap.to(".scroll-part", {
      yPercent: -100,
      paused: true,
    });

    ScrollTrigger.create({
      trigger: ".hero",
      start: "top top",
      pin: true,
      scrub: true,
      animation: tween,
      markers: true,
    });

    const tl = gsap
      .timeline()
      .from(".img-wrapper", {
        clipPath: "inset(100% 0 0 0)",
        stagger: 0.85,
        ease: "hop",
      })
      .to(
        ".img-wrapper",
        {
          scale: 1.2,
          stagger: 0.85,
          ease: "power1.inOut",
        },
        "<",
      )
      .to(
        split.chars,
        {
          yPercent: 0,
          ease: "glide",
        },
        0.2,
      )
      .from(
        bottomSplit.lines,
        {
          opacity: 0,
          stagger: 0.1,
          y: 40,
        },
        0.2,
      )
      .to(sliced, {
        yPercent: gsap.utils.wrap([100, -100]),
        duration: 1,
        ease: "expo.in",
      })
      .to([split.masks[0], split.masks[split.masks.length - 1]], {
        x: (i) => {
          if (i === 0) {
            return centerX - initCharRect.width - initCharRect.left;
          }
          return centerX - lastCharRect.left;
        },
        duration: 1,
        ease: "power2.inOut",
      })
      .to(
        bottomSplit.lines,
        {
          y: 80,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
        },
        "<",
      )
      .add("bar-mark")
      .to(
        ".img-wrapper",
        {
          clipPath: "inset(0 0 100% 0)",
          ease: "power2.inOut",
          duration: 1,
        },
        "<0.2",
      )
      .to(
        ".preloader",
        {
          clipPath: "inset(0 0 100% 0)",
          ease: "power2.inOut",
          duration: 1,
        },
        "<0.35",
      )
      .to(
        ".main-text-wrapper",
        {
          bottom: "100%",
          scale: 0.5,
          duration: 1,
          ease: "power4.inOut",
          onComplete: () => {
            gsap.set(".main-text-wrapper", {
              position: "fixed",
              top: "0",
            });
            gsap.set(".navbar", {
              backgroundColor: "white",
            });
          },
        },
        "<0.1",
      )
      .to(
        ".main-text",
        {
          color: "#000",
        },
        "<0.3",
      );

    gsap.from(".bar-loader", {
      scaleX: 0,
      transformOrigin: "left",
      ease: "power1.inOut",
      duration: tl.labels["bar-mark"],
    });
  });
  return (
    <>
      <div className="fixed top-0 left-1/2 -translate-x-1/2 px-4 w-full navbar py-1 text-md flex justify-between items-center z-10 border-b">
        <div className="">Home</div>
        <div className="hidden md:block">Journey</div>
        <div className="hidden md:block">About</div>
        <div className="hidden md:block">AT Foundation</div>
        <div className="hidden md:block">Gallery</div>
        <div className="hidden md:block">Press</div>
        <div className="hidden md:block">Contact</div>
      </div>
      <div className="hero relative h-screen overflow-hidden">
        <div className="video-container absolute top-0 left-0 inset-0">
          <video
            src="aow.webm"
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
          ></video>
        </div>
        <div className="absolute mix-blend-screen bg-white h-screen w-full scroll-part top-0 md:pt-40 pt-20 flex flex-col gap-8 md:gap-2 inset-0 px-4">
          <div className="h-[1px] w-full bg-black hidden md:block" />
          <div className="text-center w-full text-[max(10.5vw,4rem)] leading-none">
            The Life
          </div>
          <div className="h-[1px] w-full bg-black " />
          <div className="text-center w-full text-[max(10.5vw,4rem)] leading-none">
            of
          </div>
          <div className="h-[1px] w-full bg-black " />
          <div className="flex justify-between w-full text-[max(10.5vw,4rem)] leading-none">
            <span>David</span>
            <span>Alaba</span>
          </div>
        </div>
        <div className="preloader fixed top-0 left-0 inset-0 bg-black" />
        <div className="bar-loader absolute top-0 w-full bg-white h-1" />
        <div className="relative top-15 flex justify-center">
          <div className="w-[max(28vw,20rem)] overflow-hidden">
            <img
              src="/66f1cd4643e1c29d218aa558_load-1.webp"
              alt=""
              className="w-full h-full object-cover img-wrapper"
            />
          </div>
          <div className="absolute top-0 w-[max(28vw,20rem)] overflow-hidden">
            <img
              src="/66f1cd4612d3e58e03276dd0_load-2.webp"
              alt=""
              className="w-full h-full object-cover img-wrapper"
            />
          </div>
          <div className=" absolute top-0 w-[max(28vw,20rem)] overflow-hidden">
            <img
              src="/66f1cd46a8429a921fcc619e_load-3.webp"
              alt=""
              className="w-full h-full object-cover img-wrapper"
            />
          </div>
          <div className="absolute top-0 w-[max(28vw,20rem)] overflow-hidden">
            <img
              src="/66f1cd46086c63af0ae2b65d_load-4.webp"
              alt=""
              className="w-full h-full object-cover img-wrapper"
            />
          </div>
          <div className="absolute main-text-wrapper bottom-0 translate-y-1/2 left-1/2 -translate-x-1/2">
            <h1 className="main-text uppercase text-white font-bold text-[max(6vw,3rem)] whitespace-nowrap leading-[0.9]">
              Ahmed Tarek
            </h1>
          </div>
        </div>
        <div className="absolute bottom-5 max-w-md left-1/2 -translate-x-1/2 text-center">
          <p className="bottom-text text-white leading-none">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam
            voluptas praesentium nihil itaque!
          </p>
        </div>
      </div>
      <div className="h-screen">
        <h1>This is the second part</h1>
      </div>
      <div className="h-screen"></div>
    </>
  );
};

export default App;
