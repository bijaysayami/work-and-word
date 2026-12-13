import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitProjectEnquiry } from "@/lib/contact.functions";
import { projectEnquirySchema, projectTypes } from "@/lib/contact-schema";

const fieldClass =
  "h-12 rounded-xl border-input bg-background/60 px-4 text-sm shadow-none focus-visible:ring-2 focus-visible:ring-ring";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return <p id={id} className="mt-2 text-sm text-destructive">{message}</p>;
}

export function ContactForm() {
  const submit = useServerFn(submitProjectEnquiry);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPending(true);
    setSent(false);
    setFormError("");

    const parsed = projectEnquirySchema.safeParse(Object.fromEntries(new FormData(form).entries()));
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0] ?? "form");
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      setPending(false);
      return;
    }

    setErrors({});
    try {
      const result = await submit({ data: parsed.data });
      if (!result.ok) {
        setFormError(result.message);
        return;
      }
      form.reset();
      setSent(true);
    } catch {
      setFormError("We couldn't send your enquiry. Please try again, email info@codeilo.com or call 9851139976.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-border bg-card/80 p-6 shadow-2xl backdrop-blur-xl md:p-8">
      <div className="mb-7">
        <p className="font-display text-xs uppercase tracking-[0.25em] text-primary-glow">Start a project</p>
        <h3 className="mt-3 font-display text-2xl font-semibold md:text-3xl">Tell us what you're building.</h3>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium">Name *</label>
          <Input id="name" name="name" autoComplete="name" minLength={2} maxLength={100} required placeholder="Your name" aria-describedby="name-error" className={fieldClass} />
          <FieldError id="name-error" message={errors["name"]} />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">Work email *</label>
          <Input id="email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@company.com" aria-describedby="email-error" className={fieldClass} />
          <FieldError id="email-error" message={errors["email"]} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium">Phone</label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="Your phone number" aria-describedby="phone-error" className={fieldClass} />
          <FieldError id="phone-error" message={errors["phone"]} />
        </div>
        <div>
          <label htmlFor="company" className="mb-2 block text-sm font-medium">Company</label>
          <Input id="company" name="company" autoComplete="organization" maxLength={120} placeholder="Company or organisation" aria-describedby="company-error" className={fieldClass} />
          <FieldError id="company-error" message={errors["company"]} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="projectType" className="mb-2 block text-sm font-medium">What can we help with? *</label>
          <select id="projectType" name="projectType" required defaultValue="" aria-describedby="projectType-error" className={`${fieldClass} w-full appearance-none`}>
            <option value="" disabled>Select a project type</option>
            {projectTypes.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
          <FieldError id="projectType-error" message={errors["projectType"]} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="details" className="mb-2 block text-sm font-medium">Project details *</label>
          <Textarea id="details" name="details" minLength={20} maxLength={3000} required rows={5} placeholder="Share your goals, must-have features, timeline or anything else that will help us understand the project." aria-describedby="details-error" className="min-h-36 rounded-xl border-input bg-background/60 px-4 py-3 text-sm shadow-none focus-visible:ring-2 focus-visible:ring-ring" />
          <FieldError id="details-error" message={errors["details"]} />
        </div>
      </div>

      <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="trap">Leave this field empty</label>
        <input id="trap" name="trap" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {formError && <p role="alert" className="mt-5 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">{formError}</p>}
      {sent && (
        <p role="status" className="mt-5 flex items-start gap-2 rounded-xl border border-primary/40 bg-primary/10 p-3 text-sm text-foreground">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-glow" />
          Thank you — your project enquiry has been sent.
        </p>
      )}

      <button type="submit" disabled={pending} className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 py-3.5 font-medium text-primary-foreground transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
        {pending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}
        {pending ? "Sending enquiry…" : "Send project enquiry"}
      </button>
    </form>
  );
}
