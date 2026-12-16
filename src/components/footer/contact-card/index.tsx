'use client';
import { FormEvent, KeyboardEvent, useId, useRef, useState } from 'react';
import Image from 'next/image';
import { AbinashEmailPic } from '@/utils';
import Magnetic from '@/commons/magnetic';
import classes from './style.module.scss';

type TFields = { name: string; email: string; message: string };
type TErrors = Partial<Record<keyof TFields, string>>;
type TStatus = 'idle' | 'sending' | 'sent' | 'failed';

const WEB3_API_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3_API_KEY = 'c5d13004-9b63-44cc-862c-94af70d54f56';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MESSAGE_MAX = 1000;
const TOPICS = ['A role', 'A product idea', 'Freelance work', 'Just saying hi'];
const EMPTY: TFields = { name: '', email: '', message: '' };

/** Every field's error at once, so the form can show them inline */
const validate = ({ name, email, message }: TFields): TErrors => {
  const errors: TErrors = {};
  if (name.trim().length < 2) errors.name = 'Who should I reply to?';
  if (!EMAIL_PATTERN.test(email.trim()))
    errors.email = 'That email doesn’t look right.';
  if (message.trim().length < 10)
    errors.message = 'A line or two more, so I know where to start.';
  return errors;
};

/**
 * The message card: topic chips, three numbered fields with inline errors,
 * ⌘/Ctrl + Enter to send, and a "sent" state that replaces the form.
 */
const ContactCard = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();
  const [fields, setFields] = useState<TFields>(EMPTY);
  const [topic, setTopic] = useState<string>('');
  const [errors, setErrors] = useState<TErrors>({});
  const [status, setStatus] = useState<TStatus>('idle');
  const [sentTo, setSentTo] = useState<{ name: string; email: string }>();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const key = e.target.name as keyof TFields;
    setFields((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    const found = validate(fields);
    setErrors(found);
    const firstInvalid = (Object.keys(EMPTY) as (keyof TFields)[]).find(
      (key) => found[key]
    );
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(WEB3_API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3_API_KEY,
          subject: `Portfolio: ${topic || 'new message'} from ${fields.name.trim()}`,
          topic: topic || '—',
          ...fields,
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      setSentTo({ name: fields.name.trim().split(' ')[0], email: fields.email.trim() });
      setFields(EMPTY);
      setTopic('');
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  /** ⌘/Ctrl + Enter sends from the message box */
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      formRef.current?.requestSubmit();
    }
  };

  if (status === 'sent' && sentTo) {
    return (
      <div className={classes.card} id="contact_card">
        <div className={classes.sent} role="status">
          <span className={`mono ${classes.sentLabel}`}>
            <span className="live-dot" aria-hidden="true" />
            delivered
          </span>
          <p className={classes.sentTitle}>Thanks, {sentTo.name}.</p>
          <p className={classes.sentText}>
            Your message is in my inbox. I’ll reply to{' '}
            <strong>{sentTo.email}</strong>.
          </p>
          <button
            type="button"
            className={`mono ${classes.again}`}
            onClick={() => setStatus('idle')}
          >
            ← send another
          </button>
        </div>
      </div>
    );
  }

  const field = (
    key: keyof TFields,
    index: string,
    label: string,
    input: React.ReactNode
  ) => (
    <div className={classes.field} data-invalid={!!errors[key]}>
      <label htmlFor={`${uid}-${key}`}>
        <span className="mono">{index}</span>
        {label}
      </label>
      {input}
      <p className={`mono ${classes.error}`} id={`${uid}-${key}-error`} aria-live="polite">
        {errors[key]}
      </p>
    </div>
  );

  const inputProps = (key: keyof TFields) => ({
    id: `${uid}-${key}`,
    name: key,
    value: fields[key],
    onChange: handleChange,
    'aria-invalid': !!errors[key],
    'aria-describedby': errors[key] ? `${uid}-${key}-error` : undefined,
  });

  return (
    <form
      ref={formRef}
      className={classes.card}
      id="contact_card"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Send me a message"
    >
      <div className={classes.cardHead}>
        <span className="mono">new message</span>
        <span className={classes.to}>
          <Image src={AbinashEmailPic} alt="" width={28} height={28} />
          <span>
            <span className="mono">to</span> Abinash
          </span>
        </span>
      </div>

      <fieldset className={classes.topics}>
        <legend className="mono">what’s it about?</legend>
        <div>
          {TOPICS.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={topic === item}
              onClick={() => setTopic(topic === item ? '' : item)}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>

      <div className={classes.row}>
        {field(
          'name',
          '01',
          'Your name',
          <input type="text" autoComplete="name" placeholder="Jane Doe" {...inputProps('name')} />
        )}
        {field(
          'email',
          '02',
          'Your email',
          <input
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="jane@company.com"
            {...inputProps('email')}
          />
        )}
      </div>

      {field(
        'message',
        '03',
        'Your message',
        <>
          <textarea
            rows={4}
            maxLength={MESSAGE_MAX}
            placeholder="Tell me what you’re building, or what you need…"
            onKeyDown={handleKeyDown}
            {...inputProps('message')}
          />
          <span className={`mono ${classes.counter}`} aria-hidden="true">
            {fields.message.length} / {MESSAGE_MAX}
          </span>
        </>
      )}

      <div className={classes.actions}>
        <p className={`mono ${classes.hint}`}>
          {status === 'failed' ? (
            <span className={classes.failed} role="alert">
              Couldn’t send that. Try again, or email me directly.
            </span>
          ) : (
            <>
              <kbd>⌘</kbd> + <kbd>enter</kbd> to send
            </>
          )}
        </p>
        <Magnetic>
          <button
            type="submit"
            className={classes.submit}
            data-status={status}
            disabled={status === 'sending'}
          >
            <span>{status === 'sending' ? 'Sending' : 'Send message'}</span>
            <span className={classes.submitIcon} aria-hidden="true">
              {status === 'sending' ? <span className={classes.spinner} /> : '→'}
            </span>
          </button>
        </Magnetic>
      </div>
    </form>
  );
};

export default ContactCard;
