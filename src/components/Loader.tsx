import "../styles/Loader.css";

interface LoaderProps {
  /** Render as a full-screen overlay instead of an inline spinner. */
  overlay?: boolean;
  label?: string;
}

function Loader({ overlay = false, label = "Loading" }: LoaderProps) {
  const spinner = (
    <span
      className={overlay ? "spinner spinnerLg" : "spinner"}
      role="status"
      aria-label={label}
    />
  );

  if (!overlay) return spinner;

  return <div className="loaderOverlay">{spinner}</div>;
}

export default Loader;
