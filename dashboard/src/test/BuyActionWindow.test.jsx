import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import BuyActionWindow from "../components/BuyActionWindow";
import { GeneralContextObj } from "../components/GeneralContext";
import api from "../utils/api.js";

vi.mock("../utils/api.js", () => ({
  default: {
    post: vi.fn(),
  },
}));

describe("BuyActionWindow Component", () => {
  it("renders quantity and price inputs and updates when typed", () => {
    render(
      <GeneralContextObj.Provider value={{ closeBuyWindow: vi.fn() }}>
        <BuyActionWindow uid="INFY" />
      </GeneralContextObj.Provider>,
    );

    const inputs = screen.getAllByRole("spinbutton");
    const qtyInput = inputs[0];
    const priceInput = inputs[1];

    fireEvent.change(qtyInput, { target: { value: "5" } });
    fireEvent.change(priceInput, { target: { value: "1550" } });

    expect(qtyInput.value).toBe("5");
    expect(priceInput.value).toBe("1550");
  });

  it("calls closeBuyWindow when Cancel is clicked", () => {
    const closeBuyWindow = vi.fn();

    render(
      <GeneralContextObj.Provider value={{ closeBuyWindow }}>
        <BuyActionWindow uid="INFY" />
      </GeneralContextObj.Provider>,
    );

    const cancelBtn = screen.getByRole("button", { name: /cancel/i });
    fireEvent.click(cancelBtn);

    expect(closeBuyWindow).toHaveBeenCalledTimes(1);
  });

  it("sends order data and closes window when Buy is clicked", async () => {
    api.post.mockResolvedValueOnce({ data: { message: "Order saved" } });

    const closeBuyWindow = vi.fn();
    const triggerOrdersRefresh = vi.fn();
    const showToast = vi.fn();

    render(
      <GeneralContextObj.Provider
        value={{ closeBuyWindow, triggerOrdersRefresh, showToast }}
      >
        <BuyActionWindow uid="INFY" mode="BUY" defaultPrice={1500} />
      </GeneralContextObj.Provider>,
    );

    const inputs = screen.getAllByRole("spinbutton");
    fireEvent.change(inputs[0], { target: { value: "2" } });

    fireEvent.click(screen.getByRole("button", { name: /^buy$/i }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith("/newOrder", {
        name: "INFY",
        qty: 2,
        price: 1500,
        mode: "BUY",
      });
      expect(triggerOrdersRefresh).toHaveBeenCalledTimes(1);
      expect(showToast).toHaveBeenCalledTimes(1);
      expect(closeBuyWindow).toHaveBeenCalledTimes(1);
    });
  });
});
