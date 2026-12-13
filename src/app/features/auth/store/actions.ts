const prefix = '[Auth]';
export class OauthSignIn {
  static readonly type = `${prefix} oauth sign in`;
  constructor(
    readonly type: string,
    readonly redirectUrl: string,
  ) {}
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
export class CredentialSignUp {
  static readonly type = `${prefix} credential sign up`;
  constructor(
    readonly name: string,
    readonly email: string,
    readonly password: string,
    readonly confirmPassword: string,
  ) {}
}
