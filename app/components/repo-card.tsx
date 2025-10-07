import type { Repository } from "~/services/user-repositories";
import Star from "../icons/star.svg?react";
import { LANGUAGE_COLORS } from "~/constants/LANGUAGE_COLORS";

function RepoCard({ repo }: { repo: Repository }) {
  return (
    <li data-testid="repo-card">
      <a
        href={repo.html_url}
        className="p-2 flex flex-col gap-2 border border-primary rounded-lg min-h-full hover:bg-primary/10"
        target="_blank"
        rel="noopener noreferrer"
      >
        <p className="font-semibold break-all line-clamp-1" title={repo.name} data-testid="repo-name">
          {repo.name}
        </p>
        <p className="line-clamp-3 flex-1" title={repo.description}>
          {repo.description}
        </p>
        <span className="flex gap-2">
          <span className="flex items-center gap-0.5">
            <Star className="stroke-amber-300 h-4 w-4" />
            <p>{repo.stargazers_count}</p>
          </span>
          <span className="flex items-center gap-0.5">
            <div
              className="rounded-full min-h-3 min-w-3 h-3 w-3 shrink-0 bg-primary"
              style={{
                backgroundColor:
                  LANGUAGE_COLORS[repo.language?.toLowerCase()] || "#083263",
              }}
            />
            <p>{repo.language || "Other"}</p>
          </span>
        </span>
      </a>
    </li>
  );
}

export function RepoSkeleton() {
  return (
    <div className="border rounded-lg border-base-300 bg-base-100 p-4 w-full space-y-2">
      <div className="skeleton h-4 w-1/4 "></div>
      <div className="skeleton h-4 w-full"></div>
      <div className="skeleton h-4 w-full"></div>
      <div className="skeleton h-4 w-2/3 "></div>
      <span className="flex w-full gap-2">
        <div className="skeleton h-4 w-1/4 "></div>
        <div className="skeleton h-4 w-1/4 "></div>
      </span>
    </div>
  );
}

export default RepoCard;
