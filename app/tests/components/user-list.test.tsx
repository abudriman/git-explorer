import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import UserList from "~/components/user-list";
import * as userService from "~/services/user";
import * as router from "react-router";
import { MemoryRouter } from "react-router-dom";

const mockUsers = {
  items: [
    {
      id: 1,
      login: "test-user-1",
      avatar_url: "https://avatars.githubusercontent.com/u/1?v=4",
      score: 0,
    },
    {
      id: 2,
      login: "test-user-2",
      avatar_url: "https://avatars.githubusercontent.com/u/2?v=4",
      score: 0,
    },
  ],
  total_count: 2,
  incomplete_results: false,
};

test("UserList without search param", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <UserList />
    </MemoryRouter>
  );
  expect(screen.getByText("Welcome to Git Explorer")).toBeDefined();
});

test("UserList loading state", () => {
  vi.spyOn(userService, "useUser").mockReturnValue({
    // @ts-ignore
    data: null,
    error: null,
    isLoading: true,
  });

  const { container } = render(
    <MemoryRouter initialEntries={["/?search=test"]}>
      <UserList />
    </MemoryRouter>
  );
  expect(container.querySelectorAll(".skeleton").length).toBeGreaterThan(0);
});

test("UserList error state", () => {
  vi.spyOn(userService, "useUser").mockReturnValue({
    // @ts-ignore
    data: null,
    error: new Error("Failed to fetch"),
    isLoading: false,
  });

  render(
    <MemoryRouter initialEntries={["/?search=test"]}>
      <UserList />
    </MemoryRouter>
  );
  expect(
    screen.getByText(
      "An error occurred when fetching users, please try again later"
    )
  ).toBeDefined();
});

test("UserList no results", () => {
  vi.spyOn(userService, "useUser").mockReturnValue({
    data: { items: [], total_count: 0, incomplete_results: false },
    error: null,
    isLoading: false,
  });

  render(
    <MemoryRouter initialEntries={["/?search=test"]}>
      <UserList />
    </MemoryRouter>
  );
  expect(screen.getByText('No results found for: "test"')).toBeDefined();
});

test("UserList success state", () => {
  vi.spyOn(userService, "useUser").mockReturnValue({
    // @ts-ignore
    data: mockUsers,
    error: null,
    isLoading: false,
  });

  render(
    <MemoryRouter initialEntries={["/?search=test"]}>
      <UserList />
    </MemoryRouter>
  );

  expect(screen.getByText("test-user-1")).toBeDefined();
  expect(screen.getByText("test-user-2")).toBeDefined();
});
