import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactField } from "@/lib/contact-schema";
import { sendContactMessage } from "@/lib/contact.functions";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<Record<ContactField, string>>;

const fieldClass =
  "h-12 rounded-xl border-input bg-background/60 px-4 text-base transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/40 aria-invalid:border-destructive";

function isField(value: unknown): value is ContactField {
  return value === "name" || value === "email" || value === "subject" || value === "message";
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);
  const send = useServerFn(sendContactMessage);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (!result.ok) return;
      setSent(true);
      formRef.current?.reset();
    },
  });

  const failed = mutation.isError || (mutation.isSuccess && !mutation.data.ok);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    const read = (key: string) => {
      const value = form.get(key);
      return typeof value === "string" ? value : "";
    };
    const parsed = contactSchema.safeParse({
      name: read("name"),
      email: read("email"),
      subject: read("subject"),
      message: read("message"),
      website: read("website"),
    });

    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (isField(key) && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      const first = (["name", "email", "subject", "message"] as const).find((key) => next[key]);
      if (first) {
        const el = event.currentTarget.elements.namedItem(first);
        if (el instanceof HTMLElement) el.focus();
      }
      return;
    }

    setErrors({});
    setSent(false);
    mutation.mutate({ data: parsed.data });
  };

  const describe = (field: ContactField) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};

  const errorText = (field: ContactField) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-2 text-sm text-destructive">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-label="Contact form"
      className="rounded-3xl border border-border bg-card/70 p-6 shadow-card sm:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            maxLength={100}
            required
            placeholder="Your name"
            className={cn(fieldClass, "mt-2")}
            {...describe("name")}
          />
          {errorText("name")}
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={255}
            required
            placeholder="you@example.com"
            className={cn(fieldClass, "mt-2")}
            {...describe("email")}
          />
          {errorText("email")}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="subject">
            Subject <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="subject"
            name="subject"
            maxLength={150}
            placeholder="What is this about?"
            className={cn(fieldClass, "mt-2")}
            {...describe("subject")}
          />
          {errorText("subject")}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            rows={6}
            maxLength={2000}
            required
            placeholder="Write your message here…"
            className={cn(fieldClass, "mt-2 h-auto min-h-36 resize-y py-3")}
            {...describe("message")}
          />
          {errorText("message")}
        </div>

        {/* Hidden from people; automated senders tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="hero" size="xl" disabled={mutation.isPending}>
          {mutation.isPending ? (
            <>
              <Loader2 className="animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <Send aria-hidden="true" />
            </>
          )}
        </Button>

        <div role="status" aria-live="polite" className="min-h-5 text-sm">
          {sent ? (
            <p className="flex items-center gap-2 text-primary">
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              Thank you — your message has been sent.
            </p>
          ) : null}
          {failed ? (
            <p className="text-destructive">
              Your message could not be sent. Please try again in a moment.
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}
