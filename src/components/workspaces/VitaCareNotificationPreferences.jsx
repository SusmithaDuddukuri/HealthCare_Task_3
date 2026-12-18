import { useMemo, useState } from "react";

const initialItems = ["Review notification settings","Check communication channels","Track preference updates","Prepare settings summary"].map((label, index) => ({
  id: index + 1,
  label,
  completed: false,
}));

export default function VitaCareNotificationPreferences() {
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [newItem, setNewItem] = useState("");
  const [showCompleted, setShowCompleted] = useState(true);
  const [notice, setNotice] = useState("");

  const completed = items.filter((item) => item.completed).length;
  const progress = items.length
    ? Math.round((completed / items.length) * 100)
    : 0;

  const visibleItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items.filter((item) => {
      return (
        item.label.toLowerCase().includes(query) &&
        (showCompleted || !item.completed)
      );
    });
  }, [items, search, showCompleted]);

  function toggleItem(id) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
    setNotice("Workspace item updated.");
  }

  function addItem(event) {
    event.preventDefault();
    const label = newItem.trim();

    if (!label) {
      setNotice("Enter a description before adding an item.");
      return;
    }

    setItems((current) => [
      ...current,
      {
        id: Math.max(0, ...current.map((item) => item.id)) + 1,
        label,
        completed: false,
      },
    ]);
    setNewItem("");
    setNotice("New workspace item added.");
  }

  return (
    <section style={styles.page}>
      <header style={styles.header}>
        <div>
          <span style={styles.eyebrow}>VITACARE · CLINIC OPERATIONS</span>
          <h1 style={styles.title}>Notification Preferences Workspace</h1>
          <p style={styles.description}>Organize notification preference review</p>
        </div>
        <span style={styles.tag}>Workspace</span>
      </header>

      <div style={styles.metrics}>
        <Metric label="Total items" value={items.length} />
        <Metric label="Completed" value={completed} />
        <Metric label="Remaining" value={items.length - completed} />
        <Metric label="Progress" value={`${progress}%`} />
      </div>

      <section style={styles.panel}>
        <div style={styles.progressTrack}>
          <div style={{ ...styles.progressBar, width: `${progress}%` }} />
        </div>

        <div style={styles.toolbar}>
          <input
            aria-label="Search workspace items"
            placeholder="Search items..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            style={styles.search}
          />
          <label style={styles.toggle}>
            <input
              type="checkbox"
              checked={showCompleted}
              onChange={(event) => setShowCompleted(event.target.checked)}
            />
            Show completed
          </label>
        </div>

        <ul style={styles.list}>
          {visibleItems.map((item) => (
            <li key={item.id} style={styles.listItem}>
              <label style={styles.itemLabel}>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleItem(item.id)}
                />
                <span
                  style={{
                    ...styles.itemText,
                    ...(item.completed ? styles.doneText : {}),
                  }}
                >
                  {item.label}
                </span>
              </label>
              <span style={item.completed ? styles.done : styles.pending}>
                {item.completed ? "Complete" : "Pending"}
              </span>
            </li>
          ))}
          {visibleItems.length === 0 && (
            <li style={styles.empty}>No matching workspace items.</li>
          )}
        </ul>
      </section>

      <section style={styles.panel}>
        <h2 style={styles.subheading}>Add a workspace item</h2>
        <form onSubmit={addItem} style={styles.form}>
          <input
            aria-label="New workspace item"
            placeholder="Enter a new item..."
            value={newItem}
            onChange={(event) => setNewItem(event.target.value)}
            style={styles.search}
          />
          <button type="submit" style={styles.button}>Add item</button>
        </form>
        {notice && <p role="status" style={styles.notice}>{notice}</p>}
      </section>
    </section>
  );
}

function Metric({ label, value }) {
  return (
    <article style={styles.metric}>
      <strong style={styles.metricValue}>{value}</strong>
      <span style={styles.metricLabel}>{label}</span>
    </article>
  );
}

const styles = {
  page: {
    display: "grid",
    gap: 20,
    padding: 24,
    color: "#243247",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 14,
  },
  eyebrow: {
    color: "#0d8377",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1.2,
  },
  title: { fontSize: 26, margin: "7px 0" },
  description: { color: "#64748b", lineHeight: 1.6, margin: 0 },
  tag: {
    background: "#e5f5f2",
    color: "#08796f",
    padding: "8px 13px",
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 700,
  },
  metrics: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(125px, 1fr))",
    gap: 12,
  },
  metric: {
    display: "grid",
    gap: 5,
    padding: 16,
    border: "1px solid #e1e8ef",
    borderRadius: 10,
    background: "#fff",
  },
  metricValue: { fontSize: 24, color: "#08796f" },
  metricLabel: { fontSize: 12, color: "#64748b" },
  panel: {
    padding: 19,
    background: "#fff",
    border: "1px solid #e1e8ef",
    borderRadius: 12,
    minWidth: 0,
  },
  progressTrack: {
    height: 8,
    background: "#e8f1f1",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    background: "#0d9488",
    transition: "width 180ms ease",
  },
  toolbar: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    margin: "17px 0",
  },
  search: {
    flex: "1 1 220px",
    minWidth: 0,
    padding: "10px 12px",
    border: "1px solid #cbd5e1",
    borderRadius: 8,
  },
  toggle: {
    display: "flex",
    alignItems: "center",
    gap: 7,
    fontSize: 13,
    color: "#64748b",
  },
  list: { listStyle: "none", padding: 0, margin: 0 },
  listItem: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    padding: "13px 3px",
    borderBottom: "1px solid #edf1f5",
  },
  itemLabel: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    flex: "1 1 200px",
  },
  itemText: { fontSize: 14 },
  doneText: { color: "#94a3b8", textDecoration: "line-through" },
  done: { color: "#16835c", fontSize: 12, fontWeight: 700 },
  pending: { color: "#b7791f", fontSize: 12, fontWeight: 700 },
  empty: { padding: 22, textAlign: "center", color: "#64748b" },
  subheading: { margin: "0 0 14px", fontSize: 17 },
  form: { display: "flex", flexWrap: "wrap", gap: 10 },
  button: {
    padding: "10px 17px",
    border: 0,
    borderRadius: 8,
    background: "#08796f",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },
  notice: { color: "#08796f", fontSize: 13, marginBottom: 0 },
};
