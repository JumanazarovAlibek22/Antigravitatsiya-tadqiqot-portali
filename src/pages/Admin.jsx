// src/pages/Admin.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../utils/auth";

export default function Admin() {
  const navigate = useNavigate();
  const [adminUser, setAdminUser] = useState(null);
  
  // State for interactive portal commands
  const [terminalLogs, setTerminalLogs] = useState([
    "[SYSTEM] Antigravitatsiya tadqiqot portali ishga tushirildi.",
    "[STATUS] Aetheric maydoni barqaror: 98.4%",
    "[INFO] Tizim boshqaruv paneli yuklandi. Xush kelibsiz, Alibek."
  ]);
  const [commandInput, setCommandInput] = useState("");

  // State for user management (dynamic list of researchers)
  const [researchers, setResearchers] = useState([
    { id: 1, name: "Alibek (Siz)", role: "Bosh Ilmiy Xodim", status: "Faol", isAdmin: true },
    { id: 2, name: "Jasur Ergash", role: "Gravitatsiya Injeneri", status: "Oflayn", isAdmin: false },
    { id: 3, name: "Malika Sobirova", role: "Kvant Fizigi", status: "Faol", isAdmin: false }
  ]);

  useEffect(() => {
    const current = getCurrentUser();
    if (!current) {
      navigate("/");
    } else {
      setAdminUser(current);
    }
  }, [navigate]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleExecuteCommand = (e) => {
    e.preventDefault();
    if (!commandInput.trim()) return;

    const cmd = commandInput.trim().toLowerCase();
    let response = `[COMMAND] '${commandInput}' buyrug'i tanib olinmadi.`;

    if (cmd.includes("barqaror") || cmd.includes("stabilize")) {
      response = "[SYSTEM] Gravity Field barqarorlashtirildi. Koeffitsient: 99.9%.";
    } else if (cmd.includes("boost") || cmd.includes("kuchaytir")) {
      response = "[WARNING] Antigravitatsiya kuchi 150% ga oshirildi. Diqqat, anomaliya ehtimoli bor!";
    } else if (cmd.includes("reset") || cmd.includes("tozalash")) {
      setTerminalLogs(["[SYSTEM] Terminal tozalandi."]);
      setCommandInput("");
      return;
    } else if (cmd.includes("help") || cmd.includes("yordam")) {
      response = "[HELP] Mavjud buyruqlar: 'stabilize' (barqarorlashtirish), 'boost' (kuchaytirish), 'clear' (tozalash).";
    }

    setTerminalLogs((prev) => [...prev, `> ${commandInput}`, response]);
    setCommandInput("");
  };

  const handleDeleteResearcher = (id) => {
    if (id === 1) {
      alert("Bosh admin o'zini o'chira olmaydi!");
      return;
    }
    const confirmed = window.confirm("Haqiqatan ham ushbu tadqiqotchini tizimdan chetlashtirmoqchimisiz?");
    if (confirmed) {
      setResearchers(prev => prev.filter(r => r.id !== id));
      setTerminalLogs(prev => [...prev, `[USER CONTROL] ${researchers.find(r => r.id === id).name} tizimdan o'chirildi.`]);
    }
  };

  return (
    <>
      <div className="glow-orb orb-1"></div>
      <div className="glow-orb orb-2"></div>

      <div className="glass admin-container">
        {/* Header Section */}
        <header className="admin-header">
          <div>
            <h1>Boshqaruv Paneli</h1>
            <p className="subtitle" style={{ textAlign: "left", marginBottom: 0 }}>
              Antigravitatsion anomaliyalar va tadqiqotlar nazorati
            </p>
          </div>
          
          <div className="admin-profile">
            {adminUser && (
              <>
                <span className="admin-badge">Admin</span>
                <span style={{ fontWeight: 600 }}>{adminUser.username}</span>
              </>
            )}
            <button className="logout-btn" onClick={handleLogout}>
              Tizimdan Chiqish
            </button>
          </div>
        </header>

        {/* Dashboard Grid Stats */}
        <section className="dashboard-grid">
          <div className="stat-card">
            <div className="label">Gravitatsion Inversiya</div>
            <div className="value">-4.25 G</div>
            <div className="trend">▲ Anomaliya barqaror</div>
          </div>
          
          <div className="stat-card">
            <div className="label">Energiya Yadrosi</div>
            <div className="value">98.7%</div>
            <div className="trend">▲ Reaktorda kuchlanish normal</div>
          </div>
          
          <div className="stat-card">
            <div className="label">Tadqiqotchilar</div>
            <div className="value">{researchers.length} nafar</div>
            <div className="trend" style={{ color: "var(--color-primary)" }}>● {researchers.filter(r => r.status === "Faol").length} faol</div>
          </div>
        </section>

        {/* Portal Research Container */}
        <section className="research-container">
          {/* Active Researchers List */}
          <div className="section-card">
            <h2>Portalga Ruxsati Borlar</h2>
            <div className="user-table-container">
              <table className="user-table">
                <thead>
                  <tr>
                    <th>Ism-familiya</th>
                    <th>Lavozim</th>
                    <th>Holat</th>
                    <th>Amal</th>
                  </tr>
                </thead>
                <tbody>
                  {researchers.map((r) => (
                    <tr key={r.id}>
                      <td style={{ fontWeight: 600 }}>{r.name}</td>
                      <td>
                        <span className={`role-badge ${r.isAdmin ? 'admin' : ''}`}>
                          {r.role}
                        </span>
                      </td>
                      <td>
                        <span className="status-indicator" style={{ color: r.status === "Faol" ? "var(--color-success)" : "var(--color-muted)" }}>
                          {r.status}
                        </span>
                      </td>
                      <td>
                        <button 
                          className="action-btn-delete"
                          onClick={() => handleDeleteResearcher(r.id)}
                          disabled={r.id === 1}
                          style={{ opacity: r.id === 1 ? 0.4 : 1, cursor: r.id === 1 ? "not-allowed" : "pointer" }}
                        >
                          O'chirish
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Portal Command Console */}
          <div className="interactive-panel">
            <div className="panel-header">
              <span>⚡</span> Portal Konsoli (Buyruqlar)
            </div>
            
            <div className="research-log">
              {terminalLogs.map((log, index) => (
                <div key={index} style={{ marginBottom: "0.25rem" }}>
                  {log}
                </div>
              ))}
            </div>

            <form onSubmit={handleExecuteCommand} className="research-input-group">
              <input
                type="text"
                placeholder="Buyruq yuboring (Masalan: stabilize, boost)..."
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                autoComplete="off"
              />
              <button type="submit" className="btn primary" style={{ padding: "0 1.5rem" }}>
                Yuborish
              </button>
            </form>
          </div>
        </section>
      </div>
    </>
  );
}
