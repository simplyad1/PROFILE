const OWNER_PASSWORD_HASH = '8b0ed4da12706fdb3b39e70ba96786592d903a27922151ada0ab2a23f3db6c3d';
const SESSION_KEY = 'adi-owner-session';
const FAILED_ATTEMPTS_KEY = 'adi-owner-failed-attempts';
const LOCKOUT_UNTIL_KEY = 'adi-owner-lockout-until';

export const OWNER_LOCKOUT_DURATION_MS = 30_000;

export async function verifyOwnerPassword(password: string): Promise<boolean> {
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(password),
  );
  const hash = Array.from(new Uint8Array(digest), (byte: number) =>
    byte.toString(16).padStart(2, '0'),
  ).join('');

  return hash === OWNER_PASSWORD_HASH;
}

export function isOwnerSessionUnlocked(): boolean {
  return sessionStorage.getItem(SESSION_KEY) === 'unlocked';
}

export function unlockOwnerSession(): void {
  sessionStorage.setItem(SESSION_KEY, 'unlocked');
}

export function clearOwnerSession(): void {
  sessionStorage.removeItem(SESSION_KEY);
}

function getStoredNumber(key: string): number {
  const value = Number(localStorage.getItem(key) ?? '0');
  return Number.isFinite(value) ? value : 0;
}

export function getOwnerLockoutState(): {
  failedAttempts: number;
  lockoutUntil: number;
} {
  const failedAttempts = getStoredNumber(FAILED_ATTEMPTS_KEY);
  const lockoutUntil = getStoredNumber(LOCKOUT_UNTIL_KEY);

  if (lockoutUntil > 0 && lockoutUntil <= Date.now()) {
    resetOwnerFailures();
    return { failedAttempts: 0, lockoutUntil: 0 };
  }

  return { failedAttempts, lockoutUntil };
}

export function recordOwnerFailure(): {
  failedAttempts: number;
  lockoutUntil: number;
} {
  const failedAttempts = getOwnerLockoutState().failedAttempts + 1;
  localStorage.setItem(FAILED_ATTEMPTS_KEY, String(failedAttempts));

  if (failedAttempts >= 3) {
    const lockoutUntil = Date.now() + OWNER_LOCKOUT_DURATION_MS;
    localStorage.setItem(LOCKOUT_UNTIL_KEY, String(lockoutUntil));
    return { failedAttempts, lockoutUntil };
  }

  return {
    failedAttempts,
    lockoutUntil: getOwnerLockoutState().lockoutUntil,
  };
}

export function resetOwnerFailures(): void {
  localStorage.removeItem(FAILED_ATTEMPTS_KEY);
  localStorage.removeItem(LOCKOUT_UNTIL_KEY);
}
