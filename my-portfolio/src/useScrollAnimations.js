import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useScrollAnimations() {
  useEffect(() => {
    // Fade in hero on load
    gsap.from(".hero-name", {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });

    // Animate sections as they scroll into view
    gsap.utils.toArray(".section").forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 85%" },
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
      });
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);
}