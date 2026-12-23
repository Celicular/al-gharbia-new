import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import AssetImage from "../components/AssetImage";

const CERTIFICATES = [
  {
    layout: "cert-item-left",
    badge: "ISO 9001:2015",
    title: "Quality Management System (QMS)",
    intro:
      "ISO 9001:2015 is an international standard that specifies requirements for a Quality Management System. It helps organizations consistently provide products and services that meet customer and regulatory requirements while enhancing customer satisfaction.",
    focusAreas: [
      "Customer satisfaction and continuous improvement",
      "Process-based approach to operations",
      "Risk-based thinking",
      "Leadership involvement and accountability",
      "Consistent quality control across all processes",
    ],
    benefits: [
      "Improved operational efficiency",
      "Reduced errors and rework",
      "Higher customer trust and confidence",
      "Better documentation and process clarity",
      "Strong foundation for scalable growth",
    ],
    image: "/assets/certificates/iso-9001-2026.webp",
    alt: "ISO 9001:2015",
    imageFirst: false,
  },
  {
    layout: "cert-item-right",
    badge: "ISO 45001:2018",
    title: "Occupational Health & Safety Management System",
    intro:
      "ISO 45001:2018 provides a framework for managing occupational health and safety risks. It aims to prevent work-related injuries and illnesses by creating a safer working environment.",
    focusAreas: [
      "Hazard identification and risk assessment",
      "Employee participation and consultation",
      "Prevention of workplace injuries and ill health",
      "Legal and regulatory compliance",
      "Continuous monitoring and improvement",
    ],
    benefits: [
      "Safer and healthier workplaces",
      "Reduced workplace accidents and downtime",
      "Improved employee morale and productivity",
      "Stronger compliance with safety regulations",
      "Enhanced organizational reputation",
    ],
    image: "/assets/certificates/iso-45001-2026.webp",
    alt: "ISO 45001:2018",
    imageFirst: true,
  },
  {
    layout: "cert-item-left",
    badge: "ISO 22301:2019",
    title: "Business Continuity Management System",
    intro:
      "ISO 22301:2019 helps organizations prepare for, respond to, and recover from disruptive incidents. It ensures critical business functions continue during emergencies and unforeseen events.",
    focusAreas: [
      "Business impact analysis",
      "Risk assessment and continuity planning",
      "Incident response and crisis management",
      "Disaster recovery planning",
      "Regular testing and performance evaluation",
    ],
    benefits: [
      "Minimized operational disruption",
      "Faster recovery from emergencies",
      "Protection of reputation and stakeholder confidence",
      "Improved resilience against risks",
      "Structured emergency response capability",
    ],
    image: "/assets/certificates/iso-22301-2026.webp",
    alt: "ISO 22301:2019",
    imageFirst: false,
  },
  {
    layout: "cert-item-right",
    badge: "ISO 14001:2015",
    title: "Environmental Management System",
    intro:
      "ISO 14001:2015 focuses on effective environmental management by helping organizations reduce their environmental impact and comply with environmental regulations.",
    focusAreas: [
      "Identification and control of environmental aspects",
      "Pollution prevention",
      "Efficient resource utilization",
      "Compliance with environmental laws",
      "Continuous environmental performance improvement",
    ],
    benefits: [
      "Reduced environmental footprint",
      "Improved resource efficiency",
      "Lower waste management costs",
      "Stronger environmental compliance",
      "Positive corporate environmental responsibility image",
    ],
    image: "/assets/certificates/Picture4.webp",
    alt: "ISO 14001:2015",
    imageFirst: true,
  },
];

export default function CertificatesPage() {
  return (
    <div className="page-certificates">
      <Seo
        title="Certifications - Al-Gharbia Enterprises"
        description="Al-Gharbia Enterprises holds ISO 9001:2015, ISO 45001:2018, ISO 22301:2019, and ISO 14001:2015 certifications reflecting our commitment to quality, safety, continuity, and environmental standards."
        keywords="Al-Gharbia ISO certifications, ISO 9001:2015 Oman, ISO 45001:2018 Oman, ISO 22301:2019 Oman, ISO 14001:2015 Oman, certified construction company Oman"
        path="/certificates"
      />

      <section className="cert-hero">
        <div className="cert-hero-background"></div>
        <div className="cert-hero-overlay"></div>
        <div className="cert-hero-content">
          <div className="cert-hero-badge">
            <i className="fas fa-award"></i>
            <span>International Standards</span>
          </div>
          <h1 className="cert-hero-title">
            Global Certifications &amp; Standards
          </h1>
          <p className="cert-hero-subtitle">
            Committed to excellence through internationally recognized quality,
            safety, and environmental standards
          </p>
          <div className="cert-hero-accent"></div>
        </div>
        <div className="cert-hero-floating-1"></div>
        <div className="cert-hero-floating-2"></div>
      </section>

      <div className="container">
        {CERTIFICATES.map((cert) => {
          const content = (
            <div className="cert-content">
              <div className="cert-badge">{cert.badge}</div>
              <h2>{cert.title}</h2>
              <p className="cert-intro">{cert.intro}</p>

              <div className="cert-section">
                <h3>
                  <i className="fas fa-bullseye"></i> Key Focus Areas
                </h3>
                <ul className="cert-list">
                  {cert.focusAreas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </div>

              <div className="cert-section">
                <h3>
                  <i className="fas fa-trophy"></i> Business Benefits
                </h3>
                <ul className="cert-list">
                  {cert.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </div>
            </div>
          );

          const image = (
            <div className="cert-image">
              <AssetImage src={cert.image} alt={cert.alt} />
            </div>
          );

          return (
            <section className={`cert-item ${cert.layout}`} key={cert.badge}>
              {cert.imageFirst ? (
                <>
                  {image}
                  {content}
                </>
              ) : (
                <>
                  {content}
                  {image}
                </>
              )}
            </section>
          );
        })}

        <section className="cert-cta">
          <div className="cert-cta-content">
            <h2>Partner with a Certified Leader</h2>
            <p>
              Our commitment to international standards ensures that every
              project meets the highest quality, safety, and environmental
              benchmarks.
            </p>
            <Link to="/#contact" className="btn btn-primary">
              Get in Touch
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
