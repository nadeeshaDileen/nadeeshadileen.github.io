"use client";

import { useMemo, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import {
  ARCHITECTURE_TAGS,
  type ArchitectureTag,
  type FeaturedProject,
} from "@/lib/content";
import { ProjectCard } from "./ProjectCard";

export function ProjectFilter({ projects }: { projects: FeaturedProject[] }) {
  const [selectedArchTag, setSelectedArchTag] = useState<ArchitectureTag | "All">("All");
  const [selectedTech, setSelectedTech] = useState<string>("All");

  const techOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      for (const s of p.stack) {
        counts.set(s, (counts.get(s) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tech]) => tech);
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const archMatch =
        selectedArchTag === "All" ||
        project.architectureTags.includes(selectedArchTag);
      const techMatch =
        selectedTech === "All" || project.stack.includes(selectedTech);
      return archMatch && techMatch;
    });
  }, [projects, selectedArchTag, selectedTech]);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Architecture focus
              </p>
              <div
                role="group"
                aria-label="Filter projects by architecture category"
                className="mt-2 flex flex-wrap gap-1.5"
              >
                {(["All", ...ARCHITECTURE_TAGS] as const).map((tag) => {
                  const active = selectedArchTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedArchTag(tag)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                        active
                          ? "bg-emerald-700 text-white"
                          : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-600/40"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="tech-filter"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Technology
              </label>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <select
                  id="tech-filter"
                  value={selectedTech}
                  onChange={(e) => setSelectedTech(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-800"
                >
                  <option value="All">All technologies</option>
                  {techOptions.map((tech) => (
                    <option key={tech} value={tech}>
                      {tech}
                    </option>
                  ))}
                </select>

                {(selectedArchTag !== "All" || selectedTech !== "All") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedArchTag("All");
                      setSelectedTech("All");
                    }}
                    className="text-xs font-semibold text-emerald-800 hover:underline"
                  >
                    Reset filters
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs font-medium text-slate-600" aria-live="polite">
          Showing {filtered.length} of {projects.length} featured projects
        </p>

        {filtered.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="text-sm text-slate-600">
              No featured projects match that combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedArchTag("All");
                setSelectedTech("All");
              }}
              className="mt-3 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-6 grid gap-6 md:grid-cols-2"
          >
            {filtered.map((project) => (
              <motion.div key={project.slug} layout="position" className="flex">
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </MotionConfig>
  );
}
