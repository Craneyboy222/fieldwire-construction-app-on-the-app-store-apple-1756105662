/* Form configuration */
export const FORM_CONFIG = {
  validationMessages: {
    required: 'This field is required.',
    email: 'Please enter a valid email address.',
    minLength: 'This field must be at least {min} characters long.',
    maxLength: 'This field cannot exceed {max} characters.',
  },
  defaultErrorMessage: 'There was an error processing your request. Please try again.',
  debounceTime: 300, // Debounce time for form inputs
};