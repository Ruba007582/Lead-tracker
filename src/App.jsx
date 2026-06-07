import { useMemo, useState } from "react";
import { useLeads } from "./hooks/useLeads";
import { COMPANY_INFO } from "./data/leads";
import { generateEmailTemplate, generateWhatsAppTemplate } from "./utils/templates";
import "./index.css";

const CATEGORIES = ["Gym", "Salon", "Clinic", "Education", "Cafe", "Hotel", "Real Estate"];
const STATES = ["Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh", "Telangana", "Maharashtra", "Delhi"];
const STATUS = ["new", "contacted", "interested", "closed", "rejected"];

export default function App() {
  const { leads, loading, error, addLead, updateLead, deleteLead } = useLeads();

  const [category, setCategory] = useState("Gym");
  const [state, setState] = useState("Tamil Nadu");
  const [location, setLocation] = useState("Chennai");
  const [view, setView] = useState("cards");
  const [query, setQuery] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);
  const [templateType, setTemplateType] = useState("");

  const mapSearch = `${category} in ${location}, ${state}`;
  const googleMapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(mapSearch)}`;
  const embedMapUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapSearch)}&output=embed`;

  const filtered = useMemo(() => {
    return leads.filter((lead) => {
      const search = query.toLowerCase();
      return (
        (!category || lead.category === category) &&
        (!search ||
          lead.name?.toLowerCase().includes(search) ||
          lead.phone?.includes(search) ||
          lead.address?.toLowerCase().includes(search))
      );
    });
  }, [leads, query, category]);

  const stats = {
    total: leads.length,
    high: leads.filter((l) => l.priority === "High").length,
    noWebsite: leads.filter((l) => !l.website || l.website.toLowerCase().includes("no")).length,
    contacted: leads.filter((l) => l.status !== "new").length,
    whatsapp: leads.filter((l) => l.whatsappSent).length,
    email: leads.filter((l) => l.emailSent).length,
  };

  function exportCSV() {
    const rows = [
      ["Business", "Category", "Phone", "Email", "Rating", "Reviews", "Address", "Website", "Priority", "Score", "Status"],
      ...filtered.map((l) => [
        l.name,
        l.category,
        l.phone,
        l.email,
        l.rating,
        l.reviews,
        l.address,
        l.website,
        l.priority,
        l.score,
        l.status,
      ]),
    ];

    const csv = rows.map((r) => r.map((v) => `"${v || ""}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "teknovara-leads.csv";
    a.click();
  }

  function findNearMe() {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation(`${pos.coords.latitude},${pos.coords.longitude}`);
        window.open(`https://www.google.com/maps/search/${category}+near+me`, "_blank");
      },
      () => alert("Please allow location permission.")
    );
  }

  function openTemplate(lead, type) {
    setSelected(lead);
    setTemplateType(type);
  }

  return (
    <main className="app">
      <header className="hero">
        <div>
          <span className="eyebrow">Teknovara Sales OS</span>
          <h1>Lead Intelligence Platform</h1>
          <p>Find, save, track, and contact local business leads using Google Maps manual research.</p>
        </div>

        <div className="companyCard">
          <strong>{COMPANY_INFO.name}</strong>
          <span>{COMPANY_INFO.phone}</span>
          <span>{COMPANY_INFO.email}</span>
          <a href={COMPANY_INFO.website} target="_blank">Visit Website ↗</a>
        </div>
      </header>

      {error && <div className="alert">⚠ {error}</div>}

      <section className="statsGrid">
        <Stat title="Total Leads" value={stats.total} />
        <Stat title="High Priority" value={stats.high} />
        <Stat title="No Website" value={stats.noWebsite} />
        <Stat title="Contacted" value={stats.contacted} />
        <Stat title="WhatsApp Sent" value={stats.whatsapp} />
        <Stat title="Emails Sent" value={stats.email} />
      </section>

      <section className="controlPanel">
        <div className="field">
          <label>Business Type</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div className="field">
          <label>City / Area</label>
          <input value={location} onChange={(e) => setLocation(e.target.value)} />
        </div>

        <div className="field">
          <label>State</label>
          <select value={state} onChange={(e) => setState(e.target.value)}>
            {STATES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        <button onClick={() => window.open(googleMapsUrl, "_blank")}>Search Maps</button>
        <button onClick={findNearMe} className="secondary">Near Me</button>
        <button onClick={() => setShowAdd(true)} className="secondary">Add Lead</button>
        <button onClick={exportCSV} className="secondary">Export CSV</button>
      </section>

      <section className="toolbar">
        <input placeholder="Search saved leads..." value={query} onChange={(e) => setQuery(e.target.value)} />

        <div className="tabs">
          <button className={view === "cards" ? "active" : ""} onClick={() => setView("cards")}>Cards</button>
          <button className={view === "table" ? "active" : ""} onClick={() => setView("table")}>Table</button>
          <button className={view === "map" ? "active" : ""} onClick={() => setView("map")}>Map</button>
        </div>
      </section>

      {loading && <div className="empty">Loading leads...</div>}

      {view === "map" && (
        <section className="mapBox">
          <iframe title="Lead Map" src={embedMapUrl}></iframe>
          <a href={googleMapsUrl} target="_blank">Open full Google Maps search ↗</a>
        </section>
      )}

      {view === "cards" && (
        <section className="leadGrid">
          {filtered.map((lead) => (
            <LeadCard
              key={lead.firestoreId || lead.id}
              lead={lead}
              onTemplate={openTemplate}
              onUpdate={updateLead}
              onDelete={deleteLead}
            />
          ))}
        </section>
      )}

      {view === "table" && (
        <section className="tableCard">
          <table>
            <thead>
              <tr>
                <th>Business</th>
                <th>Category</th>
                <th>Phone</th>
                <th>Rating</th>
                <th>Website</th>
                <th>Score</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead) => (
                <tr key={lead.firestoreId || lead.id}>
                  <td>{lead.name}</td>
                  <td>{lead.category}</td>
                  <td>{lead.phone}</td>
                  <td>⭐ {lead.rating}</td>
                  <td>{lead.website}</td>
                  <td>{lead.score}/10</td>
                  <td>{lead.status}</td>
                  <td>
                    <button onClick={() => openTemplate(lead, "whatsapp")}>WhatsApp</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {showAdd && <AddLeadModal onClose={() => setShowAdd(false)} onAdd={addLead} category={category} location={location} state={state} />}

      {selected && (
        <TemplateModal
          lead={selected}
          type={templateType}
          onClose={() => setSelected(null)}
          onSent={() => {
            updateLead(selected.firestoreId || selected.id, {
              id: selected.id,
              status: "contacted",
              emailSent: templateType === "email" ? true : selected.emailSent,
              whatsappSent: templateType === "whatsapp" ? true : selected.whatsappSent,
            });
            setSelected(null);
          }}
        />
      )}
    </main>
  );
}

function Stat({ title, value }) {
  return (
    <div className="statCard">
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

function LeadCard({ lead, onTemplate, onUpdate, onDelete }) {
  return (
    <article className="leadCard">
      <div className="leadTop">
        <div>
          <h2>{lead.name}</h2>
          <p>{lead.address}</p>
        </div>
        <div className="score">{lead.score}/10</div>
      </div>

      <div className="badges">
        <span>{lead.category}</span>
        <span>{lead.priority}</span>
        <span>⭐ {lead.rating} ({lead.reviews})</span>
        <span>{lead.status}</span>
      </div>

      <div className="leadContent">
        <p className="problem">⚠ {lead.problems?.[0] || "Digital presence can be improved"}</p>
        <p className="solution">💡 {lead.saasOpportunity}</p>
        <p>📞 {lead.phone}</p>
        <p>🌐 {lead.website || "No website"}</p>
      </div>

      <div className="actions">
        <button onClick={() => onTemplate(lead, "email")}>Email</button>
        <button onClick={() => onTemplate(lead, "whatsapp")}>WhatsApp</button>
        <button onClick={() => window.open(lead.mapsUrl, "_blank")}>Map</button>

        <select
          value={lead.status}
          onChange={(e) => onUpdate(lead.firestoreId || lead.id, { id: lead.id, status: e.target.value })}
        >
          {STATUS.map((s) => <option key={s}>{s}</option>)}
        </select>

        <button className="danger" onClick={() => onDelete(lead)}>Delete</button>
      </div>
    </article>
  );
}

function AddLeadModal({ onClose, onAdd, category, location, state }) {
  const [form, setForm] = useState({
    name: "",
    category,
    phone: "",
    email: "",
    rating: "4.5",
    reviews: "100",
    address: `${location}, ${state}`,
    website: "No website",
    priority: "High",
    score: "8",
    saasOpportunity: "",
    problems: "No website found\nNo online booking\nNo lead capture system",
  });

  function set(k, v) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  function submit() {
    if (!form.name || !form.phone) return alert("Business name and phone required.");

    onAdd({
      ...form,
      id: `lead_${Date.now()}`,
      rank: Date.now(),
      rating: Number(form.rating),
      reviews: Number(form.reviews),
      score: Number(form.score),
      status: "new",
      emailSent: false,
      whatsappSent: false,
      social: "Not found",
      mapsUrl: `https://www.google.com/maps/search/${encodeURIComponent(form.name + " " + form.address)}`,
      problems: form.problems.split("\n").filter(Boolean),
      whyGoodProspect: "Manual Google Maps lead with business growth opportunity.",
      businessSize: "Small-medium business",
      onlinePresence: "Needs improvement",
      notes: "",
    });

    onClose();
  }

  return (
    <div className="modal">
      <div className="modalBox">
        <button className="close" onClick={onClose}>×</button>
        <h2>Add New Lead</h2>

        <div className="formGrid">
          <input placeholder="Business Name" value={form.name} onChange={(e) => set("name", e.target.value)} />
          <input placeholder="Phone" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
          <input placeholder="Email" value={form.email} onChange={(e) => set("email", e.target.value)} />

          <select value={form.category} onChange={(e) => set("category", e.target.value)}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>

          <input placeholder="Rating" value={form.rating} onChange={(e) => set("rating", e.target.value)} />
          <input placeholder="Reviews" value={form.reviews} onChange={(e) => set("reviews", e.target.value)} />
          <input placeholder="Website" value={form.website} onChange={(e) => set("website", e.target.value)} />
          <input placeholder="Address" value={form.address} onChange={(e) => set("address", e.target.value)} />

          <select value={form.priority} onChange={(e) => set("priority", e.target.value)}>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <input placeholder="Score" value={form.score} onChange={(e) => set("score", e.target.value)} />
        </div>

        <textarea placeholder="Problems" value={form.problems} onChange={(e) => set("problems", e.target.value)} />
        <textarea placeholder="SaaS Opportunity" value={form.saasOpportunity} onChange={(e) => set("saasOpportunity", e.target.value)} />

        <button onClick={submit}>Save Lead</button>
      </div>
    </div>
  );
}

function TemplateModal({ lead, type, onClose, onSent }) {
  const email = generateEmailTemplate(lead, COMPANY_INFO);
  const whatsapp = generateWhatsAppTemplate(lead, COMPANY_INFO);
  const text = type === "email" ? email.body : whatsapp;
  const subject = type === "email" ? email.subject : "";
  const waUrl = `https://wa.me/${lead.phone.replace(/\D/g, "")}?text=${encodeURIComponent(whatsapp)}`;

  return (
    <div className="modal">
      <div className="modalBox large">
        <button className="close" onClick={onClose}>×</button>
        <h2>{type === "email" ? "Cold Email" : "WhatsApp Message"}</h2>

        {subject && <input value={subject} readOnly />}
        <textarea value={text} readOnly />

        <div className="actions">
          <button onClick={() => navigator.clipboard.writeText(text)}>Copy</button>
          {type === "email" ? (
            <a href={`mailto:${lead.email || ""}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`}>Open Mail</a>
          ) : (
            <a href={waUrl} target="_blank">Open WhatsApp</a>
          )}
          <button onClick={onSent}>Mark Sent</button>
        </div>
      </div>
    </div>
  );
}