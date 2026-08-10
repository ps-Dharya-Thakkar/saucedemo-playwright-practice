export interface User {
  username: string;
  password: string;
}

// these are the test accounts saucedemo shows on their own login page
export const USERS = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
};
