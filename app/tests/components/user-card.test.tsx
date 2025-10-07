import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import UserCard, { UserSkeleton } from "~/components/user-card";
import type { User } from "~/services/user";
import * as repoService from "~/services/user-repositories";

const mockUser: Partial<User> = {
  id: 1,
  login: "test-user",
  avatar_url: "https://avatars.githubusercontent.com/u/1?v=4",
  score: 0,
};

vi.spyOn(repoService, "useUserRepositories").mockReturnValue({
  data: [],
  error: null,
  isLoading: false,
});

test("UserCard", () => {
  render(<UserCard user={mockUser as unknown as User} />);
  expect(screen.getByText("test-user")).toBeDefined();
  expect(screen.getByAltText("avatar")).toBeDefined();
});

test("UserSkeleton", () => {
  const { container } = render(<UserSkeleton />);
  expect(container.querySelector(".skeleton")).toBeDefined();
});
