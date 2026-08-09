/**
 * Defensive data utilities for 3D components and UI overlays.
 */

export function asArray(value) {
  return Array.isArray(value) ? value : [];
}

export function safeObject(value, fallback = {}) {
  return value && typeof value === 'object' ? value : fallback;
}

export function safeString(value, fallback = '') {
  if (typeof value === 'string') return value;
  if (value === null || value === undefined) return fallback;
  return String(value);
}

export function safeUpper(value, fallback = '') {
  return safeString(value, fallback).toUpperCase();
}
