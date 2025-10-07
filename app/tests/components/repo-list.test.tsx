import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import RepoList from "~/components/repo-list";
import * as repoService from "~/services/user-repositories";

const mockRepositories = [
  {
    id: 1,
    name: "test-repo-1",
    html_url: "https://github.com/test/test-repo-1",
    description: "This is a test repository 1",
    stargazers_count: 123,
    language: "TypeScript",
  },
  {
    id: 2,
    name: "test-repo-2",
    html_url: "https://github.com/test/test-repo-2",
    description: "This is a test repository 2",
    stargazers_count: 456,
    language: "JavaScript",
  },
];

test("RepoList loading state", () => {
  vi.spyOn(repoService, "useUserRepositories").mockReturnValue({
    data: [],
    error: null,
    isLoading: true,
  });

  const { container } = render(<RepoList username="test" />);
  expect(container.querySelectorAll(".skeleton").length).toBeGreaterThan(0);
});

test("RepoList error state", () => {
  vi.spyOn(repoService, "useUserRepositories").mockReturnValue({
    data: [],
    error: new Error("Failed to fetch"),
    isLoading: false,
  });

  render(<RepoList username="test" />);
  expect(
    screen.getByText(
      "An error occurred when fetching repositories, please try again later"
    )
  ).toBeDefined();
});

test("RepoList no repositories found", () => {
  vi.spyOn(repoService, "useUserRepositories").mockReturnValue({
    data: [],
    error: null,
    isLoading: false,
  });

  render(<RepoList username="test" />);
  expect(screen.getByText("No repositories found")).toBeDefined();
});

test("RepoList with data", () => {
  vi.spyOn(repoService, "useUserRepositories").mockReturnValue({
    data: mockRepositories as unknown as repoService.Repository[],
    error: null,
    isLoading: false,
  });

  render(<RepoList username="test" />);
  expect(screen.getByText("test-repo-1")).toBeDefined();
});
