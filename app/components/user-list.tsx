import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { useUser } from "~/services/user";
import UserCard, { UserSkeleton } from "./user-card";
import Welcome from "./welcome";

function UserList() {
  const [params, _] = useSearchParams();
  const search = params.get("search");
  const { data, error, isLoading } = useUser();
  const [delayedLoading, setDelayedLoading] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setTimeout(() => {
        setDelayedLoading(false);
      }, 1300);
    } else {
      setDelayedLoading(true);
    }
  }, [isLoading]);

  if (!search) {
    return <Welcome />;
  }

  if (delayedLoading) {
    return (
      <>
        <UserSkeleton />
        <UserSkeleton />
        <UserSkeleton />
        <UserSkeleton />
        <UserSkeleton />
        <UserSkeleton />
      </>
    );
  }

  if (error || !data) {
    return (
      <p className="text-base-content">
        An error occurred when fetching users, please try again later
      </p>
    );
  }

  if (data && data.items.length === 0) {
    return (
      <p className="line-clamp-2 text-base-content ">
        No results found for: "{search}"
      </p>
    );
  }
  return (
    <>
      <p className="line-clamp-2 text-base-content ">
        Showing results for: "{search}"
      </p>
      <ul className="flex flex-col gap-4 max-w-full overflow-clip ">
        {data.items.slice(0, 5).map((user) => (
          <li>
            <UserCard key={user.id} user={user} />
          </li>
        ))}
      </ul>
    </>
  );
}

export default UserList;
