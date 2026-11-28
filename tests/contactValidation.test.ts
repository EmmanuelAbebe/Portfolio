import { describe, expect, it } from "vitest";
import { hasErrors, validateContactForm } from "@/lib/contactValidation";

const valid = {
  name: "Ada",
  contact: "ada@example.com",
  message: "Hello, I'd like to talk about a role.",
  turnstileToken: "token",
};

describe("validateContactForm", () => {
  it("accepts a valid form", () => {
    expect(hasErrors(validateContactForm(valid))).toBe(false);
  });

  it("accepts a phone number as contact", () => {
    const errs = validateContactForm({ ...valid, contact: "+1 (301) 555-0123" });
    expect(errs.contact).toBeUndefined();
  });

  it.each(["not-an-email", "12345", "a@b"])("rejects contact %j", (contact) => {
    expect(validateContactForm({ ...valid, contact }).contact).toBeDefined();
  });

  it("requires a name, a 10+ char message and a captcha token", () => {
    const errs = validateContactForm({
      name: "  ",
      contact: valid.contact,
      message: "short",
      turnstileToken: "",
    });
    expect(Object.keys(errs).sort()).toEqual(["message", "name", "turnstile"]);
  });

  it("enforces max lengths", () => {
    const errs = validateContactForm({
      ...valid,
      name: "x".repeat(61),
      message: "x".repeat(5001),
    });
    expect(errs.name).toBe("Name is too long");
    expect(errs.message).toBe("Message is too long");
  });
});
