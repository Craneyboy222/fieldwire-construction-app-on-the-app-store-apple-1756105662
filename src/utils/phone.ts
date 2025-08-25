import phone from 'phone';

export const formatPhoneNumber = (number: string, country: string = 'US') => {
  return phone(number, { country }).phoneNumber;
};