import { NextResponse } from 'next/server';
import { site } from '@/data/site';
import { validateContact } from '@/lib/contact';

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const result = validateContact(payload);

  if (!result.ok) {
    return NextResponse.json(
      { error: 'Please fix the highlighted fields.', errors: result.errors },
      { status: 422 },
    );
  }

  if (result.spam) {
    return NextResponse.json({ message: 'Your message was sent, thank you!' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>';

  const body = `${result.data.message}\n\nFrom: ${result.data.name} <${result.data.email}>`;

  if (apiKey && to) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to,
          reply_to: result.data.email,
          subject: `Portfolio message from ${result.data.name}`,
          text: body,
        }),
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      return NextResponse.json({ message: 'Your message was sent, thank you!' });
    } catch {
      return NextResponse.json(
        { error: 'The email service is unavailable right now. Please email me directly.' },
        { status: 502 },
      );
    }
  }

  const fallbackMailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Portfolio message from ${result.data.name}`,
  )}&body=${encodeURIComponent(body)}`;

  return NextResponse.json(
    {
      error: 'Email service is not configured yet.',
      fallbackMailto,
    },
    { status: 501 },
  );
}
