import { describe, expect, it } from 'vitest';
import { validateContact } from './contact';

describe('validateContact', () => {
  it('accepts a valid submission', () => {
    const result = validateContact({
      name: 'Jeric',
      email: 'jeric@example.com',
      message: 'Hello there, I would like to work with you.',
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.name).toBe('Jeric');
      expect(result.spam).toBe(false);
    }
  });

  it('rejects missing fields', () => {
    const result = validateContact({ name: '', email: '', message: '' });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.name).toBeDefined();
      expect(result.errors.email).toBeDefined();
      expect(result.errors.message).toBeDefined();
    }
  });

  it('rejects an invalid email address', () => {
    const result = validateContact({
      name: 'Jeric',
      email: 'not-an-email',
      message: 'A valid message',
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.email).toBeDefined();
    }
  });

  it('rejects a too short message', () => {
    const result = validateContact({
      name: 'Jeric',
      email: 'jeric@example.com',
      message: 'hey',
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.message).toBeDefined();
    }
  });

  it('flags honeypot submissions as spam without leaking details', () => {
    const result = validateContact({
      name: 'Bot',
      email: 'bot@example.com',
      message: 'Buy my product right now',
      company: 'spam-co',
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.spam).toBe(true);
    }
  });

  it('rejects non-object input', () => {
    expect(validateContact(null).ok).toBe(false);
    expect(validateContact('hello').ok).toBe(false);
  });
});
