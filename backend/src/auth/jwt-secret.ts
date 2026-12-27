import { randomBytes } from 'crypto';

// Sans JWT_SECRET : clé aléatoire (les sessions expirent au redémarrage)
const fallbackSecret = randomBytes(64).toString('hex');

export function jwtSecret(configured?: string): string {
  return configured || fallbackSecret;
}
