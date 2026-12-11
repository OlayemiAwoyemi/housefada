import { describe, expect, it } from "vitest";
import { BANK_ACCOUNTS } from "@/lib/services";
import { buildShareMessage } from "@/lib/shareReceipt";
import type { ReceiptData } from "@/lib/receiptPdf";

const invoice: ReceiptData = {
  type: "INVOICE",
  invoice_number: "HouseFada-0001",
  client_name: "Ada Okafor",
  client_email: "ada@example.com",
  client_whatsapp: "+2348000000000",
  service_type: "Cleaning Services",
  status: "pending",
  created_at: "2026-01-01T00:00:00.000Z",
  items: [],
  total_amount: 25000,
};

describe("HouseFada payment accounts", () => {
  it("uses the current bank account details in the stated order", () => {
    expect(BANK_ACCOUNTS).toEqual([
      { bank: "Premium Trust Bank", number: "0040255673", name: "HouseFada Resources Ltd" },
      { bank: "Zenith Bank", number: "1312212084", name: "HouseFada Resources Ltd" },
    ]);
  });

  it("includes the current account details in invoice share messages", () => {
    const message = buildShareMessage(invoice);

    expect(message).toContain("Premium Trust Bank — 0040255673 — HouseFada Resources Ltd");
    expect(message).toContain("Zenith Bank — 1312212084 — HouseFada Resources Ltd");
    expect(message).not.toContain("1016142555");
    expect(message).not.toContain("0040134291");
  });
});