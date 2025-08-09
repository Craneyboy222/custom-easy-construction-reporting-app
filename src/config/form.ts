/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    email: {
      pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, // Regex for email validation
      errorMessage: 'Please enter a valid email address.'
    },
    password: {
      minLength: 8,
      errorMessage: 'Password must be at least 8 characters long.'
    }
  },
  maxFileSize: 10485760, // 10 MB
  supportedFileTypes: ['image/jpeg', 'image/png', 'video/mp4']
};