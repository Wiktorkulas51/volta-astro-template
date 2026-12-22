import { describe, expect, it } from 'vitest';
import enMessages from '../data/en/global/form-messages.json';
import plMessages from '../data/pl/global/form-messages.json';
import { bindValidationMessages, pickValidationMessage, readValidationMessages } from './form-validation';

const messages = { required: 'Uzupełnij to pole.', email: 'Wpisz poprawny adres e-mail.', invalid: 'Sprawdź to pole.' };
const validity = (overrides: Partial<ValidityState>) => ({ valid: false, valueMissing: false, typeMismatch: false, ...overrides });

describe('pickValidationMessage', () => {
  it('returns nothing for a valid field', () => {
    expect(pickValidationMessage(validity({ valid: true }), 'text', messages)).toBe('');
  });

  it('uses the required message for an empty field of any type', () => {
    expect(pickValidationMessage(validity({ valueMissing: true }), 'email', messages)).toBe(messages.required);
    expect(pickValidationMessage(validity({ valueMissing: true }), 'textarea', messages)).toBe(messages.required);
  });

  it('uses the e-mail message for a malformed address', () => {
    expect(pickValidationMessage(validity({ typeMismatch: true }), 'email', messages)).toBe(messages.email);
  });

  it('falls back to the generic message for other errors', () => {
    expect(pickValidationMessage(validity({}), 'tel', messages)).toBe(messages.invalid);
  });
});

describe('readValidationMessages', () => {
  it('needs all three messages', () => {
    const form = { dataset: { msgRequired: 'a', msgEmail: 'b', msgInvalid: 'c' } } as unknown as HTMLElement;
    expect(readValidationMessages(form)).toEqual({ required: 'a', email: 'b', invalid: 'c' });
    expect(readValidationMessages({ dataset: { msgRequired: 'a' } } as unknown as HTMLElement)).toBeNull();
  });
});

describe('bindValidationMessages', () => {
  const setup = () => {
    const listeners: Record<string, (event: { target: unknown }) => void> = {};
    const root = { addEventListener: (type: string, listener: any) => (listeners[type] = listener) };
    const form = { matches: (selector: string): boolean => selector === '[data-contact-form]', dataset: { msgRequired: messages.required, msgEmail: messages.email, msgInvalid: messages.invalid } };
    const field = {
      form,
      type: 'email',
      custom: '',
      value: '',
      get validity() {
        return validity({ valid: this.value.includes('@'), valueMissing: this.value === '', typeMismatch: this.value !== '' && !this.value.includes('@') });
      },
      setCustomValidity(message: string) {
        this.custom = message;
      },
    };
    bindValidationMessages(root as any, '[data-contact-form]');
    return { listeners, field, form };
  };

  it('sets the translated message on invalid and clears it on input', () => {
    const { listeners, field } = setup();
    listeners.invalid({ target: field });
    expect(field.custom).toBe(messages.required);
    field.value = 'jan';
    listeners.invalid({ target: field });
    expect(field.custom).toBe(messages.email);
    listeners.input({ target: field });
    expect(field.custom).toBe('');
  });

  it('ignores fields of other forms', () => {
    const { listeners, field } = setup();
    field.form = { ...field.form, matches: () => false };
    listeners.invalid({ target: field });
    expect(field.custom).toBe('');
  });
});

describe('form-messages.json', () => {
  it('has validation messages in both languages', () => {
    for (const data of [enMessages, plMessages]) {
      expect(data.validation.required).toBeTruthy();
      expect(data.validation.email).toBeTruthy();
      expect(data.validation.invalid).toBeTruthy();
    }
    expect(plMessages.validation.required).not.toBe(enMessages.validation.required);
  });
});
