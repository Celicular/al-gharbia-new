import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import AssetImage from "../components/AssetImage";

const PROJECTS = [
  {
    number: "01",
    image: "/assets/projects/Picture1.webp",
    alt: "Samharam Private School at Salalah",
    title: "Samharam Private School at Salalah",
    location: "Salalah, Sultanate of Oman",
    client: "Private",
    year: "2015",
    description: "Building works",
    scope: "Building Works",
  },
  {
    number: "02",
    image: "/assets/projects/Picture2.webp",
    alt: "Thumrait-Al Mazyouna Road",
    title: "Thumrait-Al Mazyouna Road",
    location: "Al Mazyouna, Sultanate of Oman",
    client: "MOCI",
    year: "2007",
    description: "Roadworks / Asphalt works",
    scope: "Road & Asphalt",
  },
  {
    number: "03",
    image: "/assets/projects/Picture3.webp",
    alt: "Regional Headquarters PC Barrack",
    title: "Regional Headquarters PC Barrack 1 & 2",
    location: "Salalah, Sultanate of Oman",
    client: "ROP",
    year: "2022",
    description: "Building / Parking / Road & Asphalt",
    scope: "Multi-scope Works",
  },
  {
    number: "04",
    image: "/assets/projects/Picture4.webp",
    alt: "Traffic Institute at Awqad",
    title: "Traffic Institute at Awqad",
    location: "Sultanate of Oman",
    client: "ROP",
    year: "2020",
    description: "Building / Parking / Road & Asphalt",
    scope: "Multi-scope Works",
  },
  {
    number: "05",
    image: "/assets/projects/Picture5.webp",
    alt: "DCDF Complex at Dibba",
    title: "DCDF Complex at Dibba",
    location: "Dibba, Sultanate of Oman",
    client: "ROP",
    year: "2022",
    description: "Building / Parking / Road & Asphalt",
    scope: "Multi-scope Works",
  },
  {
    number: "06",
    image: "/assets/projects/Picture6.webp",
    alt: "Police Station & Vehicle Inspection at Mirbat",
    title: "Police Station & Vehicle Inspection at Mirbat",
    location: "Salalah, Sultanate of Oman",
    client: "ROP",
    year: "2017",
    description: "Building / Parking / Road & Asphalt",
    scope: "Multi-scope Works",
  },
  {
    number: "07",
    image: "/assets/projects/Picture7.webp",
    alt: "Coast Guard Police Station at Raysut",
    title: "Coast Guard Police Station at Raysut",
    location: "Raysut Salalah, Sultanate of Oman",
    client: "ROP",
    year: "In Progress",
    description: "Building / Parking / Road & Asphalt",
    scope: "Multi-scope Works",
  },
  {
    number: "08",
    image: "/assets/projects/Picture8.webp",
    alt: "Coast Guard Police Station at Dibba",
    title: "Coast Guard Police Station at Dibba",
    location: "Dibba, Sultanate of Oman",
    client: "ROP",
    year: "2024",
    description: "Building / Parking / Road & Asphalt",
    scope: "Multi-scope Works",
  },
  {
    number: "09",
    image: "/assets/projects/Picture9.webp",
    alt: "Hasik Police Station",
    title: "Hasik Police Station Complex",
    location: "Salalah, Sultanate of Oman",
    client: "ROP",
    year: "2019",
    description: "Building / Parking / Road & Asphalt",
    scope: "Multi-scope Works",
  },
  {
    number: "10",
    image: "/assets/projects/Picture10.webp",
    alt: "Vehicle Inspection Facility at Mazyouna",
    title: "Vehicle Inspection Facility at Mazyouna",
    location: "Mazyouna, Sultanate of Oman",
    client: "ROP",
    year: "2020",
    description: "Building / Parking / Road & Asphalt",
    scope: "Multi-scope Works",
  },
  {
    number: "11",
    image: "/assets/projects/Picture11.webp",
    alt: "Police Station Complex at Taqa",
    title: "Police Station Complex at Taqa",
    location: "Salalah, Sultanate of Oman",
    client: "ROP",
    year: "2017",
    description: "Building / Parking / Road & Asphalt",
    scope: "Multi-scope Works",
  },
  {
    number: "12",
    image: "/assets/projects/Picture12.webp",
    alt: "Salalah Amphitheatre",
    title: "Salalah Amphitheatre",
    location: "Salalah, Sultanate of Oman",
    client: "MOCI",
    year: "2005",
    description: "Building / Parking / Road & Asphalt",
    scope: "Landmark Building",
  },
  {
    number: "13",
    image: "/assets/projects/Picture13.webp",
    alt: "Salalah Bait Al Madrasa",
    title: "Salalah Bait Al Madrasa",
    location: "Salalah, Sultanate of Oman",
    client: "RCA/CES",
    year: "2010",
    description: "Building / Parking / Road & Asphalt",
    scope: "Cultural Building",
  },
  {
    number: "14",
    image: "/assets/projects/Picture14.webp",
    alt: "Oman Chamber of Commerce & Industry",
    title: "Oman Chamber of Commerce & Industry",
    location: "Salalah, Sultanate of Oman",
    client: "OCCI",
    year: "Completed",
    description: "Building / Parking / Road & Asphalt",
    scope: "Office Building",
  },
  {
    number: "15",
    image: "/assets/projects/Picture15.webp",
    alt: "Salalah Residence - H.E. Sayed Musallam",
    title: "Salalah Residence - H.E. Sayed Musallam",
    location: "Salalah, Sultanate of Oman",
    client: "Private",
    year: "2005",
    description: "Building / Parking / Road & Asphalt",
    scope: "Residential",
  },
  {
    number: "16",
    image: "/assets/projects/Picture16.webp",
    alt: "Dhofar Development & Investment Holding",
    title: "Dhofar Development & Investment Holding",
    location: "Salalah, Sultanate of Oman",
    client: "Bank Dhofar",
    year: "Completed",
    description: "Building & Parking works",
    scope: "Banking Complex",
  },
  {
    number: "17",
    image: "/assets/projects/Picture17.webp",
    alt: "Residence & Chalets - H.E. Shaikh Sabah",
    title: "Residence & Chalets - H.E. Shaikh Sabah",
    location: "Salalah, Sultanate of Oman",
    client: "KUCM",
    year: "2002",
    description: "Building / Parking / Road & Asphalt",
    scope: "Luxury Residential",
  },
  {
    number: "18",
    image: "/assets/projects/Picture18.webp",
    alt: "Residential & Commercial - Suhail Bahwan",
    title: "Residential & Commercial - Suhail Bahwan",
    location: "Salalah, Sultanate of Oman",
    client: "Suhail Bahwan/EIDC",
    year: "2011",
    description: "Building & Parking works",
    scope: "Mixed-use",
  },
  {
    number: "19",
    image: "/assets/projects/Picture19.webp",
    alt: "Coast Guard Police Station - Dibba",
    title: "Coast Guard Police Station - Dibba",
    location: "Dibba, Sultanate of Oman",
    client: "ROP",
    year: "2019",
    description: "Building and Parking works",
    scope: "Government Complex",
  },
  {
    number: "20",
    image: "/assets/projects/Picture20.webp",
    alt: "Ministry Building - Dibba",
    title: "Ministry Building - Dibba",
    location: "Dibba, Sultanate of Oman",
    client: "ROP",
    year: "2020",
    description: "Building & Parking works",
    scope: "Ministry Complex",
  },
  {
    number: "21",
    image: "/assets/projects/Picture21.webp",
    alt: "Divisional Headquarters Modification - Sur",
    title: "Divisional Headquarters Modification - Sur",
    location: "Sur, Sultanate of Oman",
    client: "ROP",
    year: "Completed",
    description: "Building / Parking / Road & Asphalt",
    scope: "Government Works",
  },
  {
    number: "22",
    image: "/assets/projects/Picture22.webp",
    alt: "Premium Project Portfolio",
    title: "Premium Portfolio Project",
    location: "Sultanate of Oman",
    client: "Premium Client",
    year: "Completed",
    description: "Comprehensive Works",
    scope: "Full Services",
  },
];

export default function ProjectsPage() {
  return (
    <div className="page-projects">
      <Seo
        title="Projects | Al Gharbia Enterprises"
        description="Discover 22 landmark construction and infrastructure projects delivered across Oman by Al-Gharbia Enterprises, including Salalah Amphitheatre, Thumrait-Al Mazyouna Road, ROP complexes, and 12 integrated school buildings."
        keywords="Al-Gharbia projects, construction portfolio Oman, Salalah Amphitheatre, Thumrait-Al Mazyouna Road, ROP projects Oman, infrastructure Oman, Ministry of Education schools Oman"
        path="/projects"
      />

      <section className="projects-hero">
        <div className="projects-hero-bg">
          <div className="projects-hero-elements">
            <div className="floating-element element-1"></div>
            <div className="floating-element element-2"></div>
            <div className="floating-element element-3"></div>
          </div>
        </div>
        <div className="projects-hero-content">
          <p className="hero-intro">Excellence In Motion</p>
          <h1 className="projects-hero-title">Portfolio of Excellence</h1>
          <p className="hero-subtitle-main">
            22 Landmark Projects That Define Our Expertise
          </p>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">22</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <span className="stat-label">Years</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Delivered</span>
            </div>
          </div>

          <div className="hero-divider"></div>

          <div className="hero-cta">
            <button className="hero-btn hero-btn-primary">
              <Link to="/#contact">Contact Us</Link>
            </button>
          </div>
        </div>
      </section>

      <section className="current-projects-banner" id="current-projects">
        <div className="banner-wrapper">
          <div className="banner-content">
            <div className="banner-tag">
              <i className="fas fa-clock"></i>
              <span>Ongoing Project</span>
            </div>
            <h2>Current Project Highlight</h2>
            <p className="banner-subtitle">Building the Future, Today</p>
          </div>
          <div className="banner-visual">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=500&fit=crop"
              alt="Current Project"
            />
            <div className="banner-overlay"></div>
          </div>
        </div>

        <div className="current-project-card">
          <div className="cp-content">
            <h3>12 Integrated School Buildings</h3>
            <p className="cp-scope">
              Design and construction of 12 integrated school buildings across
              various governorates of the Sultanate
            </p>
            <div className="cp-info">
              <div className="cp-info-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <h4>Location</h4>
                  <p>Various Governorates</p>
                </div>
              </div>
              <div className="cp-info-item">
                <i className="fas fa-building"></i>
                <div>
                  <h4>Client</h4>
                  <p>Ministry of Education</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="projects-section">
        <div className="section-header">
          <h2>Our Portfolio</h2>
          <p>
            Explore 22 landmark projects that showcase our commitment to
            excellence
          </p>
        </div>
        <div className="projects-container">
          {PROJECTS.map((project) => (
            <div className="project-item" key={project.number}>
              <div className="project-image-wrapper">
                <AssetImage src={project.image} alt={project.alt} />
                <div className="project-overlay"></div>
                <div className="project-number">{project.number}</div>
              </div>
              <div className="project-body">
                <h3>{project.title}</h3>
                <div className="project-meta">
                  <span className="meta-item">
                    <i className="fas fa-map-marker-alt"></i>{" "}
                    {project.location}
                  </span>
                  <span className="meta-item">
                    <i className="fas fa-user"></i> {project.client}
                  </span>
                  <span className="meta-item">
                    <i className="fas fa-calendar"></i> {project.year}
                  </span>
                </div>
                <p className="project-desc">{project.description}</p>
                <div className="project-details-grid">
                  <div className="detail">
                    <label>Scope</label>
                    <p>{project.scope}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="projects-cta">
        <div className="projects-cta-content">
          <h2>Ready for Your Next Project?</h2>
          <p>
            Let Al Gharbia bring your vision to life with unmatched expertise
            and dedication
          </p>
          <button className="cta-button">
            <Link to="/#contact">Contact Us Today</Link>
          </button>
        </div>
      </section>
    </div>
  );
}
