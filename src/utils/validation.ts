import * as yup from 'yup';

export const validateEmail = (email: string) => {
  return yup.string().email().isValidSync(email);
};

export const validatePassword = (password: string) => {
  return yup.string().min(8).isValidSync(password);
};