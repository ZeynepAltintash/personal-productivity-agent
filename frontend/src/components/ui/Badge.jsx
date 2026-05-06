export default function Badge({ children, tone = "low" }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
