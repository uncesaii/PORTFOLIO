'use client';

import { useState, type FormEvent } from 'react';

type Status = {
  type: 'idle' | 'success' | 'error';
  message: string;
};

type FieldErrors = Partial<Record<'name' | 'email' | 'message', string>>;

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ type: 'idle', message: '' });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    setSubmitting(true);
    setErrors({});
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => ({}))) as {
        errors?: FieldErrors;
        error?: string;
        fallbackMailto?: string;
        message?: string;
      };

      if (response.ok) {
        setStatus({
          type: 'success',
          message: data.message ?? 'Your message was sent, thank you!',
        });
        form.reset();
        return;
      }

      if (response.status === 501 && data.fallbackMailto) {
        window.location.href = data.fallbackMailto;
        setStatus({
          type: 'success',
          message: 'Opening your email app so you can send the message directly.',
        });
        return;
      }

      setErrors(data.errors ?? {});
      setStatus({
        type: 'error',
        message: data.error ?? 'Something went wrong. Please try again.',
      });
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error. Please try again or email me directly.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <form method="post" className="form-outline-style-v1" onSubmit={handleSubmit} noValidate>
        <div className="form-group row mb-0">
          <div className="col-lg-6 form-group">
            <label htmlFor="name">Name</label>
            <input
              name="name"
              type="text"
              className="form-control"
              id="name"
              autoComplete="name"
              required
            />
            {errors.name ? <span className="field-error">{errors.name}</span> : null}
          </div>
          <div className="col-lg-6 form-group">
            <label htmlFor="email">Email</label>
            <input
              name="email"
              type="email"
              className="form-control"
              id="email"
              autoComplete="email"
              required
            />
            {errors.email ? <span className="field-error">{errors.email}</span> : null}
          </div>
          <div className="col-lg-12 form-group">
            <label htmlFor="message">Write your message...</label>
            <textarea
              name="message"
              id="message"
              cols={30}
              rows={7}
              className="form-control"
              required
            />
            {errors.message ? <span className="field-error">{errors.message}</span> : null}
          </div>
        </div>

        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="d-none"
        />

        <div className="form-group row">
          <div className="col-md-12 d-flex align-items-center">
            <input
              type="submit"
              className="btn btn-outline-pill btn-custom-light mr-3 contact-submit"
              value={submitting ? 'Sending...' : 'Send Message'}
              disabled={submitting}
            />
            <span className="submitting" />
          </div>
        </div>
      </form>

      {status.type !== 'idle' ? (
        <p
          className={`form-status ${
            status.type === 'success' ? 'form-status--success' : 'form-status--error'
          }`}
          role="status"
        >
          {status.message}
        </p>
      ) : null}
    </>
  );
}
