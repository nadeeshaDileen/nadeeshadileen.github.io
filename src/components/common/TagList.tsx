export function TagList({
  items,
  limit,
  variant = "neutral",
}: {
  items: string[];
  limit?: number;
  variant?: "neutral" | "accent";
}) {
  const shown = limit ? items.slice(0, limit) : items;
  const remaining = limit && items.length > limit ? items.length - limit : 0;

  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map((item) => (
        <li
          key={item}
          className={
            variant === "accent"
              ? "rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800"
              : "rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
          }
        >
          {item}
        </li>
      ))}
      {remaining > 0 && (
        <li className="rounded-md px-1.5 py-0.5 text-xs text-slate-500">
          +{remaining} more
        </li>
      )}
    </ul>
  );
}
