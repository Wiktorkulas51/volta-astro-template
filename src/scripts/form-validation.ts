// Why: native validation bubbles speak the browser language, so a Polish page in an English browser
// said "Please fill out this field". The form passes translated messages from form-messages.json
// in data attributes and they replace the browser text right before the bubble appears.
export type ValidationMessages = { required: string; email: string; invalid: string };

type ValidityLike = Pick<ValidityState, 'valid' | 'valueMissing' | 'typeMismatch'>;
type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export const pickValidationMessage = (validity: ValidityLike, type: string, messages: ValidationMessages) => {
  if (validity.valid) return '';
  if (validity.valueMissing) return messages.required;
  if (validity.typeMismatch && type === 'email') return messages.email;
  return messages.invalid;
};

export const readValidationMessages = (form: HTMLElement): ValidationMessages | null => {
  const { msgRequired, msgEmail, msgInvalid } = form.dataset;
  return msgRequired && msgEmail && msgInvalid ? { required: msgRequired, email: msgEmail, invalid: msgInvalid } : null;
};

const fieldForm = (target: EventTarget | null, selector: string) => {
  const form = (target as Field | null)?.form;
  return form && form.matches(selector) ? form : null;
};

export const bindValidationMessages = (root: Pick<Document, 'addEventListener'>, selector: string) => {
  // invalid does not bubble, so the listener runs in the capture phase.
  root.addEventListener('invalid', (event) => {
    const form = fieldForm(event.target, selector);
    const messages = form && readValidationMessages(form);
    if (!messages) return;
    const field = event.target as Field;
    // Clearing first lets validity reflect the value itself, not the previous custom message.
    field.setCustomValidity('');
    field.setCustomValidity(pickValidationMessage(field.validity, field.type, messages));
  }, true);

  const reset = (event: Event) => {
    if (fieldForm(event.target, selector)) (event.target as Field).setCustomValidity('');
  };
  root.addEventListener('input', reset, true);
  root.addEventListener('change', reset, true);
};
