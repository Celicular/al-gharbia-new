import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Lenis from "lenis";
import AssetImage from "./AssetImage";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let scrollTimeout;

    const updateActiveFromScroll = () => {
      if (location.pathname !== "/") {
        setActiveHash("");
        return;
      }

      const sections = document.querySelectorAll("section[id]");
      const scrollPosition = window.pageYOffset + 200;
      let current = "";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (
          scrollPosition >= sectionTop &&
          scrollPosition < sectionTop + sectionHeight
        ) {
          current = `#${section.getAttribute("id")}`;
        }
      });

      setActiveHash(current);
    };

    const handleScroll = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      setScrolled(scrollTop > 50);

      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(updateActiveFromScroll, 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, [location.pathname]);

  const closeMenu = () => setMenuOpen(false);

  const handleContactClick = (e) => {
    closeMenu();
    if (location.pathname === "/") {
      e.preventDefault();
      const target = document.getElementById("contact");
      if (target) {
        const lenis = Lenis.get(document.documentElement);
        if (lenis) {
          lenis.scrollTo(target, { offset: -150 });
        } else {
          const offsetTop = target.offsetTop - 150;
          window.scrollTo({ top: offsetTop, behavior: "smooth" });
        }
      }
      setActiveHash("#contact");
    } else {
      e.preventDefault();
      navigate("/#contact");
    }
  };

  const isRouteActive = (path) => {
    if (path === "/") {
      return location.pathname === "/" && activeHash !== "#contact";
    }
    return location.pathname === path;
  };

  return (
    <>
      <div className={`top-bar${scrolled ? " hide" : ""}`}>
        <div className="top-bar-container">
          <div className="top-bar-left">
            <div className="top-bar-item">
              <span>Al Gharbia Enterprises Trad &amp; Cont</span>
            </div>
          </div>
        </div>
      </div>

      <nav
        className={`navbar${scrolled ? " hide-top-bar scrolled" : ""}`}
        id="navbar"
      >
        <div className="navbar-container">
          <div className="navbar-brand">
            <Link to="/" onClick={closeMenu} aria-label="Al Gharbia Home">
              <AssetImage
                src="/assets/images/logo/logo.webp"
                alt="Al Gharbia Logo"
                className="navbar-logo"
              />
            </Link>
          </div>
          <div
            className={`hamburger${menuOpen ? " active" : ""}`}
            id="hamburger"
            onClick={() => setMenuOpen((prev) => !prev)}
            role="button"
            tabIndex={0}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setMenuOpen((prev) => !prev);
              }
            }}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
          <ul className={`nav-menu${menuOpen ? " active" : ""}`} id="navMenu">
            <li>
              <Link
                to="/"
                className={`nav-link${isRouteActive("/") ? " active" : ""}`}
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about-us"
                className={`nav-link${isRouteActive("/about-us") ? " active" : ""}`}
                onClick={closeMenu}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className={`nav-link${isRouteActive("/services") ? " active" : ""}`}
                onClick={closeMenu}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/projects"
                className={`nav-link${isRouteActive("/projects") ? " active" : ""}`}
                onClick={closeMenu}
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                to="/certificates"
                className={`nav-link${isRouteActive("/certificates") ? " active" : ""}`}
                onClick={closeMenu}
              >
                Certifications
              </Link>
            </li>
            <li>
              <a
                href="/#contact"
                className={`nav-link${location.pathname === "/" && activeHash === "#contact" ? " active" : ""}`}
                onClick={handleContactClick}
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}
