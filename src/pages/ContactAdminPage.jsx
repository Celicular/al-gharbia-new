import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Seo from "../components/Seo";
import AssetImage from "../components/AssetImage";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";
const TOKEN_KEY = "adminSessionToken";

export default function ContactAdminPage() {
  const [token, setToken] = useState(
    () => sessionStorage.getItem(TOKEN_KEY) || ""
  );
  const [password, setPassword] = useState("");
  const [allLeads, setAllLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(() =>
    Boolean(sessionStorage.getItem(TOKEN_KEY))
  );
  const [loggingIn, setLoggingIn] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const passwordInputRef = useRef(null);

  const authenticated = Boolean(token);

  const clearSession = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken("");
    setAllLeads([]);
    setSelectedLead(null);
    setLoading(false);
  }, []);

  const loadLeads = useCallback(
    (activeToken) => {
      const authToken = activeToken ?? token;
      if (!authToken) return;
      setLoading(true);
      fetch(`${API_BASE_URL}/get-leads`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      })
        .then(async (response) => {
          if (response.status === 401) {
            clearSession();
            alert("Session expired. Please log in again.");
            return null;
          }
          return response.json();
        })
        .then((data) => {
          if (!data) return;
          setLoading(false);
          if (data.success && data.leads.length > 0) {
            setAllLeads(data.leads);
          } else {
            setAllLeads([]);
          }
        })
        .catch((error) => {
          setLoading(false);
          console.error("Error loading leads:", error);
          alert(
            "Error loading leads. Make sure API is accessible: " + API_BASE_URL
          );
          setAllLeads([]);
        });
    },
    [token, clearSession]
  );

  useEffect(() => {
    if (!token) return;
    let active = true;

    fetch(`${API_BASE_URL}/get-leads`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (response) => {
        if (!active) return null;
        if (response.status === 401) {
          clearSession();
          return null;
        }
        return response.json();
      })
      .then((data) => {
        if (!active || !data) return;
        setLoading(false);
        if (data.success && data.leads.length > 0) {
          setAllLeads(data.leads);
        } else {
          setAllLeads([]);
        }
      })
      .catch((error) => {
        if (!active) return;
        setLoading(false);
        console.error("Error loading leads:", error);
        alert(
          "Error loading leads. Make sure API is accessible: " + API_BASE_URL
        );
        setAllLeads([]);
      });

    return () => {
      active = false;
    };
  }, [token, clearSession]);

  const filteredLeads = useMemo(() => {
    const query = searchTerm.toLowerCase();
    return allLeads.filter(
      (lead) =>
        lead.name.toLowerCase().includes(query) ||
        lead.email.toLowerCase().includes(query) ||
        lead.message.toLowerCase().includes(query) ||
        (lead.company && lead.company.toLowerCase().includes(query))
    );
  }, [allLeads, searchTerm]);

  const stats = useMemo(() => {
    const total = allLeads.length;
    const newCount = allLeads.filter(
      (l) => l.status === "new" || !l.status
    ).length;
    const contacted = allLeads.filter((l) => l.status === "contacted").length;
    const converted = allLeads.filter((l) => l.status === "converted").length;
    return { total, newCount, contacted, converted };
  }, [allLeads]);

  const authenticateAdmin = async () => {
    if (!password) {
      alert("Please enter the admin password.");
      passwordInputRef.current?.focus();
      return;
    }

    setLoggingIn(true);
    try {
      const response = await fetch(`${API_BASE_URL}/admin-login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (response.ok && data.success && data.token) {
        sessionStorage.setItem(TOKEN_KEY, data.token);
        setPassword("");
        setLoading(true);
        setToken(data.token);
      } else {
        alert(data.message || "❌ Incorrect password. Please try again.");
        passwordInputRef.current?.focus();
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Error connecting to authentication API.");
    } finally {
      setLoggingIn(false);
    }
  };

  const logout = () => {
    if (confirm("Are you sure you want to logout?")) {
      clearSession();
      setPassword("");
    }
  };

  const exportToCSV = () => {
    if (allLeads.length === 0) {
      alert("No leads to export");
      return;
    }

    let csv = "Name,Email,Phone,Company,Message,Status,Date\n";

    allLeads.forEach((lead) => {
      const date = new Date(lead.created_at).toLocaleString("en-US");
      csv += `"${lead.name}","${lead.email}","${lead.phone || ""}","${lead.company || ""}","${lead.message.replace(/"/g, '""')}","${lead.status || "new"}","${date}"\n`;
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  return (
    <div className="page-admin">
      <Seo
        title="Admin Dashboard - Al-Gharbia Enterprises"
        description="Leads administration dashboard for Al-Gharbia Enterprises."
        path="/contact-admin"
        robots="noindex, nofollow"
      />

      <div
        className={`login-modal${authenticated ? " hidden" : ""}`}
        id="loginModal"
      >
        <div className="login-box">
          <div style={{ marginBottom: "20px" }}>
            <AssetImage
              src="/assets/images/logo/logo.webp"
              alt="Al Gharbia Logo"
              style={{ height: "50px", margin: "0 auto" }}
            />
          </div>
          <h2>Admin Access</h2>
          <p>Enter password to access the leads dashboard</p>
          <div className="password-input-group">
            <label htmlFor="passwordInput">Password</label>
            <input
              ref={passwordInputRef}
              type="password"
              id="passwordInput"
              placeholder="Enter admin password"
              autoComplete="off"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  authenticateAdmin();
                }
              }}
            />
          </div>
          <button
            className="login-btn"
            onClick={authenticateAdmin}
            disabled={loggingIn}
          >
            {loggingIn ? "Signing in..." : "Login"}
          </button>
          <p style={{ marginTop: "20px", color: "#999", fontSize: "12px" }}>
            Demo credentials available upon request
          </p>
        </div>
      </div>

      <div
        className={`dashboard${authenticated ? " active" : ""}`}
        id="dashboard"
      >
        <div className="container">
          <div className="admin-wrapper">
            <div className="dashboard-header">
              <h1>
                <i className="fas fa-chart-line"></i> Leads Dashboard
              </h1>
              <p>Manage and track all contact form submissions</p>
            </div>

            <div className="stats-grid" id="statsGrid">
              <div className="stat-card">
                <h3>Total Leads</h3>
                <div className="number" id="totalLeads">
                  {stats.total}
                </div>
              </div>
              <div className="stat-card">
                <h3>New Leads</h3>
                <div className="number" id="newLeads">
                  {stats.newCount}
                </div>
              </div>
              <div className="stat-card">
                <h3>Contacted</h3>
                <div className="number" id="contactedLeads">
                  {stats.contacted}
                </div>
              </div>
              <div className="stat-card">
                <h3>Converted</h3>
                <div className="number" id="convertedLeads">
                  {stats.converted}
                </div>
              </div>
            </div>

            <div className="dashboard-controls">
              <div className="search-box">
                <input
                  type="text"
                  id="searchInput"
                  placeholder="Search by name, email, or message..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <i className="fas fa-search search-icon"></i>
              </div>
              <div className="action-buttons">
                <button
                  className="btn-icon btn-refresh"
                  onClick={() => loadLeads()}
                >
                  <i className="fas fa-sync-alt"></i> Refresh
                </button>
                <button className="btn-icon btn-export" onClick={exportToCSV}>
                  <i className="fas fa-download"></i> Export CSV
                </button>
                <button className="btn-icon btn-logout" onClick={logout}>
                  <i className="fas fa-sign-out-alt"></i> Logout
                </button>
              </div>
            </div>

            <div className="leads-wrapper">
              {loading && (
                <div id="leadsLoader" className="loading">
                  <i className="fas fa-spinner fa-spin"></i>
                  <p>Loading leads...</p>
                </div>
              )}

              {!loading && filteredLeads.length > 0 && (
                <table className="leads-table" id="leadsTable">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Company</th>
                      <th>Message</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody id="leadsBody">
                    {filteredLeads.map((lead) => {
                      const messagePreview =
                        lead.message.substring(0, 50) +
                        (lead.message.length > 50 ? "..." : "");
                      const date = new Date(lead.created_at).toLocaleDateString(
                        "en-US"
                      );
                      const status = lead.status || "new";

                      return (
                        <tr key={lead.id}>
                          <td>
                            <strong>{lead.name}</strong>
                          </td>
                          <td>{lead.email}</td>
                          <td>{lead.company ? lead.company : "-"}</td>
                          <td>{messagePreview}</td>
                          <td>
                            <span className={`status-badge ${status}`}>
                              {status}
                            </span>
                          </td>
                          <td>{date}</td>
                          <td className="action-cell">
                            <button
                              className="btn-view"
                              onClick={() => setSelectedLead(lead)}
                            >
                              <i className="fas fa-eye"></i> View
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}

              {!loading && filteredLeads.length === 0 && (
                <div id="emptyState" className="empty-state">
                  <i className="fas fa-inbox"></i>
                  <h3>No leads yet</h3>
                  <p>Contact submissions will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div
        className={`detail-modal${selectedLead ? " active" : ""}`}
        id="detailModal"
      >
        <div className="detail-content">
          <h2 id="detailName">
            {selectedLead ? `Details - ${selectedLead.name}` : "Lead Details"}
          </h2>
          {selectedLead && (
            <div id="detailBody">
              <div className="detail-field">
                <label>Name</label>
                <p>{selectedLead.name}</p>
              </div>
              <div className="detail-field">
                <label>Email</label>
                <p>
                  <a href={`mailto:${selectedLead.email}`}>
                    {selectedLead.email}
                  </a>
                </p>
              </div>
              <div className="detail-field">
                <label>Phone</label>
                <p>{selectedLead.phone ? selectedLead.phone : "-"}</p>
              </div>
              <div className="detail-field">
                <label>Company</label>
                <p>{selectedLead.company ? selectedLead.company : "-"}</p>
              </div>
              <div className="detail-field">
                <label>Status</label>
                <p>{(selectedLead.status || "new").toUpperCase()}</p>
              </div>
              <div className="detail-field">
                <label>Submitted</label>
                <p>{new Date(selectedLead.created_at).toLocaleString("en-US")}</p>
              </div>
              <div className="detail-field">
                <label>Message</label>
                <p style={{ lineHeight: 1.6 }}>{selectedLead.message}</p>
              </div>
            </div>
          )}
          <button
            className="close-detail"
            onClick={() => setSelectedLead(null)}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
