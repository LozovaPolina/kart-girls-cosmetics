export default function CategorySidebar({ categories }) {
  return (
    <div
      className="nav flex-column nav-pills"
      role="tablist"
      aria-orientation="vertical"
    >
      {categories.map((cat) => (
        <button
          key={cat.id}
          className={`nav-link ${cat.active ? "active" : ""}`}
          id={`v-${cat.id}-tab`}
          data-bs-toggle="pill"
          data-bs-target={`#v-${cat.id}`}
          type="button"
          role="tab"
          aria-controls={`v-${cat.id}`}
          aria-selected={cat.active ? "true" : "false"}
        >
          {cat.label}
          <span>({cat.count})</span>
        </button>
      ))}
    </div>
  );
}
