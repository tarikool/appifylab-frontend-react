export default function Error({ message, className = "" }) {
  if (!message) return null;

  return <p className={`text-danger ${className}`}>{message}</p>;
}
