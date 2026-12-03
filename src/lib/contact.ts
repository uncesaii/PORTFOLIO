export type ContactInput = {
  name: string;
  email: string;
  message: string;
  company?: string;
};

export type ContactErrors = Partial<Record<'name' | 'email' | 'message', string>>;

export type ContactValidation =
  { ok: true; data: ContactInput; spam: boolean } | { ok: false; errors: ContactErrors };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export function validateContact(input: unknown): ContactValidation {
  if (!input || typeof input !== 'object') {
    return {
      ok: false,
      errors: {
        name: 'Please enter your name',
        email: 'Please enter your email',
        message: 'Please enter a message',
      },
    };
  }

  const record = input as Record<string, unknown>;
  const name = readString(record.name);
  const email = readString(record.email);
  const message = readString(record.message);
  const company = readString(record.company);
  const errors: ContactErrors = {};

  if (!name) {
    errors.name = 'Please enter your name';
  } else if (name.length > 120) {
    errors.name = 'Name must be 120 characters or fewer';
  }

  if (!email) {
    errors.email = 'Please enter your email';
  } else if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    errors.email = 'Please enter a valid email address';
  }

  if (!message) {
    errors.message = 'Please enter a message';
  } else if (message.length < 5) {
    errors.message = 'Message must be at least 5 characters';
  } else if (message.length > 5000) {
    errors.message = 'Message must be 5000 characters or fewer';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: { name, email, message, company },
    spam: company.length > 0,
  };
}
