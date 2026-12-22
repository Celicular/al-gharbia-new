import { Link, useLocation, useNavigate } from "react-router-dom";
import Lenis from "lenis";

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleContactClick = (e) => {
    e.preventDefault();
    if (location.pathname === "/") {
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
    } else {
      navigate("/#contact");
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about-us">About</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/projects">Projects</Link>
              </li>
              <li>
                <Link to="/certificates">Certifications</Link>
              </li>
              <li>
                <a href="/#contact" onClick={handleContactClick}>
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Services</h4>
            <ul>
              <li>
                <Link to="/services">Building &amp; Infrastructure</Link>
              </li>
              <li>
                <Link to="/services">EPC Contracting</Link>
              </li>
              <li>
                <Link to="/services">Road Works</Link>
              </li>
              <li>
                <Link to="/services">Heavy Equipment Rental</Link>
              </li>
              <li>
                <Link to="/services">Project Management</Link>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Contact Info</h4>
            <p>
              <strong>Salalah Office:</strong>
            </p>
            <p>
              <i className="fas fa-phone"></i> +968 23211 360
            </p>
            <p>
              <i className="fas fa-map-marker-alt"></i> Samahram St, Salalah,
              Oman
            </p>
            <p style={{ marginTop: "15px" }}>
              <strong>Muscat Office:</strong>
            </p>
            <p>
              <i className="fas fa-phone"></i> +968 24590 710
            </p>
            <p>
              <i className="fas fa-map-marker-alt"></i> Al Gharbia Group
              Headquarters, Muscat, Oman
            </p>
            <p style={{ marginTop: "15px" }}>
              <i className="fas fa-envelope"></i> info@algharbia.com
            </p>
          </div>
          <div className="footer-column">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#" className="social-icon" title="Facebook">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="social-icon" title="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="social-icon" title="LinkedIn">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="#" className="social-icon" title="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Al-Gharbia Enterprises All rights reserved.</p>
          <p
            style={{
              fontSize: "0.65rem",
              color: "#014f43",
              lineHeight: 1,
              marginTop: "8px",
              userSelect: "text",
            }}
          >
            a HSWeb Creation
          </p>
        </div>
      </div>
    </footer>
  );
}
