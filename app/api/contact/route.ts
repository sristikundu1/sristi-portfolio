import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80),
  email: z.email("Please enter a valid email address.").max(160),
  message: z.string().trim().min(20, "Please add a little more detail.").max(3000),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  const payload: unknown = await request.json().catch(() => null);
  const result = contactSchema.safeParse(payload);

  if (!result.success) {
    const flattened = z.flattenError(result.error).fieldErrors;
    return NextResponse.json(
      {
        message: "Please review the highlighted fields.",
        errors: {
          name: flattened.name?.[0],
          email: flattened.email?.[0],
          message: flattened.message?.[0],
        },
      },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !recipient) {
    return NextResponse.json(
      {
        message:
          "The form is not configured yet. Please email sristikundu2468@gmail.com directly.",
      },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const { name, email, message } = result.data;

  const { error } = await resend.emails.send({
    from: "Portfolio contact <onboarding@resend.dev>",
    to: recipient,
    replyTo: email,
    subject: `Portfolio message from ${name}`,
    text: `${message}\n\nFrom: ${name} <${email}>`,
  });

  if (error) {
    return NextResponse.json(
      { message: "The message could not be sent. Please use the direct email link." },
      { status: 502 },
    );
  }

  return NextResponse.json({ message: "Message sent." });
}
