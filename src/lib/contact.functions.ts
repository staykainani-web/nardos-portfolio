import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact-schema";

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }): Promise<{ ok: boolean }> => {
    const { name, email, subject, message, website } = data;
    const id = crypto.randomUUID();

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, subject: subject || null, message });
    if (error) {
      console.error("contact submission not stored:", error.message);
      return { ok: false };
    }

    // Hidden field filled: a bot or an automated check. Stored, not emailed.
    if (website) return { ok: true };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "New message from your portfolio contact form",
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "(none)"}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );

    return { ok: true };
  });
