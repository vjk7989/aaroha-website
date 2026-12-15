import { describe, expect, it } from "vitest";
import { buildEnquiryWhatsApp, validateEnquiry, type Enquiry } from "@/lib/contact";

const base: Enquiry = {
  name: "Asha",
  phone: "",
  occasion: "",
  date: "",
  guests: "",
  message: "Hello",
};

const PREFIX = "https://wa.me/919742722000?text=";

function decode(link: string): string {
  expect(link.startsWith(PREFIX)).toBe(true);
  const raw = link.slice(PREFIX.length);
  expect(raw).not.toMatch(/[&?#=+ ]/);
  expect([...new URL(link).searchParams.keys()]).toEqual(["text"]);
  return decodeURIComponent(raw);
}

describe("validateEnquiry", () => {
  it("returns no errors for a name and a message", () => {
    expect(validateEnquiry(base)).toEqual({});
  });

  it("requires a name", () => {
    expect(validateEnquiry({ ...base, name: "" }).name).toBeTruthy();
  });

  it("requires a message", () => {
    expect(validateEnquiry({ ...base, message: "" }).message).toBeTruthy();
  });

  it("treats whitespace-only name and message as empty", () => {
    const e = validateEnquiry({ ...base, name: "   ", message: "\n\t " });
    expect(Object.keys(e).sort()).toEqual(["message", "name"]);
  });

  it("accepts a single non-space character", () => {
    expect(validateEnquiry({ ...base, name: " A ", message: " x " })).toEqual({});
  });

  it("phone is optional, whatever its content", () => {
    expect(validateEnquiry({ ...base, phone: "" })).toEqual({});
    expect(validateEnquiry({ ...base, phone: "not a number" })).toEqual({});
  });

  it("only ever reports name and message; never an email key", () => {
    const e = validateEnquiry({
      name: "",
      phone: "",
      occasion: "",
      date: "",
      guests: "",
      message: "",
    });
    expect(Object.keys(e).sort()).toEqual(["message", "name"]);
    expect(e).not.toHaveProperty("email");
  });
});

describe("buildEnquiryWhatsApp", () => {
  it("builds a wa.me link with a single text param and no '+'", () => {
    const link = buildEnquiryWhatsApp(base);
    decode(link);
    expect(link).not.toContain("+");
  });

  it("includes all lines when filled, plus the message", () => {
    const text = decode(
      buildEnquiryWhatsApp({
        name: "Asha",
        phone: "+91 98450 00000",
        occasion: "Birthday",
        date: "12 March",
        guests: "30",
        message: "Can we bring a cake?",
      }),
    );
    const lines = text.split("\n");
    expect(lines).toContain("Name: Asha");
    expect(lines).toContain("Phone: +91 98450 00000");
    expect(lines).toContain("Occasion: Birthday");
    expect(lines).toContain("Date: 12 March");
    expect(lines).toContain("Guests: 30");
    expect(lines).toContain("Can we bring a cake?");
  });

  it("omits Phone/Occasion/Date/Guests lines when empty or whitespace", () => {
    const text = decode(
      buildEnquiryWhatsApp({ ...base, phone: "  ", occasion: "", date: " ", guests: "" }),
    );
    expect(text).toContain("Name: Asha");
    expect(text).not.toMatch(/Phone:|Occasion:|Date:|Guests:/);
    expect(text).toContain("Hello");
  });

  it("trims name, optional fields and message", () => {
    const text = decode(
      buildEnquiryWhatsApp({ ...base, name: "  Asha  ", guests: " 12 ", message: "  Hi  " }),
    );
    const lines = text.split("\n");
    expect(lines).toContain("Name: Asha");
    expect(lines).toContain("Guests: 12");
    expect(lines[lines.length - 1]).toBe("Hi");
  });

  it("never contains an email line", () => {
    expect(decode(buildEnquiryWhatsApp(base)).toLowerCase()).not.toContain("email");
  });

  it("special characters cannot inject params", () => {
    const evil = "a&text=b?c=d#e+f";
    const link = buildEnquiryWhatsApp({ ...base, name: evil, message: evil });
    const text = decode(link);
    expect(new URL(link).searchParams.get("text")).toBe(text);
    expect(text).toContain(`Name: ${evil}`);
  });
});
