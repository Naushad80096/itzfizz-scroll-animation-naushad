import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Home() {

  const heroRef = useRef(null);

  useEffect(() => {

    gsap.registerPlugin(ScrollTrigger);

    // Intro animation timeline
    const intro = gsap.timeline();

    intro.from(".headline span", {
      opacity: 0,
      y: 60,
      stagger: 0.08,
      duration: 1,
      ease: "power3.out"
    });

    intro.from(".stat", {
      opacity: 0,
      y: 40,
      stagger: 0.3,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.4");


    // Scroll Animation Timeline
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "+=1500",
        scrub: true,
        pin: true
      }
    });

    scrollTl
      .to(".car", {
        x: 800,
        scale: 1.2,
        rotation: 5,
        ease: "none"
      })
      .to(".headline", {
        y: -200,
        opacity: 0.3,
        ease: "none"
      }, 0)
      .to(".stats", {
        y: -150,
        opacity: 0.5,
        ease: "none"
      }, 0);

  }, []);

  return (

    <div className="bg-black text-white overflow-hidden">

      {/* HERO SECTION */}

      <section
        ref={heroRef}
        className="hero h-screen flex flex-col items-center justify-center relative"
      >

        {/* HEADLINE */}

        <h1 className="headline text-5xl md:text-7xl font-bold tracking-[18px] text-center">

          {"WELCOME ITZFIZZ".split("").map((letter, i) => (
            <span key={i}>{letter}</span>
          ))}

        </h1>


        {/* STATS */}

        <div className="stats flex flex-col md:flex-row gap-12 mt-14">

          <div className="stat text-center">
            <h2 className="text-4xl font-bold">95%</h2>
            <p className="text-gray-400">Client Satisfaction</p>
          </div>

          <div className="stat text-center">
            <h2 className="text-4xl font-bold">120+</h2>
            <p className="text-gray-400">Projects Delivered</p>
          </div>

          <div className="stat text-center">
            <h2 className="text-4xl font-bold">50+</h2>
            <p className="text-gray-400">Happy Clients</p>
          </div>

        </div>


        {/* CAR IMAGE */}

        <img
          src="/car.png"
          className="car absolute bottom-10 left-[-200px] w-[350px]"
        />

      </section>


      {/* SCROLL SECTION */}

      <section className="h-screen flex items-center justify-center bg-gray-900">

        <h2 className="text-4xl font-bold">
          Keep Scrolling
        </h2>

      </section>

    </div>
  );
}