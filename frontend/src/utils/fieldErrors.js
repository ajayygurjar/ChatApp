const MESSAGES = {
  name: 'Enter your name.',
  email: 'Enter a full email address, like name@example.com.',
  phone: 'Enter your phone number.',
  password: 'Enter your password.',
}

// { fieldName: message } for every invalid input, in form order
export default function fieldErrors(form) {
  const errors = {}
  for (const input of form.elements) {
    if (!input.name || input.validity.valid && input.value.trim()) continue
    errors[input.name] = input.validity.tooShort ? 'Use at least 6 characters.' : MESSAGES[input.name]
  }
  return errors
}
