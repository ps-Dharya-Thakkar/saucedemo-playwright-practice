import { User, USERS } from '../DataObject/users.data';

// tests call this function instead of importing USERS directly
// so if we ever need to change how users are created, we only
// change it here, not in every test file
export function getStandardUser(): User {
  return USERS.standard;
}

export function getLockedOutUser(): User {
  return USERS.lockedOut;
}
