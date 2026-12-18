import React from "react";

const workspaceDefinition = Object.freeze({
  id: "diagnostic-order-tracking",
  title: "Add diagnostic order tracking",
  area: "Diagnostics",
  description: "Track diagnostic orders and their lifecycle.",
});

export default function VitaCareDiagnosticOrderTracking({ records = [], onOpenRecord }) {
  const safeRecords = Array.isArray(records) ? records : [];

  return (
    <section
      className="vitacare-workspace"
      aria-labelledby=""diagnostic-order-tracking"-heading"
    >
      <header className="vitacare-workspace__header">
        <div>
          <p className="vitacare-workspace__eyebrow">
            {workspaceDefinition.area}
          </p>
          <h2 id=""diagnostic-order-tracking"-heading">{workspaceDefinition.title}</h2>
          <p>{workspaceDefinition.description}</p>
        </div>

        <span className="vitacare-workspace__count">
          {safeRecords.length} records
        </span>
      </header>

      <div className="vitacare-workspace__content">
        {safeRecords.length === 0 ? (
          <p className="vitacare-workspace__empty" role="status">
            No records are available yet.
          </p>
        ) : (
          <ul className="vitacare-workspace__list">
            {safeRecords.map((record, index) => {
              const label =
                record?.name ||
                record?.title ||
                record?.id ||
                `Record ${index + 1}`;

              const key =
                record?.id ||
                record?._id ||
                `${workspaceDefinition.id}-${index}`;

              return (
                <li key={key} className="vitacare-workspace__item">
                  <span>{String(label)}</span>

                  {typeof onOpenRecord === "function" && (
                    <button
                      type="button"
                      onClick={() => onOpenRecord(record)}
                      aria-label={`Open ${String(label)}`}
                    >
                      Open
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
