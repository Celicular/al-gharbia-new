import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ScrollManager from "./components/ScrollManager";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ProjectsPage from "./pages/ProjectsPage";
import CertificatesPage from "./pages/CertificatesPage";
import ContactAdminPage from "./pages/ContactAdminPage";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/index" element={<Navigate to="/" replace />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route
            path="/about-us.html"
            element={<Navigate to="/about-us" replace />}
          />
          <Route path="/services" element={<ServicesPage />} />
          <Route
            path="/services.html"
            element={<Navigate to="/services" replace />}
          />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route
            path="/projects.html"
            element={<Navigate to="/projects" replace />}
          />
          <Route path="/certificates" element={<CertificatesPage />} />
          <Route
            path="/certificates.html"
            element={<Navigate to="/certificates" replace />}
          />
        </Route>
        <Route path="/contact-admin" element={<ContactAdminPage />} />
        <Route
          path="/contact-admin.html"
          element={<Navigate to="/contact-admin" replace />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
