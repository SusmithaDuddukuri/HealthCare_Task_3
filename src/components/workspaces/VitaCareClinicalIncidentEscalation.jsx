import React from "react";

const workspaceDefinition = Object.freeze({
  id: "clinical-incident-escalation",
  title: "Add clinical incident escalation workflow",
  area: "Governance",
  description: "Record incident escalation decisions and ownership.",
});

export default function VitaCareClinicalIncidentEscalation({ records = [], onOpenRecord }) {
  const safeRecords = Array.isArray(records) ? records : [];

  return (
    <section
      className="vitacare-workspace"
      aria-labelledby=""clinical-incident-escalation"-heading"
    >
      <header className="vitacare-workspace__header">
        <div>
          <p className="vitacare-workspace__eyebrow">
            {workspaceDefinition.area}
          </p>
          <h2 id=""clinical-incident-escalation"-heading">{workspaceDefinition.title}</h2>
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
