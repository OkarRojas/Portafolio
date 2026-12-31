import './StatusBadge.css';

export default function StatusBadge({ label, href }) {
  if (href) {
    return (
      <a className="status-badge" href={href}>
        <span className="status-badge__dot" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <span className="status-badge">
      <span className="status-badge__dot" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
