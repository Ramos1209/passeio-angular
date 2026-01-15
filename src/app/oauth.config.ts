import { AuthConfig } from 'angular-oauth2-oidc'


export const auth: AuthConfig = {

  issuer: 'https://accounts.google.com',
  redirectUri: window.location.origin,
  clientId:'781794439820-pib785vr3h060ju7t8pgtjq9vnmed1kf.apps.googleusercontent.com',
  scope: 'openid profile email',
  strictDiscoveryDocumentValidation: false


}
