// Small uppercase section label. The gold tick is drawn via the `.eyebrow`
// component class in index.css.
export default function Eyebrow({ children, className = '' }) {
  return <span className={`eyebrow ${className}`}>{children}</span>
}
