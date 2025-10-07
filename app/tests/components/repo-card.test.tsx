import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import RepoCard, { RepoSkeleton } from "~/components/repo-card";
import type { Repository } from "~/services/user-repositories";

const mockRepo: Partial<Repository> = {
  id: 1,
  name: "test-repo",
  html_url: "https://github.com/test/test-repo",
  description: "This is a test repository",
  stargazers_count: 123,
  language: "TypeScript",
};

test("RepoCard", () => {
  render(<RepoCard repo={mockRepo as unknown as Repository} />);
  expect(screen.getByText("test-repo")).toBeDefined();
  expect(screen.getByText("This is a test repository")).toBeDefined();
  expect(screen.getByText("123")).toBeDefined();
  expect(screen.getByText("TypeScript")).toBeDefined();
});

test("RepoSkeleton", () => {
  const { container } = render(<RepoSkeleton />);
  expect(container.querySelector(".skeleton")).toBeDefined();
});
