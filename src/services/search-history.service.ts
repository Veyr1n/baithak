import { STORAGE_KEYS } from '@/constants/storage';
import { storageService } from '@/services/storage.service';
import { normalizeSearchText } from '@/utils/normalizeSearchText';

type HistoryByUser = Record<string, string[]>;

function validHistory(value: unknown): value is HistoryByUser {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  return Object.values(value as Record<string, unknown>).every((items) => Array.isArray(items) && items.every((item) => typeof item === 'string'));
}

function readAll() {
  const value = storageService.read<unknown>(STORAGE_KEYS.searchHistory, {});
  return validHistory(value) ? value : {};
}

export function readSearchHistory(userId: string) {
  return (readAll()[userId] ?? []).map((item) => item.trim()).filter(Boolean).slice(0, 10);
}

export function addSearchHistory(userId: string, query: string) {
  const normalized = normalizeSearchText(query);
  if (!normalized) return false;
  const all = readAll();
  const existing = all[userId] ?? [];
  const next = [query.trim(), ...existing.filter((item) => normalizeSearchText(item) !== normalized)].slice(0, 10);
  all[userId] = next;
  return storageService.write(STORAGE_KEYS.searchHistory, all);
}

export function removeSearchHistory(userId: string, query: string) {
  const all = readAll();
  all[userId] = (all[userId] ?? []).filter((item) => item !== query);
  return storageService.write(STORAGE_KEYS.searchHistory, all);
}

export function clearSearchHistory(userId: string) {
  const all = readAll();
  delete all[userId];
  return storageService.write(STORAGE_KEYS.searchHistory, all);
}
