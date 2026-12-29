import type { LicenseValidationResult } from "./types";

const TTL_MS = 5 * 60 * 1000;

interface CacheEntry {
  result: LicenseValidationResult;
  expiresAt: number;
}

const validationCache = new Map<string, CacheEntry>();
const revokedKeys = new Set<string>();

export function getCachedLicense(key: string): LicenseValidationResult | null {
  const entry = validationCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    validationCache.delete(key);
    return null;
  }
  return entry.result;
}

export function setCachedLicense(key: string, result: LicenseValidationResult): void {
  validationCache.set(key, {
    result,
    expiresAt: Date.now() + TTL_MS
  });
}

export function evictLicenseKey(key: string): void {
  validationCache.delete(key);
}

export function markKeyRevoked(key: string): void {
  const trimmed = key.trim();
  if (!trimmed) return;
  revokedKeys.add(trimmed);
  validationCache.delete(trimmed);
}

export function unrevokeKey(key: string): void {
  revokedKeys.delete(key.trim());
}

export function isKeyRevoked(key: string): boolean {
  return revokedKeys.has(key.trim());
}

export function clearBillingCaches(): void {
  validationCache.clear();
  revokedKeys.clear();
}
