import Search from "../icons/search.svg?react";

function Welcome() {
  return (
    <div className="flex flex-col items-center gap-2 my-20">
      <div className="size-36 bg-primary/30 rounded-full flex items-center justify-center text-primary text-7xl relative">
        ...
        <Search className="absolute size-28 bottom-0" />
      </div>
      <h1 className="font-bold text-2xl">Welcome to Git Explorer</h1>
      <h5 className="text-base-content">
        Start by searching for github user to discover amazing projects.
      </h5>
    </div>
  );
}

export default Welcome;
