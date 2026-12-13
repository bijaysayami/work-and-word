import { createServerFn } from "@tanstack/react-start";

import { projectEnquirySchema } from "./contact-schema";

export const submitProjectEnquiry = createServerFn({ method: "POST" })
  .inputValidator(projectEnquirySchema)
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("project_enquiries").insert({
      id,
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      company: data.company || null,
      project_type: data.projectType,
      details: data.details,
    });

    if (error) {
      console.error("Project enquiry could not be saved:", error.message);
      return {
        ok: false as const,
        message: "We couldn't save your enquiry. Please email info@codeilo.com or call 9851139976.",
      };
    }

    // Keep automated submissions out of the owner's inbox without losing the stored row.
    if (data.trap) return { ok: true as const, id };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "New Codeilo project enquiry",
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone || "Not provided"}`,
          `Company: ${data.company || "Not provided"}`,
          `Project type: ${data.projectType}`,
          "",
          data.details,
        ].join("\n"),
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `project-enquiry-${id}` },
    );

    return { ok: true as const, id };
  });
