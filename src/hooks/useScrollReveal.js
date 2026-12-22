import { useEffect } from "react";

export default function useScrollReveal(containerRef, selectors) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const elements = root.querySelectorAll(selectors);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const container = entry.target.closest(
              ".services-grid, .projects-grid, .subsidiaries-grid, .counters-grid, .certifications-grid"
            );
            if (container) {
              const allItems = container.querySelectorAll("[data-reveal]");
              const currentIndex = Array.from(allItems).indexOf(entry.target);
              if (currentIndex >= 0) {
                setTimeout(() => {
                  entry.target.classList.add("active");
                }, currentIndex * 100);
              } else {
                entry.target.classList.add("active");
              }
            } else {
              entry.target.classList.add("active");
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
    );

    elements.forEach((el) => {
      el.classList.add("reveal");
      el.style.willChange = "transform, opacity";
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [containerRef, selectors]);
}
