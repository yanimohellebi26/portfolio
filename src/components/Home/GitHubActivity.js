import React, { useEffect, useState } from "react";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";
import { projects, publicRepoLinks } from "../../data/projects";

const USER = "yanimohellebi26";
const PROFILE_URL = `https://github.com/${USER}`;
const CACHE_KEY = "gh-recent-v1";
const CACHE_MS = 60 * 60 * 1000;

const LANG_COLORS = {
  Python: "#3572A5",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  "Jupyter Notebook": "#DA5B0B",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  HTML: "#e34c26",
};

function relative(date, language) {
  const rtf = new Intl.RelativeTimeFormat(language === "fr" ? "fr" : "en", { numeric: "auto" });
  const diff = (new Date(date).getTime() - Date.now()) / 1000;
  const steps = [
    [60, "second"],
    [3600, "minute"],
    [86400, "hour"],
    [604800, "day"],
    [2629800, "week"],
    [31557600, "month"],
    [Infinity, "year"],
  ];
  let prev = 1;
  for (const [limit, unit] of steps) {
    if (Math.abs(diff) < limit) return rtf.format(Math.round(diff / prev), unit);
    prev = limit;
  }
  return "";
}

/** Matches a GitHub repo to the project title used on this site, if any. */
function projectTitle(repoName, language) {
  const p = projects.find((x) =>
    publicRepoLinks(x).some((url) => url.toLowerCase().endsWith(`/${repoName.toLowerCase()}`)),
  );
  return p ? (p.title[language] || p.title.en).split(/\s+[—–]\s+/)[0] : null;
}

export default function GitHubActivity() {
  const { language } = useLanguage();
  const fr = language === "fr";
  const [repos, setRepos] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (cached && Date.now() - cached.t < CACHE_MS) {
        setRepos(cached.data);
        return undefined;
      }
    } catch {
      /* storage unavailable */
    }
    if (typeof fetch !== "function") {
      setFailed(true);
      return undefined;
    }
    fetch(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=12`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((list) => {
        const data = list
          .filter((r) => !r.fork && !r.private && r.name !== USER)
          .slice(0, 5)
          .map((r) => ({
            name: r.name,
            url: r.html_url,
            description: r.description,
            language: r.language,
            pushed: r.pushed_at,
          }));
        if (cancelled) return;
        setRepos(data);
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data }));
        } catch {
          /* ignore */
        }
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, []);

  if (failed || (repos && repos.length === 0)) {
    return (
      <p className="text-brand-text/75">
        {fr ? "Mon activité est visible sur " : "My activity is on "}
        <a className="text-brand-accent underline underline-offset-4" href={PROFILE_URL} target="_blank" rel="noreferrer">
          GitHub
        </a>
        .
      </p>
    );
  }

  return (
    <ul className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]" aria-busy={!repos}>
      {(repos || Array.from({ length: 4 }, (_, i) => ({ name: `loading-${i}`, loading: true }))).map((repo) =>
        repo.loading ? (
          <li key={repo.name} className="flex justify-between border-b border-white/10 px-6 py-5 last:border-0" aria-hidden="true">
            <span className="h-3 w-2/5 animate-pulse rounded bg-white/10" />
            <span className="h-3 w-1/5 animate-pulse rounded bg-white/10" />
          </li>
        ) : (
          <li key={repo.name} className="border-b border-white/10 last:border-0">
            <a href={repo.url} target="_blank" rel="noreferrer" className="group flex flex-wrap items-center justify-between gap-3 px-6 py-4 transition hover:bg-brand-accent/10">
              <span className="flex min-w-0 items-center gap-3">
                <FiGithub className="flex-shrink-0 text-brand-muted" aria-hidden="true" />
                <span className="truncate font-mono text-sm text-white">{repo.name}</span>
                {projectTitle(repo.name, language) && (
                  <span className="hidden truncate text-sm text-brand-muted sm:inline">{projectTitle(repo.name, language)}</span>
                )}
              </span>
              <span className="flex items-center gap-4 text-xs text-brand-muted">
                {repo.language && (
                  <span className="inline-flex items-center gap-1.5">
                    <i className="h-2 w-2 rounded-full" style={{ background: LANG_COLORS[repo.language] || "#9ca3af" }} aria-hidden="true" />
                    {repo.language}
                  </span>
                )}
                <time dateTime={repo.pushed}>
                  {fr ? "mis à jour " : "updated "}
                  {relative(repo.pushed, language)}
                </time>
                <FiArrowUpRight className="text-brand-accent opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
              </span>
            </a>
          </li>
        ),
      )}
    </ul>
  );
}
