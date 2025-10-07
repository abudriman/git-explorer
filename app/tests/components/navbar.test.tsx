
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Navbar from "~/components/navbar";
import { MemoryRouter } from "react-router";

test("Navbar", () => {
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );
  expect(screen.getByText("Git Explorer")).toBeDefined();
});
