import { describe, expect, it } from "vitest";
import { buildEnquiryMessage, buildWhatsAppUrl, normaliseWhatsAppNumber, productLabel } from "@/lib/whatsapp";

describe("normaliseWhatsAppNumber", () => {
  it.each([
    ["+1 555 555 0100", "15555550100"],
    ["0015555550100", "15555550100"],
    ["1-555-555-0100", "15555550100"],
    ["(1) 555.555.0100", "15555550100"],
  ])("normalises %s", (raw, expected) => expect(normaliseWhatsAppNumber(raw)).toBe(expected));

  it.each([undefined, null, "", "   ", "03001234567", "abc", "+12", "+1234567890123456"])("rejects %s", (raw) =>
    expect(normaliseWhatsAppNumber(raw as string)).toBeNull(),
  );
});

describe("productLabel", () => {
  it("joins name and model", () => expect(productLabel("Fiber Door", "DM-721")).toBe("Fiber Door DM-721"));
  it("does not duplicate a model already in the name", () => expect(productLabel("Fiber Door DM-721", "DM-721")).toBe("Fiber Door DM-721"));
  it("handles missing parts", () => {
    expect(productLabel(undefined, "DM-713")).toBe("DM-713");
    expect(productLabel("Wardrobe", null)).toBe("Wardrobe");
  });
});

describe("buildEnquiryMessage", () => {
  it("matches the brief's example for a product enquiry", () => {
    const msg = buildEnquiryMessage({
      context: "product",
      productName: "Fiber Door",
      modelNumber: "DM-721",
      finish: "Walnut",
      dimensions: "Custom",
      quantity: 2,
      url: "https://example.test/products/fiber-door-dm-721",
    });
    expect(msg).toBe(
      [
        "Assalamualaikum, I'm interested in Al-Imran Wood Works Fiber Door DM-721.",
        "",
        "Preferred finish: Walnut",
        "Dimensions: Custom",
        "Quantity: 2",
        "",
        "Could you please share availability, customisation options, estimated price, and delivery details?",
        "",
        "https://example.test/products/fiber-door-dm-721",
      ].join("\n"),
    );
  });

  it("names the category and the product's catalogue facets", () => {
    const msg = buildEnquiryMessage({
      context: "product",
      productName: "Carved Wooden Door",
      categoryName: "Doors",
      attributes: [
        { label: "Type", value: "Solid" },
        { label: "Style", value: "Carved, Traditional" },
        { label: "Empty", value: "  " },
      ],
      finish: "Dark walnut tone",
    });
    expect(msg.split("\n").slice(0, 6)).toEqual([
      "Assalamualaikum, I'm interested in Al-Imran Wood Works Carved Wooden Door.",
      "",
      "Category: Doors",
      "Type: Solid",
      "Style: Carved, Traditional",
      "Preferred finish: Dark walnut tone",
    ]);
    expect(msg).not.toContain("Empty:");
  });

  it("omits empty fields entirely", () => {
    const msg = buildEnquiryMessage({ context: "product", productName: "Wardrobe", finish: "  ", city: "" });
    expect(msg).not.toMatch(/Preferred finish|Project city|Quantity|Dimensions/);
  });

  it("preserves every DM model number exactly", () => {
    for (const m of ["DM-713", "DM-721", "DM-773", "DM-776"]) {
      expect(buildEnquiryMessage({ context: "product", productName: "Fiber Door", modelNumber: m })).toContain(`Fiber Door ${m}.`);
    }
  });

  it("writes context-appropriate openings", () => {
    expect(buildEnquiryMessage({ context: "category", categoryName: "Kitchens & Cabinetry" })).toContain("interested in Al-Imran Wood Works Kitchens & Cabinetry");
    expect(buildEnquiryMessage({ context: "bespoke" })).toContain("bespoke woodwork commission");
    expect(buildEnquiryMessage({ context: "project", projectTitle: "Sample — Kitchen" })).toContain('the project "Sample — Kitchen"');
    expect(buildEnquiryMessage({ context: "general" })).toContain("discuss a woodwork project");
  });

  it("collapses whitespace in free text", () => {
    expect(buildEnquiryMessage({ context: "general", notes: "line one\n\n line   two" })).toContain("Additional requirements: line one line two");
  });
});

describe("buildWhatsAppUrl", () => {
  it("uses wa.me with an encoded message", () => {
    const url = buildWhatsAppUrl("+1 555 555 0100", "Hi & salaam\nModel: DM-721 #2 ?");
    expect(url).toBe("https://wa.me/15555550100?text=Hi%20%26%20salaam%0AModel%3A%20DM-721%20%232%20%3F");
    expect(decodeURIComponent(new URL(url).searchParams.get("text")!)).toBe("Hi & salaam\nModel: DM-721 #2 ?");
  });
  it("round-trips non-Latin text", () => {
    const url = buildWhatsAppUrl("15555550100", "السلام علیکم — اردو");
    expect(new URL(url).searchParams.get("text")).toBe("السلام علیکم — اردو");
  });
  it("throws without a valid number", () => {
    expect(() => buildWhatsAppUrl("", "x")).toThrow();
  });
});
