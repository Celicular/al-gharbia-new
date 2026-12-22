import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";

export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      respectReducedMotion: false,
      stopInertiaOnNavigate: true,
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;

    if (hash) {
      const targetId = hash.slice(1);
      const scrollToTarget = () => {
        const element = document.getElementById(targetId);
        if (element) {
          if (lenis) {
            lenis.scrollTo(element, { offset: -150 });
          } else {
            const offsetTop = element.offsetTop - 150;
            window.scrollTo({ top: Math.max(0, offsetTop), behavior: "smooth" });
          }
          return true;
        }
        return false;
      };

      if (!scrollToTarget()) {
        const timeout = setTimeout(scrollToTarget, 150);
        return () => clearTimeout(timeout);
      }
      return;
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname, hash]);

  return null;
}
