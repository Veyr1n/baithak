export function normalizeSearchText(value: string) {
  return value
    .normalize('NFKC')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[يىئ]/g, 'ی')
    .replace(/[كک]/g, 'ک')
    .replace(/[ۀة]/g, 'ہ')
    .toLocaleLowerCase('en-US')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function searchWords(value: string) {
  return normalizeSearchText(value).split(' ').filter(Boolean);
}
