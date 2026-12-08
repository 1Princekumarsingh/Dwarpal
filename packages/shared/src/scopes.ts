export const SCOPES = {
    OPENID: "openid",
    PROFILE: "profile",
    EMAIL: "email"
} as const;

export type ScopeName = typeof SCOPES[keyof typeof SCOPES]; // openid | profile | email

export function isValidScope(scope: string): scope is ScopeName {
    return Object.values(SCOPES).includes(scope as ScopeName);
} 