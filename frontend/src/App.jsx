import { useEffect, useMemo, useState } from "react";
import Badge from "./components/ui/Badge";
import Button from "./components/ui/Button";
import Card from "./components/ui/Card";
import StatCard from "./components/ui/StatCard";
import Tabs from "./components/ui/Tabs";
import { focusSessionsMock, tasksMock } from "./mockData";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

function PriorityBadge({ priority }) {
  return <Badge tone={priority.toLowerCase()}>{priority}</Badge>;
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

      <Tabs activeView={activeView} onChange={setActiveView} />

      {activeView === "dashboard" && (
        <section className="grid">
          <StatCard label="Today's Tasks" value={tasks.length} helper="Mock data for UI flow" />
          <StatCard label="Completed" value={completedCount} helper={`${completionRate}% completion rate`} />
          <StatCard label="Focus Sessions" value={focusSessionsMock.length} helper="One active session now" />
          <Card>
            <h3>Design System Notes</h3>
            <ul>
              <li>Tokenized color palette for semantic usage.</li>
              <li>Consistent radius, spacing and shadow scale.</li>
              <li>Reusable cards, tabs, badges and buttons.</li>
            </ul>
          </Card>
        </section>
      )}

      {activeView === "tasks" && (
        <section className="stack">
          {tasks.map((task) => (
            <Card className="task-row" key={task.id}>
              <div>
                <h3>{task.title}</h3>
                <p className="helper">Due: {task.due}</p>
              </div>
              <div className="task-actions">
                <PriorityBadge priority={task.priority} />
                <Button onClick={() => toggleTask(task.id)}>
                  {task.completed ? "Mark Incomplete" : "Mark Complete"}
                </Button>
              </div>
            </Card>
          ))}
        </section>
      )}

      {activeView === "focus" && (
        <section className="stack">
          {focusSessionsMock.map((session) => (
            <Card className="task-row" key={session.id}>
              <div>
                <h3>{session.label}</h3>
                <p className="helper">{session.duration} min session</p>
              </div>
              <Badge tone={session.status === "running" ? "high" : "low"}>{session.status}</Badge>
            </Card>
          ))}
        </section>
      )}
    </main>
  );
}
