:root {
  --bg: #050816;
  --panel: #0f172a;
  --panel2: #111827;
  --border: #243044;
  --text: #e5e7eb;
  --muted: #94a3b8;
  --green: #22c55e;
  --blue: #3b82f6;
  --red: #ef4444;
  --yellow: #f59e0b;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background:
    radial-gradient(circle at top left, rgba(34, 197, 94, 0.14), transparent 30%),
    radial-gradient(circle at top right, rgba(59, 130, 246, 0.14), transparent 35%),
    var(--bg);
  color: var(--text);
  font-family: Inter, Arial, sans-serif;
}

button,
input,
select,
textarea,
a {
  font: inherit;
}

button,
a {
  border: 0;
  cursor: pointer;
  text-decoration: none;
  border-radius: 12px;
  padding: 12px 16px;
  font-weight: 700;
  background: var(--green);
  color: #052e16;
}

button:hover,
a:hover {
  transform: translateY(-1px);
  opacity: 0.95;
}

input,
select,
textarea {
  width: 100%;
  background: #020617;
  border: 1px solid var(--border);
  color: var(--text);
  border-radius: 12px;
  padding: 13px 14px;
  outline: none;
}

.app {
  max-width: 1680px;
  margin: auto;
  padding: 28px;
}

.hero {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.96), rgba(17, 24, 39, 0.92));
  border: 1px solid var(--border);
  border-radius: 24px;
  padding: 32px;
  margin-bottom: 22px;
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.35);
}

.eyebrow {
  color: var(--green);
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-size: 13px;
}

.hero h1 {
  font-size: 44px;
  margin: 10px 0;
  line-height: 1;
}

.hero p {
  color: var(--muted);
  font-size: 18px;
  max-width: 720px;
}

.companyCard {
  min-width: 280px;
  display: grid;
  gap: 8px;
  background: rgba(2, 6, 23, 0.65);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 20px;
  align-content: center;
}

.companyCard strong {
  font-size: 20px;
}

.companyCard span {
  color: var(--muted);
}

.companyCard a {
  margin-top: 8px;
  text-align: center;
}

.alert {
  background: rgba(245, 158, 11, 0.12);
  border: 1px solid rgba(245, 158, 11, 0.4);
  color: #fbbf24;
  padding: 14px 18px;
  border-radius: 14px;
  margin-bottom: 18px;
}

.statsGrid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}

.statCard {
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 22px;
}

.statCard span {
  color: var(--muted);
  font-size: 15px;
}

.statCard strong {
  display: block;
  color: var(--green);
  font-size: 34px;
  margin-top: 8px;
}

.controlPanel,
.toolbar {
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 18px;
  margin-bottom: 18px;
}

.controlPanel {
  display: grid;
  grid-template-columns: 180px 230px 210px repeat(4, auto);
  gap: 14px;
  align-items: end;
}

.field label {
  display: block;
  color: var(--muted);
  font-size: 13px;
  margin-bottom: 7px;
}

.secondary {
  background: #1e293b;
  color: var(--text);
  border: 1px solid var(--border);
}

.toolbar {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.toolbar input {
  max-width: 420px;
}

.tabs {
  display: flex;
  gap: 10px;
}

.tabs button {
  background: #1e293b;
  color: var(--text);
}

.tabs .active {
  background: var(--green);
  color: #052e16;
}

.leadGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(520px, 1fr));
  gap: 20px;
}

.leadCard {
  background: rgba(15, 23, 42, 0.94);
  border: 1px solid var(--border);
  border-radius: 22px;
  padding: 24px;
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.22);
}

.leadTop {
  display: flex;
  justify-content: space-between;
  gap: 18px;
}

.leadTop h2 {
  font-size: 24px;
  margin: 0 0 8px;
}

.leadTop p {
  color: var(--muted);
  margin: 0;
}

.score {
  color: var(--green);
  font-weight: 900;
  font-size: 24px;
  white-space: nowrap;
}

.badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 18px 0;
}

.badges span {
  background: rgba(59, 130, 246, 0.12);
  color: #bfdbfe;
  border: 1px solid rgba(59, 130, 246, 0.25);
  padding: 8px 12px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 700;
}

.leadContent {
  display: grid;
  gap: 8px;
}

.leadContent p {
  margin: 0;
  font-size: 16px;
}

.problem {
  color: #fca5a5;
}

.solution {
  color: #86efac;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}

.actions button,
.actions a,
.actions select {
  width: auto;
}

.actions button,
.actions a {
  background: var(--blue);
  color: white;
}

.actions .danger {
  background: var(--red);
}

.mapBox,
.tableCard {
  background: rgba(15, 23, 42, 0.94);
  border: 1px solid var(--border);
  border-radius: 22px;
  padding: 20px;
  overflow: auto;
}

.mapBox iframe {
  width: 100%;
  height: 680px;
  border: 0;
  border-radius: 18px;
  margin-bottom: 16px;
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 1000px;
}

th,
td {
  padding: 16px;
  border-bottom: 1px solid var(--border);
  text-align: left;
  font-size: 15px;
}

th {
  color: var(--green);
}

.empty {
  padding: 40px;
  text-align: center;
  color: var(--muted);
}

.modal {
  position: fixed;
  inset: 0;
  background: rgba(2, 6, 23, 0.82);
  backdrop-filter: blur(10px);
  display: grid;
  place-items: center;
  z-index: 999;
  padding: 20px;
}

.modalBox {
  width: min(760px, 96vw);
  max-height: 92vh;
  overflow: auto;
  background: #0f172a;
  border: 1px solid var(--border);
  border-radius: 24px;
  padding: 24px;
  position: relative;
  box-shadow: 0 30px 100px rgba(0, 0, 0, 0.55);
}

.modalBox.large {
  width: min(960px, 96vw);
}

.modalBox h2 {
  margin: 0 0 18px;
  font-size: 26px;
}

.modalBox textarea {
  min-height: 150px;
  margin-top: 12px;
  line-height: 1.6;
}

.modalBox.large textarea {
  height: 430px;
}

.formGrid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.close {
  position: absolute;
  right: 18px;
  top: 18px;
  width: 38px;
  height: 38px;
  padding: 0;
  background: var(--red);
  color: white;
}

@media (max-width: 1100px) {
  .hero,
  .toolbar {
    flex-direction: column;
  }

  .controlPanel,
  .statsGrid {
    grid-template-columns: repeat(2, 1fr);
  }

  .leadGrid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .app {
    padding: 16px;
  }

  .hero h1 {
    font-size: 34px;
  }

  .controlPanel,
  .statsGrid,
  .formGrid {
    grid-template-columns: 1fr;
  }
}