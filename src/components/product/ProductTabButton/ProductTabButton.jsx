function ProductTabButton({ id, target, active, children }) {
  return (
    <button
      className={`nav-link ${active ? "active" : ""}`}
      id={id}
      data-bs-toggle="tab"
      data-bs-target={target}
      type="button"
      role="tab"
      aria-selected={active ? "true" : "false"}
    >
      {children}
    </button>
  );
}
export default ProductTabButton;
