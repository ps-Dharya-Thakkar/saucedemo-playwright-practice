import { CheckoutInfo } from '../DataObject/checkout.data';

// same info every time - good when you just need SOME valid data
export function getValidCheckoutInfo(): CheckoutInfo {
  return {
    firstName: 'Jane',
    lastName: 'Smith',
    postalCode: '380001',
  };
}

// different info every time it's called
export function getRandomCheckoutInfo(): CheckoutInfo {
  const randomNumber = Math.floor(Math.random() * 10000);
  return {
    firstName: 'John' + randomNumber,
    lastName: 'Doe' + randomNumber,
    postalCode: '' + (100000 + randomNumber),
  };
}
