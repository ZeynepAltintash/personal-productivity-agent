export default function Tabs({ activeView, onChange }) {
  return (
    <nav className="tabs">
      <button className={activeView === "dashboard" ? "tab active" : "tab"} onClick={() => onChange("dashboard")}>
        Dashboard
      </button>
      <button className={activeView === "tasks" ? "tab active" : "tab"} onClick={() => onChange("tasks")}>
        Tasks
      </button>
      <button className={activeView === "focus" ? "tab active" : "tab"} onClick={() => onChange("focus")}>
        Focus
      </button>
    </nav>
  );
}
