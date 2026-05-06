import Card from "./Card";

export default function StatCard({ label, value, helper }) {
  return (
    <Card className="stat-card">
      <p className="muted">{label}</p>
      <h2>{value}</h2>
      <p className="helper">{helper}</p>
    </Card>
  );
}
