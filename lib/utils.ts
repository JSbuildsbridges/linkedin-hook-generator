// lib/utils.ts

export function getSessionCredits(): number {
  if (typeof window === 'undefined') return 3;

  const stored = sessionStorage.getItem('free_credits');

  if (!stored) {
    // First time - give them 3 free credits
    sessionStorage.setItem('free_credits', '3');
    return 3;
  }

  return parseInt(stored, 10);
}

export function decrementCredits(): number {
  if (typeof window === 'undefined') return 0;

  const remaining = getSessionCredits();
  const newAmount = Math.max(0, remaining - 1);

  sessionStorage.setItem('free_credits', newAmount.toString());

  return newAmount;
}

export function resetCredits(): void {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem('free_credits', '3');
}
