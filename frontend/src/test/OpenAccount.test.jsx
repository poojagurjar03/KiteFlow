import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import OpenAccount from "../landing_page/OpenAccount";

describe("OpenAccount Component", () => {
  it("renders heading and signup link", () => {
    render(
      <MemoryRouter>
        <OpenAccount />
      </MemoryRouter>,
    );

    expect(screen.getByText(/open a zerodha account/i)).toBeInTheDocument();

    const signupBtn = screen.getByRole("link", { name: /sign up for free/i });
    expect(signupBtn).toHaveAttribute("href", "/signup");
  });
});
