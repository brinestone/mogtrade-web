import { authEvents } from './events';

describe('authEvents', () => {
  it('should have credentialSignIn event', () => {
    expect(authEvents.credentialSignIn).toBeDefined();
  });

  it('should have signedIn event', () => {
    expect(authEvents.signedIn).toBeDefined();
  });

  it('should have signOut event', () => {
    expect(authEvents.signOut).toBeDefined();
  });

  it('should create credentialSignIn event with correct payload', () => {
    const payload = { email: 'test@example.com', password: 'password123' };
    const event = authEvents.credentialSignIn(payload);
    expect(event.payload).toEqual(payload);
  });

  it('should create signedIn event with void payload', () => {
    const event = authEvents.signedIn();
    expect(event.payload).toBeUndefined();
  });

  it('should create signOut event with void payload', () => {
    const event = authEvents.signOut();
    expect(event.payload).toBeUndefined();
  });
});