const prefix = '[Auth]';

export class CredentialSignIn {
  static readonly type = `${prefix} credential sign in`;
  constructor(
    readonly email: string,
    readonly password: string,
  ) {}
}
export class OauthSignIn {
  static readonly type = `${prefix} oauth sign in`;
  constructor(
    readonly provider: 'google' | 'facebook' | 'apple' | 'telegram',
    readonly redirectUrl: string,
  ) {}
}

export class SignOut {
  static readonly type = `${prefix} sign out`
}

export class SignedIn {
  static readonly type = `${prefix} signed in`;
}
export class SignedOut {
  static readonly type = `${prefix} signed out`;
}
export class AuthRefreshed {
  static readonly type = `${prefix} refreshed`;
}
export class RefreshAuth {
  static readonly type = `${prefix} refresh`
}
export class CredentialSignUp {
  static readonly type = `${prefix} credential sign up`;
  constructor(
    readonly name: string,
    readonly email: string,
    readonly password: string,
    readonly confirmPassword: string,
  ) {}
}
