export function getNextCursor<T extends { createdAt?: Date }>(items: T[]) {
   const last = items.at(-1);
   return last?.createdAt ? last.createdAt.toISOString() : null;
}
