import { useEffect, useMemo, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const tasksMock = [
  { id: 1, title: "Daily planning", priority: "High", due: "Today, 21:00", completed: false },
  { id: 2, title: "AI notes refinement", priority: "Medium", due: "Tomorrow, 10:00", completed: false },
  { id: 3, title: "Workout", priority: "Low", due: "Today, 22:30", completed: true },
];

const focusSessionsMock = [
  { id: 1, label: "Deep Work", duration: 50, status: "running" },
  { id: 2, label: "Break", duration: 10, status: "upcoming" },
];

function StatCard({ label, value, helper }) {
  return (
    <article className="card stat-card">
      <p className="muted">{label}</p>
      <h2>{value}</h2>
      <p className="helper">{helper}</p>
    </article>
  );
}

function PriorityBadge({ priority }) {
  return <span className={`badge badge-${priority.toLowerCase()}`}>{priority}</span>;
}

export default function App() {
  const [health, setHealth] = useState("checking");
  const [activeView, setActiveView] = useState("dashboard");
  const [tasks, setTasks] = useState(tasksMock);

  useEffect(() => {
    fetch(`${API_BASE_URL}/health`)
      .then((res) => {
        if (!res.ok) throw new Error("Backend is not healthy");
        return res.json();
      })
      .then(() => setHealth("ok"))
      .catch(() => setHealth("unreachable"));
  }, []);

  const completedCount = useMemo(() => tasks.filter((task) => task.completed).length, [tasks]);
  const completionRate = useMemo(() => Math.round((completedCount / tasks.length) * 100), [completedCount, tasks.length]);

  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
  };

  return (
    <main className="app-shell">
      <header className="topbar card">
        <div>
          <p className="muted">Personal Productivity Agent</p>
          <h1>Frontend + Design System</h1>
        </div>
        <div className="health-pill">
          API: <code>{API_BASE_URL}</code> <span className={`dot dot-${health}`} /> {health}
        </div>
      </header>

      <nav className="tabs">
        <button className={activeView === "dashboard" ? "tab active" : "tab"} onClick={() => setActiveView("dashboard")}>
          Dashboard
        </button>
        <button className={activeView === "tasks" ? "tab active" : "tab"} onClick={() => setActiveView("tasks")}>
          Tasks
        </button>
        <button className={activeView === "focus" ? "tab active" : "tab"} onClick={() => setActiveView("focus")}>
          Focus
        </button>
      </nav>

      {activeView === "dashboard" && (
        <section className="grid">
          <StatCard label="Today's Tasks" value={tasks.length} helper="Mock data for UI flow" />
          <StatCard label="Completed" value={completedCount} helper={`${completionRate}% completion rate`} />
          <StatCard label="Focus Sessions" value={focusSessionsMock.length} helper="One active session now" />
          <article className="card">
            <h3>Design System Notes</h3>
            <ul>
              <li>Tokenized color palette for semantic usage.</li>
              <li>Consistent radius, spacing and shadow scale.</li>
              <li>Reusable cards, tabs, badges and buttons.</li>
            </ul>
          </article>
        </section>
      )}

      {activeView === "tasks" && (
        <section className="stack">
          {tasks.map((task) => (
            <article className="card task-row" key={task.id}>
              <div>
                <h3>{task.title}</h3>
                <p className="helper">Due: {task.due}</p>
              </div>
              <div className="task-actions">
                <PriorityBadge priority={task.priority} />
                <button className="button" onClick={() => toggleTask(task.id)}>
                  {task.completed ? "Mark Incomplete" : "Mark Complete"}
                </button>
              </div>
            </article>
          ))}
        </section>
      )}

      {activeView === "focus" && (
        <section className="stack">
          {focusSessionsMock.map((session) => (
            <article className="card task-row" key={session.id}>
              <div>
                <h3>{session.label}</h3>
                <p className="helper">{session.duration} min session</p>
              </div>
              <span className={session.status === "running" ? "badge badge-high" : "badge badge-low"}>{session.status}</span>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
