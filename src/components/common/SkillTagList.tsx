import { getSkillIcon } from "@/lib/skill-icons";

export function SkillTagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => {
        const icon = getSkillIcon(item);
        return (
          <li
            key={item}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
          >
            {icon?.kind === "svg" && (
              <span
                className={
                  icon.onDark
                    ? "inline-flex shrink-0 rounded-sm bg-slate-800 p-0.5"
                    : "inline-flex shrink-0"
                }
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill={icon.color}
                  aria-hidden="true"
                >
                  <path d={icon.path} />
                </svg>
              </span>
            )}
            {icon?.kind === "image" && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={icon.src}
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 shrink-0"
              />
            )}
            {item}
          </li>
        );
      })}
    </ul>
  );
}
