import { describe, expect, it } from "vitest";
import {
  achFee,
  cardFee,
  dueDate,
  hoursSavedPerMonth,
  hoursSavedPerYear,
  invoiceTotal,
  monthlyVolume,
} from "@/lib/calculations";

describe("hoursSavedPerMonth", () => {
  it("returns expected hours for default slider values", () => {
    expect(hoursSavedPerMonth(12, 45)).toBeCloseTo(8.8, 2);
  });

  it("handles zero invoices and values at or below 1 minute", () => {
    expect(hoursSavedPerMonth(0, 45)).toBe(0);
    expect(hoursSavedPerMonth(10, 1)).toBe(0);
    expect(hoursSavedPerMonth(10, 0)).toBe(0);
  });

  it("handles extreme slider values cleanly", () => {
    expect(hoursSavedPerMonth(50, 90)).toBeCloseTo(74.17, 2);
    expect(hoursSavedPerMonth(-5, 30)).toBe(0);
  });
});

describe("hoursSavedPerYear", () => {
  it("multiplies monthly saved hours by 12", () => {
    expect(hoursSavedPerYear(12, 45)).toBeCloseTo(105.6, 2);
  });
});

describe("monthlyVolume", () => {
  it("computes total invoiced volume per month", () => {
    expect(monthlyVolume(12, 1500)).toBe(18000);
    expect(monthlyVolume(0, 1500)).toBe(0);
    expect(monthlyVolume(50, 10000)).toBe(500000);
    expect(monthlyVolume(-1, 500)).toBe(0);
  });
});

describe("dueDate", () => {
  it("adds Net 7, 14, and 30 across month ends", () => {
    const endOfJan = new Date(2026, 0, 28);
    expect(dueDate(endOfJan, 7)).toEqual(new Date(2026, 1, 4));
    expect(dueDate(endOfJan, 14)).toEqual(new Date(2026, 1, 11));
    expect(dueDate(endOfJan, 30)).toEqual(new Date(2026, 1, 27));
  });

  it("handles leap year February rollover", () => {
    const leapDate = new Date(2028, 1, 25);
    expect(dueDate(leapDate, 7)).toEqual(new Date(2028, 2, 3));
  });

  it("does not mutate the issued date", () => {
    const issued = new Date(2026, 3, 10);
    dueDate(issued, 30);
    expect(issued.getTime()).toBe(new Date(2026, 3, 10).getTime());
  });
});

describe("payment fees", () => {
  it("calculates card fee for a $1,000 invoice", () => {
    expect(cardFee(1000)).toBe(29.3);
    expect(cardFee(0)).toBe(0);
  });

  it("calculates ACH fee and applies $5 cap", () => {
    expect(achFee(200)).toBe(1.6);
    expect(achFee(1000)).toBe(5);
    expect(achFee(5000)).toBe(5);
    expect(achFee(0)).toBe(0);
  });
});

describe("invoiceTotal", () => {
  it("sums line items with optional quantities and rounds to cents", () => {
    expect(
      invoiceTotal([{ amount: 2400 }, { amount: 3600 }])
    ).toBe(6000);
    expect(
      invoiceTotal([
        { amount: 150.25, quantity: 3 },
        { amount: 49.99 },
      ])
    ).toBe(500.74);
  });
});
