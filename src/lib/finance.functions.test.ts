import { describe, expect, it } from "vitest";
import { isLoanTransferKind, transferRevenueEffect } from "./finance.functions";

describe("transfer revenue accounting", () => {
  it("subtracts a bank cedência from the sender's revenue and bank balance, not expenses", () => {
    expect(transferRevenueEffect(42000, "Banco")).toEqual({
      outgoingRevenue: -42000,
      incomingRevenue: 42000,
      outgoingBank: -42000,
      incomingBank: 42000,
    });
  });

  it("adds a cash return to the receiving sector's revenue without changing bank figures", () => {
    expect(transferRevenueEffect(42000, "Numerário")).toEqual({
      outgoingRevenue: -42000,
      incomingRevenue: 42000,
      outgoingBank: 0,
      incomingBank: 0,
    });
  });

  it("changes only credit loans and returns, leaving contributions in their existing accounting", () => {
    expect(isLoanTransferKind("cedencia")).toBe(true);
    expect(isLoanTransferKind("devolucao")).toBe(true);
    expect(isLoanTransferKind("contribuicao")).toBe(false);
  });
});