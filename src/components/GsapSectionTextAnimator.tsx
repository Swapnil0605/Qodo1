"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface GsapSectionTextAnimatorProps {
  children: React.ReactNode;
}

export function GsapSectionTextAnimator({
  children,
}: GsapSectionTextAnimatorProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const sections = Array.from(root.querySelectorAll("section"));

      sections.forEach((section, index) => {
        // Skip horizontal marquee strip and custom choreographed FAQ section
        if (section.classList.contains("marquee-wrapper")) return;
        if (section.id === "faq") return;

        // Collect static section text nodes once at setup (avoiding dynamic rotating panels/accordions)
        const targets = Array.from(
          section.querySelectorAll<HTMLElement>("h1, h2, h3, p")
        ).filter((el) => {
          if (el.offsetParent === null) return false;

          const style = window.getComputedStyle(el);
          if (parseFloat(style.opacity) < 0.05) return false;
          if (style.transform && style.transform !== "none") return false;

          // Keep dynamic state-switching subtrees untouched
          if (el.closest("#who-we-serve article")) return false;
          if (el.closest("#mission-vision") && el.tagName !== "H2") return false;
          if (el.closest("#faq .lg\\:col-span-7")) return false;
          if (el.closest(".orbit-stage")) return false;
          if (el.closest("[data-gsap-skip]")) return false;
          if (el.closest("button")) return false;

          return true;
        });

        if (targets.length === 0) return;

        const playReveal = (fromY: number) => {
          gsap.killTweensOf(targets);
          gsap.fromTo(
            targets,
            {
              y: fromY,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.07,
              ease: "power3.out",
              overwrite: "auto",
            }
          );
        };

        const hideTargets = (toY: number) => {
          gsap.killTweensOf(targets);
          gsap.set(targets, {
            y: toY,
            opacity: 0,
            overwrite: "auto",
          });
        };

        const rect = section.getBoundingClientRect();
        const triggerThreshold = window.innerHeight * 0.75;
        const alreadyReached = index === 0 || rect.top <= triggerThreshold;

        if (!alreadyReached) {
          hideTargets(28);
        } else if (index === 0) {
          playReveal(24);
        }

        ScrollTrigger.create({
          trigger: section,
          start: "top 75%",
          end: "bottom 25%",
          invalidateOnRefresh: true,
          onEnter: () => playReveal(28),
          onEnterBack: () => playReveal(-24),
          onLeave: () => hideTargets(-24),
          onLeaveBack: () => {
            if (index !== 0) hideTargets(28);
          },
        });
      });
    }, root);

    const handleRefresh = () => {
      ScrollTrigger.refresh();
    };

    const rafId = requestAnimationFrame(handleRefresh);
    window.addEventListener("load", handleRefresh);
    document.fonts?.ready?.then(handleRefresh);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", handleRefresh);
      ctx.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
