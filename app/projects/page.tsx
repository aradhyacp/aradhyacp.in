"use client";

import { motion } from "motion/react";
import { type ChangeEvent, type MouseEvent, useMemo, useState } from "react";
import repoData from "@/components/sections/repo.json";
import HandStar from "@/components/ui/HandStar";
import { cn } from "@/lib/utils";

interface Repository {
  description: string | null;
  full_name: string;
  html_url: string;
  language: string | null;
  name: string;
  stargazers_count: number;
}

type SortBy = "stars" | "name";

const repos = repoData as Repository[];

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("stars");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const filteredAndSortedRepos = useMemo(() => {
    const query = searchQuery.toLowerCase();
    const filtered = repos.filter(
      (repo) =>
        repo.name.toLowerCase().includes(query) ||
        repo.description?.toLowerCase().includes(query) ||
        repo.language?.toLowerCase().includes(query)
    );

    filtered.sort((a, b) => {
      if (sortBy === "stars") {
        return sortOrder === "desc"
          ? b.stargazers_count - a.stargazers_count
          : a.stargazers_count - b.stargazers_count;
      }
      const compared = a.name.toLowerCase().localeCompare(b.name.toLowerCase());
      return sortOrder === "desc" ? -compared : compared;
    });

    return filtered;
  }, [searchQuery, sortBy, sortOrder]);

  const toggleSort = (type: SortBy) => {
    if (sortBy === type) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(type);
      setSortOrder("desc");
    }
  };

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleSortClick = (event: MouseEvent<HTMLButtonElement>) => {
    toggleSort(event.currentTarget.dataset.sort as SortBy);
  };

  const orderGlyph = sortOrder === "desc" ? "↓" : "↑";

  return (
    <div
      className="relative min-h-screen bg-sheet px-6 py-16 text-onsheet md:px-12 lg:px-20"
      data-zone="sheet"
    >
      {/* Header */}
      <motion.header
        animate={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <a
          className="type-label group inline-flex items-center gap-2 text-onsheet/60 transition-colors hover:text-signal"
          href="/"
        >
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-1"
          >
            ←
          </span>
          Back to home
        </a>

        <div className="mt-8 mb-5 flex items-center gap-4">
          <span className="type-label text-signal">[A] / All repositories</span>
          <div className="hairline flex-1" />
        </div>

        <h1 className="type-display text-[clamp(2.75rem,10vw,9rem)]">Index</h1>

        <p className="type-statement mt-6 max-w-xl text-onsheet/70 text-xl">
          Every public repository on GitHub —{" "}
          <span className="highlight">{repos.length} and counting.</span>
        </p>
      </motion.header>

      {/* Controls */}
      <motion.div
        animate={{ opacity: 1 }}
        className="mt-14 flex flex-col gap-6 border-onsheet/15 border-y py-5 sm:flex-row sm:items-center sm:justify-between"
        initial={{ opacity: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
      >
        <div className="flex flex-1 items-baseline gap-3 sm:max-w-md">
          <label className="type-label text-onsheet/50" htmlFor="repo-search">
            Search /
          </label>
          <input
            className="w-full border-onsheet/25 border-b bg-transparent pb-1 font-mono text-sm placeholder:text-onsheet/35 focus:border-signal focus:outline-none"
            id="repo-search"
            onChange={handleSearchChange}
            placeholder="name, description, language…"
            type="text"
            value={searchQuery}
          />
        </div>

        <div className="type-label flex items-center gap-6">
          <span className="text-onsheet/40">Sort by</span>
          <button
            className={cn(
              "transition-colors",
              sortBy === "stars"
                ? "text-signal"
                : "text-onsheet/60 hover:text-onsheet"
            )}
            data-sort="stars"
            onClick={handleSortClick}
            type="button"
          >
            Stars {sortBy === "stars" && orderGlyph}
          </button>
          <button
            className={cn(
              "transition-colors",
              sortBy === "name"
                ? "text-signal"
                : "text-onsheet/60 hover:text-onsheet"
            )}
            data-sort="name"
            onClick={handleSortClick}
            type="button"
          >
            Name {sortBy === "name" && orderGlyph}
          </button>
        </div>
      </motion.div>

      <p className="type-label mt-4 text-onsheet/40">
        Showing {filteredAndSortedRepos.length} of {repos.length}
      </p>

      {/* Repo index */}
      {filteredAndSortedRepos.length === 0 ? (
        <div className="border-onsheet/15 border-b py-20 text-center">
          <p className="type-statement text-2xl">Nothing matches.</p>
          <p className="mt-2 text-onsheet/60">
            Try a different search — repository names, descriptions, and
            languages are all searchable.
          </p>
        </div>
      ) : (
        <ol className="mt-6">
          {filteredAndSortedRepos.map((repo, index) => (
            <li key={repo.full_name}>
              <a
                className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 border-onsheet/15 border-b py-5 transition-colors duration-200 hover:bg-signal/5 md:grid-cols-[3.5rem_minmax(0,5fr)_minmax(0,5fr)_6rem_5rem]"
                href={repo.html_url}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="font-mono text-onsheet/40 text-sm tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="min-w-0">
                  <span className="block truncate font-semibold text-base transition-colors group-hover:text-signal md:text-lg">
                    {repo.name}
                  </span>
                  <span className="type-label block truncate text-onsheet/40">
                    {repo.full_name}
                  </span>
                </span>

                <span className="col-span-full col-start-2 block text-onsheet/60 text-sm leading-snug md:col-span-1 md:col-start-auto">
                  {repo.description}
                </span>

                <span className="hidden font-mono text-onsheet/50 text-xs md:block">
                  {repo.language ?? "—"}
                </span>

                <span className="flex items-center justify-end gap-1.5 font-mono text-sm tabular-nums">
                  <HandStar className="h-4 w-4" />
                  {repo.stargazers_count}
                </span>
              </a>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
