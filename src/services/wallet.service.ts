import type { TeaTransaction, TeaWalletState } from '@/types';

const VALID_VERSION = 1 as const;

function validAmount(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0 && value <= 1_000_000;
}

function validTimestamp(value: unknown): value is string {
  return typeof value === 'string' && !Number.isNaN(new Date(value).getTime());
}

function normalizeTransaction(value: unknown, userId: string): TeaTransaction | null {
  if (!value || typeof value !== 'object') return null;
  const record = value as Partial<TeaTransaction>;
  if (record.userId !== userId || !validAmount(record.amount) || (record.type !== 'credit' && record.type !== 'debit')) return null;
  if (typeof record.id !== 'string' || typeof record.idempotencyKey !== 'string' || typeof record.reason !== 'string') return null;
  return {
    id: record.id,
    userId,
    type: record.type,
    amount: record.amount,
    reason: record.reason.slice(0, 160),
    referenceId: typeof record.referenceId === 'string' ? record.referenceId : undefined,
    idempotencyKey: record.idempotencyKey,
    createdAt: validTimestamp(record.createdAt) ? record.createdAt : new Date().toISOString(),
  };
}

export function createOpeningWallet(userId: string, openingBalance: number, createdAt = new Date().toISOString()): TeaWalletState {
  const amount = Number.isInteger(openingBalance) && openingBalance >= 0 ? openingBalance : 0;
  const transaction: TeaTransaction | undefined = amount > 0 ? {
    id: `opening-${userId}`,
    userId,
    type: 'credit',
    amount,
    reason: 'ابتدائی پیالیاں',
    idempotencyKey: `opening-balance:${userId}`,
    createdAt,
  } : undefined;
  return {
    version: VALID_VERSION,
    userId,
    openingBalance: amount,
    transactions: transaction ? [transaction] : [],
    rewardClaims: [],
    unlockedPostIds: [],
  };
}

export function normalizeWalletState(value: unknown, userId: string, openingBalance: number): TeaWalletState {
  if (!value || typeof value !== 'object') return createOpeningWallet(userId, openingBalance);
  const record = value as Partial<TeaWalletState>;
  const opening = record.openingBalance;
  if (record.version !== VALID_VERSION || record.userId !== userId || !Number.isInteger(opening) || (opening ?? -1) < 0) {
    return createOpeningWallet(userId, openingBalance);
  }
  const seenIds = new Set<string>();
  const transactions = Array.isArray(record.transactions)
    ? record.transactions.map((candidate) => normalizeTransaction(candidate, userId)).filter((candidate): candidate is TeaTransaction => Boolean(candidate)).filter((transaction) => {
      if (seenIds.has(transaction.id) || seenIds.has(`key:${transaction.idempotencyKey}`)) return false;
      seenIds.add(transaction.id);
      seenIds.add(`key:${transaction.idempotencyKey}`);
      return true;
    })
    : [];
  const rewardClaims = Array.isArray(record.rewardClaims)
    ? [...new Set(record.rewardClaims.filter((claim): claim is string => typeof claim === 'string').slice(0, 200))]
    : [];
  const unlockedPostIds = Array.isArray(record.unlockedPostIds)
    ? [...new Set(record.unlockedPostIds.filter((postId): postId is string => typeof postId === 'string').slice(0, 500))]
    : [];
  return { version: VALID_VERSION, userId, openingBalance: opening as number, transactions, rewardClaims, unlockedPostIds };
}

export function teaBalance(wallet: TeaWalletState) {
  return Math.max(0, wallet.transactions.reduce((balance, transaction) => balance + (transaction.type === 'credit' ? transaction.amount : -transaction.amount), 0));
}

export function earnedTea(wallet: TeaWalletState) {
  return wallet.transactions.filter((transaction) => transaction.type === 'credit' && transaction.idempotencyKey !== `opening-balance:${wallet.userId}`).reduce((sum, transaction) => sum + transaction.amount, 0);
}

export function spentTea(wallet: TeaWalletState) {
  return wallet.transactions.filter((transaction) => transaction.type === 'debit').reduce((sum, transaction) => sum + transaction.amount, 0);
}

export function hasClaim(wallet: TeaWalletState, idempotencyKey: string) {
  return wallet.rewardClaims.includes(idempotencyKey) || wallet.transactions.some((transaction) => transaction.idempotencyKey === idempotencyKey);
}

export function creditTea(wallet: TeaWalletState, input: Omit<TeaTransaction, 'type' | 'userId'> & { amount: number }): TeaWalletState | null {
  if (!validAmount(input.amount) || hasClaim(wallet, input.idempotencyKey)) return null;
  const transaction: TeaTransaction = { ...input, type: 'credit', userId: wallet.userId };
  return { ...wallet, transactions: [...wallet.transactions, transaction], rewardClaims: [...wallet.rewardClaims, input.idempotencyKey] };
}

export function debitTea(wallet: TeaWalletState, input: Omit<TeaTransaction, 'type' | 'userId'> & { amount: number }): TeaWalletState | null {
  if (!validAmount(input.amount) || hasClaim(wallet, input.idempotencyKey) || teaBalance(wallet) < input.amount) return null;
  const transaction: TeaTransaction = { ...input, type: 'debit', userId: wallet.userId };
  return { ...wallet, transactions: [...wallet.transactions, transaction], rewardClaims: [...wallet.rewardClaims, input.idempotencyKey] };
}

export function localDateInPakistan(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Karachi', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}
