import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import AssetImage from "../components/AssetImage";

const SERVICE_ITEMS = [
  {
    badge: "01",
    className: "service-card-1",
    image: "/assets/page_services/Picture9.webp",
    alt: "Construction & Engineering Services",
    title: "Construction & Engineering Services",
    intro:
      "Al Gharbia Enterprises Trading & Contracting Co. LLC. has delivered landmark construction projects across diverse sectors including residential, commercial, road projects, water supply projects, marina constructions of ports and bridges, and numerous prestigious government projects for Diwan, ROP, MOH, MOD, RCA, MOE and Dhofar Municipality; among them is the biggest Amphitheatre in Asia and the prestigious Thumrait-Al Mazouna road.",
    features: [
      "Residential Projects",
      "Commercial Development",
      "Government Projects",
      "Infrastructure",
    ],
  },
  {
    badge: "02",
    className: "service-card-2",
    image: "/assets/page_services/Picture10.webp",
    alt: "Asphalt Plants",
    title: "Asphalt Plants & Mobile Asphalt Plants",
    intro:
      "Al Gharbia asphalt plants provide the consistency that is crucial to your mix quality. All plant processes and components are carefully developed to ensure that feeding, heating, drying, screening and mixing seamlessly blend together. Al Gharbia has one asphalt plant stationed in Salalah and one mobile asphalt plant to carry out road construction projects on the small or medium scale.",
    features: [
      "Fixed Plant - Salalah",
      "Mobile Units",
      "Quality Mix Control",
      "Scalable Solutions",
    ],
  },
  {
    badge: "03",
    className: "service-card-3",
    image: "/assets/page_services/Picture11.webp",
    alt: "Road Works",
    title: "Road Works",
    intro:
      "Al Gharbia provides comprehensive services in many fields such as Soil investigation, material testing, Traffic Surveys, Highway Testing, Pavement Design, and Inspection for Quality Assurance. We have delivered landmark construction of the prestigious Thumrait-Al Mazouna road in the Sultanate.",
    features: [
      "Soil Investigation",
      "Material Testing",
      "Pavement Design",
      "Quality Assurance",
    ],
  },
  {
    badge: "04",
    className: "service-card-4",
    image: "/assets/page_services/Picture12.webp",
    alt: "Carpentry & Interior Decoration",
    title: "Carpentry Joinery & Interior Decoration",
    intro:
      "Al Gharbia International Furniture Co. LLC. is a Carpentry Joinery & Interior decoration company giving a solution to your space and executing the work with close supervision. Our experienced team handles modern, contemporary, and classic works for residential, hotels, shops, and offices.",
    features: [
      "Wood Works",
      "Gypsum Decoration",
      "Interior Fit-Out",
      "Professional Supervision",
    ],
  },
  {
    badge: "05",
    className: "service-card-5",
    image: "/assets/page_services/Picture13.webp",
    alt: "Ready Mix Concrete",
    title: "Ready Mix Concrete",
    intro:
      "Dhofar Readymix LLC. is a leading supplier of ready-mixed concrete with headquarters in Salalah. Our plant is equipped with the latest modern technology including automatic computerized batching plants in multiple locations with Salalah (180m³), Hasik (60m³), Mazyoona (60m³) and Dibba Muscat (120m³) per hour with annual production capacity exceeding 200,000m³.",
    features: [
      "Multi-Location Plants",
      "Advanced Technology",
      "International Specs",
      "High Capacity",
    ],
  },
  {
    badge: "06",
    className: "service-card-6",
    image: "/assets/page_services/Picture14.webp",
    alt: "Architectural Aluminum",
    title: "Fabricators & Installers of Architectural Aluminum",
    intro:
      "Our factory is situated in Salalah, specializing in providing the latest equipment for the fabrication of architectural aluminum to valued clients at all levels. Our strong customer focus approach and constant quest for top-class quality have enabled us to become one of the leading Aluminum Fabrication companies in Oman.",
    features: [
      "Sliding Windows",
      "Curtainwall Systems",
      "Automatic Doors",
      "Structural Glazing",
    ],
  },
  {
    badge: "07",
    className: "service-card-7",
    image: "/assets/page_services/Picture15.webp",
    alt: "Earth Works",
    title: "Earth Works",
    intro:
      "Al Gharbia Enterprises Trading & Contracting Co. LLC. is a leading provider of jebel cutting services, specializing in the safe and efficient removal of rock formations and mountains. Our team of experienced professionals utilizes state-of-the-art equipment and techniques to ensure minimal environmental impact.",
    features: [
      "Bulk Excavation",
      "Trench Excavation",
      "Bulk Filling",
      "Environmental Care",
    ],
  },
  {
    badge: "08",
    className: "service-card-8",
    image: "/assets/page_services/Picture16.webp",
    alt: "Crusher Plants",
    title: "Crusher Plants",
    intro:
      "We are producing and supplying coarse and fine aggregates, gravel materials, sub-base materials, and bedding materials as required for projects. The technical quality of our product depends on the optimal combination of client requirements, existing conditions, product end-use, and obligation towards sustainable quarrying.",
    features: [
      "Coarse Aggregates",
      "Fine Aggregates",
      "Gravel Materials",
      "Sustainable Quarrying",
    ],
  },
  {
    badge: "09",
    className: "service-card-9",
    image: "/assets/page_services/Picture17.webp",
    alt: "Blocks & Interlock Tiles",
    title: "Blocks & Interlock Tiles",
    intro:
      "We are one of the premier concrete block and interlock tile manufacturing companies in Oman. We have invested in advanced plants equipped with the latest apparatus operated by our skilled operators. Our in-house laboratory contains advanced materials testing equipment ensuring stringent quality control.",
    features: [
      "Concrete Blocks",
      "Interlock Tiles",
      "Quality Testing",
      "Advanced Manufacturing",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="page-services">
      <Seo
        title="Services | Al Gharbia Enterprises"
        description="Explore Al-Gharbia Enterprises' comprehensive services: construction & engineering, asphalt plants, road works, carpentry & interior fit-out, ready mix concrete, aluminum fabrication, earth works, crusher plants, and blocks & interlock tiles."
        keywords="Al-Gharbia services, construction engineering Oman, asphalt plants Salalah, road works Oman, ready mix concrete Dhofar, architectural aluminum Oman, earth works, jebel cutting, crusher plants, interlock tiles Oman"
        path="/services"
      />

      <section className="services-hero">
        <div className="services-hero-bg">
          <div className="services-hero-overlay"></div>
          <div className="services-hero-elements">
            <div className="floating-element element-1"></div>
            <div className="floating-element element-2"></div>
            <div className="floating-element element-3"></div>
          </div>
        </div>
        <div className="services-hero-content">
          <div className="services-hero-badge">
            <i className="fas fa-cogs"></i>
            <span>What We Offer</span>
          </div>
          <h1 className="services-hero-title">Our Comprehensive Services</h1>
          <p className="services-hero-subtitle">
            Excellence in Engineering, Construction &amp; Manufacturing
          </p>
          <div className="services-hero-line"></div>
        </div>
      </section>

      <section className="services-section">
        <div className="services-container">
          {SERVICE_ITEMS.map((item) => (
            <div
              className={`service-card ${item.className}`}
              key={item.badge}
            >
              <div className="service-badge">{item.badge}</div>
              <div className="service-image">
                <AssetImage src={item.image} alt={item.alt} />
                <div className="service-image-overlay"></div>
              </div>
              <div className="service-content">
                <h3>{item.title}</h3>
                <p className="service-intro">{item.intro}</p>
                <div className="service-features">
                  {item.features.map((feature) => (
                    <span className="feature" key={feature}>
                      <i className="fas fa-check-circle"></i> {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="services-cta">
        <div className="services-cta-content">
          <h2>Ready to Get Started?</h2>
          <p>
            Contact us today to discuss your project needs and discover how Al
            Gharbia can deliver excellence
          </p>
          <button className="cta-button">
            <Link to="/#contact">Contact Us</Link>
          </button>
        </div>
      </section>
    </div>
  );
}
