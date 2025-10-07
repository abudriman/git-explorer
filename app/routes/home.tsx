import type { Route } from "./+types/home";
import { useSearchParams } from "react-router";
import Search from "../icons/search.svg?react";
import useLocalStorage from "~/hooks/useLocalStorage";
import { useEffect, useRef } from "react";
import UserList from "~/components/user-list";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Git Explorer 🐈 | A GitHub profile & repository explorer" },
    { name: "description", content: "A GitHub profile & repository explorer" },
  ];
}

export default function Home() {
  const [params, setParams] = useSearchParams();
  const [history, setHistory] = useLocalStorage<string[]>("history", []);
  const search = params.get("search");
  const inputRef = useRef<HTMLInputElement>(null);
  const handleSetHistory = (str: string) => {
    const index = history.indexOf(str);
    if (index > -1) {
      setHistory(history.sort((a, b) => (a === str ? -1 : b === str ? 1 : 0)));
      return;
    }
    setHistory([str, ...history].slice(0, 5));
  };

  useEffect(() => {
    if (search) {
      handleSetHistory(search);
      if (inputRef.current && inputRef.current.value !== search) {
        inputRef.current.value = search;
      }
    } else if (inputRef.current) {
      inputRef.current.value = "";
    }
  }, [search]);

  const handleClearHistory = () => {
    setHistory([]);
    inputRef.current?.focus();
  };

  const handleSearch = (searchString?: string) => {
    const trimmed = (searchString || inputRef.current?.value || "").trim();
    if (!trimmed) return;
    if (searchString && inputRef.current) {
      inputRef.current.value = trimmed;
    }
    setParams({ search: trimmed });
    inputRef.current?.blur();
  };
  return (
    <>
      <span className="flex flex-col sm:flex-row gap-2">
        <label className="input flex-1 min-h-10 w-full sm:w-auto">
          <Search />
          <input
            type="search"
            ref={inputRef}
            defaultValue={search || ""}
            className="grow"
            placeholder="Search for github username (e.g. octocat)"
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            // Auto focus only when no search query was provided
            autoFocus={!search}
            data-testid="search-input"
          />
        </label>
        <button className="btn btn-primary" onClick={() => handleSearch()} data-testid="search-button">
          Search
        </button>
      </span>
      {history.length > 0 ? (
        <div>
          <span className="flex justify-between items-center">
            <h3 className="text-sm text-base-content">RECENT SEARCHES</h3>
            <button className="btn btn-link px-0" onClick={handleClearHistory}>
              Clear History
            </button>
          </span>
          <span className="flex gap-2 flex-wrap">
            {history.map((_, i) => (
              <button
                key={i}
                className="btn btn-primary btn-soft line-clamp-1 max-w-72 rounded-full h-8 px-2"
                onClick={() => handleSearch(_)}
              >
                {_}
              </button>
            ))}
          </span>
        </div>
      ) : null}
      <UserList />
    </>
  );
}
