import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import Hero from "../landing_page/home/Hero";

describe("Home Component", () => {
  it("renders hero image", () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>,
    );

    const heroImage = screen.getByAltText(/hero image/i);
    expect(heroImage).toBeInTheDocument();
  });

  it("renders signup button", () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>,
    );

    const signupButton = screen.getByRole("link", {
      name: /sign up for free/i,
    });
    expect(signupButton).toBeInTheDocument();
    expect(signupButton).toHaveAttribute("href", "/signup");
  });
});
