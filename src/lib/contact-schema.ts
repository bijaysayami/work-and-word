import { z } from "zod";

export const projectTypes = [
  "Website",
  "Web application",
  "Mobile application",
  "AI & automation",
  "Digital marketing",
  "Other",
] as const;

export const projectEnquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100, "Name must be 100 characters or fewer"),
  email: z.string().trim().email("Enter a valid email address").max(254, "Email must be 254 characters or fewer"),
  phone: z.string().trim().max(30, "Phone must be 30 characters or fewer").optional(),
  company: z.string().trim().max(120, "Company must be 120 characters or fewer").optional(),
  projectType: z.enum(projectTypes, { message: "Choose a project type" }),
  details: z
    .string()
    .trim()
    .min(20, "Tell us a little more about your project (at least 20 characters)")
    .max(3000, "Project details must be 3,000 characters or fewer"),
  trap: z.string().max(200).optional(),
});

export type ProjectEnquiryInput = z.infer<typeof projectEnquirySchema>;
