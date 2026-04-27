export function buildMongoUpdate<T extends object>(data: Partial<T>) {
   const $set: Record<string, any> = {};
   const $unset: Record<string, any> = {};

   for (const [key, value] of Object.entries(data) as [keyof T, any][]) {
      if (value === null) {
         $unset[key as string] = 1;
      } else if (value !== undefined) {
         $set[key as string] = value;
      }
   }

   return {
      $set,
      $unset,
   };
}
