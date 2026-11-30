export default function Button({ children, loading = false, variant = "primary", ...rest }) {
  return (
    <button className={`btn btn-${variant} ${loading ? "is-loading" : ""}`} disabled={loading} {...rest}>
      <span className="btn-label">{loading ? "Please wait…" : children}</span>
      {loading && <span className="spinner" aria-hidden="true" />}
    </button>
  );
}
