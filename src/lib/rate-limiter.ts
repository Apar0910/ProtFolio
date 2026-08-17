export interface RateLimiter {
  isAllowed(ip: string): Promise<boolean>;
  recordAttempt(ip: string, success: boolean): Promise<void>;
  getRemainingAttempts(ip: string): Promise<number>;
}

// In-Memory implementation for V1 local development/testing only
class InMemoryRateLimiter implements RateLimiter {
  private attempts = new Map<string, { count: number; lockUntil: number }>();
  private readonly MAX_ATTEMPTS = 5;
  private readonly LOCK_DURATION = 15 * 60 * 1000; // 15 minutes

  async isAllowed(ip: string): Promise<boolean> {
    const record = this.attempts.get(ip);
    if (record && record.lockUntil > Date.now()) {
      return false; // Locked out
    }
    return true;
  }

  async recordAttempt(ip: string, success: boolean): Promise<void> {
    const record = this.attempts.get(ip) || { count: 0, lockUntil: 0 };
    if (success) {
      this.attempts.delete(ip);
    } else {
      record.count += 1;
      if (record.count >= this.MAX_ATTEMPTS) {
        record.lockUntil = Date.now() + this.LOCK_DURATION;
      }
      this.attempts.set(ip, record);
    }
  }

  async getRemainingAttempts(ip: string): Promise<number> {
    const record = this.attempts.get(ip);
    if (!record) return this.MAX_ATTEMPTS;
    if (record.lockUntil > Date.now()) return 0;
    return Math.max(0, this.MAX_ATTEMPTS - record.count);
  }
}

// Warn in production environments that a distributed system is needed
if (process.env.NODE_ENV === 'production') {
  console.warn(
    '⚠️ [AuRoneX WARNING] Using InMemoryRateLimiter in production environment. ' +
    'For high-availability serverless deployments (Vercel), you must swap this ' +
    'with a distributed provider (like Upstash Redis) to prevent brute-force attacks across cold starts.'
  );
}

export const rateLimiter: RateLimiter = new InMemoryRateLimiter();
