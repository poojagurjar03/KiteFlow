import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import SupportBody from "../landing_page/support/SupportBody";

describe("SupportBody Component", () => {
  it("expands an accordion when clicked and shows its link", () => {
    render(<SupportBody />);

    const header = screen.getByRole("button", { name: /account opening/i });
    fireEvent.click(header);

    const link = screen.getByRole("link", { name: /resident individual/i });
    expect(link).toBeVisible();
    expect(link).toHaveAttribute(
      "href",
      "https://support.zerodha.com/category/account-opening/resident-individual",
    );
  });
});
