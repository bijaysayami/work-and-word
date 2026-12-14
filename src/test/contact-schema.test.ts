import { describe, expect, it } from "vitest";

import { projectEnquirySchema } from "@/lib/contact-schema";

const validEnquiry = {
  name: "Aarav Sharma",
  email: "aarav@example.com",
  phone: "9851139976",
  company: "Example Company",
  projectType: "Website",
  details: "We need a new company website with a project enquiry form.",
  trap: "",
};

describe("project enquiry validation", () => {
  it("accepts complete project details and normalises surrounding whitespace", () => {
    const result = projectEnquirySchema.parse({ ...validEnquiry, name: "  Aarav Sharma  " });
    expect(result.name).toBe("Aarav Sharma");
    expect(result.projectType).toBe("Website");
  });

  it("rejects project details shorter than 20 characters", () => {
    const result = projectEnquirySchema.safeParse({ ...validEnquiry, details: "Too short" });
    expect(result.success).toBe(false);
  });

  it("rejects an unsupported project type", () => {
    const result = projectEnquirySchema.safeParse({ ...validEnquiry, projectType: "Unknown" });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid sender email", () => {
    const result = projectEnquirySchema.safeParse({ ...validEnquiry, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("rejects an empty name", () => {
    const result = projectEnquirySchema.safeParse({ ...validEnquiry, name: "   " });
    expect(result.success).toBe(false);
  });

  it("rejects project details longer than 3000 characters", () => {
    const result = projectEnquirySchema.safeParse({ ...validEnquiry, details: "a".repeat(3001) });
    expect(result.success).toBe(false);
  });
});
