import { GOSSIP_ROOMS } from '@/constants/room-config';
import type { Post, PostClassification } from '@/types';

export type UserPostClassification = Exclude<PostClassification, 'jhoot-nikli'>;

export interface PostEditFields {
  title: string;
  content: string;
  roomId: string;
  subcategoryId?: string;
  classification: UserPostClassification;
  province: string;
  city: string;
  optionalImage?: string;
  anonymous: boolean;
}

export interface PostEditRecord extends PostEditFields {
  postId: string;
  updatedAt: string;
}

export interface PostDraft extends PostEditFields {
  userId: string;
  savedAt: string;
}

const roomIds = new Set(GOSSIP_ROOMS.map((room) => room.id));
const classifications = new Set<UserPostClassification>(['shugh', 'afwah', 'pakki-khabar']);

function cleanText(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

function isValidTimestamp(value: unknown): value is string {
  return typeof value === 'string' && !Number.isNaN(new Date(value).getTime());
}

function validSubcategory(roomId: string, subcategoryId: unknown) {
  if (typeof subcategoryId !== 'string' || !subcategoryId) {
    return undefined;
  }
  const room = GOSSIP_ROOMS.find((candidate) => candidate.id === roomId);
  return room?.subcategories.some((subcategory) => subcategory.id === subcategoryId) ? subcategoryId : undefined;
}

function validImage(value: unknown) {
  return typeof value === 'string' && value.startsWith('data:image/') && value.length <= 900_000 ? value : undefined;
}

function normalizePostCandidate(candidate: unknown, validUserIds: ReadonlySet<string>, existingIds: ReadonlySet<string>) {
  if (!candidate || typeof candidate !== 'object') {
    return null;
  }

  const record = candidate as Partial<Post>;
  const title = cleanText(record.title);
  const content = cleanText(record.content);
  if (
    typeof record.id !== 'string'
    || existingIds.has(record.id)
    || typeof record.authorId !== 'string'
    || !validUserIds.has(record.authorId)
    || typeof record.roomId !== 'string'
    || !roomIds.has(record.roomId)
    || title.length < 5
    || title.length > 120
    || content.length < 10
    || content.length > 3000
    || !classifications.has(record.classification as UserPostClassification)
  ) {
    return null;
  }

  const createdAt = isValidTimestamp(record.createdAt) ? record.createdAt : new Date(0).toISOString();
  return {
    id: record.id,
    authorId: record.authorId,
    roomId: record.roomId,
    subcategoryId: validSubcategory(record.roomId, record.subcategoryId),
    title,
    content,
    excerpt: cleanText(record.excerpt) || content.slice(0, 180),
    classification: record.classification as UserPostClassification,
    province: typeof record.province === 'string' ? record.province : '',
    city: typeof record.city === 'string' ? record.city : '',
    isTrending: false,
    isLocked: false,
    optionalImage: validImage(record.optionalImage),
    anonymous: Boolean(record.anonymous),
    tags: Array.isArray(record.tags) ? record.tags.filter((tag): tag is string => typeof tag === 'string').slice(0, 8) : [],
    createdAt,
    updatedAt: isValidTimestamp(record.updatedAt) ? record.updatedAt : undefined,
    commentCount: 0,
    voteScore: 0,
  } satisfies Post;
}

export function normalizeCreatedPosts(value: unknown, validUserIds: ReadonlySet<string>, existingIds: ReadonlySet<string>) {
  if (!Array.isArray(value)) {
    return [];
  }

  const seen = new Set<string>();
  return value.flatMap((candidate) => {
    const post = normalizePostCandidate(candidate, validUserIds, existingIds);
    if (!post || seen.has(post.id)) {
      return [];
    }
    seen.add(post.id);
    return [post];
  });
}

function normalizeEditableFields(candidate: unknown): PostEditFields | null {
  if (!candidate || typeof candidate !== 'object') {
    return null;
  }
  const record = candidate as Partial<PostEditFields>;
  const title = cleanText(record.title);
  const content = cleanText(record.content);
  if (
    title.length < 5
    || title.length > 120
    || content.length < 10
    || content.length > 3000
    || typeof record.roomId !== 'string'
    || !roomIds.has(record.roomId)
    || !classifications.has(record.classification as UserPostClassification)
  ) {
    return null;
  }

  return {
    title,
    content,
    roomId: record.roomId,
    subcategoryId: validSubcategory(record.roomId, record.subcategoryId),
    classification: record.classification as UserPostClassification,
    province: typeof record.province === 'string' ? record.province : '',
    city: typeof record.city === 'string' ? record.city : '',
    optionalImage: validImage(record.optionalImage),
    anonymous: Boolean(record.anonymous),
  };
}

export function normalizePostEdits(value: unknown, validPostIds: ReadonlySet<string>) {
  if (!Array.isArray(value)) {
    return [];
  }

  const seen = new Set<string>();
  return value.flatMap((candidate) => {
    if (!candidate || typeof candidate !== 'object') {
      return [];
    }
    const record = candidate as Partial<PostEditRecord>;
    if (typeof record.postId !== 'string' || !validPostIds.has(record.postId) || seen.has(record.postId)) {
      return [];
    }
    const fields = normalizeEditableFields(record);
    if (!fields) {
      return [];
    }
    seen.add(record.postId);
    return [{ ...fields, postId: record.postId, updatedAt: isValidTimestamp(record.updatedAt) ? record.updatedAt : new Date(0).toISOString() }];
  });
}

export function normalizeDeletedPostIds(value: unknown, validPostIds: ReadonlySet<string>) {
  if (!Array.isArray(value)) {
    return [];
  }
  return Array.from(new Set(value.filter((id): id is string => typeof id === 'string' && validPostIds.has(id))));
}

export function applyPostOverlays(seedPosts: Post[], createdPosts: Post[], edits: PostEditRecord[], deletedPostIds: string[]) {
  const editById = new Map(edits.map((edit) => [edit.postId, edit]));
  const deleted = new Set(deletedPostIds);
  const seedIds = new Set(seedPosts.map((post) => post.id));
  const basePosts = [...seedPosts, ...createdPosts.filter((post) => !seedIds.has(post.id))];

  return basePosts
    .filter((post) => !deleted.has(post.id))
    .map((post) => {
      const edit = editById.get(post.id);
      if (!edit) {
        return post;
      }
      return {
        ...post,
        ...edit,
        excerpt: edit.content.slice(0, 180),
        isEdited: true,
        updatedAt: edit.updatedAt,
      };
    });
}

export function editableFieldsFromPost(post: Post): PostEditFields {
  return {
    title: post.title,
    content: post.content,
    roomId: post.roomId,
    subcategoryId: post.subcategoryId,
    classification: post.classification === 'jhoot-nikli' ? 'shugh' : post.classification,
    province: post.province,
    city: post.city,
    optionalImage: post.optionalImage,
    anonymous: Boolean(post.anonymous),
  };
}

export function normalizeDraft(value: unknown, userId: string): PostDraft | null {
  if (!value || typeof value !== 'object') {
    return null;
  }
  const record = value as Partial<PostDraft>;
  if (record.userId !== userId || !isValidTimestamp(record.savedAt)) {
    return null;
  }
  const fields = normalizeEditableFields(record);
  return fields ? { ...fields, userId, savedAt: record.savedAt } : null;
}
