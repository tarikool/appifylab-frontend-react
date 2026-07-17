export default function Success({ message, className = "" }) {
  if (!message) return null;

  return <p className={`text-success ${className}`}>{message}</p>;
}
