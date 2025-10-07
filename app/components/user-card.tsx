import type { User } from "~/services/user";
import RepoList from "./repo-list";
import { RepoSkeleton } from "./repo-card";

function UserCard({ user }: { user: User }) {
  return (
    <div className="collapse collapse-arrow bg-base-100 border-base-300 border" data-testid="user-card">
      <input type="checkbox" defaultChecked />
      <div className="collapse-title font-semibold cursor-pointer">
        <span className="flex items-center gap-2">
          <img
            className="rounded-full h-8 w-8"
            src={user.avatar_url}
            alt="avatar"
          />
          <p className="break-all line-clamp-1" data-testid="user-login">{user.login}</p>
        </span>
      </div>
      <div className="collapse-content text-sm">
        <RepoList username={user.login} />
      </div>
    </div>
  );
}

export function UserSkeleton() {
  return (
    <div className="border rounded-lg border-base-300 bg-base-100 p-4 space-y-4 *:flex *:gap-2">
      <span>
        <div className="skeleton h-4 w-4 shrink-0"></div>
        <div className="skeleton h-4 w-1/3"></div>
      </span>
      <span className="grid grid-cols-1 md:grid-cols-3 gap-2">
        <RepoSkeleton />
        <span className="hidden sm:block w-full">
          <RepoSkeleton />
        </span>
        <span className="hidden md:block w-full">
          <RepoSkeleton />
        </span>
      </span>
      <span></span>
    </div>
  );
}

export default UserCard;
