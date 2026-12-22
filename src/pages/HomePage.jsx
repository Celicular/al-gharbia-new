import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Lenis from "lenis";
import Seo from "../components/Seo";
import AssetImage from "../components/AssetImage";
import useScrollReveal from "../hooks/useScrollReveal";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

const SERVICES = [
  {
    image: "/assets/services/Picture1.webp",
    icon: "fas fa-building",
    title: "Building & Infrastructure",
    description:
      "Comprehensive construction and infrastructure development solutions with world-class quality standards and expert engineering.",
  },
  {
    image: "/assets/services/Picture2.webp",
    icon: "fas fa-cogs",
    title: "EPC Contracting",
    description:
      "Engineering, Procurement, and Construction expertise delivering complete project solutions from conception to successful completion.",
  },
  {
    image: "/assets/services/Picture3.webp",
    icon: "fas fa-road",
    title: "Road Works",
    description:
      "Professional road construction and maintenance services using advanced engineering techniques and industry best practices.",
  },
  {
    image: "/assets/services/picture4.webp",
    icon: "fas fa-cubes",
    title: "Ready Mix Concrete",
    description:
      "High-quality ready mix concrete production and supply meeting international standards and project timelines.",
  },
  {
    image: "/assets/services/Picture5.webp",
    icon: "fas fa-hammer",
    title: "Aluminum Fabrication",
    description:
      "Custom aluminum fabrication and installation with precision engineering expertise and superior craftsmanship quality.",
  },
  {
    image: "/assets/services/Picture6.webp",
    icon: "fas fa-tractor",
    title: "Earth Works",
    description:
      "Precision earth moving and site preparation services ensuring optimal project foundation and site conditions.",
  },
];

const CERTIFICATIONS = [
  {
    icon: "fas fa-certificate",
    title: "ISO 9001:2015",
    description: "Quality Management System",
  },
  {
    icon: "fas fa-leaf",
    title: "ISO 14001:2015",
    description: "Environmental Management System",
  },
  {
    icon: "fas fa-shield-alt",
    title: "ISO 45001:2018",
    description: "Occupational Health & Safety",
  },
  {
    icon: "fas fa-lock",
    title: "ISO 22301:2019",
    description: "Business Continuity Management",
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  const heroBgRef = useRef(null);
  const stickyParentRef = useRef(null);
  const stickyRef = useRef(null);

  const [hidePreloader, setHidePreloader] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useScrollReveal(
    pageRef,
    ".service-card, .subsidiary-tile, .cert-card, .project-card, [data-reveal]"
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setHidePreloader(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (heroBgRef.current) {
          const scrollPosition = window.pageYOffset;
          heroBgRef.current.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const updateHorizontalScroll = () => {
      const sticky = stickyRef.current;
      const stickyParent = stickyParentRef.current;
      if (!sticky || !stickyParent) return;

      if (window.innerWidth <= 1024) {
        sticky.scrollLeft = 0;
        return;
      }

      const scrollWidth = sticky.scrollWidth;
      const verticalScrollHeight =
        stickyParent.getBoundingClientRect().height -
        sticky.getBoundingClientRect().height;

      if (verticalScrollHeight <= 0) return;

      const stickyPosition = sticky.getBoundingClientRect().top;
      if (stickyPosition > 1) return;

      const scrolled = stickyParent.getBoundingClientRect().top;
      sticky.scrollLeft = (scrollWidth / verticalScrollHeight) * -scrolled * 0.85;
    };

    window.addEventListener("scroll", updateHorizontalScroll, { passive: true });
    window.addEventListener("resize", updateHorizontalScroll);
    return () => {
      window.removeEventListener("scroll", updateHorizontalScroll);
      window.removeEventListener("resize", updateHorizontalScroll);
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
      phone: formData.phone.trim(),
      company: formData.company.trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      alert("Please fill in all required fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(payload.email)) {
      alert("Please enter a valid email address");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/save-lead`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        alert(
          "✓ Thank you! We have received your message. We will get back to you soon."
        );
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          message: "",
        });
      } else {
        alert("Error: " + (data.message || "Failed to submit form"));
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Error submitting form. Please try again or contact us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToContact = () => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      const lenis = Lenis.get(document.documentElement);
      if (lenis) {
        lenis.scrollTo(contactEl, { offset: -150 });
      } else {
        contactEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="page-home" ref={pageRef}>
      <Seo
        title="Al-Gharbia Enterprises - Building Oman's Future Since 1975"
        description="Al-Gharbia Enterprises is a leading construction and engineering conglomerate in Oman since 1975, delivering excellence across infrastructure, EPC contracting, road works, ready mix concrete, aluminum fabrication, and earth works."
        keywords="Al-Gharbia Enterprises, Al Gharbia Group, construction Oman, engineering Oman, Salalah, Muscat, EPC contracting, road works, ready mix concrete"
        path="/"
      />

      <div className={`preloader${hidePreloader ? " hide" : ""}`} id="preloader">
        <div className="preloader-content">
          <AssetImage
            src="/assets/images/logo/logo.webp"
            alt="Al Gharbia Logo"
            className="preloader-logo"
          />
          <div className="loader"></div>
        </div>
      </div>

      <section className="hero" id="home">
        <div className="hero-canvas"></div>
        <div
          ref={heroBgRef}
          className="hero-background"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&h=1080&fit=crop')",
          }}
        ></div>
        <div className="hero-overlay"></div>
        <div className="hero-gradient-top"></div>
        <div className="hero-gradient-bottom"></div>

        <div className="hero-float hero-float-1"></div>
        <div className="hero-float hero-float-2"></div>
        <div className="hero-float hero-float-3"></div>

        <div className="hero-content">
          <div className="hero-badge">
            <span>Established 1975</span>
          </div>
          <h1 className="hero-title">Building Oman&apos;s Future</h1>
          <div className="hero-title-accent"></div>
          <p className="hero-subtitle">
            A leading construction and engineering conglomerate delivering
            excellence across infrastructure, energy, and enterprise solutions.
          </p>
          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/about-us")}
            >
              <span>Learn More</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 10h10M15 6l4 4-4 4" />
              </svg>
            </button>
            <button className="btn btn-secondary" onClick={scrollToContact}>
              <span>Contact Us</span>
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat">
              <span className="stat-number">1000+</span>
              <span className="stat-label">Team Members</span>
            </div>
            <div className="stat">
              <span className="stat-number">48+</span>
              <span className="stat-label">Years</span>
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-dot"></div>
        </div>
      </section>

      <section className="leadership">
        <div className="container">
          <div className="leadership-content">
            <div className="leadership-message">
              <AssetImage
                src="/assets/images/team/chairman.webp"
                alt="Chairman"
                className="leadership-photo"
              />
              <div className="message-text">
                <h3>Chairman&apos;s Message</h3>
                <p>
                  <i className="fas fa-quote-left"></i>
                </p>
                <p>
                  &quot;Al Gharbia Group stands as a testament to Oman&apos;s
                  potential for growth and innovation. Our commitment to
                  excellence, coupled with our vision for sustainable
                  development, positions us as a trusted partner in building the
                  nation&apos;s future.&quot;
                </p>
              </div>
            </div>
            <div className="leadership-message">
              <AssetImage
                src="/assets/images/team/vice-chairman.webp"
                alt="Vice Chairman"
                className="leadership-photo"
              />
              <div className="message-text">
                <h3>Vice Chairman&apos;s Message</h3>
                <p>
                  <i className="fas fa-quote-left"></i>
                </p>
                <p>
                  &quot;Our success is rooted in our people and our principles.
                  By investing in innovation, safety, and quality, we ensure
                  that every project we undertake reflects the highest standards
                  of professional excellence.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-header" id="services">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive solutions for your project needs
          </p>
        </div>
        <div className="sticky-parent" ref={stickyParentRef}>
          <div className="sticky" ref={stickyRef}>
            <div className="horizontal" style={{ paddingTop: "15vh" }}>
              {SERVICES.map((service) => (
                <div className="dim service-card" key={service.title}>
                  <div className="service-image-wrapper">
                    <AssetImage src={service.image} alt={service.title} />
                  </div>
                  <div className="service-overlay">
                    <div className="service-icon">
                      <i className={service.icon}></i>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="certifications" id="certifications">
        <div className="container">
          <h2 className="section-title">Our Certifications</h2>
          <div className="certifications-grid">
            {CERTIFICATIONS.map((cert) => (
              <div className="cert-card" data-reveal="" key={cert.title}>
                <div className="cert-icon">
                  <i className={cert.icon}></i>
                </div>
                <h3>{cert.title}</h3>
                <p>{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="careers" id="careers">
        <div className="container">
          <div className="careers-content">
            <h2 className="section-title">Join Our Team</h2>
            <p className="section-subtitle">Build Your Career With Us</p>

            <div className="careers-card">
              <div className="careers-icon">
                <i className="fas fa-briefcase"></i>
              </div>
              <h3>Career Opportunities</h3>
              <p>
                At Al-Gharbia Enterprises, we believe our people are our
                greatest asset. We&apos;re constantly looking for talented,
                dedicated professionals to join our growing team and contribute
                to building Oman&apos;s future.
              </p>
              <p className="careers-text">
                Interested in a career with us? Send us your resume and
                let&apos;s explore how we can work together.
              </p>
              <div className="careers-contact">
                <p className="careers-label">Send Your Resume To:</p>
                <a href="mailto:info@algharbiaco.com" className="careers-email">
                  <i className="fas fa-envelope"></i>
                  info@algharbiaco.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-grid">
            <div className="contact-form-wrapper">
              <form
                className="contact-form"
                id="contactForm"
                onSubmit={handleContactSubmit}
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone (Optional)"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
                <input
                  type="text"
                  name="company"
                  placeholder="Your Company (Optional)"
                  value={formData.company}
                  onChange={handleInputChange}
                />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="6"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i> Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            </div>
            <div className="contact-info">
              <div className="info-box">
                <h4>Salalah Office</h4>
                <p>
                  <i className="fas fa-phone"></i> +968 23211 360
                  <br />
                  <i className="fas fa-map-marker-alt"></i> Samahram St,
                  Salalah, Oman
                </p>
              </div>
              <div className="info-box">
                <h4>Muscat Office</h4>
                <p>
                  <i className="fas fa-phone"></i> +968 24590 710
                  <br />
                  <i className="fas fa-map-marker-alt"></i> Al Gharbia Group
                  Headquarters
                  <br />
                  Muscat, Oman
                </p>
              </div>
              <div className="info-box">
                <h4>Email</h4>
                <p>info@algharbia.com</p>
              </div>
              <div className="map-placeholder">
                <iframe
                  title="Al-Gharbia Enterprises Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3660.5030522623063!2d58.5410872!3d21.4891541!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e8c6b6b6b6b6b6b%3A0x6b6b6b6b6b6b6b6b!2sMuscat%2C%20Oman!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="300"
                  style={{ border: "none", borderRadius: "8px" }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
