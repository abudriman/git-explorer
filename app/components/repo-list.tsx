import { useEffect, useState } from "react";
import Arrow from "../icons/arrow-up-right.svg?react";
import {
  useUserRepositories,
  type Repository,
} from "~/services/user-repositories";
import RepoCard, { RepoSkeleton } from "./repo-card";

function RepoList({ username }: { username?: string }) {
  const [datas, setDatas] = useState<Repository[]>([]);
  const [page, setPage] = useState(1);
  const { data, error, isLoading } = useUserRepositories(username || "", page);

  useEffect(() => {
    if (data && data.length > 0) {
      setDatas((prev) => [...prev, ...data]);
    }
  }, [data]);

  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  if (datas.length === 0 && isLoading) {
    return (
      <span className="grid grid-cols-2 md:grid-cols-3 gap-2">
        <RepoSkeleton />
        <RepoSkeleton />
        <RepoSkeleton />
      </span>
    );
  }

  if (error && datas.length === 0) {
    return (
      <p className="text-base-content">
        An error occurred when fetching repositories, please try again later
      </p>
    );
  }

  if (data && data.length === 0) {
    return (
      <p className="line-clamp-2 text-base-content">No repositories found</p>
    );
  }

  return (
    <ul className="gap-4 max-w-full overflow-clip grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
      {datas.slice(0, -1).map((repo) => (
        <RepoCard key={repo.id} repo={repo} />
      ))}
      {isLoading && (
        <>
          <RepoSkeleton />
          <RepoSkeleton />
          <RepoSkeleton />
          <RepoSkeleton />
        </>
      )}
      {data && data.length > 5 && (
        <li
          onClick={handleLoadMore}
          className="p-2 flex flex-col justify-center items-center gap-2 border border-primary rounded-lg min-h-full bg-primary/55 relative overflow-clip group cursor-pointer"
        >
          <p className="font-semibold text-white md:text-lg tracking-widest uppercase">
            Load more
          </p>
          <Arrow className="size-8 md:size-15 absolute top-0 right-0 md:translate-y-40 md:-translate-x-30 group-hover:translate-y-0 group-hover:translate-x-0 transition-transform stroke-white" />
        </li>
      )}
    </ul>
  );
}

export default RepoList;
