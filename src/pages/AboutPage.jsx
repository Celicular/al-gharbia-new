import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import AssetImage from "../components/AssetImage";

const SUBSIDIARIES = [
  {
    image: "/assets/subs/Picture1.webp",
    alt: "Dhofar Ready Mix LLC",
    title: "Dhofar Ready Mix LLC",
    description:
      'Leading supplier of ready mixed concrete located in a new industrial area at Raysut. DRM plant is equipped with the latest modern technology (Turkey) automatic computerized "5" batching plant in different locations.',
  },
  {
    image: "/assets/subs/Picture2.webp",
    alt: "Al Gharbia Enterprises Asphalt",
    title: "Al Gharbia Enterprises Trad. & Contracting Co. LLC",
    description:
      "To support the ever-growing road and infrastructure demands of our emerging market, Al Gharbia established asphalt plants; one stationed in Salalah and one mobile asphalt plant to carry out road construction projects on the small or medium scale.",
  },
  {
    image: "/assets/subs/Picture3.webp",
    alt: "Aluminum Services Company",
    title: "Aluminum Services Company",
    description:
      "Leading fabricators and installation of architectural aluminum products. Our products range from sliding windows to shop fronts, automatic doors, Domes, Barrel-vaults, Curtainwall, Structural glazing, and staircase/balcony railing of various types and aluminum kitchen cabinets, etc.",
  },
  {
    image: "/assets/subs/Picture4.webp",
    alt: "Al Gharbia Furniture",
    title: "Al Gharbia Int'l Furniture Co. LLC",
    description:
      "We are a Carpentry Joinery & Interior decoration company giving a solution to your space and executing the work with close supervision. We have an experienced hand in modern, contemporary, and classic works for residential, hotels, shops, and offices.",
  },
  {
    image: "/assets/subs/Picture5.webp",
    alt: "Al Jasoor Al Arabia Modern",
    title: "Al Jasoor Al Arabia Modern Co.",
    description:
      "The company focuses on providing concepts and solutions rather than merely products. Thus it assists clients & customers to create quality spaces for commercial & residential purposes. One of its key principles is to provide quality products at affordable prices.",
  },
  {
    image: "/assets/subs/Picture6.webp",
    alt: "Dhofar Pharmaceutical Industries",
    title: "Dhofar Pharmaceutical Industries Co. LLC",
    description:
      "The Dhofar Pharmaceutical facility manufactures sterile parenteral (Life-Saving Medicine) & Haemodialysis (HD) solutions, focusing on the treatment of critically ill patients. Dhofar Pharmaceutical will provide affordable & high-quality lifesaving products to improve the health & well-being of people in Oman & worldwide from our State-of-art manufacturing facilities.",
  },
  {
    image: "/assets/subs/Picture7.webp",
    alt: "Al Gharbia Travels & Tourism",
    title: "Al Gharbia Travels & Tourism",
    description:
      "We provide economical and business travel solutions with valued information for an easy journey. We have been venturing into new geographic arena and making utmost effort to make the best deal available to its clients for Air ticket (Domestic & International), Holiday tour package, Visa application assistance for Tourist Visa and Business Visa and Worldwide hotel bookings.",
  },
  {
    image: "/assets/subs/Picture8.webp",
    alt: "Al Gharbia Visa Medical",
    title: "Al Gharbia Visa Medical",
    description:
      "We provide economical and business travel solutions with valued information for an easy journey. We have been venturing into new geographic arena and making utmost effort to make the best deal available to its clients for Air ticket (Domestic & International), Holiday tour package, Visa application assistance for Tourist Visa and Business Visa and Worldwide hotel bookings.",
  },
];

export default function AboutPage() {
  const carouselGridRef = useRef(null);
  const autoScrollRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 768 ? 1 : 2
  );

  const maxIndex = Math.max(0, SUBSIDIARIES.length - visibleCards);

  const updateCarouselTransform = useCallback((index) => {
    const grid = carouselGridRef.current;
    if (!grid) return;
    const firstCard = grid.querySelector(".subsidiary-item");
    if (!firstCard) return;
    const cardWidth = firstCard.offsetWidth;
    const gap = 32;
    const offset = index * (cardWidth + gap);
    grid.style.transform = `translateX(-${offset}px)`;
  }, []);

  useEffect(() => {
    updateCarouselTransform(currentIndex);
  }, [currentIndex, visibleCards, updateCarouselTransform]);

  useEffect(() => {
    const handleResize = () => {
      const nextVisible = window.innerWidth < 768 ? 1 : 2;
      setVisibleCards(nextVisible);
      setCurrentIndex((prev) =>
        Math.min(prev, Math.max(0, SUBSIDIARIES.length - nextVisible))
      );
      updateCarouselTransform(
        Math.min(currentIndex, Math.max(0, SUBSIDIARIES.length - nextVisible))
      );
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [currentIndex, updateCarouselTransform]);

  const startAutoScroll = useCallback(() => {
    if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    autoScrollRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
    }, 5000);
  }, [maxIndex]);

  useEffect(() => {
    startAutoScroll();
    return () => {
      if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    };
  }, [startAutoScroll]);

  const handleNext = (e) => {
    e.preventDefault();
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
    startAutoScroll();
  };

  const handlePrev = (e) => {
    e.preventDefault();
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
    startAutoScroll();
  };

  return (
    <div className="page-about">
      <Seo
        title="About Us - Al-Gharbia Enterprises"
        description="Founded in 1975 by Shk. Salim Ali Ahmed Amer Jeed, Al-Gharbia Enterprises is one of Oman's leading construction and engineering conglomerates with 10 subsidiaries and ISO certifications."
        keywords="About Al-Gharbia Enterprises, Al Gharbia Group history, Shk. Salim Ali Ahmed Amer Jeed, Shk. Anwar Salim Ali Al Mahri, Oman construction conglomerate, subsidiaries"
        path="/about-us"
      />

      <section className="about-hero">
        <div className="about-hero-background"></div>
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>
          <h1 className="about-hero-title">Our Story of Excellence</h1>
          <p className="about-hero-subtitle">
            Leading Oman&apos;s Construction Future Since 1975
          </p>
        </div>
      </section>

      <section className="company-overview">
        <div className="container">
          <div className="overview-grid">
            <div className="overview-content" data-reveal="">
              <h2 className="section-title">Al-Gharbia Enterprises</h2>
              <p className="highlight-text">
                A Legacy of Excellence and Innovation
              </p>
              <p>
                Founded in 1975 by Shk. Salim Ali Ahmed Amer Jeed, Al-Gharbia
                Enterprises has grown into one of Oman&apos;s most respected and
                comprehensive construction and engineering conglomerates. For
                nearly five decades, we have been instrumental in shaping the
                nation&apos;s infrastructure and skyline.
              </p>
              <p>
                As a vertically integrated construction company, we deliver
                turnkey and special projects with uncompromising commitment to
                excellence. Our diverse capabilities span civil construction,
                electrical and mechanical engineering, manufacturing, and supply
                of materials—all unified by our unwavering dedication to
                quality.
              </p>
              <div className="cta-buttons">
                <a href="#vision-mission" className="btn btn-primary">
                  <span>Learn More</span>
                  <i className="fas fa-arrow-down"></i>
                </a>
              </div>
            </div>
            <div className="overview-stats" data-reveal="">
              <div className="stat-card">
                <div className="stat-number">48+</div>
                <div className="stat-text">Years of Excellence</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">50+</div>
                <div className="stat-text">Major Projects</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">1000+</div>
                <div className="stat-text">Dedicated Team Members</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">10</div>
                <div className="stat-text">Subsidiaries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="leadership">
        <div className="container">
          <h2 className="section-title text-center">Leadership</h2>
          <p className="section-subtitle text-center">
            Visionary leaders guiding our growth
          </p>

          <div className="leadership-grid">
            <div className="leader-card" data-reveal="">
              <div className="leader-image">
                <AssetImage
                  src="/assets/images/team/chairman.webp"
                  alt="Shk. Salim Ali Ahmed Amer Jeed"
                />
              </div>
              <h3 className="leader-name">Shk. Salim Ali Ahmed Amer Jeed</h3>
              <p className="leader-title">Founder &amp; Chairman</p>
              <p className="leader-bio">
                Visionary entrepreneur who established Al-Gharbia Enterprises in
                1975, transforming it into Oman&apos;s leading construction and
                engineering powerhouse.
              </p>
            </div>

            <div className="leader-card" data-reveal="">
              <div className="leader-image">
                <AssetImage
                  src="/assets/images/team/vice-chairman.webp"
                  alt="Shk. Anwar Salim Ali Al Mahri"
                />
              </div>
              <h3 className="leader-name">Shk. Anwar Salim Ali Al Mahri</h3>
              <p className="leader-title">Vice Chairman</p>
              <p className="leader-bio">
                Strategic visionary ensuring operational excellence and driving
                the company&apos;s expansion into new markets and sectors.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="vision-mission" id="vision-mission">
        <div className="container">
          <div className="vm-grid">
            <div className="vm-card vm-card-vision" data-reveal="">
              <div className="vm-icon">
                <i className="fas fa-telescope"></i>
              </div>
              <h3>Our Vision</h3>
              <p>
                To deliver projects with uncompromising commitment to customer
                needs through relentless pursuit of excellence, setting new
                standards in the construction and engineering industry.
              </p>
            </div>

            <div className="vm-card vm-card-mission" data-reveal="">
              <div className="vm-icon">
                <i className="fas fa-bullseye"></i>
              </div>
              <h3>Our Mission</h3>
              <p>
                Ensure customer satisfaction through quality products and
                services at affordable pricing, while fostering sustainable
                organizational growth and contributing to society&apos;s quality
                of life.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="core-values">
        <div className="container">
          <h2 className="section-title text-center">Our Core Values</h2>
          <p className="section-subtitle">
            The principles that guide everything we do
          </p>

          <div className="values-grid">
            <div className="value-card" data-reveal="">
              <div className="value-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <h3>Innovation &amp; Excellence</h3>
              <p>
                Continuous pursuit of innovative solutions and uncompromising
                commitment to excellence in every project.
              </p>
            </div>

            <div className="value-card" data-reveal="">
              <div className="value-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <h3>Reliability &amp; Accountability</h3>
              <p>
                Building trust through consistent delivery, transparency, and
                full accountability for our actions and commitments.
              </p>
            </div>

            <div className="value-card" data-reveal="">
              <div className="value-icon">
                <i className="fas fa-people-group"></i>
              </div>
              <h3>Teamwork &amp; Collaboration</h3>
              <p>
                Believing in the power of collective expertise and fostering an
                environment of mutual respect and cooperation.
              </p>
            </div>

            <div className="value-card" data-reveal="">
              <div className="value-icon">
                <i className="fas fa-heart"></i>
              </div>
              <h3>Social Responsibility</h3>
              <p>
                Contributing positively to society and the communities we serve
                through ethical practices and sustainable growth.
              </p>
            </div>

            <div className="value-card" data-reveal="">
              <div className="value-icon">
                <i className="fas fa-leaf"></i>
              </div>
              <h3>Environmental Responsibility</h3>
              <p>
                Committed to minimizing our environmental impact through
                sustainable practices and energy-efficient operations.
              </p>
            </div>

            <div className="value-card" data-reveal="">
              <div className="value-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Safety First</h3>
              <p>
                Creating an injury-free workplace where safety is
                everyone&apos;s responsibility and a core organizational value.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="subsidiaries" id="subsidiaries">
        <div className="container">
          <h2 className="section-title">Our Subsidiaries</h2>
          <p className="section-subtitle">
            Diverse Portfolio of Specialized Businesses
          </p>

          <div className="subsidiaries-carousel-wrapper">
            <button
              className="carousel-btn carousel-btn-prev"
              id="subs-prev-btn"
              aria-label="Previous"
              onClick={handlePrev}
            >
              <i className="fas fa-chevron-left"></i>
            </button>

            <div className="subsidiaries-carousel">
              <div
                className="subsidiaries-grid-carousel"
                id="subsidiaries-grid-carousel"
                ref={carouselGridRef}
              >
                {SUBSIDIARIES.map((sub) => (
                  <div className="subsidiary-item" data-reveal="" key={sub.title}>
                    <div className="subsidiary-item-image">
                      <AssetImage src={sub.image} alt={sub.alt} />
                    </div>
                    <div className="subsidiary-item-content">
                      <h3>{sub.title}</h3>
                      <p>{sub.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              className="carousel-btn carousel-btn-next"
              id="subs-next-btn"
              aria-label="Next"
              onClick={handleNext}
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </section>

      <section className="certifications">
        <div className="container">
          <h2 className="section-title text-center">
            Certifications &amp; Standards
          </h2>
          <p className="section-subtitle">
            Committed to international quality standards
          </p>

          <div className="certifications-grid">
            <div className="cert-item" data-reveal="">
              <div className="cert-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <h3>ISO 9001:2015</h3>
              <p>Quality Management System</p>
              <p className="cert-desc">
                Ensures consistent quality in project management, construction,
                and all our services.
              </p>
            </div>

            <div className="cert-item" data-reveal="">
              <div className="cert-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <h3>ISO 45001:2018</h3>
              <p>Health &amp; Safety Management</p>
              <p className="cert-desc">
                Demonstrates our commitment to occupational health and safety
                excellence.
              </p>
            </div>

            <div className="cert-item" data-reveal="">
              <div className="cert-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <h3>ISO 14001:2015</h3>
              <p>Environmental Management</p>
              <p className="cert-desc">
                Reflects our dedication to environmental protection and
                sustainability.
              </p>
            </div>

            <div className="cert-item" data-reveal="">
              <div className="cert-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <h3>ISO 22301:2019</h3>
              <p>Business Continuity Management</p>
              <p className="cert-desc">
                Ensures organizational resilience and continuity during
                challenging situations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="global-partnerships">
        <div className="container">
          <h2 className="section-title text-center">
            International Partnerships
          </h2>
          <p className="section-subtitle">
            Collaborating with world-class organizations
          </p>

          <div className="partnerships-grid">
            <div className="partner-card" data-reveal="">
              <div className="partner-header">
                <div className="partner-icon">
                  <i className="fas fa-globe"></i>
                </div>
                <h3>Impresa Costruzioni Giuseppe Maltauro SpA</h3>
              </div>
              <p className="partner-location">
                <i className="fas fa-map-marker-alt"></i> Vicenza, Italy
              </p>
              <p className="partner-desc">
                Strategic partnership with one of Europe&apos;s leading
                construction companies, bringing global expertise to our
                projects.
              </p>
            </div>

            <div className="partner-card" data-reveal="">
              <div className="partner-header">
                <div className="partner-icon">
                  <i className="fas fa-globe"></i>
                </div>
                <h3>Alke Construction Industry</h3>
              </div>
              <p className="partner-location">
                <i className="fas fa-map-marker-alt"></i> Istanbul, Turkey
              </p>
              <p className="partner-desc">
                Collaboration with Turkey&apos;s construction leaders, enhancing
                our technical capabilities and market reach.
              </p>
            </div>

            <div className="partner-card" data-reveal="">
              <div className="partner-header">
                <div className="partner-icon">
                  <i className="fas fa-globe"></i>
                </div>
                <h3>Geofizika</h3>
              </div>
              <p className="partner-location">
                <i className="fas fa-map-marker-alt"></i> Zagreb, Croatia
              </p>
              <p className="partner-desc">
                Partnership with a specialist engineering firm, strengthening
                our technical and consulting capabilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="capabilities">
        <div className="container">
          <h2 className="section-title text-center">Our Capabilities</h2>
          <p className="section-subtitle">
            Comprehensive solutions for every construction challenge
          </p>

          <div className="capabilities-grid">
            <div className="capability-card" data-reveal="">
              <div className="capability-icon">
                <i className="fas fa-building"></i>
              </div>
              <h3>Civil Construction</h3>
              <p>
                Complete civil construction services from concept to completion
              </p>
            </div>

            <div className="capability-card" data-reveal="">
              <div className="capability-icon">
                <i className="fas fa-bolt"></i>
              </div>
              <h3>Electrical Engineering</h3>
              <p>
                Advanced electrical systems and installations for all project
                types
              </p>
            </div>

            <div className="capability-card" data-reveal="">
              <div className="capability-icon">
                <i className="fas fa-cog"></i>
              </div>
              <h3>Mechanical Engineering</h3>
              <p>Sophisticated mechanical solutions and installations</p>
            </div>

            <div className="capability-card" data-reveal="">
              <div className="capability-icon">
                <i className="fas fa-road"></i>
              </div>
              <h3>Road Works</h3>
              <p>Complete road construction and infrastructure services</p>
            </div>

            <div className="capability-card" data-reveal="">
              <div className="capability-icon">
                <i className="fas fa-hammer"></i>
              </div>
              <h3>Interior Fit-Out</h3>
              <p>Carpentry, joinery, and interior decoration excellence</p>
            </div>

            <div className="capability-card" data-reveal="">
              <div className="capability-icon">
                <i className="fas fa-droplet"></i>
              </div>
              <h3>Ready-Mixed Concrete</h3>
              <p>High-quality concrete production with modern facilities</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="cta-content">
          <h2>Ready to Work With Us?</h2>
          <p>
            Let&apos;s discuss your next project and how we can help you achieve
            excellence.
          </p>
          <div className="cta-buttons">
            <Link to="/#contact" className="btn btn-primary">
              Get In Touch
            </Link>
            <Link to="/projects" className="btn btn-secondary">
              View Our Projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
