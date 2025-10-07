import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Welcome from "~/components/welcome";

test("Welcome", () => {
  render(<Welcome />);
  expect(screen.getByText("Welcome to Git Explorer")).toBeDefined();
  expect(
    screen.getByText(
      "Start by searching for github user to discover amazing projects."
    )
  ).toBeDefined();
});
