import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import Navbar from "../components/Navbar";

describe("Navbar Component", () => {
  it("renders all main navigation links with correct routes", () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>,
    );

    expect(screen.getAllByText(/signup/i)[0]).toHaveAttribute(
      "href",
      "/signup",
    );
    expect(screen.getAllByText(/about/i)[0]).toHaveAttribute("href", "/about");
    expect(screen.getAllByText(/products/i)[0]).toHaveAttribute(
      "href",
      "/products",
    );
    expect(screen.getAllByText(/pricing/i)[0]).toHaveAttribute(
      "href",
      "/pricing",
    );
    expect(screen.getAllByText(/support/i)[0]).toHaveAttribute(
      "href",
      "/support",
    );
  });
});
