import * as Yup from 'yup';

export const loginValidation = Yup.object({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required')
});

export const registerValidation = Yup.object({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .required('Name is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm password is required')
});

export const bookingValidation = Yup.object({
  fullName: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .required('Full name is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  phone: Yup.string()
    .matches(/^[0-9+\-\s()]+$/, 'Invalid phone number format')
    .min(10, 'Phone number must be at least 10 digits')
    .required('Phone number is required'),
  checkIn: Yup.date()
    .min(new Date(), 'Check-in date must be in the future')
    .required('Check-in date is required'),
  checkOut: Yup.date()
    .min(Yup.ref('checkIn'), 'Check-out date must be after check-in date')
    .required('Check-out date is required'),
  guests: Yup.number()
    .min(1, 'At least 1 guest is required')
    .max(20, 'Maximum 20 guests allowed')
    .required('Number of guests is required')
});