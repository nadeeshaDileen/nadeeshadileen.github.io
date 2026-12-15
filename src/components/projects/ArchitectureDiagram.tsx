import type { FeaturedProject } from "@/lib/content";

export function ArchitectureDiagram({
  architecture,
  projectTitle,
}: {
  architecture: NonNullable<FeaturedProject["architecture"]>;
  projectTitle: string;
}) {
  const columns: (0 | 1 | 2)[] = [0, 1, 2];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div
        role="img"
        aria-label={`Architecture diagram for ${projectTitle}`}
        className="grid gap-4 md:grid-cols-3 md:gap-5"
      >
        {columns.map((col) => {
          const nodes = architecture.nodes.filter((n) => n.column === col);
          const colTitle =
            col === 0 ? "Client / Entry" : col === 1 ? "Services & APIs" : "Data, Events & Media";

          return (
            <div key={col} className="flex flex-col gap-3 rounded-xl bg-slate-50 p-4">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {colTitle}
              </span>
              {nodes.map((node) => (
                <div
                  key={node.id}
                  className="rounded-lg border border-slate-200 bg-white p-3 shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      {node.label}
                    </span>
                    {node.tag && (
                      <span className="shrink-0 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                        {node.tag}
                      </span>
                    )}
                  </div>
                  {node.detail && (
                    <p className="mt-1 text-xs text-slate-600">{node.detail}</p>
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {architecture.edges.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
          {architecture.edges.map((edge) => {
            const fromNode = architecture.nodes.find((n) => n.id === edge.from);
            const toNode = architecture.nodes.find((n) => n.id === edge.to);
            if (!fromNode || !toNode) return null;
            return (
              <li
                key={`${edge.from}-${edge.to}`}
                className="rounded-md bg-slate-100 px-2.5 py-1"
              >
                <span className="font-medium text-slate-800">{fromNode.label}</span>
                {" → "}
                <span className="font-medium text-slate-800">{toNode.label}</span>
                {edge.label ? ` (${edge.label})` : ""}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
